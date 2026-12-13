# The ground of Narva, 30 November 1700 (19 November Julian, 20 November Swedish)

What the ground was like on the day, for drawing `terrain` in `battle.yaml`:
the elevation grid, the town and its bastions, Ivangorod, the river and its
falls and islands, the Russian lines from Vepsküla to Joala, the bridge to
Kamperholm, Hermansberg, the roads, villages, woods and marsh, the monuments,
the period plans (one fitted), the modern works to leave out of the relief,
and the ground cover. Every coordinate is `[lon, lat]` (WGS 84). Heights are
metres above sea level (EH2000) from the joined grid of section 1
(`node research/dem.mjs at lon,lat`). **sure**, **fair** and **guess** say how
far to trust a position.

Sources are marked **[attested: author, work, place; file]** (a participant or
contemporary) or **[modern: author, work, page; file]**; files are in
`research/downloads/`. Calendars: Ustrialov, Buturlin and Peter's Journal are
Julian (battle 19 November); Adlerfeld and the Swedish sources use the Swedish
calendar (20 November); the BnF manuscript plan says "le 20 de Novembre 1700
vieux style", Welsch "le 20-30 nov. 1700"; this note's own dates are Gregorian
(30 November) unless a source is quoted. Russian, Swedish, German, French and
Estonian quotations are in the original with my translation.

Forces, people and timing are in the other notes; this note only places things.

## Files

| File | What |
|---|---|
| `research/dem.mjs` | Elevation: fetches and joins the grid (`fetch-dtm`), `at`, `top`, `low`, `line`, `compare`; exports `kx`, `ky`, `FRAME`, `toLest` |
| `downloads/topo-dtm.{json,bin}` | The joined grid for `terrain.relief.elevation.grid` (section 1) |
| `downloads/maa-dtm/dtm5-*.tif` | 35 Estonian lidar tiles, 2 × 2 km, 5 m, L-EST97 (cache) |
| `downloads/topo-gedtm30.{json,bin}` | GEDTM30 window (cache) |
| `../.terrain-cache/Copernicus_DSM_COG_10_N59_00_E028_00_DEM.tif` | GLO-30 tile, for `compare` (the cache `tools/terrain.mjs` uses) |
| `research/osm-features.mjs` → `notes/osm-features.geojson` | Today's features in the frame (1,972), with OSM ids, by layer: `site` (fortresses, bastions, monuments, islands, falls, knolls), `place`, `church`, `stream`, `water`, `wetland`, `island`, `landcover`, `old-road`, `modern` |
| `queries/osm-*.overpassql` | The six Overpass queries |
| `research/fit.mjs`, `fits/ves-1911.json` | Fit of the 1911 plan (section 3); copied from Poltava with the origin moved to Narva |
| `downloads/maps/*.jpg` | Six period plans (section 3) |
| `downloads/topo-wp-*.wikitext` | Wikipedia articles on the places (et, ru, sv, en) |

## 1. Elevation

### Which model

- **West bank (Estonia): the Estonian lidar terrain model DTM-1** of the Land
  and Spatial Development Board (Maa- ja Ruumiamet; Maa-amet until 2025), bare
  earth at 1 m, heights in EH2000. The geoportal's download pages
  (geoportaal.maaamet.ee, now geoportaal.maaruum.ee) sit behind a Cloudflare
  challenge that a script cannot pass, but the Board's open WCS
  `https://teenus.maaamet.ee/ows/wcs-dtm` answers (coverages `dtm-1`,
  `dtm-10`, `dtm-25`; capabilities: "Fees: none, AccessConstraints: none").
  `dem.mjs` asks it for 2 km squares of `dtm-1` with `scalefactor=0.2` and
  `interpolation=AVERAGE` (5 m cells that are means of the 1 m cells: on a
  test block the server's 5 m mean differs from my own mean of its 1 m cells
  by 0.04 m RMS; plain `scalefactor` without `AVERAGE` picks one 1 m cell in
  25, 0.10 m RMS). Licence: the Board's open-data licence (free use with
  attribution "Maa- ja Ruumiamet"); the licence page itself could not be read
  (Cloudflare), so the exact wording and date need checking before the site
  credits it. The lidar blocks reach a few hundred metres into Russia along
  the river (Ivangorod's west edge and the right bank north of it are in it),
  and end in no-data (value 0) beyond.
- **East bank beyond the lidar (Russia): GEDTM30 v1.2** (OpenLandMap /
  OpenGeoHub; Ho, Hengl et al. 2025, PeerJ 13:e19673; CC BY 4.0), as at
  Poltava: a bare-earth model at 1" (30.9 m north-south, 15.8 m east-west
  here) learnt from GLO-30, AW3D30, ICESat-2 and GEDI. No open lidar or
  national model of the Russian side was found.
- **GLO-30** (Copernicus 30 m surface model) only for comparison
  (`compare`); it is what `tools/terrain.mjs` falls back on outside the grid.

### The joined grid (`downloads/topo-dtm.{json,bin}`)

- Frame (`FRAME` in dem.mjs): 28.07–28.27 E, 59.33–59.43 N, 11.4 × 11.1 km:
  Narva and Ivangorod, the river from below Kamperholm and Vepsküla (59.415)
  to 2 km above the falls, the Russian lines, the Hermansberg ridge and the
  Tallinn road west to 28.07 (Lagena itself, about 10 km west, is outside).
- Cells 1/3" east-west × 1/6" north-south (5.25 × 5.16 m), 2160 × 2160 cells,
  little-endian float32, first row the north edge: **18.7 MB**. 2,942,830 cells
  (63 %) are lidar, 1,722,770 GEDTM30, none without data.
- A cell takes the lidar (bilinear in L-EST97; a two-cell rim along the lidar's
  edge is dropped because the server's averages there mix in its zeros), else
  GEDTM30 bilinear **+ 0.63 m**, the median of lidar − GEDTM30 over 81,878
  lidar cells (10th and 90th percentiles −2.9 and +2.9 m: GEDTM30's noise in
  towns and woods). Within about 500 m of the lidar's edge the local
  difference (averaged over 150 m) is carried across and fades out, so the
  seam leaves no step (checked on a hillshade at 3× exaggeration).
- L-EST97 is computed in dem.mjs (Lambert conformal conic, parallels 59°20′
  and 58°, origin 57.5175539° N 24° E, false easting 500 000, northing
  6 375 000, GRS80). Check: Narva castle's courtyard reads 23.5 m and the river
  beside it 0.5 m, as they should; a first version with a wrong standard
  parallel (58°20′) was 55 m off and put the castle in the river.
- `compare` at four points: lidar and GEDTM30 agree within 0.3–2.3 m on open
  ground; GLO-30 (a surface model) stands 0.5–2.5 m above the lidar in town.

### The ground in figures

- **The Baltic klint** crosses the frame west to east north of the town: the
  plateau at 25–32 m drops over 300–600 m to the coastal lowland at 5–10 m
  (profile 28.185,59.375 → 28.175,59.405: 25.0, 25.6, 25.4, 19.3, 15.4, 13.5,
  13.1, 11.4, 10.5, 8.3, 7.4 m at 300 m steps). Its edge runs about
  28.13,59.392 – 28.155,59.390 – 28.175,59.383 – 28.19,59.381 (the north side
  of the bastioned town). The knolls Pähklamägi (28.159,59.393), Veskimägi
  (28.166,59.395) and Kantsimägi (28.166,59.392; "redoubt hill") sit on it
  (OSM nodes 4813856285, 4813856286, 4813856313).
- **The Narva below the falls** runs in a canyon 15–22 m deep cut into the
  plateau: castle courtyard 23.5 m, Ivangorod 22.4 m, the river between them
  0.5 m; it is at sea level from the town down (−0.1 m at Kamperholm).
- **The falls** (Narva juga): the old bed above them lies at 19.7–21.5 m (now a
  nearly dry bed between the dam and the falls), the foot at 6–12 m, the
  rapids below at 5 → 2 m over 600 m (profiles along OSM ways 1584796457 and
  1584796458).
- **Hermansberg** (2.6) is a broad ridge on the plateau running south-west to
  north-east, 28.11,59.374 → 28.155,59.389 (3.3 km): crest 31.3–32.2 m along
  its axis, 2–4 m above the plateau on either side (cross profile at 28.14:
  27.7 → 29.8 → 34.9 → 31.5 → 29.2 m), highest points 36.1 m at 28.1332,59.3826
  (a knoll or a modern heap; 4 m above the crest) and 34.5 m at
  28.1467,59.3866; its north-east end drops off the klint at 28.155–28.16
  (29.7 → 18.4 m).
- The plateau between Hermansberg and the town: 25–30 m, nearly flat; a
  shallow hollow at 28.18,59.383 (19.5 m) north-west of the town.
- East bank: Ivangorod's plateau 22–37 m (37.3 m at 28.2239,59.3773; GEDTM30,
  noisy); the lowland north of it 9–14 m.

## 2. Features with coordinates

Positions of 1700 works come from the fitted 1911 plan (section 3: about
±250 m round the town, ±400–600 m further out) checked against the relief and
the monuments; today's things from OSM.

### 2.1 Narva town and fortress

- **Hermann castle**, OSM relation 5434281 (castle proper, centre
  28.2017,59.3758), relation 5434279 (with the outer bailey, 28.1999,59.3755).
  **sure**.
- **Bastions.** Begun 1682 on Dahlberg's plans and still being built in 1700;
  finished by 1704: the half-bastion **Spes** before the castle's south wall
  and **Victoria, Honor, Gloria, Fama, Triumph, Fortuna**; **Pax** was the old
  Wrangel bastion, not rebuilt; **Justitia**, a half-bastion planned at the
  castle's north-east corner, was not finished; of five ravelins two were
  built; older 16th-century works stood too (Vanavall, **Kristervall**,
  Kuningavall, Liivavall) **[modern: et Wikipedia "Narva bastionid";
  topo-wp-et-Narva_bastionid.wikitext]**. In 1700 the Russians attacked "с
  правой стороны, близь замка, бастионы Кристерваль и Триумфъ; а противъ
  бастионовъ Фама и Глория вести фальшивую атаку" (on the right, near the
  castle, the bastions Kristervall and Triumph; a false attack against the
  bastions Fama and Gloria; my translation) **[modern: Ustrialov 1863, IV.1
  p. 18; ustrialov-1863-4-1.txt l. 1288-1291]**, so Kristervall, Triumph, Fama
  and Gloria stood in October 1700. OSM (ways, centres): Victoria 365521795
  (28.2038,59.3813), Pax 836836176 (28.2037,59.3788), Honor 42945285
  (28.2018,59.3829), Gloria 42216628 (28.1963,59.3829), Triumph 64320353
  (28.1955,59.3769), Fortuna 365508481 (28.1981,59.3744), Kuningavall node
  10896627265 (28.1973,59.3801). Fama (between Gloria and Triumph, the west
  front, about 28.194,59.380) and Spes are not in OSM. **sure** for the OSM
  ones; Fama **fair**.
- **The town** inside the bastions: about 600 × 800 m, 28.193–28.205,
  59.374–59.384, on the plateau edge at 24–28 m above the canyon. **sure**.

### 2.2 Ivangorod

- Fortress, OSM relation 1243635 (centre 28.2073,59.3747; 1492 onwards), the
  Ivangorod (Kolyvan) gate way 655579322. **sure**.
- Siege batteries: "за Иванъ-городомъ, близь Русской часовни на горѣ, въ
  разстоянии 550 саженъ, заложить сильную баттарею для обстрѣливания моста и
  бомбардирования Иванъ-города; съ тою же цѣлью возвести баттарею ниже моста
  на правомъ берегу" (beyond Ivangorod, near the Russian chapel on the hill,
  550 sazhen [1.17 km] away, a strong battery to fire on the bridge and bomb
  Ivangorod; for the same end a battery below the bridge on the right bank;
  my translation) **[modern: Ustrialov 1863, IV.1 p. 18; l. 1291-1295]**. The
  Welsch plan marks "Capel" on the heights east of Ivangorod, the Wolf plan
  "Griechische Capelle": the hill at 28.224,59.377 (37 m) is the likely place,
  1.0 km from the fortress. **guess**.

### 2.3 The river Narva, the falls and the islands

- Today's course below the falls is the 1700 course (the canyon; the 1700
  plans and the 1911 plan show the same bends). **sure**. Above the falls the
  river was dammed in 1955–56 (section 4); the old bed lies at 19.7–21.5 m and
  the water stood a little above it, about 21–22 m (estimate), against 24–25 m
  in the reservoir now.
- **The falls**: two branches divided by **Kreenholm** (island 750 × 250 m,
  13 ha; OSM inner ring way 233276229, centre 28.1968,59.3566); the east branch
  130 m wide and 6.5 m high, the west 70 m and 3.5–4 m; rapids for about 3 km
  below **[modern: et Wikipedia "Narva jõgi", "Narva juga", "Kreenholm";
  topo-wp-et-*.wikitext]**. OSM falls nodes 618158250, 618158251, 1252216892.
  **sure**. A sawmill worked on the island from the 14th century and a mill on
  the left bank from 1538 **[modern: et Wikipedia "Kreenholm"]**.
- **Kamperholm**, the island of Peter's headquarters and of the Russian bridge:
  "Tsar Peter lät inrätta sitt högkvarter på ön Kamperholm nordväst om Narva" (Tsar Peter set up his headquarters on the island of Kamperholm north-west of Narva; my translation)
  **[modern: sv Wikipedia "Slaget vid Narva", after Kuvaja and Laidre;
  wpsv-Slaget_vid_Narva.wikitext l. 52]**; the guards regiments stood "ниже
  Нарвы, противъ острова Кампергольма ... у самой рѣчки Преображенский, за
  нимъ Семеновский" (below Narva, opposite the island of Kamperholm ... at the
  river the Preobrazhensky, behind it the Semyonovsky) **[modern: Ustrialov
  1863, IV.1 p. 18; l. 1273-1277]**. On the 1911 plan Kamperholm is a long
  island against the right bank, joined to the left bank by a bridge with
  works at both ends; the fit puts the bridge's left-bank end at
  **28.1697,59.4040** (6.8 m) and its island end at 28.167,59.408, 100 m from
  the 1900 guards monument (2.9) and at the small island OSM way 45478269. The
  lidar shows a silted side channel behind a long bar against the right bank
  from 28.165,59.408 to 28.14,59.422, of which OSM's islands 45478269,
  22753835 and 22753838 are what is left: that bar is Kamperholm. **fair**
  (the island's outline in 1700: **guess**). The bridge was a floating bridge
  (sv: "flottbro") that broke under the fugitives **[attested: Adlerfeld,
  Genuine History 1742, I pp. 34-35, "the Bridge being at length broken down
  under them"; adlerfeld-1742-genuine.txt]**, repaired on 20 November (Julian)
  for the capitulated troops **[modern: Ustrialov 1863, IV.1 p. 49]**.
- Other islands: Väikesaar below the town (OSM way 45478248, 28.1890,59.3992;
  on the 1911 plan as a small island by the left bank), Joaoru saar below the
  castle (45478245), Kuningasaar above the falls, now in the reservoir
  (45478215). **sure** today; their 1700 outlines **guess**.

### 2.4 The Russian lines

- **Ends**: "отъ деревни Вепскюлы до Юалы" (from the village of Vepsküla to
  Joala), "слишкомъ на 7 верстъ" (over 7 versts, 7.5 km) **[modern: Ustrialov
  1863, IV.1 p. 45; l. 3150-3152]**; "from the Mill of Portei on the River
  which runs through Narva quite to Joola on the same River, which makes a
  League in Length" **[attested: Adlerfeld, Genuine History 1742, I p. 32;
  adlerfeld-1742-genuine.txt l. 4442-4447]**; 7 km, rampart 2.5 m high
  **[modern: sv Wikipedia, after Laidre 1996 pp. 106-107]**; Vepsküla to Joala
  **[modern: et Wikipedia "Narva lahing 1700"; wpet-Narva_lahing_1700.wikitext
  l. 56]**. In 1704 the Russians dug again "at Yippekbyla, Goldenhoff, and the
  Road leading to Joala, which are almost the same Places where they had
  carried on their Intrenchments at the last Siege" **[attested: Adlerfeld,
  Genuine History 1742, 1704; l. 27737-27743]**. Vepsküla: 59.415,28.1431
  **[modern: et Wikipedia "Vepsküla"]**; Joala: the village along the river
  road at the falls (1911 plan, fitted 28.2004,59.3646: today the Kreenholm
  mill quarter).
- **Works**: "обнесенъ высокимъ валомъ съ брустверомъ, окруженъ глубокимъ
  рвомъ и огражденъ рогатками съ палисадомъ; на возвышении въ центрѣ линии
  устроена крѣпостца, съ 16 орудиями" (a high rampart with a breastwork, a
  deep ditch, chevaux-de-frise and a palisade; on a height in the centre of
  the line a small fort with 16 guns) **[modern: Ustrialov 1863, IV.1 p. 45;
  l. 3146-3150]**; "a Bulwark, armed with a Chevaux de Frise, with deep
  Ditches, flank'd on the Outside with some Works, and on the Inside with
  several Batteries ... with a strong Line of Countervallation"
  **[attested: Adlerfeld, I p. 32]**. The gap between the two lines: 600
  sazhen on the right flank, 120 in the centre, 41–50 on the left
  **[modern: ru Wikipedia "Битва при Нарве", after Bespalov 1998 pp. 41-42;
  wpru-Bitva_pri_Narve.wikitext l. 125]**.
- **Trace (fitted from the 1911 plan; fair, ±250–500 m)**, north to south:
  river bank by the bridge 28.1605,59.4058 (6.8 m) → 28.1621,59.3950 (14.4 m,
  up the klint) → centre fort 28.1655,59.3856 (24.2 m; the "кріпостца на
  возвышении", at the north-east end of the Hermansberg ridge) → 28.1679,59.3803
  → 28.1714,59.3759 → 28.1728,59.3720 → 28.1797,59.3678 → 28.1857,59.3642 →
  28.1915,59.3622 → river above the falls 28.1972,59.3597. Length 5.8 km on
  the plan from the bridge to the falls; with the stretch north to Vepsküla
  (about 1.2 km more) 7 km, as the sources say. Distance from the town's
  middle: 2.1–2.3 km in the centre, 1.6–1.9 km in the south. The 1911 plan
  draws the line with redans and two redoubts in the southern half (fitted
  28.1728,59.3720 and 28.1857,59.3642).
- **Contravallation** (the inner line facing the town): from the river below
  the town round to the river at Joala, 0.3–1.2 km from the bastions (Welsch,
  Wolf, BnF manuscript; not fitted). **guess**.
- **Siege attack**: approaches and batteries on the west and south-west of the
  town against Triumph and Kristervall by the castle, a false attack against
  Fama and Gloria (2.1); the 1911 and Wolf plans draw the batteries 200–500 m
  west and south-west of the bastions. **guess**.

### 2.5 The Russian camp, the wagon fort, the headquarters

- The camp was between the two lines: Trubetskoy's division in the centre
  (ru Wikipedia puts it "на горе Германсберг", on Hermansberg, which the
  Swedish and Russian 19th-century accounts give to the Swedes: see 2.6);
  Golovin on the right, Weide and then Sheremetev's cavalry on the left by the
  river **[modern: ru Wikipedia l. 127; Ustrialov p. 18]**. The 1911 plan
  labels a quarter, as far as the halftone can be read Trubetskoy's, at 28.1733,59.3800 (fitted) and the Duke de
  Croÿ's at Vepsküla, 28.1450,59.4145.
- **Wagon fort**: after the bridge broke, the Russian right "found some Houses
  and Barracks, behind which they took Shelter, and barricadoed themselves
  with their Waggons" **[attested: Adlerfeld, I p. 35]**; the Preobrazhensky
  and Semyonovsky "оградивъ себя рогатками ... стояли на берегу рѣки"
  (fenced with chevaux-de-frise, stood on the river bank) **[modern:
  Ustrialov p. 47; l. 3283-3285]**. On the BnF manuscript plan (K) and the
  Wolf plan the wagons stand between the line and the river by the bridge. On
  the ground: the lowland at the foot of the klint round 28.163–28.172,
  59.400–59.406, 5–8 m, where the 1900 guards monument stands. **fair**.
- **Peter's headquarters** on Kamperholm (2.3); the artillery park (G on the
  BnF plan) behind the right of the line. **guess**.

### 2.6 Hermansberg and the Swedish deployment

- The Swedes "въ 11 часовъ появились изъ лѣса, на возвышении Германсбергъ,
  предъ Русскимъ лагеремъ" (at 11 o'clock came out of the wood onto the height
  of Hermansberg before the Russian camp), with the note "Этотъ лѣсъ теперь не
  существуетъ" (this wood no longer exists) **[modern: Ustrialov p. 45 and
  n. 15; l. 3131-3133, 3169]**; "after it had come out of the Wood of Lagena,
  drawn up in Order of Battle" **[attested: Adlerfeld, I pp. 35-36, after de
  Croÿ to Guiscard]**; Hermansberget "cirka 1 kilometer från den ryska
  befästningsvallen" **[modern: sv Wikipedia l. 80, after Laidre]**; Major
  Appelman put a battery of 17 guns "на высотѣ Германсбергѣ" (on the height
  of Hermansberg) **[modern: Buturlin 1820, I.1 p. 49; buturlin-1820-1-1.txt
  l. 12056-12059]**. The Wolf plan (1700s) draws "Hermansberg" as a long hill
  at right angles to the line whose east end touches the line at its central
  fort; Welsch draws an oval "Hermans berg" west of the line.
- **On the ground**: the only such ridge west of the lines is the one in 1
  ("The ground in figures"): 28.11,59.374 → 28.155,59.389, crest 31–32 m, its
  north-east end 300–900 m from the fitted central fort. The 1936 Swedish lion
  stood "på platsen för slagfältet väster om staden" at 59°23′07″ N 28°08′59″ E
  = **28.1497,59.3853**, 32.4 m, on this ridge **[modern: sv Wikipedia
  "Svenska lejonet i Narva"; topo-wp-sv-Narva_lion.wikitext]**; a stone heap
  by the E20 is left (OSM memorial node 6869920674, "Narva", at
  28.1491,59.3864, 120 m away, is probably it). The Tallinn road (OSM ways
  44674564, 43172770) runs along the crest: the road of 1700 too (2.7).
  Hermansberg = this ridge: **fair**; the Swedish line of battle along its
  crest and east slope, about 28.13–28.155, 59.377–59.389: **guess**.
- Ru Wikipedia's "Trubetskoy on Hermansberg" probably means the end of the
  ridge inside the line (the central fort): the ridge reaches the line.

### 2.7 Roads

- **The Reval road** from Wesenberg (Rakvere) via Lagena (Laagna, about 15 km
  west: "a League and a Half from Narva" **[attested: Adlerfeld, I p. 32]**),
  "le grand chemin de Reval" (H on the BnF plan), entering the lines at the
  central fort: today's Tallinna mnt / E20 along the Hermansberg crest (OSM
  ways 44674564, 43172770, 28054499 and on to the town). **fair** on the
  ridge, **guess** further west.
- **The road to Joala** along the left bank (Adlerfeld 1704, above): Joala
  tänav and Vana-Joala tee (layer `old-road`). **fair**.
- **North along the river** to Vepsküla and the bridge: Jõesuu road (old-road
  layer). **guess**.
- East of the river: the Yamburg road from Ivangorod (Кингисеппское шоссе),
  the Russians' supply road. **fair**.

### 2.8 Villages, manors, streams, woods, marsh

- Today's places as points are in `osm-features.geojson` (layer `place`).
  Those of 1700 in or by the frame: **Vepsküla** (above), **Joala** (above),
  **Soldina** (Soldino, 28.0751,59.3701 hamlet; 28.1598,59.3779 quarter),
  **Olgina** (28.1279,59.3945), **Siivertsi** (quarter 28.1563,59.4052),
  **Peeterristi** (28.0643,59.4001), **Kudruküla** (28.0537,59.4250, at the
  edge), **Dolgaja Niva** on the right bank above the falls (28.2126,59.3435;
  drowned partly by the reservoir **[modern: et Wikipedia "Narva
  veehoidla"]**), **Popovka** (28.2062,59.3893) and **Zarechye** east of
  Ivangorod. Laagna (Lagena) is outside the frame. The 1911 plan's
  "Ратсгофъ" (Rathshof) falls on the right bank at 28.2193,59.3738 (fitted);
  Adlerfeld's right wing was "to enter on the Side of Ratshoff" and
  sv Wikipedia calls Rathshof the largest redoubt: unresolved (Uncertainties).
- **Streams**: no named stream crosses the battlefield today; the Tõrvajõgi
  runs in the north-west of the frame (OSM ways 326901309 etc.), outside the
  fighting. The BnF plan draws two winding brooks or wet hollows from the
  plateau to the river near the bridge, crossing the right of the lines: on
  the ground the klint gullies at 28.15–28.16, 59.395–59.40 (a short OSM
  stream at 28.160,59.395). The Mustajõgi joins the Narva in today's
  reservoir, south of the frame. **guess**.
- **Marsh**: Charles XII "passed by a Morass he sunk in ... he left his Sword
  and one Boot behind" behind the Russian right in the evening
  **[attested: Adlerfeld, I p. 35]**: the wet lowland below the klint
  north-west of the town (5–10 m). **fair** as to the kind of ground.
- **Woods**: the wood the Swedes came out of west of Hermansberg (above),
  gone by 1863. The 1911 plan draws woods on the plateau west of the lines and
  south of Hermansberg, round the bridge and Vepsküla, and scattered on the
  lowland; Wolf and Welsch draw trees all over the plateau south of the town.
  **guess** for any outline.

### 2.9 Monuments (control points)

- **Siivertsi monument**, 1900, to the Preobrazhensky and Semyonovsky guards,
  inscription "ГЕРОЯМЪ ПРЕДКАМЪ ПАВШИМЪ ВЪ БОЮ 19 НО. 1700 ...": OSM node
  1089229639, **28.1693,59.4052**, 8 m; opened 2 December (19 November
  Julian) 1900 by the river in front of the Siivertsi-Peetri cemetery; damaged
  1944, restored 1956 **[modern: et Wikipedia "Siivertsi monument",
  "Narva lahing 1700"]**. **sure**.
- **Swedish lion**, the second statue (2000), by the river below the castle:
  OSM node 1089229568, 28.2006,59.3729, "SVECIA MEMOR MDCC". The first (1936)
  stood on the battlefield at 28.1497,59.3853 (2.6). **sure**.
- Monument to the Russian soldiers of the Great Northern War (the 1704 siege),
  OSM node 1092045427 (28.2055,59.3816); plaque to those who fell storming
  Ivangorod in 1704, node 14064750453. Not of 1700.

## 3. Period plans

In `downloads/maps/` (Wikimedia Commons, public domain; `fetch.d/topography.sh`):

| File | Plan | North | Use |
|---|---|---|---|
| `ves-1911.jpg` (3709 px) | "План осады Нарвы въ 1700 году", plate to "Нарва" in Sytin's Военная энциклопедия (1911-15): the works of 1700 on a 19th-century topographic base (hachures, woods, roads) | left | **fitted** (below) |
| `fr-1700.jpg` (3840 of 7278 px) | "Plan du siège de Narva et de la défaitte de l'Armée Moscovite par le Roy de Suède le 20 de Novembre 1700 vieux style", manuscript, about 1:20 000, BnF btv1b8493736h: both lines, regiments' names along the line, the Swedish columns, E "l'Isle ou le Czar s'etoit logé", F "Pont de communication qui se rompit sous la multitude des fuyards", G artillery park, H the Reval road, I/K where Weide and the generals surrendered, Q Sheremetev's cavalry | left | the best contemporary plan; not fitted (few points still on the ground) |
| `welsch-1700.jpg` (3840 of 8350 px) | I. L. Welsch, "Plan de la ville de Narva et du château d'Ivanogrod ... le 20-30 nov. 1700", BnF btv1b8441861x: quarters of the Tsar (A, on Camperholm), de Croÿ, Trubetskoy, Dolgorukov, Weide; "Hermans berg"; the Swedish order of battle by regiment; a profile of the rampart and ditch; scale of 800 toises | left | the rampart's profile; not fitted |
| `wolf-1700.jpg` | Zacharias Wolf, "Entsatz der Stadt Narva und der Moscowiter grosse Niederlage den 20.21. des Novembermonats 1700", engraved by C. Fritzsch: Hermansberg as a long hill, the batteries, "Das Russische Lager im Durchschnitt" | left | Hermansberg's shape |
| `mortier-1702.jpg` | French engraved plan (Mortier, 1702-03) of the lines and the two Swedish columns | left | — |
| `ivanov-1883.jpg` | Russian chromolithograph of 1883 | — | — |

Not fetched: the Krigsarkivet originals, the plan in *Karl XII på slagfältet*
(1918), Ustrialov's plan No. 3 (in the djvu, image only), Adlerfeld's plan.

### The fit of the 1911 plan (`fits/ves-1911.json`)

Six control points: the castle, Ivangorod, the middle of the bastioned town,
Väikesaar, Kamperholm (OSM way 45478269), the Vepsküla label. `node
research/fit.mjs ves-1911`:

| order | RMS on the points | leave-one-out RMS |
|---|---|---|
| similarity | 267 m | 394 m |
| affine | 207 m | 409 m |
| thin-plate spline | 0 | 381 m (best) |

Leave-one-out by point (spline): castle 150 m, Ivangorod 230, town 173,
Väikesaar 589, Kamperholm 445, Vepsküla 467. The plan is a coarse halftone
(points worth 40–80 m) and its fortress and river are drawn freely; the fit is
worth about **±250 m round the town and ±400–600 m at the ends of the line**.
Checks that are not control points: the bridge's left-bank end falls 100 m
from the 1900 guards monument; the line's south end falls at the river 300 m
below the falls (Joala); the central fort falls at the north-east end of the
Hermansberg ridge; the trace's length (5.8 km + 1.2 km to Vepsküla) matches
"7 versts". `node research/fit.mjs ves-1911 px x,y` gives more points.

## 4. Modern works to leave out of the relief

OSM ids from `osm-features.geojson` (layer `modern`, `kind` given):

- **Narva reservoir and dam (1950–56)**: reservoir relation 1310009 (24–25 m
  water surface; full on 5 May 1956; drowned villages including Dolgaja Niva
  and the low islands); concrete overflow dam above Kreenholm, 206 m long,
  9 m high (ways 22897948, 1584796456); left-bank earth dam 1297 m long, 9 m
  high, and a 544 m guide dam below it; right-bank dam 367 m; the Narva
  hydroelectric station on the Ivangorod side (relation 14469353, dam relation
  14469354; units from 1955) and its derivation canal (way 22773943) that takes
  the water past the falls and the rapids (design head 23.5 m) **[modern: ru
  Wikipedia "Нарвская ГЭС", "Нарвское водохранилище"; et Wikipedia "Narva
  veehoidla"]**. Before: the river above the falls ran in its own bed at
  about 20–22 m, 100–300 m wide with islands (Kuningasaar and others now
  islets), between banks of 22–27 m; the low floodplain upstream of the frame
  was dry land.
- **The falls themselves** are dry most of the year now (water only at high
  flood) **[modern: et Wikipedia "Narva juga"]**; in 1700 they carried the
  whole river (about 400 m³/s on average).
- **Balti power station (1956–59) and its oil-shale ash fields**: landfill ways
  45456988 (618 ha) and 481190100 (512 ha), up to about 70 m high, in the
  south-west of the frame; plant way 34682060 (96 ha), ways 1341853017,
  1098340256; outflow canals 221443687, 221443688, 23251201, 228066803/4;
  Kulgu canal 221441945, 853257036 (relation 11694748).
- **Kreenholm manufactory** (1857–2010) on Kreenholm and the left bank by the
  falls (Joala tänav; industrial ways round 28.19–28.20, 59.36–59.365 and the
  Kreenholm stadium 230751296): levelled and built over.
- **Railways**: the Tallinn–St Petersburg line (1870) across the plateau and
  the bridge (rail ways 42414052, 42414053, 42413112 and others, 99 rail, 15
  disused, 4 abandoned ways), with cuttings and embankments.
- **Embankments** (22 ways, longest 48683587 by the falls, 1266432979 on
  Hermansberg 196 m, 1545959894, 1546231223/4 on the Ivangorod side).
- **Main roads**: Tallinna mnt / E20 (on the Hermansberg crest), the
  Friendship bridge and its ramps (446793753), the Kingisepp road.
- **Built-up land**: 170 residential, 61 industrial, 58 commercial, 53 garage
  areas; the sewage works on the lowland by the Russian right (way 115787896,
  31 ha); the quarry "Байковские ямы" on the right bank (relation 10631758,
  32 ha). Today's Narva covers almost the whole battlefield: the lidar shows
  street grids and levelled plots on the plateau between Hermansberg and the
  town; nothing of the 1700 lines is visible in it.

## 5. Ground cover in 1700, the weather and the river

- **Weather on the day**: "the Weather, which had continued hitherto serene,
  was all of a sudden over-cast with a thick Cloud, which discharged itself in
  a Storm of Hail and Snow full in the Face of the Enemy" at two in the
  afternoon **[attested: Adlerfeld, Genuine History 1742, I p. 33]**; the
  attack under a heavy snowfall, visibility "не более 20 шагов" (no more than
  20 paces) **[modern: ru Wikipedia l. 140]**; darkness ended the fighting.
- **Before the battle**: cold November rain soaked the marching Swedes and at
  night turned to snow ("Öösel läks vihm üle lumeks") **[modern: et Wikipedia
  "Narva lahing 1700" l. 50]**; heavy rain turned the ground to mud on the two
  days' march from Pühajõgi **[modern: sv Wikipedia l. 74]**. "very hazy
  Weather" (1704, not 1700). So: wet, half-frozen ground with a thin or patchy
  snow cover at most before the storm, and fresh snow during and after the
  attack. **estimate**.
- **The river was open**: Sheremetev "кинулся съ своею конницею вплавь чрезъ
  Нарову близъ пороговъ и успѣлъ переплыть, потерявъ однакожъ болѣе 1.000
  человѣкъ въ волнахъ" (threw himself with his cavalry into the Narova near
  the rapids and swam across, losing over 1,000 men in the waves)
  **[modern: Ustrialov p. 46; l. 3241-3243]**; the floating bridge broke and
  "many perished in the Water" (Adlerfeld, above). No source speaks of ice; a
  river of 400 m³/s with falls and 3 km of rapids does not freeze in late
  November. Ice along the banks below the town: possible, not attested.
- **Ground cover**: the country had been laid waste and the villages burnt
  **[modern: sv Wikipedia l. 70, after Grimberg and Laidre]**; ten weeks of
  siege had stripped the ground round the camp of wood and fodder. Draw: open
  ground (fields, fallow and trodden pasture under wet snow) on the plateau
  between the lines and the town and on Hermansberg; woods west and south-west
  of Hermansberg (the wood the Swedes came out of; Ustrialov n. 15) and patches
  on the 1911 plan; wet meadow and marsh on the lowland below the klint (the
  King's morass). **estimate** for every outline.

## 6. Proposals

### The view

- `view.center: [28.175, 59.384]`, `size_km: [6.2, 7.2]`: the town and
  Ivangorod, the whole line from the bridge and Vepsküla to Joala and the
  falls, Hermansberg and the Swedish formation, Kamperholm. With `margin:
  [0.25, 0.2]` the relief's box (9.3 × 10.1 km) lies inside the grid's frame.

### Relief

- `elevation: { grid: research/downloads/topo-dtm, source: "Estonian lidar DTM-1 (Maa- ja Ruumiamet, 5 m) on the west bank and the river; GEDTM30 v1.2 (Ho, Hengl et al. 2025, CC BY 4.0) on the east bank (research/dem.mjs)" }`.
- `base_smoothing_m: 40`: keeps the klint (a 15–20 m drop over 300–600 m),
  the canyon below the falls and the Hermansberg ridge (2–4 m over 400–800 m),
  and wipes out buildings, streets and the small cuts that the lidar shows.
- `contour_interval_m: 2.5` (relief 0–37 m; the ridge needs 2.5 m to show),
  `exaggeration: 2`, `resolution_m: 10`.
- `exclude`: the ash fields (45456988, 481190100), the power station (34682060,
  1341853017, 1098340256), the canals (22773943, 221441945, 853257036,
  221443687, 221443688), the HPP and dams (14469353, 14469354, 22897948,
  1584796456), the reservoir (1310009), the sewage works (115787896), the
  quarry (10631758), the railway embankments and cuttings, embankment
  1266432979 on Hermansberg, the Kreenholm mill site.
- `landforms`: the **river above the falls** as a valley along today's border
  line from the dam south to the frame's edge, depth about 4 m below the 25 m
  that the filled-in reservoir would get, width 150–250 m (estimate, from the
  old bed at 19.7–21.5 m); nothing else is needed: Hermansberg, the klint and
  the canyon are in the grid.

### Ground cover areas

- default: open ground under wet snow (stubble, fallow, trodden pasture),
  firm enough for foot, soft for guns (estimate).
- areas: wood west and south-west of Hermansberg (west of about 28.125, south
  of the ridge), woods round Vepsküla and the bridge (1911 plan), wet meadow
  and marsh on the lowland below the klint north-west of the town; all
  estimates.

### Features for `battle.yaml`

- `river` / `water`: today's river below the falls (OSM relation 227894),
  with Kreenholm and the falls; above the falls the 1700 river (estimate, 2.3).
- `fortress`: the bastion trace (OSM ways in 2.1, Fama added), Hermann castle,
  Ivangorod.
- `earthwork` lines: the circumvallation (2.4 trace) and the contravallation
  (estimate), drawn as rampart with ditch outside; the central fort as a
  small square on the ridge end.
- `bridge`: Kamperholm bridge 28.1697,59.4040 → 28.167,59.408 (gone after
  about 16:00 when it broke; repaired the next day).
- `island`: Kamperholm (the bar, 2.3), Kreenholm.
- `hill`: Hermansberg, label at 28.140,59.384.
- `camp`, `wagon fort`: 2.5. `road`: 2.7. `village`: Vepsküla, Joala.
- `monument` markers (optional, as today's control points): Siivertsi
  monument, the 1936 lion's site.

## Estimates (every figure here that is not a measurement)

- The water level above the falls in 1700 (21–22 m) and the valley landform's
  depth and width: from the old bed's heights, not a source.
- The +0.63 m offset GEDTM30 → EH2000 and the seam feathering: statistical.
- Every 1700 position from the 1911 fit (the line's trace, the bridge,
  Kamperholm, the central fort, the quarters): ±250–600 m (section 3).
- Hermansberg = the ridge 28.11–28.155: inferred from the plans' shape, the
  1936 lion's site and the relief; the Swedish formation on it: estimate.
- The batteries east of Ivangorod at the 37 m hill: from Ustrialov's 550
  sazhen and the plans' "Capel".
- Ground cover, snow cover and the outlines of woods and marsh: estimates
  from the plans and the weather sources.
- 7 versts = 7.47 km; 550 sazhen = 1.17 km (1 sazhen = 2.134 m).

## Uncertainties, in short

- **Hermansberg on which side?** Ustrialov, Buturlin, Adlerfeld (through
  Laidre) and sv Wikipedia put the Swedes on it; ru Wikipedia puts
  Trubetskoy's division "на горе Германсберг". The ridge reaches the line, so
  both may be right: Swedes on its crest west of the line, the Russian central
  fort on its end.
- **Rathshof**: on the 1911 plan a place on the right bank; in sv Wikipedia
  the largest redoubt, taken by Stenbock; in Adlerfeld the side where the
  Swedish right wing went in. Left open; ask the chronology note.
- **Kamperholm's 1700 outline**: the island has silted into the right bank;
  the lidar shows the old channel but not the 1700 width of either channel.
- **The contravallation and siege works**: not fitted; only the plans'
  sketches.
- **Fit quality**: ±400 m leave-one-out; the BnF manuscript should be fitted
  too if the line needs better than that.
- **The lidar licence wording** (Cloudflare blocked the page).
- **GEDTM30 on the east bank** is noisy in Ivangorod's streets and woods
  (±3 m); smoothing 40 m will leave some texture there.

## What could not be fetched

- The Maa- ja Ruumiamet geoportal pages (download service description and
  licence text): Cloudflare challenge. The WCS worked.
- No open lidar or national DEM for the Russian bank.
- Wikipedia articles that do not exist: et "Rootsi lõvi (Narva)", "Kamperholmi
  saar"; ru "Кампергольм", "Нарвский водопад", "Осада Нарвы (1700)"; sv
  "Kamperholm" (dropped from the fetch list). Wikipedia answered 429 twice
  (other agents were fetching at the same time); a re-run got the rest.
- *Karl XII på slagfältet* (1918) and its plans, Krigsarkivet's originals,
  Ustrialov's and Adlerfeld's plans as images: not searched for in full text
  in this pass; Hansen's *Geschichte der Stadt Narva* (1858, in downloads from
  another agent) is Fraktur OCR too garbled to read the bastion history from.
