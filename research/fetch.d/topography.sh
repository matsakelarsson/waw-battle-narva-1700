#!/bin/sh
# --- Topography (notes/topography.md): the ground of 30 November 1700
# Gregorian (19 November Julian, 20 November Swedish) round Narva: the town and
# its bastions, Ivangorod, the river Narva from Kamperholm to above the Joala
# falls, the Russian lines from Vepsküla to Joala, Hermansberg, the road in from
# Lagena, the villages, woods and marshes.
# Period plans (Wikimedia Commons), OpenStreetMap extracts from Overpass
# (queries/osm-*.overpassql), Wikipedia articles on the places and monuments
# (et, ru, sv, en), the elevation tile GLO-30 N59 E028 into .terrain-cache/,
# and the joined lidar + GEDTM30 grid (dem.mjs fetch-dtm: 35 WCS tiles from
# the Estonian Land and Spatial Development Board and a few seconds of range
# requests to GEDTM30).
# Skips files already present unless REFETCH=1; stops on the first failure.
set -e
cd "$(dirname "$0")/.."
mkdir -p downloads downloads/maps
UA="battle-map-research/1.0"
topo_src() { # topo_src <file> <url>
  if [ -s "downloads/$1" ] && [ -z "$REFETCH" ]; then return 0; fi
  curl -fsSL --retry 3 --retry-delay 20 -A "$UA" -o "downloads/$1" "$2" || { echo "fetch failed: $2" >&2; exit 1; }
  [ -s "downloads/$1" ] || { echo "fetch gave nothing: $2" >&2; exit 1; }
  echo "downloads/$1"
}
# A Wikipedia article's wikitext (redirects followed), as topo-wp-<lang>-<file>.wikitext.
topo_wp() { # topo_wp <lang> <file> <title>
  f="downloads/topo-wp-$1-$2.wikitext"
  if [ -s "$f" ] && [ -z "$REFETCH" ]; then return 0; fi
  sleep 3   # Wikipedia answers 429 to quick runs of requests
  curl -fsSG --retry 4 --retry-delay 60 -A "$UA" "https://$1.wikipedia.org/w/api.php" \
    --data-urlencode action=query --data-urlencode prop=revisions --data-urlencode rvprop=content \
    --data-urlencode rvslots=main --data-urlencode redirects=1 --data-urlencode format=json \
    --data-urlencode formatversion=2 --data-urlencode "titles=$3" -o "$f.json" || { echo "fetch failed: $1 $3" >&2; exit 1; }
  python3 -I -c '
import json, sys
p = json.load(open(sys.argv[1]))["query"]["pages"][0]
if "revisions" not in p: print("no such article (skipped): " + p["title"], file=sys.stderr); sys.exit(3)
open(sys.argv[2], "w").write(p["revisions"][0]["slots"]["main"]["content"])' "$f.json" "$f" && echo "$f" || [ $? -eq 3 ] || exit 1
  rm -f "$f.json"
}
# An Overpass query from queries/ into downloads/ (same name, .json).
topo_osm() { # topo_osm <name>
  if [ -s "downloads/$1.json" ] && [ -z "$REFETCH" ]; then return 0; fi
  curl -fsS --retry 3 --retry-delay 30 -m 300 -A "$UA" --data-urlencode "data@queries/$1.overpassql" \
    https://overpass-api.de/api/interpreter -o "downloads/$1.json" || { echo "fetch failed: overpass $1" >&2; exit 1; }
  head -c 200 "downloads/$1.json" | grep -q '"elements"' || { echo "overpass gave no data: $1" >&2; rm -f "downloads/$1.json"; exit 1; }
  echo "downloads/$1.json"
}

# Period plans from Wikimedia Commons (public domain), into downloads/maps/,
# scaled by Special:FilePath to the width given (fits/*.json name the image).
#  fr-1700        "Plan du siège de Narva et de la défaitte de l'Armée Moscovite
#                 par le Roy de Suède le 20 de Novembre 1700 vieux style", about
#                 1:20 000, manuscript, BnF (Gallica btv1b8493736h), 7278 px
#  welsch-1700    I. L. Welsch, "Plan de la ville de Narva et du château
#                 d'Ivanogrod assiégés par le tsar ... le 20-30 nov. 1700", BnF
#                 (btv1b8441861x), 8350 px
#  ves-1911       plan of the siege of 1700 in Sytin's Военная энциклопедия
#                 (1911-15), article "Нарва", 3709 px
#  ivanov-1883    chromolithograph map of the battle, I. O. Ivanov, 1883
#  mortier-1702   French engraved plan of the lines and the Swedish columns
#                 (Pieter Mortier, 1702-03), the Commons "Battle of Narva 1700.jpg"
#  wolf-1700      "Narva Zacharias Wolf 1700.jpg"
topo_map() { # topo_map <file> <width> <Commons file name>
  sleep 3
  topo_src "maps/$1" "https://commons.wikimedia.org/wiki/Special:FilePath/$(python3 -I -c 'import sys, urllib.parse; print(urllib.parse.quote(sys.argv[1]))' "$3")?width=$2"
}
topo_map fr-1700.jpg 5000 "Plan du siège de Narva et de la défaitte de l'Armée Moscovite par le Roy de Suède le 20 de Novembre 1700 vieux style (1 - 20 000 env) - btv1b8493736h.jpg"
topo_map welsch-1700.jpg 5000 "Plan de la ville de Narva et du château d'Ivanogrod assiégés par le tsar... et délivrés par le roi de Suède Charles XII... le 20-30 nov. 1700 - Welsch - btv1b8441861x.jpg"
topo_map ves-1911.jpg 3709 "Карта-схема к статье «Нарва» (план осады Нарвы в 1700 году). Военная энциклопедия Сытина (Санкт-Петербург, 1911-1915).jpg"
topo_map ivanov-1883.jpg 1671 "Карта битвы под Нарвой в 1700г. Хромлит. Иванова, Изд.(p)1883г.jpg"
topo_map mortier-1702.jpg 3000 "Battle of Narva 1700.jpg"
topo_map wolf-1700.jpg 3000 "Narva Zacharias Wolf 1700.jpg"

# OpenStreetMap (ODbL) through Overpass; the queries are in queries/.
for q in osm-named osm-field osm-water osm-landcover osm-roads osm-modern; do topo_osm $q; done

# Elevation: the GLO-30 tile (into .terrain-cache/, where tools/terrain.mjs
# looks), and the joined grid downloads/topo-dtm.{json,bin} from the Estonian
# lidar DTM (tiles cached in downloads/maa-dtm/) and GEDTM30
# (downloads/topo-gedtm30.{json,bin}).
GLO=Copernicus_DSM_COG_10_N59_00_E028_00_DEM
if [ ! -s "../.terrain-cache/$GLO.tif" ] || [ -n "$REFETCH" ]; then
  mkdir -p ../.terrain-cache
  curl -fsSL --retry 3 -A "$UA" -o "../.terrain-cache/$GLO.tif" "https://copernicus-dem-30m.s3.amazonaws.com/$GLO/$GLO.tif" || { echo "fetch failed: $GLO" >&2; exit 1; }
  echo "../.terrain-cache/$GLO.tif"
fi
if [ ! -s downloads/topo-dtm.bin ] || [ -n "$REFETCH" ]; then node dem.mjs fetch-dtm; fi

# Wikipedia: the places, monuments and works in the frame (et, ru, sv, en). The
# main battle articles are fetched by fetch.d/chronology.sh (wp*-*.wikitext).
for spec in \
  "et|Narva_kindlus|Narva kindlus" \
  "et|Narva_bastionid|Narva bastionid" \
  "et|Siivertsi_monument|Siivertsi monument" \
  "et|Narva_juga|Narva juga" \
  "et|Kreenholm|Kreenholmi saar" \
  "et|Joala|Joala" \
  "et|Vepskula|Vepsküla" \
  "et|Narva_veehoidla|Narva veehoidla" \
  "et|Narva_jogi|Narva jõgi" \
  "et|Laagna|Laagna" \
  "et|Siivertsi|Siivertsi" \
  "et|Kulgu|Kulgu" \
  "et|Paemurru|Paemurru" \
  "et|Kreenholmi_manufaktuur|Kreenholmi Manufaktuur" \
  "et|Balti_elektrijaam|Balti Elektrijaam" \
  "ru|Narva_fortress|Нарвская крепость" \
  "ru|Ivangorod_fortress|Ивангородская крепость" \
  "ru|Narva_HPP|Нарвская ГЭС" \
  "ru|Narva_reservoir|Нарвское водохранилище" \
  "sv|Narva_lion|Svenska lejonet i Narva" \
  "en|Narva_Castle|Narva Castle" \
  "en|Narva_Reservoir|Narva Reservoir" \
  "en|Narva_Falls|Narva Falls" ; do
  lang=${spec%%|*}; rest=${spec#*|}; file=${rest%%|*}; title=${rest#*|}
  topo_wp "$lang" "$file" "$title"
done
