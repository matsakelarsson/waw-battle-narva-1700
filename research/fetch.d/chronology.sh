#!/bin/sh
# --- The run-up, the day and the hour (notes/chronology.md,
# notes/time-of-day.md): Adlerfeld's Military History of Charles XII (English
# 1740, vol. 1, the campaign of 1700 and Narva; Ford's 1742 translation);
# Karolinska krigares dagböcker (Runeberg OCR: vol. 1 Posse, vol. 2
# Visocki-Hochmuth, vol. 3 Sperling and Siltmann, vol. 8
# Cederhielm's letters of 1700, vol. 9 Rehnskiöld's diary and Hallart's
# diary, vol. 12 Stenbock); Peter's Journal (Zhurnal ili podennaia zapiska,
# part 1, 1770); Ustrialov, Istoriia tsarstvovaniia Petra Velikago vol. 4
# part 1 (Narva, 1863) and its appendices; Buturlin, Voennaia istoriia
# pokhodov rossiian vol. 1 (1820); Narva i Poltava (1899); Hansen,
# Geschichte der Stadt Narva (1858); Chirkin on the Swedish memoirs (2022);
# C. M. Posse's letters (Historisk tidskrift 1882); Cronstedt's letter
# (HRSH 19); Hallart's diary (ed. Bienemann 1894); Wikipedia in English,
# Swedish, Russian and Estonian.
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
}
IA=https://archive.org/download
ia() { # ia <file> <identifier> [<text file name in the item>]: Internet Archive OCR
  src "$1" "$IA/$2/${3:-$2_djvu.txt}"
}

# Adlerfeld (the king's chamberlain; his journal begins in 1700), The
# Military History of Charles XII (London 1740), vol. 1: the landing at
# Pernau, the march and the battle of Narva.
ia adlerfeld-1740-v1.txt bim_eighteenth-century_the-military-history-of-_adlerfeld-gustavus_1740_1
# Peter's Journal (Zhurnal ili podennaia zapiska … Petra Velikago), part 1
# (St Petersburg 1770): 1698-1709, Narva under 1700.
ia peter-journal-1770-1.txt zhurnalilipodennajazapiskablazhennyjaiv70
# N. G. Ustrialov, Istoriia tsarstvovaniia Petra Velikago, vol. 4 part 1,
# "Bitva pod Narvoiu i nachalo pobed" (1863), and its appendices
# (Prilozheniia: Hallart's report, Peter's letters, the Russian lists).
# (The same files and names as fetch.d/forces.sh.)
ia ustrialov-1863-4-1.txt istorijatsarstvovanijapetravelikogot491
ia ustrialov-1863-4-1-pril.txt istorijatsarstvovanijapetravelikogot454
# D. P. Buturlin, Voennaia istoriia pokhodov rossiian v XVIII stoletii,
# part 1 vol. 1 (1820): the campaign of 1700.
ia buturlin-1820-1-1.txt xviii-1.1-1820 "%D0%91%D1%83%D1%82%D1%83%D1%80%D0%BB%D0%B8%D0%BD%20%D0%94%D0%BC%D0%B8%D1%82%D1%80%D0%B8%D0%B9%20%D0%92%D0%BE%D0%B5%D0%BD%D0%BD%D0%B0%D1%8F%20%D0%B8%D1%81%D1%82%D0%BE%D1%80%D0%B8%D1%8F%20%D0%BF%D0%BE%D1%85%D0%BE%D0%B4%D0%BE%D0%B2%20%D1%80%D0%BE%D1%81%D1%81%D0%B8%D1%8F%D0%BD%20%D0%B2%20XVIII%20%D1%81%D1%82%D0%BE%D0%BB%D0%B5%D1%82%D0%B8%D0%B8%201.1%20%281820%29_djvu.txt"
# Narva i Poltava (St Petersburg 1899), a popular jubilee account.
ia narva-i-poltava-1899.txt narvaipoltava81
# G. Hansen, Geschichte der Stadt Narva (Dorpat 1858).
ia hansen-1858-narva.txt bub_gb_P3hNAAAAcAAJ

# Karolinska krigares dagböcker (ed. Quennerstedt), Project Runeberg OCR text
# (one long file per volume): vol. 1 (1901) C. M. Posse's diary; vol. 2
# (1903) Visocki-Hochmuth's diary; vol. 3
# (1907) Sperling and Siltmann; vol. 8 (1913) Josias Cederhielm's letters of
# 1700-1701; vol. 9 (1913) Rehnskiöld's notes and diaries and Hallart's
# diary; vol. 12 (1918) Magnus Stenbock.
for v in 1 2 3 8 9 12; do
  src karolikrig-$v.txt "https://runeberg.org/download.pl?mode=ocrtext&work=karolikrig/$v"
done

# C. M. Posse's letters to his brother (Historisk tidskrift 1882) and
# Carl Cronstedt's letter of 6 Dec 1700 (Handlingar rörande Skandinaviens
# historia 19, 1834).
src ht-1882.txt "https://runeberg.org/download.pl?mode=ocrtext&work=ht/1882"
src hrsh-19.txt "https://runeberg.org/download.pl?mode=ocrtext&work=hrsh/19"

# Adlerfeld in Ford's translation, The Genuine History of Charles XII
# (London 1742): the same narrative as the 1740 volume, cleaner OCR.
ia adlerfeld-1742-genuine.txt bim_eighteenth-century_the-genuine-history-of-c_adlerfeld-gustavus_1742

# Das Tagebuch des Generals von Hallart über die Belagerung und Schlacht von
# Narva 1700, ed. F. Bienemann (Reval 1894), University of Tartu DSpace scan.
# Gregorian dates.
src hallart-1894-tagebuch.pdf "https://dspace.ut.ee/bitstreams/109c965c-929b-491a-87e1-c48b249e53b5/download"
if [ ! -s downloads/hallart-1894-tagebuch.txt ] || [ -n "$REFETCH" ]; then
  pdftotext -layout downloads/hallart-1894-tagebuch.pdf downloads/hallart-1894-tagebuch.txt
  echo downloads/hallart-1894-tagebuch.txt
fi

# Not fetched: A. Petrov, Narvskaia operatsiia (1872), Wayback copy of
# memoirs.ru (PetrovVS1872.htm) answered 429 on every try.

# S. A. Chirkin, "Voennye deistviia pod Narvoi v 1700 g. po vospominaniiam
# shvedskikh voinov", Vestnik RUDN. Istoriia Rossii 21 (2022) no. 3.
src chirkin-2022-narva.pdf "https://journals.rudn.ru/russian-history/article/download/31793/21004"
if [ ! -s downloads/chirkin-2022-narva.txt ] || [ -n "$REFETCH" ]; then
  pdftotext -layout downloads/chirkin-2022-narva.pdf downloads/chirkin-2022-narva.txt
  echo downloads/chirkin-2022-narva.txt
fi

# Wikipedia: plain text through the API, and the wikitext for the references.
wp() { # wp <lang> <file stem> <title, URL-encoded>
  src "wp$1-$2.json" "https://$1.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext=1&format=json&formatversion=2&redirects=1&titles=$3"
  sleep 3
  src "wp$1-$2.wikitext" "https://$1.wikipedia.org/w/index.php?title=$3&action=raw"
  sleep 3
}
wp en Battle_of_Narva_1700 "Battle_of_Narva_(1700)"
wp sv Slaget_vid_Narva "Slaget_vid_Narva"
wp ru Bitva_pri_Narve "%D0%91%D0%B8%D1%82%D0%B2%D0%B0_%D0%BF%D1%80%D0%B8_%D0%9D%D0%B0%D1%80%D0%B2%D0%B5"
wp et Narva_lahing_1700 "Narva_lahing_(1700)"
