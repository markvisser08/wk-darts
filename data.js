// Gegevens: 90-dagen formranking (@dart.statistics), loting WK 2026/27, Scorito-categorieën (pouletips.nl)
const FORM = `Luke Littler|100.44
Luke Humphries|99.78
Wessel Nijman|98.73
Gerwyn Price|98.43
Chris Dobey|97.97
Luke Woodhouse|97.90
Nathan Aspinall|97.50
Danny Noppert|96.87
Kevin Doets|96.75
Rob Cross|96.62
Jonny Clayton|96.55
Ross Smith|96.55
Jermaine Wattimena|96.50
James Wade|96.43
Gian van Veen|96.37
Michael van Gerwen|96.23
Gary Anderson|96.17
Niels Zonneveld|96.04
Stephen Bunting|96.01
Cristo Reyes|95.69
Martin Schindler|95.66
Krzysztof Ratajski|95.46
Ryan Searle|95.46
Scott Williams|95.38
William O'Connor|95.37
Justin Hood|95.00*
Bradley Brooks|94.70*
Josh Rock|94.39
Niko Springer|94.34
Tommy Morris|94.00*
Tom Sykes|94.00*
Alan Soutar|93.75*
Karel Sedlacek|93.67
Damon Heta|93.66
Cameron Menzies|93.55
Dirk van Duijvenbode|93.44
Archie Self|93.44
Tom Bissell|93.42
Callan Rydz|93.36
Joe Hunt|93.02
Beau Greaves|92.97
Derek Coulson|92.84
Mickey Mansell|92.70
Ricardo Pietreczko|92.57
Kim Huybrechts|92.29
Madars Razma|92.13
Connor Scutt|92.09
Mensur Suljovic|92.04
Mario Vandenbogaerde|91.76
Ricky Evans|91.59
Ryan Joyce|91.57
Keane Barry|91.52
Jeffrey de Graaf|91.51
Maik Kuivenhoven|91.46
Michael Smith|91.21
Sebastian Bialecki|91.20
Joe Cullen|91.18
Henry Coates|91.10*
Gabriel Clemens|91.00*
Raymond van Barneveld|90.96*
Daryl Gurney|90.72
Brody Klinge|90.71
Brendan Dolan|90.69
Jimmy van Schie|90.63
Charlie Manby|90.51
Richard Veenstra|90.51
Jeffrey de Zwaan|90.06
Andrew Gilding|90.05
Rusty-Jake Rodriguez|90.01
Mal Cuming|89.97
Darryl Pilgrim|89.93
Paul Krohne|89.91
Cam Crabtree|89.82
Mike De Decker|89.76
Ian White|89.71
Darius Labanauskas|89.49
Kaya Baysal|89.41
Owen Bates|89.26
Dave Chisnall|89.23
Daniel Klose|89.06
Raymond Smith|88.98
James Hurrell|88.93
Daniel Larsson|88.90
Jesus Salate|88.82
Cor Dekker|88.75
Rob Owen|88.17
Peter Wright|87.94
Ritchie Edhouse|87.62
Alexander Merkx|87.53
Adam Gawlas|87.45*
Anton Ostlund|87.40*
Adam Sevada|87.34*
Christian Kist|86.84
Man Lok Leung|86.77
Carl Wilson|86.75*
Jamai van den Herik|86.72
Greg Ritchie|86.68
Jim Long|86.61
Ryuta Arihara|86.59
Paolo Nebrida|86.53
Jack Drayton|86.47
Max Hopp|86.35
Lukas Wenig|86.26
Stef Kosters|86.11
Motomu Sakai|85.72
Fred Krueger|85.65
Ben Robb|84.90
Jurjen van der Velde|84.20
David Munyua|83.67
David Cameron|83.44
Christian Perez|83.26
Andras Borbely|83.16
Dawid Herberg|83.01
Haruki Muramatsu|82.90
Jose Marques|81.95
David Fidler|81.70
Lok Yin Lee|81.34
Nitin Kumar|80.98
Gary Mawson|80.82
Gemma Hayter|79.72
Fallon Sherrock|79.71
Kam Weng Cheng|79.69*
Rudie van Staden|78.67*
Leon Weber|78.60*
Lisa Ashton|78.59
Lihao Wen|78.54
Brayden Hall|77.78
Vicky Pruim|70.47`;

// Loting in bracketvolgorde (opeenvolgende winnaars spelen tegen elkaar)
const DRAW = `Luke Littler|Christian Kist
Maik Kuivenhoven|Adam Sevada
Joe Cullen|Tommy Morris
Scott Williams|Jeffrey de Zwaan
Chris Dobey|Cor Dekker
Ian White|Kam Weng Cheng
Kevin Doets|Dawid Herberg
Connor Scutt|Carl Wilson
James Wade|Beau Greaves
Gabriel Clemens|Mal Cuming
Cameron Menzies|Jack Drayton
Jeffrey de Graaf|David Fidler
Nathan Aspinall|Jimmy van Schie
Callan Rydz|Kaya Baysal
Rob Cross|Derek Coulson
Ricardo Pietreczko|Daniel Klose
Luke Humphries|Owen Bates
Bradley Brooks|Paul Krohne
William O'Connor|Lihao Wen
Ritchie Edhouse|Darius Labanauskas
Josh Rock|Adam Gawlas
James Hurrell|Charlie Manby
Jermaine Wattimena|Jesus Salate
Ricky Evans|Darryl Pilgrim
Jonny Clayton|Joe Hunt
Cristo Reyes|Archie Self
Andrew Gilding|Lok Yin Lee
Kim Huybrechts|Haruki Muramatsu
Martin Schindler|Mario Vandenbogaerde
Karel Sedlacek|David Munyua
Krzysztof Ratajski|Jim Long
Sebastian Bialecki|Christian Perez
Gian van Veen|Fred Krueger
Peter Wright|Henry Coates
Daryl Gurney|Andras Borbely
Mensur Suljovic|Stef Kosters
Danny Noppert|Brayden Hall
Justin Hood|Daniel Larsson
Gary Anderson|Jurjen van der Velde
Michael Smith|Brody Klinge
Ross Smith|Rusty-Jake Rodriguez
Rob Owen|David Cameron
Niels Zonneveld|Gary Mawson
Madars Razma|Paolo Nebrida
Stephen Bunting|Motomu Sakai
Lukas Wenig|Vicky Pruim
Dirk van Duijvenbode|Rudie van Staden
Raymond van Barneveld|Gemma Hayter
Gerwyn Price|Raymond Smith
Alan Soutar|Alexander Merkx
Niko Springer|Tom Bissell
Brendan Dolan|Ryuta Arihara
Ryan Searle|Tom Sykes
Mickey Mansell|Cam Crabtree
Luke Woodhouse|Ben Robb
Richard Veenstra|Man Lok Leung
Michael van Gerwen|Jose Marques
Keane Barry|Fallon Sherrock
Ryan Joyce|Leon Weber
Mike De Decker|Nitin Kumar
Wessel Nijman|Jamai van den Herik
Max Hopp|Greg Ritchie
Damon Heta|Anton Ostlund
Dave Chisnall|Lisa Ashton`;

const CATS = {
A: "Luke Littler, Luke Humphries, Gerwyn Price, Michael van Gerwen, Gian van Veen",
B: "Ross Smith, Gary Anderson, James Wade, Jonny Clayton, Kevin Doets, Nathan Aspinall, Stephen Bunting, Wessel Nijman",
C: "Luke Woodhouse, Chris Dobey, Danny Noppert, Jermaine Wattimena, Josh Rock, Krzysztof Ratajski, Martin Schindler, Ryan Searle",
D: "Dirk van Duijvenbode, Andrew Gilding, Cameron Menzies, Damon Heta, Daryl Gurney, Dave Chisnall, Joe Cullen, Niels Zonneveld, Niko Springer, Rob Cross, Ryan Joyce, Tom Sykes, William O'Connor",
E: "Justin Hood, Adam Gawlas, Alan Soutar, Alexander Merkx, Archie Self, Beau Greaves, Bradley Brooks, Brendan Dolan, Callan Rydz, Charlie Manby, Christian Kist, Connor Scutt, Cristo Reyes, Darius Labanauskas, Darryl Pilgrim, Gabriel Clemens, Henry Coates, Ian White, James Hurrell, Jeffrey de Graaf, Jim Long, Jimmy van Schie, Joe Hunt, Jurjen van der Velde, Karel Sedlacek, Keane Barry, Kim Huybrechts, Lukas Wenig, Madars Razma, Maik Kuivenhoven, Mario Vandenbogaerde, Max Hopp, Mensur Suljovic, Michael Smith, Mickey Mansell, Mike De Decker, Owen Bates, Peter Wright, Raymond van Barneveld, Ricardo Pietreczko, Richard Veenstra, Ricky Evans, Ritchie Edhouse, Rob Owen, Scott Williams, Sebastian Bialecki, Tom Bissell, Tommy Morris",
F: "Anton Ostlund, Adam Sevada, Andras Borbely, Ben Robb, Brayden Hall, Brody Klinge, Cam Crabtree, Carl Wilson, Christian Perez, Cor Dekker, Daniel Klose, Daniel Larsson, David Cameron, David Fidler, David Munyua, Dawid Herberg, Derek Coulson, Fallon Sherrock, Fred Krueger, Gary Mawson, Gemma Hayter, Greg Ritchie, Haruki Muramatsu, Jack Drayton, Jamai van den Herik, Jeffrey de Zwaan, Jesus Salate, Jose Marques, Kam Weng Cheng, Kaya Baysal, Leon Weber, Lihao Wen, Lisa Ashton, Lok Yin Lee, Mal Cuming, Man Lok Leung, Motomu Sakai, Nitin Kumar, Paolo Nebrida, Paul Krohne, Raymond Smith, Rudie van Staden, Rusty-Jake Rodriguez, Ryuta Arihara, Stef Kosters, Vicky Pruim"
};
const SEEDS = {"Luke Littler":1,"Gian van Veen":2,"Gerwyn Price":3,"Luke Humphries":4,"Jonny Clayton":5,"Michael van Gerwen":6,"Ross Smith":7,"James Wade":8,"Nathan Aspinall":9,"Stephen Bunting":10,"Wessel Nijman":11,"Martin Schindler":12,"Josh Rock":13,"Ryan Searle":14,"Danny Noppert":15,"Chris Dobey":16,"Kevin Doets":17,"Gary Anderson":18,"Luke Woodhouse":19,"Jermaine Wattimena":20,"Krzysztof Ratajski":21,"Damon Heta":22,"Dirk van Duijvenbode":23,"Rob Cross":24,"Cameron Menzies":25,"Niels Zonneveld":26,"Ryan Joyce":27,"Andrew Gilding":28,"William O'Connor":29,"Niko Springer":30,"Daryl Gurney":31,"Joe Cullen":32};

// Darts Orakel, seizoensgemiddelde 2026 (alle toernooien, top 50, opgehaald 10-12-2026)
const ORAKEL = {"Luke Littler":101.23,"Luke Humphries":99.78,"Gerwyn Price":98.42,"Gary Anderson":98.15,"Wessel Nijman":97.36,"Chris Dobey":97.34,"Michael van Gerwen":96.33,"Ross Smith":96.06,"Kevin Doets":95.93,"Rob Cross":95.90,"Nathan Aspinall":95.81,"Jonny Clayton":95.55,"Gian van Veen":95.53,"Dirk van Duijvenbode":95.25,"Stephen Bunting":95.15,"Luke Woodhouse":95.15,"James Wade":95.09,"Danny Noppert":94.81,"Ryan Searle":94.77,"Justin Hood":94.63,"Krzysztof Ratajski":94.59,"Josh Rock":94.45,"Niels Zonneveld":94.23,"Damon Heta":94.13,"Jermaine Wattimena":94.02,"Martin Schindler":93.99,"Cristo Reyes":93.97,"William O'Connor":93.57,"Joe Cullen":93.37,"Karel Sedlacek":93.16,"Alan Soutar":93.13,"Jeffrey de Graaf":93.01,"Connor Scutt":92.91,"Kim Huybrechts":92.81,"Cameron Menzies":92.78,"Richard Veenstra":92.74,"Andrew Gilding":92.62,"Callan Rydz":92.58,"Tom Bissell":92.49,"Derek Coulson":92.40,"Tom Sykes":92.35,"Niko Springer":92.15,"Bradley Brooks":92.03,"Mensur Suljovic":92.02,"Mickey Mansell":91.94,"Sebastian Bialecki":91.92,"Keane Barry":91.90,"Gabriel Clemens":91.72,"Daryl Gurney":91.64};
const ORAKEL_MIN = 91.64; // laagste waarde in de top 50

// Bekende stage-spelers: hoeveel hoger hun gemiddelde op tv ligt dan op de vloer (Darts Orakel-analyse, sept. 2024)
const STAGE = {"Luke Littler":4,"Michael van Gerwen":2,"Peter Wright":2,"Michael Smith":2,"Joe Cullen":1.5};


// Speelschema (Nederlandse tijd): datum|sessie|tijd|speler|speler. Ronde 1 via pouletips.nl
const SCHEDULE = `2026-12-11|Avond|20:20|Joe Cullen|Tommy Morris
2026-12-11|Avond|21:10|Max Hopp|Greg Ritchie
2026-12-11|Avond|22:15|Luke Littler|Christian Kist
2026-12-11|Avond|23:15|Jeffrey de Graaf|David Fidler
2026-12-12|Middag|13:45|Scott Williams|Jeffrey de Zwaan
2026-12-12|Middag|14:45|Cameron Menzies|Jack Drayton
2026-12-12|Middag|15:45|Callan Rydz|Kaya Baysal
2026-12-12|Middag|16:45|Wessel Nijman|Jamai van den Herik
2026-12-12|Avond|20:15|Maik Kuivenhoven|Adam Sevada
2026-12-12|Avond|21:45|Niels Zonneveld|Gary Mawson
2026-12-12|Avond|22:15|James Wade|Beau Greaves
2026-12-12|Avond|23:15|Gabriel Clemens|Mal Cuming
2026-12-13|Middag|13:45|Ian White|Kam Weng Cheng
2026-12-13|Middag|14:45|Connor Scutt|Carl Wilson
2026-12-13|Middag|15:45|Andrew Gilding|Lok Yin Lee
2026-12-13|Middag|16:45|Chris Dobey|Cor Dekker
2026-12-13|Avond||Gian van Veen|Fred Krueger
2026-12-13|Avond|20:15|Madars Razma|Paolo Nebrida
2026-12-13|Avond|21:15|Lukas Wenig|Vicky Pruim
2026-12-13|Avond|23:15|Gary Anderson|Jurjen van der Velde
2026-12-14|Avond|20:15|Kim Huybrechts|Haruki Muramatsu
2026-12-14|Avond|21:15|Rob Cross|Derek Coulson
2026-12-14|Avond|22:15|Ross Smith|Rusty-Jake Rodriguez
2026-12-14|Avond|23:15|Michael Smith|Brody Klinge
2026-12-15|Middag||Justin Hood|Daniel Larsson
2026-12-15|Middag||Daryl Gurney|Andras Borbely
2026-12-15|Middag||Alan Soutar|Alexander Merkx
2026-12-15|Middag||Ryan Searle|Tom Sykes
2026-12-15|Avond||Cristo Reyes|Archie Self
2026-12-15|Avond||James Hurrell|Charlie Manby
2026-12-15|Avond||Jonny Clayton|Joe Hunt
2026-12-15|Avond||Damon Heta|Anton Ostlund
2026-12-16|Middag||Sebastian Bialecki|Christian Perez
2026-12-16|Middag||Rob Owen|David Cameron
2026-12-16|Middag||Kevin Doets|Dawid Herberg
2026-12-16|Middag||Josh Rock|Adam Gawlas
2026-12-16|Avond||Karel Sedlacek|David Munyua
2026-12-16|Avond||Raymond van Barneveld|Gemma Hayter
2026-12-16|Avond||Luke Humphries|Owen Bates
2026-12-16|Avond||Niko Springer|Tom Bissell
2026-12-17|Middag||Mensur Suljovic|Stef Kosters
2026-12-17|Middag||Ritchie Edhouse|Darius Labanauskas
2026-12-17|Middag||Dirk van Duijvenbode|Rudie van Staden
2026-12-17|Middag||Stephen Bunting|Motomu Sakai
2026-12-17|Avond||Bradley Brooks|Paul Krohne
2026-12-17|Avond||Jermaine Wattimena|Jesus Salate
2026-12-17|Avond||Gerwyn Price|Raymond Smith
2026-12-17|Avond||Ricky Evans|Darryl Pilgrim
2026-12-18|Middag||Brendan Dolan|Ryuta Arihara
2026-12-18|Middag||Ryan Joyce|Leon Weber
2026-12-18|Middag||Peter Wright|Henry Coates
2026-12-18|Middag||Martin Schindler|Mario Vandenbogaerde
2026-12-18|Avond||Mickey Mansell|Cam Crabtree
2026-12-18|Avond||Keane Barry|Fallon Sherrock
2026-12-18|Avond||Michael van Gerwen|Jose Marques
2026-12-18|Avond||William O'Connor|Lihao Wen
2026-12-19|Middag||Richard Veenstra|Man Lok Leung
2026-12-19|Middag||Dave Chisnall|Lisa Ashton
2026-12-19|Middag||Krzysztof Ratajski|Jim Long
2026-12-19|Middag||Danny Noppert|Brayden Hall
2026-12-19|Avond||Mike De Decker|Nitin Kumar
2026-12-19|Avond||Ricardo Pietreczko|Daniel Klose
2026-12-19|Avond||Nathan Aspinall|Jimmy van Schie
2026-12-19|Avond||Luke Woodhouse|Ben Robb`;
var SCHED_EXTRA = ""; // latere rondes, uit results.json (veld "schedule")



// Mijn vaste spelers A t/m D (zo ingevuld in Scorito)
const LOCKED = ["Luke Littler","Gerwyn Price","Michael van Gerwen","Jonny Clayton","Ross Smith","Nathan Aspinall","Jermaine Wattimena","Chris Dobey","Luke Woodhouse","Rob Cross","Niels Zonneveld","Joe Cullen"];

// Uitslagen staan in results.json (automatisch bijgewerkt door update.cjs)
var WINS = {}; var UPDATED = "nog niet bijgewerkt"; // wordt overschreven door results.json
if (typeof module !== 'undefined') module.exports = {FORM, DRAW, CATS, SEEDS, ORAKEL, ORAKEL_MIN, STAGE, WINS, LOCKED};
