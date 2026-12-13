# Research for the Battle of Narva (1700)

`downloads/` is git-ignored. Rebuild it with:

```sh
sh tools/research/fetch.sh            # fetch what is missing
REFETCH=1 sh tools/research/fetch.sh  # fetch everything again
node research/dem.mjs fetch-dtm       # the lidar and GEDTM30 window, downloads/topo-dtm.{json,bin}
node research/osm-features.mjs > research/notes/osm-features.geojson
```

`tools/research/fetch.sh` runs each block in `fetch.d/*.sh` in turn. They send the
User-Agent `battle-map-research/1.0` and stop at the first failed request; the
header of each block lists what it fetches. Wikipedia answered 429 (too many
requests) during the runs of 13 December 2026; a new run skips what is
already there and fetches the rest.

## Notes

| File | What it holds |
|---|---|
| `notes/chronology.md` | The calendars (Julian, Swedish, Gregorian); the sources and how they are cited; the run-up (A1–A7, September – 29 November); the day and the night step by step (B1–B23, from the alarm to the generals taken into Narva); where the sources disagree (D1–D15). Every claim marked attested, modern or inferred, with the Swedish, German, French or Russian and a translation. |
| `notes/time-of-day.md` | What clock the sources keep, every clock time found, sun, twilight and moon at Narva on 30 November (sunrise 08:29, sunset 15:10 local mean time), the weather and the squall, and the clock the map uses (§ 6). |
| `notes/forces.md` | The texts and how far to trust them; numbers on each side; the Swedish order of battle by wing and the Russian regiments along the line; losses and trophies; the split into map units (§ 7) and the choices the map makes (§ 8). |
| `notes/people.md` | Each person to follow, Swedish and Russian: role, place, time and fate, and what is uncertain. |
| `notes/topography.md` | The elevation models compared (the lidar against GEDTM30 and GLO-30); the features with coordinates (the line, the fort, the bridge, Kamperholm, Hermansberg, the town and its castles, Joala and the falls); the period plans and their fit; the modern works to leave out of the relief (with OSM ids); the ground of 1700; the proposals; every estimate; what could not be fetched. |
| `notes/osm-features.geojson` | Today's places, churches, islands, streams, water, wetlands, ground cover, old roads, sites and modern works, each with its OSM id (`osm-features.mjs`). |

## Scripts

| File | What it does |
|---|---|
| `dem.mjs` | Samples today's ground from the window that `fetch-dtm` writes to `downloads/topo-dtm.{json,bin}`: the lidar DTM-1 (Maa- ja Ruumiamet's open WCS) on the west bank, GEDTM30 v1.2 on the east, matched at the seam. `at`, `top`, `low`, `line`, `compare`. Exports the frame and the metres per degree. |
| `osm-features.mjs` | Writes `notes/osm-features.geojson` from the OpenStreetMap answers (`queries/*.overpassql`). |
| `fit.mjs`, `fits/` | Fits a period plan's pixels to lon/lat on control points; `fits/ves-1911.json` is the plan in Sytin's Military Encyclopaedia, from which the line comes. The plans themselves are in `downloads/maps/`. |
| `geometry.mjs` | The ground and features: the Narva below the dam and its old bed above, Kamperholm, the wet lowland by the river, the Lagena, Vepsküla and southern woods, the camps, the line and the inner line, the central fort, redoubts and batteries, the floating bridge (broken at 14:45, mended in the night), the town, its bastions and the two castles, the villages and roads, and the modern works left out of the relief. Writes `downloads/wet.{json,bin}` (the river, with the bridge dry) for `units.mjs` and the track check, with `tools/research/grid.mjs`, whose raster it uses. |
| `units.mjs` | The units and people, built and printed with `tools/research/tracks.mjs`, in metres east and north of the central fort; times are on 30 November, or `nHH:MM` on 1 December; the clock is `time-of-day.md` § 6. The Russian regiments stand in bands along the line by distance from Vepsküla. |
| `battle.in.yaml` | `battle.yaml` is made, not written by hand: `battle.in.yaml` holds everything but the generated parts (`@@EXCLUDES@@`, `@@AREAS@@`, `@@FEATURES@@`, `@@UNITS@@`, `@@PEOPLE@@`), and `node tools/research/assemble.mjs` fills them in. Each moment's `t:` names the notes it is written from. |
| `check-allow.txt` | The findings of `npm run tracks` (`tools/check-tracks.mjs`) this battle means; the pre-commit hook and the Pages workflow fail on any other. It lists two things, both meant and kept in `check-allow.txt`: Croÿ's staff beside Stenbock's battalion as they give themselves up (16:00), and Sheremetev's horse swimming the Narva (14:40–14:56). |

## What could not be fetched

- The Maa- ja Ruumiamet geoportal pages (the download service and the
  licence text): a Cloudflare challenge. The WCS worked; the licence is
  the Board's open-data licence, credited "Maa- ja Ruumiamet", but its
  wording has not been read.
- No open lidar or national terrain model for the Russian bank; GEDTM30 is
  used there.
- *Karl XII på slagfältet* (1918), Laidre's *Segern vid Narva* (1996),
  Petrov's *Нарвская операция* (1872, memoirs.ru answered 403), Blumberg's
  defence and Fredholm von Essen (2024): not open online, used only through
  the citations in the Wikipedias and Velikanov.
- Some Wikipedia articles: refused with 429 (above); others do not exist
  (et "Kamperholmi saar", ru "Кампергольм", ru "Осада Нарвы (1700)").
