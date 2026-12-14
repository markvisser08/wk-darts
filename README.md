# Scorito darts planner (WK darts 2026/27)

Website met de Scorito-punten, kansen, aanvoerdersadvies en onderlinge stand van Mark, Swen, Jesse en Niels.
De uitslagen in `results.json` worden na elke speelsessie automatisch bijgewerkt; de site rekent daarna alles opnieuw uit.

## Eenmalig instellen

1. Maak een gratis account op github.com.
2. Klik rechtsboven op **+** → **New repository**. Naam: `wk-darts`, zet hem op **Public**, klik **Create repository**.
3. Klik op **uploading an existing file**, sleep alle bestanden uit deze map erin en klik **Commit changes**.
4. Ga naar **Settings** → **Pages**. Kies bij *Source* **Deploy from a branch**, bij *Branch* **main** en **/ (root)**, en klik **Save**.

Na een minuut staat de site op `https://JOUWGEBRUIKERSNAAM.github.io/wk-darts/`.
Eigen link per deelnemer: zet `#mark`, `#swen`, `#jesse` of `#niels` achter het adres.


## Aanvoerder doorgeven

Open `teams.json`, klik op het potloodje en pas `capt` aan. Ronde 1 is `"0"`, ronde 2 is `"1"`, enzovoort tot de finale (`"6"`):

    "capt": {"0": "Karel Sedlacek", "1": "Luke Littler"}


Klik **Commit changes**; binnen een minuut staat het online.
