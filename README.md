# The Battle of Narva, 30 November 1700

The day, the night and the morning after: from the Swedish army coming out
of the wood before the Russian lines to the beaten army filing over the
river disarmed. Part of
[World at War](https://matsakelarsson.github.io/world-at-war/#/war/great-northern-war/1),
where it opens from the Great Northern War's step "Three enemies at once".

**Site:** https://matsakelarsson.github.io/waw-battle-narva-1700/
(`#/t/15:40/follow/charles` is the king in the ditch on the way to the wagon
fort).

- 55 units. Swedish: the right wing's eight battalions under Vellingk and
  Posse, Maidel's two columns and Stenbock's attack on the left, the horse of
  both wings and the reserve, the drabants, the two batteries and the Narva
  garrison. Russian: the twenty regiments (some merged) along the line of
  circumvallation from Vepsküla to Joala, the great battery, Sheremetev's
  levy horse, the troops in the siege works and before Ivangorod, and Croÿ's
  staff.
- 38 people to follow: Charles XII, Rehnskiöld, Vellingk, Posse,
  Wachtmeister, Maidel, Stenbock, Ribbing, Arvid Horn, Leijonhufvud, Axel
  Hård, Siöblad, Appelman, Sperling, Palmquist, Cederhielm and H. R. Horn;
  Croÿ, Hallart, Langen, Blumberg, Dolgorukov, Golovin, Buturlin, Alexander
  of Imereti, Weide, Trubetskoy, Sheremetev, Korret, Gordon, Krage and
  others.
- 21 moments: out of the wood, the Swedes on Hermansberg, the thin line, the
  fascines, two rockets and the squall, the break-in, the horse fleeing, the
  bridge breaking, the wagon fort, the king in the morass, Croÿ's surrender,
  dark, the parleys, Posse at the bridge, Weide's letter, the right wing over
  the bridge, Weide's surrender, the column past the king, and the generals
  taken into Narva.

Dates are Gregorian (30 November 1700 was 19 November by the Russian
calendar, 20 November by the Swedish). The clock is local mean time
(sunrise 08:29, sunset 15:10, civil dusk 16:02): the Swedes on Hermansberg at
eleven, two rockets and the squall at two, the break-in within a quarter of
an hour (`research/notes/time-of-day.md` § 6). Where the sources disagree
(where the wings broke in, how Sheremetev's horse got away, when Croÿ gave
himself up, whether the Russian right kept its colours) the text says so.

## Sources

- Swedish: the Guard's diary (Sperling), Visocki-Hochmuth, Posse's and
  Cederhielm's letters, Cronstedt, Wrede, and Adlerfeld's accounts of 1740
  and 1742
- Russian side: Hallart's diary, Peter's Journal, Ustrialov (1863) and
  Buturlin (1820), Velikanov, and Chirkin (2022)
- The plan of the siege in Sytin's Military Encyclopaedia (1911), Tacitus.nu
  and the Wikipedias (sv, ru, et, en)
- The Estonian lidar terrain model, GEDTM30 v1.2 and OpenStreetMap

What each source says, marked attested, modern or inferred, is in
`research/notes/`.

## The ground

The map runs about 7.4 km square, from Vepsküla and the Russian bridge to
Kamperholm in the north to Joala and the falls in the south, with
Hermansberg and the Lagena wood to the west and Narva and Ivangorod on
either side of the river to the east.

**Relief.** On the west bank and the river from the Estonian lidar terrain
model DTM-1 (Maa- ja Ruumiamet), averaged to 5 m; on the Russian bank from
GEDTM30 v1.2 (OpenLandMap, CC BY 4.0), matched at the seam. Smoothed over
40 m, contours every 2.5 m, the relief drawn at twice its height. The
reservoir and dams of 1955-56, the power station and its ash fields, the
railways, embankments, main road, quarries and ponds are left out and filled
in from the ground round them; above the dam the Narva is drawn as a 200 m
band along its old bed.

**The field.** The trace of the Russian line comes from the 1911 plan,
fitted to the castle, Ivangorod, the town, the islands and Vepsküla, to
within about 250 m near the town and 400-600 m at its ends. Kamperholm,
where Peter had his quarters and the floating bridge landed, has silted into
the right bank; it is drawn along the islets that are left.

**Estimates.** These are drawn by estimate, and each says so on the map: the
line and the inner line, the central fort and the redoubts, the camps, the
bridge, Kamperholm, the wet lowland by the river (land below 9 m), the
woods, the old roads, the town's outline, the batteries, and the units'
positions between the moments the sources tell.

How each was made: `research/README.md`.

## Working on it

`battle.yaml` is made by `node tools/research/assemble.mjs` from
`research/battle.in.yaml` and the scripts beside it; edit those, not
`battle.yaml`. Then `node tools/terrain.mjs` (when the relief changes) and
`npm run build`. `npm run tracks` lists what the build does not check
(findings the battle means are in `research/check-allow.txt`). The rest is in `BATTLES.md`.

## Licence

GPL-3.0, as World at War, with the attribution terms in NOTICE.md. The lidar terrain model is the Estonian Land and
Spatial Development Board's open data (attribution "Maa- ja Ruumiamet").
