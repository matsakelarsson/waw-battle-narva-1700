#!/bin/sh
# --- Forces and people (notes/forces.md, notes/people.md): Adlerfelt's
# Military History of Charles XII, English 1740, vol. 1 (the Narva campaign);
# Ustrialov, История царствования Петра Великого vol. 4 part 1 (the battle)
# and its volume of appendices (Hallart's diary, the Duke de Croÿ, the
# Russian lists); Peter's Journal (Журнал или поденная записка, part 1,
# 1770); Tacitus.nu's Narva pages (the General Staff's orders of battle and
# Swedish losses); Chirkin's article on the Swedish diaries (RUDN 2022);
# Wikipedia en/sv/ru/et/de on the battle and the people (plain text through
# the API, and wikitext for the references).
# File names shared with fetch.d/chronology.sh where both fetch the same text.
# Skips files already present unless REFETCH=1; stops on the first failure.
set -e
cd "$(dirname "$0")/.."
mkdir -p downloads
UA="battle-map-research/1.0"
src() { # src <file> <url>
  if [ -s "downloads/$1" ] && [ -z "$REFETCH" ]; then return 0; fi
  curl -fsSL --retry 5 --retry-delay 30 -A "$UA" -o "downloads/$1" "$2" || { echo "fetch failed: $2" >&2; exit 1; }
  [ -s "downloads/$1" ] || { echo "fetch gave nothing: $2" >&2; exit 1; }
  echo "downloads/$1"
  FETCHED=1
}
# HTML to plain text beside it (same name, .txt), for grep and quoting.
src_text() { # src_text <file.html>
  [ -s "downloads/${1%.html}.txt" ] && [ -z "$REFETCH" ] && return 0
  python3 -I -c '
import sys, html, re
raw = open(sys.argv[1], "rb").read()
try: t = raw.decode("utf-8")
except UnicodeDecodeError: t = raw.decode("cp1252", errors="replace")
t = re.sub(r"(?s)<(script|style).*?</\1>", "", t)
t = re.sub(r"<br\s*/?>|</p>|</div>|</h\d>|</li>|</tr>", "\n", t)
t = re.sub(r"</td>|</th>", " | ", t)
t = html.unescape(re.sub(r"<[^>]+>", "", t))
t = re.sub(r"[ \t]+", " ", t)
open(sys.argv[2], "w").write(re.sub(r"\n\s*\n+", "\n", t))' "downloads/$1" "downloads/${1%.html}.txt"
  echo "downloads/${1%.html}.txt"
}
ia() { # ia <file> <identifier>: an Internet Archive item's OCR text
  src "$1" "https://archive.org/download/$2/$2_djvu.txt"
}
wp() { # wp <lang> <file stem> <title, URL-encoded>: plain text and wikitext
  FETCHED=
  src "wp$1-$2.json" "https://$1.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext=1&format=json&formatversion=2&redirects=1&titles=$3"
  src "wp$1-$2.wikitext" "https://$1.wikipedia.org/w/index.php?title=$3&action=raw"
  [ -z "$FETCHED" ] || sleep 25 # Wikipedia limits the request rate
}

# Adlerfelt, The Military History of Charles XII (London 1740), vol. 1:
# the campaign of 1700 and the battle of Narva.
ia adlerfeld-1740-v1.txt bim_eighteenth-century_the-military-history-of-_adlerfeld-gustavus_1740_1
# Ustrialov, vol. 4 part 1: "Битва под Нарвою и начало побед" (1863), and
# its appendices (Приложения), with Hallart's and Croÿ's accounts and lists.
ia ustrialov-1863-4-1.txt istorijatsarstvovanijapetravelikogot491
ia ustrialov-1863-4-1-pril.txt istorijatsarstvovanijapetravelikogot454
# Журнал или Поденная записка Петра Великого, part 1 (St Petersburg 1770).
ia peter-journal-1770-1.txt zhurnalilipodennajazapiskablazhennyjaiv70

# Tacitus.nu (Örjan Martinsson), Great Northern War: Narva pages.
for p in narva narva-swedes narva-russians; do
  src "tacitus-$p.html" "https://www.tacitus.nu/gnw/battles/$p.htm"
  src_text "tacitus-$p.html"
done

# Chirkin, "Военные действия под Нарвой в 1700 г. по воспоминаниям шведских
# воинов", Вестник РУДН. История России 2022 (PDF).
src chirkin-2022-narva.pdf "https://journals.rudn.ru/russian-history/article/download/31793/21004"

# Velikanov's blog "Oderint Dum Probent" (rusmilhist.blogspot.com): the
# Swedish strength at Lagena and order of battle after the General Staff
# (Karl XII på slagfältet, which Velikanov translated, 2014), the Russian
# order of battle on de Fer's (1701) and Wolff's plans against the Russian
# lists, Korret's account of Weide's sector, the chronology of the campaign,
# the Russian artillery (Velikanov & Lobin 2012), the army after Narva, and
# the Russian generals of 1700-09. The post body goes to a .txt beside it.
blog_text() { # blog_text <file.html>
  [ -s "downloads/${1%.html}.txt" ] && [ -z "$REFETCH" ] && return 0
  python3 -I -c '
import sys, html, re
t = open(sys.argv[1], encoding="utf-8", errors="replace").read()
i = t.find("post-body entry-content"); j = t.find("post-footer", i)
s = t[i:j] if i >= 0 else t
s = re.sub(r"<br\s*/?>|</p>|</div>|</tr>|</li>", "\n", s)
s = re.sub(r"</td>|</th>", " | ", s)
s = html.unescape(re.sub(r"<[^>]+>", "", s))
s = re.sub(r"[ \t]+", " ", s)
open(sys.argv[2], "w").write(re.sub(r"\n\s*\n+", "\n", s))' "downloads/$1" "downloads/${1%.html}.txt"
  echo "downloads/${1%.html}.txt"
}
blog() { # blog <file stem> <path after the host>
  src "rusmilhist-$1.html" "https://rusmilhist.blogspot.com/$2"
  blog_text "rusmilhist-$1.html"
}
blog swedish-army-lagena 2010/11/swedish-army-at-lagena-on-1929-nov-of.html
blog swedish-bo-narva 2011/04/swedish-bo-in-battle-of-narva-192030.html
blog russian-bo-narva 2010/11/russian-bo-at-narva-on-1930-nov-1700-by.html
blog narva-weide-episode 2015/05/unknown-episode-of-narva-battle-on-2030.html
blog narva-chronology 2015/03/1700.html
blog narva-artillery 2014/09/1700.html
blog army-after-narva 2017/01/1700-1701.html
blog generals-1700-09 2016/02/1700-09.html
blog karl-xii-vol1 2014/03/xii-1.html

# Wikipedia: the battle (same files as fetch.d/chronology.sh).
wp en Battle_of_Narva_1700 "Battle_of_Narva_(1700)"
wp sv Slaget_vid_Narva "Slaget_vid_Narva"
wp ru Bitva_pri_Narve "%D0%91%D0%B8%D1%82%D0%B2%D0%B0_%D0%BF%D1%80%D0%B8_%D0%9D%D0%B0%D1%80%D0%B2%D0%B5"
wp et Narva_lahing_1700 "Narva_lahing_(1700)"

# Wikipedia: the people. Swedes on sv; the Russian side on ru and en.
for p in "Karl_XII" "Carl_Gustaf_Rehnski%C3%B6ld" "Otto_Vellingk" "Magnus_Stenbock" "Knut_Posse_(kungligt_r%C3%A5d)" "Georg_Johan_Maydell_den_%C3%A4ldre" "Johan_Ribbing" "Henning_Rudolf_Horn_af_Rantzien" "Arvid_Horn" "Blechardt_Wachtmeister" "Johan_Si%C3%B6blad" "Gustaf_Gabriel_Appelman" "Carl_Magnus_Posse" "Josias_Cederhielm" "Hugo_Johan_Hamilton_(1668%E2%80%931748)" "Carl_Gustaf_Roos" "Gideon_Fock" "Bernhard_Otto_Rehbinder" "Adolf_Magnus_Klingspor" "Magnus_Gabriel_von_Tiesenhausen"; do
  f=$(printf '%s' "$p" | python3 -I -c 'import sys,urllib.parse,re; print(re.sub(r"[^A-Za-z0-9_-]","",urllib.parse.unquote(sys.stdin.read()).encode("ascii","ignore").decode()))')
  wp sv "$f" "$p"
done
for p in "Charles_Eug%C3%A8ne_de_Cro%C3%BF" "Avtonom_Golovin" "Ivan_Trubetskoy" "Adam_Veyde" "Prince_Alexander_of_Imereti_(1674%E2%80%931711)" "Otto_Vellingk" "Arvid_Horn" "Magnus_Stenbock"; do
  f=$(printf '%s' "$p" | python3 -I -c 'import sys,urllib.parse,re; print(re.sub(r"[^A-Za-z0-9_-]","",urllib.parse.unquote(sys.stdin.read()).encode("ascii","ignore").decode()))')
  wp en "$f" "$p"
done
wp ru Croy "%D0%9A%D1%80%D1%83%D0%B0,_%D0%9A%D0%B0%D1%80%D0%BB-%D0%95%D0%B2%D0%B3%D0%B5%D0%BD%D0%B8%D0%B9" # Круа, Карл-Евгений
wp ru Allart "%D0%90%D0%BB%D0%BB%D0%B0%D1%80%D1%82,_%D0%9B%D1%8E%D0%B4%D0%B2%D0%B8%D0%B3_%D0%9D%D0%B8%D0%BA%D0%BE%D0%BB%D0%B0%D0%B9" # Алларт, Людвиг Николай
wp ru Buturlin_II "%D0%91%D1%83%D1%82%D1%83%D1%80%D0%BB%D0%B8%D0%BD,_%D0%98%D0%B2%D0%B0%D0%BD_%D0%98%D0%B2%D0%B0%D0%BD%D0%BE%D0%B2%D0%B8%D1%87" # Бутурлин, Иван Иванович
wp ru Golovin_AM "%D0%93%D0%BE%D0%BB%D0%BE%D0%B2%D0%B8%D0%BD,_%D0%90%D0%B2%D1%82%D0%BE%D0%BD%D0%BE%D0%BC_%D0%9C%D0%B8%D1%85%D0%B0%D0%B9%D0%BB%D0%BE%D0%B2%D0%B8%D1%87" # Головин, Автоном Михайлович
wp ru Trubetskoy_IYu "%D0%A2%D1%80%D1%83%D0%B1%D0%B5%D1%86%D0%BA%D0%BE%D0%B9,_%D0%98%D0%B2%D0%B0%D0%BD_%D0%AE%D1%80%D1%8C%D0%B5%D0%B2%D0%B8%D1%87_%D0%91%D0%BE%D0%BB%D1%8C%D1%88%D0%BE%D0%B9" # Трубецкой, Иван Юрьевич Большой
wp ru Veide "%D0%92%D0%B5%D0%B9%D0%B4%D0%B5,_%D0%90%D0%B4%D0%B0%D0%BC_%D0%90%D0%B4%D0%B0%D0%BC%D0%BE%D0%B2%D0%B8%D1%87" # Вейде, Адам Адамович
wp ru Sheremetev "%D0%A8%D0%B5%D1%80%D0%B5%D0%BC%D0%B5%D1%82%D0%B5%D0%B2,_%D0%91%D0%BE%D1%80%D0%B8%D1%81_%D0%9F%D0%B5%D1%82%D1%80%D0%BE%D0%B2%D0%B8%D1%87" # Шереметев, Борис Петрович
wp ru Aleksandr_Imeretinsky "%D0%90%D0%BB%D0%B5%D0%BA%D1%81%D0%B0%D0%BD%D0%B4%D1%80_%D0%90%D1%80%D1%87%D0%B8%D0%BB%D0%BE%D0%B2%D0%B8%D1%87_%D0%98%D0%BC%D0%B5%D1%80%D0%B5%D1%82%D0%B8%D0%BD%D1%81%D0%BA%D0%B8%D0%B9" # Александр Арчилович Имеретинский
wp ru Dolgorukov_YaF "%D0%94%D0%BE%D0%BB%D0%B3%D0%BE%D1%80%D1%83%D0%BA%D0%BE%D0%B2,_%D0%AF%D0%BA%D0%BE%D0%B2_%D0%A4%D1%91%D0%B4%D0%BE%D1%80%D0%BE%D0%B2%D0%B8%D1%87" # Долгоруков, Яков Фёдорович
wp ru Golovin_FA "%D0%93%D0%BE%D0%BB%D0%BE%D0%B2%D0%B8%D0%BD,_%D0%A4%D1%91%D0%B4%D0%BE%D1%80_%D0%90%D0%BB%D0%B5%D0%BA%D1%81%D0%B5%D0%B5%D0%B2%D0%B8%D1%87" # Головин, Фёдор Алексеевич
wp ru Gummert "%D0%93%D1%83%D0%BC%D0%BC%D0%B5%D1%80%D1%82" # Гуммерт
