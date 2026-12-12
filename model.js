// Model: winkans per partij, toernooisimulatie, Scorito-punten, ploegoptimalisatie
const PTS = { // per gewonnen partij, ronde 1..7
  A:[10,15,25,35,50,100,125], B:[15,25,35,50,100,150,180], C:[25,35,50,100,150,180,180],
  D:[35,50,75,125,180,180,180], E:[50,75,100,150,180,180,180], F:[75,100,150,180,180,180,180]};
const MULT = [3,3,3,3,4,4,4];
const SETS = [3,3,4,4,5,6,7]; // sets nodig om te winnen per ronde (Bo5,Bo5,Bo7,Bo7,Bo9,Bo11,Bo13)
const QUOTA = {A:3,B:3,C:3,D:3,E:4,F:4};
const RONDES = ['Ronde 1','Ronde 2','Ronde 3','Ronde 4','Kwartfinale','Halve finale','Finale'];

// Sterkte per speler: formranking, deels bijgestuurd naar het seizoensgemiddelde van Darts Orakel,
// plus stage-bonus voor bekende tv-spelers en een aftrek voor kwalificanten zonder veel podiumervaring
function setRatings(players, w){
  const both = players.filter(p=>p.orakel!==null), diff = both.reduce((s,p)=>s+p.form-p.orakel,0)/both.length;
  players.forEach(p=>{
    const ork = p.orakel!==null ? p.orakel : Math.min(p.form-diff, ORAKEL_MIN_FALLBACK);
    p.orakelUsed = ork;
    p.adj = w.orakel*(ork-p.form) + w.stage*p.stage - (p.qual ? w.qual : 0);
    p.avg = p.form + p.adj;
  });
}
let ORAKEL_MIN_FALLBACK = 91.64;

// Uitslagen uit aantal gewonnen partijen per speler -> {"r:m": winnaar}
function resultsFromWins(players, slots, wins){
  const id = {}; players.forEach((p,i)=>id[p.name]=i);
  const W = players.map(p=>wins[p.name]||0), res = {}; let cur = slots.slice();
  for (let r=0;r<7;r++){ const next=[];
    for (let m=0;m<cur.length/2;m++){ const a=cur[2*m], b=cur[2*m+1]; let w=-1;
      if (a>=0&&b>=0){ if (W[a]>r) w=a; else if (W[b]>r) w=b; }
      if (w>=0) res[r+':'+m]=w; next.push(w); }
    cur=next; }
  return res;
}

function parseData(D){
  const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/^Robert Owen$/,'Rob Owen').trim();
  const players = [], idx = {};
  D.FORM.split('\n').forEach((l,i)=>{const [n,a]=l.split('|');idx[n]=players.length;
    players.push({name:n,avg:parseFloat(a),est:a.includes('*'),rank:i+1,cat:null,seed:D.SEEDS[n]||null});});
  for (const c in D.CATS) D.CATS[c].split(',').map(norm).forEach(n=>{ if(n in idx) players[idx[n]].cat=c; else throw new Error('cat? '+n);});
  const slots = [];
  D.DRAW.split('\n').forEach(l=>l.split('|').forEach(n=>{ if(!(n in idx)) throw new Error('draw? '+n); slots.push(idx[n]);}));
  players.forEach(p=>{ if(!p.cat) throw new Error('nocat '+p.name);});
  // eerste speler van elk paar staat in de top 64 van de Order of Merit, de tweede is een kwalificant
  slots.forEach((id,i)=>{ players[id].qual = i%2===1; });
  players.forEach(p=>{ p.form=p.avg; p.orakel = D.ORAKEL ? (D.ORAKEL[p.name] ?? null) : null; p.stage = D.STAGE ? (D.STAGE[p.name]||0) : 0; });
  return {players, slots};
}

// P(A wint partij) gegeven verschil d in gemiddelde, met beurtwissel en eerst-gooien-voordeel
function makeWinTable(k, hold){
  const h = Math.log(hold/(1-hold)), sig = x=>1/(1+Math.exp(-x));
  const N = 801, tab = SETS.map(()=>new Float64Array(N)); // d van -40..40 stap 0.1
  // kans dat A wint als race naar `need`, met kans pFirst/pSecond afhankelijk van wie begint (wisselend)
  const race = (need, pStart, pOther, aStarts)=>{ // DP over (a,b)
    const f = []; for (let a=need;a>=0;a--){ f[a]=[]; for (let b=need;b>=0;b--){
      if (a===need){f[a][b]=1;continue;} if (b===need){f[a][b]=0;continue;}
      const n=a+b, p=((n%2===0)===aStarts)?pStart:pOther; f[a][b]=p*f[a+1][b]+(1-p)*f[a][b+1]; } }
    return f[0][0]; };
  for (let i=0;i<N;i++){
    const d = (i-400)/10, pT = sig(h+k*d), pR = sig(-h+k*d);
    const sA = race(3,pT,pR,true), sB = race(3,pT,pR,false); // set gewonnen als A begint / B begint
    SETS.forEach((need,r)=>{ tab[r][i] = (race(need,sA,sB,true)+race(need,sA,sB,false))/2; });
  }
  return (r,d)=>{ let x=(d+40)*10; if(x<0)x=0; if(x>800)x=800; const i=Math.floor(x), f=x-i; return i>=800?tab[r][800]:tab[r][i]*(1-f)+tab[r][i+1]*f; };
}

// Simuleer N toernooien. results: {"r:m": winnerId} vastliggende uitslagen
function simulate(players, slots, opt){
  const {N=8000, k=0.08, hold=0.6, sd=1.5, results={}, seed=12345} = opt;
  const win = makeWinTable(k, hold);
  let s = seed>>>0; const rnd=()=>{ s=(s+0x6D2B79F5)>>>0; let t=s; t=Math.imul(t^t>>>15,t|1); t^=t+Math.imul(t^t>>>7,t|61); return ((t^t>>>14)>>>0)/4294967296; };
  const gauss=()=>{ let u=0,v=0; while(!u)u=rnd(); v=rnd(); return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v); };
  const P = players.length;
  // per sim, per ronde, per partij: deelnemers en winnaar; wins[sim*P+p]
  const wins = new Uint8Array(N*P), opp = new Int16Array(N*P*7);
  const matchA = [], matchB = [], matchW = []; // [r] -> Int16Array(N*nm)
  for (let r=0;r<7;r++){ const nm=64>>r; matchA.push(new Int16Array(N*nm)); matchB.push(new Int16Array(N*nm)); matchW.push(new Int16Array(N*nm)); }
  const rating = new Float64Array(P);
  const cur = new Int16Array(128);
  for (let n=0;n<N;n++){
    for (let p=0;p<P;p++) rating[p]=players[p].avg+sd*gauss();
    for (let i=0;i<128;i++) cur[i]=slots[i];
    let len=128;
    for (let r=0;r<7;r++){ const nm=len/2;
      for (let m=0;m<nm;m++){ const a=cur[2*m], b=cur[2*m+1]; const key=r+':'+m;
        let w; const fixed = results[key];
        if (fixed!==undefined && (fixed===a||fixed===b)) w=fixed;
        else w = rnd()<win(r, rating[a]-rating[b]) ? a : b;
        matchA[r][n*nm+m]=a; matchB[r][n*nm+m]=b; matchW[r][n*nm+m]=w; wins[n*P+w]++; opp[(n*P+a)*7+r]=b; opp[(n*P+b)*7+r]=a; cur[m]=w; }
      len=nm; }
  }
  // samenvatting per speler
  const reach = players.map(()=>new Float64Array(8)); // kans om minstens j partijen te winnen
  const ev = new Float64Array(P);
  for (let n=0;n<N;n++) for (let p=0;p<P;p++){ const w=wins[n*P+p]; const pts=PTS[players[p].cat];
    let t=0; for(let j=0;j<w;j++){ t+=pts[j]; reach[p][j+1]++; } ev[p]+=t; }
  for (let p=0;p<P;p++){ ev[p]/=N; reach[p][0]=1; for(let j=1;j<8;j++) reach[p][j]/=N; }
  // a-priori winkans per partij (zonder ruis), voor aanvoerderskeuze
  const baseWin = (r,a,b)=>win(r, players[a].avg-players[b].avg);
  // verwachte punten als je speler p in ronde r tegen q opstelt (voor aanvoerderskeuze)
  const capV = new Float32Array(7*P*P);
  for (let r=0;r<7;r++) for (let a=0;a<P;a++) for (let b=0;b<P;b++) capV[(r*P+a)*P+b]=baseWin(r,a,b)*PTS[players[a].cat][r];
  return {N, P, wins, opp, matchA, matchB, matchW, reach, ev, baseWin, win, capV};
}

// Ploegscore incl. aanvoerder: per ronde kies je de levende speler met de hoogste verwachte punten
function teamScore(players, sim, team){
  const {N, P, wins, opp, capV} = sim; const T=team.length;
  const pts = team.map(p=>PTS[players[p].cat]);
  let base=0; for (const p of team) base+=sim.ev[p];
  let capt=0;
  for (let n=0;n<N;n++){ const o=n*P;
    for (let r=0;r<7;r++){ let bestV=-1, bi=-1;
      for (let t=0;t<T;t++){ const p=team[t]; if (wins[o+p]<r) continue; // speelt ronde r
        const q=opp[(o+p)*7+r], v=capV[(r*P+p)*P+q]; if (v>bestV){bestV=v;bi=t;} }
      if (bi<0) break;
      if (wins[o+team[bi]]>r) capt+=(MULT[r]-1)*pts[bi][r];
    } }
  capt/=N; return {base, capt, total: base+capt};
}

function optimize(players, sim, locked=[]){
  const byCat = {}; for (const c in QUOTA) byCat[c]=players.map((p,i)=>i).filter(i=>players[i].cat===c).sort((x,y)=>sim.ev[y]-sim.ev[x]);
  const lockedCats = new Set(locked.map(i=>players[i].cat));
  let team = locked.slice(); for (const c in QUOTA) if (!lockedCats.has(c)) team.push(...byCat[c].slice(0,QUOTA[c]));
  let score = teamScore(players, sim, team).total;
  for (let pass=0; pass<2; pass++){ let improved=false;
    for (const c in QUOTA){ if (lockedCats.has(c)) continue; const cand = byCat[c].slice(0, Math.min(byCat[c].length, QUOTA[c]+12));
      for (let si=0; si<team.length; si++){ if (players[team[si]].cat!==c) continue;
        for (const x of cand){ if (team.includes(x)) continue; const t2=team.slice(); t2[si]=x;
          const s2=teamScore(players, sim, t2).total; if (s2>score+0.01){ score=s2; team=t2; improved=true; } } } }
    if(!improved) break; }
  return {team, score};
}
if (typeof module !== 'undefined') module.exports = {PTS, MULT, SETS, QUOTA, RONDES, parseData, setRatings, resultsFromWins, makeWinTable, simulate, teamScore, optimize};
