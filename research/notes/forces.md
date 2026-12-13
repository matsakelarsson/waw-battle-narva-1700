# Forces: the battle of Narva, 19 November 1700 (Julian) = 20 November (Swedish) = 30 November (Gregorian)

Notes for `battle.yaml` (units, strengths, frontages, losses). Each claim is marked:

- **[attested: source, place]**: written by a participant or a contemporary (1700 to about 1740):
  Peter's Journal (*Журнал или поденная записка*, the "Гистория Свейской войны", printed 1770),
  the Russian lists of 1720–23 printed by Ustrialov, Sperling's diary (*Karolinska krigares
  dagböcker* III), Cederhielm's letters (*KKD* VIII), Adlerfelt's *Military History* (English 1740),
  Hallart and Gordon as Ustrialov quotes them.
- **[modern: who, work, place]**: a later study, including Wikipedia, Tacitus.nu and Velikanov's
  blog (which retell or translate the Swedish General Staff's *Karl XII på slagfältet*, 1918).
- **[inferred]**: my own reckoning from the figures cited beside it.

**Calendars.** Russian texts (the Journal, Ustrialov) use the Julian calendar: the battle "19 ноября".
Swedish texts (Sperling, Cederhielm, Adlerfelt, sv Wikipedia, the General Staff) use the Swedish
calendar: "20 November". The map, Tacitus's header, Velikanov's blog posts ("19/30 Nov") and en
Wikipedia's infobox use the Gregorian: 30 November. The capitulation was signed in the evening of
30 November (G) and the Russians crossed the river from 04:00 on 1 December (G) = 20 November (J)
= 21 November (Swedish). ru Wikipedia's Gregorian dates for the eve and the morning after
("29 ноября", "2 декабря") are each a day off from its own Julian dates and are not used. Hours
are as the sources give them (local sun time).

Files are in `research/downloads/`. Quotations are from the files named; the karolikrig, Journal and
Ustrialov files have no reliable page markers in the OCR, so they are cited by **line number** in the
file (with the printed page where the OCR shows it). The Journal OCR prints "Ъ" for word-final
hard signs and many misread letters ("ш" for "т"); quotations below are given with the letters meant.
Swedish, Russian, German and French quotations are followed by my translation.

## 1. Texts used, and how far to trust them

- **Peter's Journal** (`peter-journal-1770-1.txt`, fetched by `chronology.sh`; lines ~780–1420,
  printed pp. 14–28). Official, Julian dates, written in the 1720s from the Military College papers.
  Gives the camps of the divisions, the attack on the streltsy, Croÿ's surrender, the bridge, the two
  Guards regiments, the night talks, the list of prisoners and of colonels killed, the guns and the
  men who reached Novgorod. Says nothing of the Russian order of battle on the day.
- **Ustrialov**, *История царствования Петра Великого* IV/1 (1863; `ustrialov-1863-4-1.txt`, battle
  at lines ~2930–3720) and its appendices (`ustrialov-1863-4-1-pril.txt`): the Military College
  "ведомость" of 1720 by regiment (lines 29034–29210), the artillery lists of 1723, the 1703 list of
  officers lost, Carl Wrede's letter of 24 Nov. (Swedish) 1700 (in French, OCR garbled, lines
  11387–11560). Ustrialov uses Hallart's diary (in *Северный архив* 1822, which I could not fetch)
  and the Swedish printed relations. Good on documents, weak on the Swedish order of battle.
- **Sperling's diary**, *Karolinska krigares dagböcker* III (1907; `karolikrig-3.txt`, fetched by
  `chronology.sh`, lines 1752–2560). Lt Carl Henrik Sperling of the Guards, or perhaps Lt Carl
  Wrangel of the Drabants: the editor notes the Narva part matches Wrangel's "Eigenhändiger Bericht"
  printed with the German Adlerfelt (line 1769). Eyewitness; names the generals by wing, gives the
  two rockets, the Drabants in two squadrons, the wagenburg, the times of the night, and the **only
  contemporary Swedish list of killed and wounded by regiment** (lines 2171–2406), a Russian
  strength list (2407–2490) and the trophies handed to the arsenal (2492–2560).
- **Cederhielm's letters**, *KKD* VIII (1913; `karolikrig-8.txt`, lines ~7300–7360): secretary of the
  field chancery; took Hallart prisoner himself.
- **Adlerfelt**, *The Military History of Charles XII* (London 1740), vol. 1 (`adlerfeld-1740-v1.txt`,
  lines 5260–6260). Adlerfelt was not at the battle (Ustrialov line 676: "не бывший впрочем в бою").
  Gives the order of the attack battalion by battalion, but **the OCR of pp. 50–51 is broken**: the
  page was printed in two columns with marginal notes and the lines are jumbled and partly lost
  (lines 5436–5560). Usable only beside Velikanov's table (below), which it confirms.
- **Hansen**, *Geschichte der Stadt Narva* (Dorpat 1858; `hansen-1858-narva.txt`, fetched by
  `chronology.sh`, lines 8680–9080). Gives the Swedish army by regiment (from the Swedish muster) and
  the Russian army by commander with the strengths "ordered" (по наряду) of the 1720 list; the
  attack at Vepsküla; the wagenburg; times. Fraktur OCR, readable.
- **Velikanov's blog "Oderint Dum Probent"** (`rusmilhist-*.txt`, fetched by `forces.sh`). V. S.
  Velikanov translated *Karl XII på slagfältet* into Russian (*Походы Карла XII*, vol. 1, 2014;
  `rusmilhist-karl-xii-vol1.txt`) and works in the Russian archives (RGADA). His posts give: the
  Swedish muster at Lagena by regiment and commander (`rusmilhist-swedish-army-lagena.txt`); the
  **Swedish order of battle by field battalion, line, column and commander** after the General Staff
  and Zacharias Wolff's plan (`rusmilhist-swedish-bo-narva.txt`); the Russian order of battle on de
  Fer's plan (Paris 1701) and Wolff's against the Russian lists (`rusmilhist-russian-bo-narva.txt`);
  Major Korret's account of Weide's sector (`rusmilhist-narva-weide-episode.txt`); the artillery
  (Velikanov & Lobin 2012, `rusmilhist-narva-artillery.txt`); the army's state after Narva with the
  January 1701 musters (`rusmilhist-army-after-narva.txt`). The best modern source open to me.
- **Tacitus.nu** (Örjan Martinsson), *Battle of Narva* pages (`tacitus-narva*.txt`): the General
  Staff's strengths and orders of battle (Swedish and Russian), Laidre's garrison figures, the Swedish
  losses by regiment.
- **Chirkin**, "Военные действия под Нарвой в 1700 г. по воспоминаниям шведских воинов", *Вестник
  РУДН. История России* 21:3 (2022) (`chirkin-2022-narva.pdf`/`.txt`): Russian translations of
  Sperling, Cederhielm, Hochmuth (*KKD* II, not fetched) and Baron.
- **Wikipedia**: sv *Slaget vid Narva* (long, after Laidre, Grigorjev & Bespalov, Velikanov 2011),
  ru *Битва при Нарве*, en *Battle of Narva (1700)*, et *Narva lahing (1700)*; and biographies
  (`wp*-*.json`/`.wikitext`).
- **Not open to me**: *Karl XII på slagfältet* (1918) itself; Laidre, *Segern vid Narva* (1996);
  Velikanov's 2011 article on the Russian army's organisation (reenactor.ru PDF: the server cut off
  every download after 16 KB; the Wayback copy answered 429); Petrov, *Нарвская операция* (1872)
  (memoirs.ru 403); Hallart's diary and Blumberg's defence; Fredholm von Essen (2024).

## 2. Numbers on each side

### 2.1 The Swedish army

| Source | Total | Foot | Horse | Guns | Notes |
|---|---|---|---|---|---|
| Muster at Lagena 19 Nov. (Swedish), General Staff / Laidre | **10,537** | 5,889 (21 field bn, 64 coys) | 4,314 (47 coys/sq) | 37 guns, 334 gunners | [modern: Tacitus `narva-swedes`; Velikanov `swedish-army-lagena`; sv Wikipedia, Den svenska armén] |
| Hansen 1858 / Ustrialov (from the Swedish list) | 8,430 | 5,300 | 3,130 | 37 | "у Карла в Лагене, накануне битвы, было не более 8.430 человек с 37 пушками, в том числе пехоты 5.300, конницы 3.130" (Charles had at Lagena on the eve no more than 8,430 men with 37 guns, foot 5,300, horse 3,130) [modern: Ustrialov, line 2962; Hansen, lines 8686–8717] |
| Sperling | "5000 man till fots, och 3000 man dragoner till häst sampt 37 fältstycken" (5,000 foot, 3,000 horse and dragoons, 37 field guns), at Wesenberg | | | 37 | [attested: Sperling, line 1790]; in the attack "wid pass in alles [af] 7000 man" (about 7,000 in all) after detachments and stragglers [attested: Sperling, line 2150] |
| Adlerfelt | "but 5000 foot and 3000 horse, the greater part of which were sick" | | | | [attested: Adlerfelt 1740 I, p. 48, line 5376] |
| Sperling, morning after | "intet woro 3000" fit to stand to arms (not 3,000), the rest on posts or drunk | | | | [attested: Sperling, line 2116] |
| Russian Journal | "с войски, в 13000 состоящими, (а иные сказывали меньше)" (with troops of 13,000, others said fewer) | | | | [attested: Journal, line 1053] |

Hansen's (= Ustrialov's) list by unit: horse 130 Drabants, 500 Rehnskiöld's (Life) Dragoons, 200
Estonian adelsfana, 500 Berend Rehbinder's, 600 Ribbing's, 500 Hans Heinrich Rehbinder's, 250 with
Hans Heinrich Tiesenhausen, 300 with Carl Magnus Rehbinder, 150 Major de Molin's dragoons; foot 1,500
Guards, 500 Dalarna, 800 Västmanland, 450 Hälsinge, 600 Närke-Värmland, 750 under Col. Mellin,
250 Hastfer's battalion, 250 under Magnus Gabriel Tiesenhausen, 200 gunners [modern: Hansen,
lines 8686–8717; Ustrialov, lines 2988–3010].

The General Staff's muster by regiment (fit for service), with Velikanov's commanders and company
counts [modern: Velikanov `swedish-army-lagena`; Tacitus `narva-swedes`]:

| Regiment | Commander | Coys | Men | Field battalions at Narva |
|---|---|---|---|---|
| Livgardet till fot (Life Guard) | Maj. Gen. Knut Posse | 16 | 1,700 | 6 (4-4-2-2-2-2 coys) |
| Dalregementet | Col. Count Magnus Stenbock | 8 | 661 | 2 |
| Hälsinge | Col. Göran Johan von Knorring | 8 | 568 | 2 |
| Västmanland | Maj. Mattias Fredrik von Feilitzen | 8 | 556 | 3 (4-2-2 coys) |
| Närke-Värmland | Lt Col. Carl Gustaf Roos | 8 | 732 | 2 |
| Combined Finnish regiment (companies of the Riga garrison: Åbo, Björneborg, Tavastehus, Viborg, Savolax, Nyland) | Maj. Gen. Georg Johan Maidel | 8 | 933 | 4 (2 coys each) |
| Åbo, Björneborg & Nyland 3-männing foot ("Tiesenhausen's") | Col. Magnus Gabriel von Tiesenhausen | 4 | 360 | 1 |
| Tavastehus, Viborg & Nyslott 3-männing foot ("Lode's" in Tacitus) | Lt Col. Göran Jürgen Hastfehr | 4 | 379 | 1 |
| **Foot** | | **64** | **5,889** | **21** |
| Drabant Corps | Capt.-Lt Arvid Bernhard Horn | 2 | 158 | |
| Life Dragoons (Livdragonerna) | Lt Col. Hugo Johan Hamilton | 8 | 514 | |
| Åbo län cavalry | Col. Bernhard (Berend) Rehbinder | 7 | 750 | |
| Nyland cavalry | Lt Col. Adolf Magnus Klingspor | 9 | 650 | |
| Karelian cavalry | Col. Hans Henrik Rehbinder | 7 | 700 | |
| Karelian dragoon battalion | Maj. Niklas de Molin | 4 | 302 | |
| Åbo, Nyland & Viborg 3-männing horse | Col. Carl Magnus Rehbinder | 4 | 340 | |
| Estonian adelsfana | Lt Col. Reinhold von Liewen | 3 | 400 | |
| Estonian recruited cavalry | Col. Hans Henrik von Tiesenhausen | 3 | 500 | |
| **Horse** | | **47** | **4,314** | |
| Artillery | Gen. Feldzeugmeister Johan Siöblad | | 334 | 37 guns |
| **Total** | | | **10,537** | |

Hansen lists 600 for "Generalmajor Ribbing's regiment" where the General Staff has the Nyland
cavalry under Klingspor: Ribbing was colonel of the Nyland cavalry in name (sv Wikipedia, Johan
Ribbing: "generalmajor av finska kavalleriet") [modern: Hansen, line 8699; wpsv-Johan_Ribbing if
fetched]. Velikanov stresses that the 21 "battalions" were field formations, not regiments
[modern: Velikanov `swedish-army-lagena`].

**Settled on (for the map):** the General Staff's **10,537** (5,889 foot, 4,314 horse, 334 gunners
with 37 guns). It is the one figure built regiment by regiment and every modern account uses it. The
note should say that many were sick and that Sperling puts the attacking force at about 7,000
[inferred].

### 2.2 The Russian army: present at Narva, and in the lines on the day

| Source | Figure | What it counts |
|---|---|---|
| Ustrialov's reckoning of the orders | 63,590 ordered; "не более 40.000" (no more than 40,000) could have arrived | all four generalstva, the Field Marshal's regiment of court ranks, Novgorod troops, streltsy, 10,500 Cossacks [modern: Ustrialov, lines 574–648] |
| First draft of the *Гистория* (Ustrialov n. 14) | Golovin 14,520, Weide 11,161, Trubetskoy 9,880 = 28,738 dragoons, soldiers and streltsy, besides court ranks and irregular horse | [attested via Ustrialov, line 665] |
| Hansen 1858 | 28,767 regulars + 16,600 irregulars = 45,367 | strengths "ordered", before losses in the siege [modern: Hansen, lines 8740–8840] |
| Sperling's list | 38,900 | 13 corps sums, irregular horse included [attested: Sperling, line 2490] |
| Velikanov 2016 | 36–38,000 marched in August; **about 34–36,000 in the ranks on 30 November** | from the RGADA musters [modern: Velikanov `army-after-narva`] |
| sv Wikipedia | 23,950 foot and dragoons + ~6,000 horse + 321 gunners with 70 guns in the battle; 4,000 in the siege works with 125 guns; 2,000 sick: "omkring 30 000" | after Laidre / General Staff [modern: sv Wikipedia, Den ryska armén] |
| General Staff via Tacitus | **32,971** in the battle (right 14,141, centre 3,447, left 15,383), plus 4,000 in the siege works | [modern: Tacitus `narva-russians`] |
| ru Wikipedia | 34–40,000 and 195 guns; or 28,500 foot and dragoons, 6,500 levy horse, 145 guns | [modern: ru Wikipedia, Поход русской армии] |
| en Wikipedia | 33,384 (Shkvarov 2012, p. 203) – 37,000; 195 guns | [modern: en Wikipedia infobox] |
| Hallart | under arms "не более 20.000" (no more than 20,000) in the lines, 4,000 in the approaches; to the Swedes on 8 Dec. "не более 30.000"; to Augustus on 6 Dec. 62,000 | [attested via Ustrialov, lines 667, 3150] |
| Alexander Gordon (present) | 34,000 in the ranks | [attested via Ustrialov, line 671] |
| Swedish declaration of 28 Nov. 1700 / Adlerfelt | "not less than 80,000" / "an intrenched army of 80,000 men" | [attested: Adlerfelt 1740 I, p. 56; Ustrialov, line 674] |
| Sperling | "39000 man resserade [regular] samt 30000 man sammanraskat Canalie" (39,000 regulars and 30,000 scraped-together rabble) | [attested: Sperling, line 2154] |
| Cederhielm | the Russian left "stod stilla en 11000 man stark" (stood still, 11,000 strong) | [attested: Cederhielm, *KKD* VIII line 7326] |

**The trap in the General Staff's figures.** The General Staff (and so Tacitus and sv Wikipedia) took
its regimental strengths from the 1720 Military College list printed by Ustrialov, column "на лицо"
(present). Velikanov found the January 1701 musters behind that list: the "present" figures are the
men who **came back to Novgorod after the battle**, not the men at Narva. Fliverk's regiment, for
example, had on 1 January "23 офицера и 800 нижних чинов ... а также 43 раненых и 80 больных" (23
officers and 800 other ranks ... including 43 wounded and 80 sick), and the 1720 list gives it 800
"present" [modern: Velikanov `army-after-narva`]. The Journal says the same columns are the numbers
"явилось на лицо" (appeared in person) at Novgorod [attested: Journal, lines 1385–1396]. So the
General Staff's ~33,000 understates the army in the lines; Velikanov's 34–36,000 in the ranks
(regulars, levy horse and streltsy together) is the better total [inferred]. The "ordered" figures
(Hansen, the 1720 list's first column) are the upper bound.

**Settled on:** about **34,000** in all on 30 November: ~24,000 foot and dragoons in the lines,
~4,000 in the siege works and before Ivangorod, ~5,000–6,000 levy horse under Sheremetev, ~300
gunners [inferred from Velikanov and the General Staff]. Regiment strengths for the map: the
1720 "ordered" figure less ~10 % (the siege's sick and dead), or the General Staff figure where no
"ordered" figure exists; both are given in § 4.

### 2.3 The garrison of Narva under Horn

- Laidre / General Staff: Ingermanland garrison regiment 1,400; Estonian cavalry regiment 150 (2
  companies); Ingermanland adelsfana "a small number" under 2 captains; "Narva's garrison was
  estimated by themselves to be between 1 800 and 1 900 men", plus 400 armed townsmen and over 300
  peasant labourers from Viborg county [modern: Tacitus `narva-swedes`].
- Journal (a prisoner's statement in early October): "в крепости Нарвской в осаде пехоты 1300
  человек, да 400 человек мещан и 200 человек кавалерии" (in the fortress of Narva under siege 1,300
  foot, 400 townsmen and 200 horse) [attested: Journal, lines 780–784].
- sv Wikipedia: Narva and Ivangorod together 1,800 under Col. Henning Rudolf Horn; Narva had 7 of 9
  planned bastions [modern: sv Wikipedia, Belägringen av Narva]. en Wikipedia infobox: 1,800 men and
  297 guns [modern: en Wikipedia].
- On the day the garrison fired on the Russian trenches and "överste Horn skapade senare en
  förbindelse med general Vellingk" (Col. Horn later made contact with General Vellingk) [modern:
  sv Wikipedia, Förberedelser]. The General Staff has the 4,000 Russians in the siege works
  "defended themselves from an attack by Narva's garrison" [modern: Tacitus `narva-russians`].
  Croÿ's party first rode to the town walls to surrender and were refused: "сначала они
  приблизились к стенам города с предложением о сдаче" (first they came up to the town walls
  offering to surrender) [attested: Cederhielm, via Chirkin p. 388]; Cederhielm: "i förstonne gofwo
  de sig uth för inwånarne utur Narven" (at first they gave themselves up to the inhabitants out of
  Narva) [attested: *KKD* VIII line 7330]. Ivangorod (east bank) had its own small garrison inside
  the 1,800 [modern: sv Wikipedia].

## 3. The Swedish order of battle

### 3.1 Command

Sperling: "General Welling, medh Generallieutnant Wachtmeister och Generalmajor Posse woro på högra
flygeln, Hans Maij:tt och Generalleutnant Renschiöld och Generalmajor Maidel sampt Generalmajor Horn
på wänstra flygeln, General-fälttygmästarn [Sjöblad] och Generalmajor Rebbing mit uthj" (General
Vellingk, with Lt Gen. Wachtmeister and Maj. Gen. Posse were on the right wing; His Majesty and Lt
Gen. Rehnskiöld and Maj. Gen. Maidel and Maj. Gen. Horn on the left wing; the General Feldzeugmeister
[Siöblad] and Maj. Gen. Ribbing in the middle) [attested: Sperling, lines 1952–1957].

- **Charles XII**: on the left wing, "i mening på fiendens högra flygel anträffa Zaren" (meaning to
  meet the Tsar on the enemy's right wing) [attested: Sperling, line 1942]; Adlerfelt: "The King was
  himself on this wing, with his Drabans, where he had flattered himself to be able to encounter the
  Czar" [attested: Adlerfelt 1740 I, p. 51, line 5554].
- **Lt Gen. Carl Gustaf Rehnskiöld**: drew up the plan with the quartermaster Gerdt Ehrenschantz and
  Siöblad [modern: sv Wikipedia; wpsv-Carl_Gustaf_Rehnskild]; commanded the left wing [attested:
  Sperling; modern: Velikanov `swedish-bo-narva`].
- **General Otto Vellingk**: right wing (11 battalions, 24 squadrons) [modern: Ustrialov, line 3157;
  wpsv-Otto_Vellingk: "I slaget vid Narva 1700 ledde han högra flygeln"].
- **Maj. Gen. Knut Göransson Posse**: infantry of the right wing ("The attack was conducted by
  Major-General Poss" [attested: Adlerfelt, line 5446]); colonel of the Life Guard.
- **Lt Gen. Bleckert Wachtmeister**: cavalry of the right wing [attested: Sperling; Adlerfelt line
  5472 "the horse on the right wing, commanded by Lieutenant-General Wachtmeister"].
- **Maj. Gen. Georg Johan Maidel**: the right-hand group of the left wing, 8 battalions [modern:
  Velikanov; sv Wikipedia]; Ustrialov: "генерал-майора Мейделя, должен был напасть на полки
  Головина" (was to attack Golovin's regiments) [modern: Ustrialov, line 3209].
- **Col. Magnus Stenbock**: the left-hand storm group of the left wing, 2 battalions, 516 men;
  "другой — полковника графа Штенбока на высоту близь Гальденгофа" (the other, Col. Count
  Stenbock's, against the height near Galdenhof) [modern: Ustrialov, line 3210]; sv Wikipedia: to take
  "redutten Rathshof och skära av ryssarnas reträttväg över Kamperholmsbron" (the Rathshof redoubt
  and cut the Russian retreat over the Kamperholm bridge).
- **Maj. Gen. Arvid Horn**: captain-lieutenant of the Drabants (rank of major general), led their
  second squadron [attested: Sperling, line 1968: "den 2:dra förde Generalmajoren och Captenlieutnant
  Horn"].
- **Maj. Gen. Johan Ribbing**: the cavalry reserve, 13 companies, 1,650 men [modern: sv Wikipedia;
  Velikanov]; Sperling has him "in the middle" with Siöblad. Killed (§ 6).
- **Gen. Feldzeugmeister Johan Siöblad**: the artillery; personally the left battery of 21 guns;
  **Maj. Gustaf Gabriel Appelman** the right battery of 16 guns: "Генерал-фельдцейгмейстер Шёблад с
  21 орудием артиллерии подкреплял атаку левого фланга; майор Аппельман с 16 орудиями действовал на
  правом крыле с высоты Германсберг" (Siöblad with 21 guns supported the attack of the left flank;
  Major Appelman with 16 guns acted on the right wing from the height of Hermansberg) [modern:
  Ustrialov, lines 3211–3214, OCR "91" for 21; Velikanov: "Right battery 16 cannons Maj. G. Appelman;
  Left battery 21 cannons GFM J. Siobladh"; sv Wikipedia]. So: **Siöblad, not Sjöblad**, and both
  names are right.
- Ru Wikipedia puts the artillery "перед центром" on the Hermansberg and Horn with Rehnskiöld in the
  first line of the left [modern: ru Wikipedia, Расстановка шведских войск]; Hansen: the artillery
  "auf zwei kleinen Anhöhen vor der Linie" (on two small rises in front of the line) [modern: Hansen,
  line 8923].

### 3.2 Right wing (Vellingk): infantry under Posse, 11 field battalions, ~2,998 men

From Velikanov after the General Staff [modern: `rusmilhist-swedish-bo-narva.txt`], checked against
Adlerfelt's broken page [attested: Adlerfelt 1740 I, lines 5446–5531]. "Line" means the order of the
column from front to rear; each line had two or three battalions side by side.

| Line | Field battalion | Commander | Coys | Est. men | Adlerfelt |
|---|---|---|---|---|---|
| point | Guard grenadiers, 1 platoon (50) | Lt (Fredrik?) Rehnskiöld | – | 50 | "Lieutenant Rhenschild, at the head of fifty Granadiers of the Guards, began the attack" |
| point | Guard grenadier battalion | Capt. (Johan?) Count Sperling | 4 | ~375 | "the battalion of Granadiers of the regiment of Guards, commanded by Count Sperling" |
| 1st | Guard, 2nd bn (part) | Maj. (Carl?) von Numers | 2 | ~190 | "that on the right commanded by Major Nummers" |
| 1st | Guard, 1st bn | Lt Col. Carl Palmquist | 4 | ~375 | "that in the middle under Mr. Palmquist" |
| 1st | Guard, 3rd bn (part) | Capt. E. Ehrensteen | 2 | ~190 | "and that on the [left by Captain Eh]rensten" |
| 2nd | Guard, 2nd bn (part) | Capt. Carl Magnus Posse | 2 | ~190 | "Captains of the Guards, Charles Poss on the right" |
| 2nd | Guard, 3rd bn (part) | Capt. (Carl?) Sparre | 2 | ~190 | "and Captain Sparr on the left" |
| 3rd | Hälsinge, 1st bn | Col. Göran Johan von Knorring | 4 | ~285 | "Colonel Knorring at the head of a battalion of Helsingers on the right" |
| 3rd | Västmanland bn | Capt. Casimir Wrangel | 2 (Velikanov's table: 4) | ~185 | "on the left by Captain Cazimir Wrangel at the head of a [battalion] of Westmanland" |
| 4th | Tiesenhausen's 3-männing foot (Åbo, Björneborg, Nyland) | Col. Magnus Gabriel von Tiesenhausen | 4 | 360 | "a battalion of Finland on the right" |
| 4th | Hälsinge, 2nd bn | Maj. G. Wolffen (Wulff) | 4 | ~285 | "Major Wulff in the middle with a battalion of [Helsingers]" |
| 4th | Västmanland bn | Capt. Knut Kurck | 2 (Velikanov: 4) | ~185 | "Captain Kurck with a [battalion of Westmanland]" |

Men per battalion are [inferred] from the regiment's men per company (Guard 106, Hälsinge 71,
Västmanland 70); they sum to ~2,860 against the General Staff's 2,998 for the wing. Velikanov
gives "11 formations, 24 coys, ab. 2 998 men", but his own lines add up to 32–36 companies; his
note that Västmanland formed "3 field battalions of 4-2-2 coys" is followed here.

Tacitus's grid of the same wing (rows as printed): Västmanland (Kurck), Västmanland (Wrangel), Guard
(Sparre), Guard (Ehrensteen), Guard grenadiers / Tiesenhausen 3-männing, Guard 1st bn / Hälsinge
2nd, Hälsinge 1st, Guard (Posse), Guard (von Numers), "one guard grenadier platoon led the charge"
[modern: Tacitus `narva-swedes`]. Same battalions, arranged otherwise; Velikanov's is the one with
lines and is taken.

### 3.3 Right wing: cavalry under Wachtmeister, 24 companies, 1,928 men

| Column | Unit | Commander | Coys | Men (regiment's men per coy) |
|---|---|---|---|---|
| right | Åbo, Nyland & Viborg 3-männing horse | Lt Col. K. Rehbinder | 2 | 170 |
| right | Karelian dragoon bn | Maj. N. de Molin | 2 | 151 |
| right | Karelian cavalry | Col. Hans Henrik Rehbinder | 7 | 700 |
| left | Life Dragoons | Lt Col. Hugo Johan Hamilton | 4 | 257 |
| left | Nyland cavalry | Lt Col. Adolf Magnus Klingspor | 9 | 650 |
| | | | **24** | **1,928** |

[modern: Velikanov `swedish-bo-narva`; strengths per company from his muster table; the sum
matches the General Staff's 1,928 exactly, which supports the split] [inferred for the per-unit
figures].

### 3.4 Left wing (Rehnskiöld)

**Maidel's group (the right-hand attack of the left wing): 8 field battalions, 24 companies, 2,375
men**, headed by two grenadier platoons "evidently Västmanland & Närke-Värmland" [modern: Velikanov
`swedish-bo-narva`]. Adlerfelt: "the first of which, consisting of two columns, was led to the right
by Major-General Maidel. The first column on the right was under the command of Lieutenant-Colonel
Roos, who commanded a battalion of Vermland. He was followed by Captain Fock with another battalion
of the same, by Major Von Feilitz with a battalion of Westmanland, and by Captain [Sass], who closed
this column with a battalion of [Finns]. The second column to the left had Lieutenant-Colonel
Gryndel at their head with [a battalion of Dalecarlians and three] battalions of Finland; the first
commanded by Colonel Melin, the second by Lieutenant-Colonel Lode, the third by Major Berg. These
two columns on the right were ordered to attack the intrenchment of the enemy on that side where
they had raised a battery, which commanded the country and the lines of the interior" [attested:
Adlerfelt 1740 I, lines 5481–5497 and 5510–5519, gaps filled from Velikanov].

| Column (Adlerfelt) | Line (Velikanov) | Field battalion | Commander | Coys | Est. men |
|---|---|---|---|---|---|
| right | 1st | Närke-Värmland, 1st bn | Lt Col. Carl Gustaf Roos | 4 | ~366 |
| right | 2nd | Närke-Värmland, 2nd bn | Capt. G. (Gideon?) Fock | 4 | ~366 |
| right | 3rd | Västmanland, 1st bn | Maj. Mattias Fredrik von Feilitzen | 4 | ~278 |
| right | 4th | Finnish bn (Savolax men?) | Capt. Patrik Sass (Zaas) | 2 | ~233 |
| left | 1st | Dalarna, 2nd bn | Lt Col. J. Grundel ("Gryndel") | 4 | ~330 |
| left | 2nd | Finnish bn (Viborg men?) | Col. Gustaf Adolf Mellin | 2 | ~233 |
| left | 3rd | Finnish bn (Björneborg men?) | Lt Col. Ernst Lode | 2 | ~233 |
| left | 4th | Finnish bn | Maj. Otto Reinhold Berg | 2 | ~233 |

Velikanov pairs them by lines (1st: Roos, Grundel; 2nd: Fock, Mellin; 3rd: Feilitzen, Lode; 4th:
Sass, Berg); Adlerfelt by columns. They agree if the two columns marched side by side. Est. men
[inferred] sum to ~2,270 against 2,375. Tacitus's guesses at the Finnish battalions' home regiments
(Viborg for Mellin, Björneborg for Lode, Savolax for Sass) are his own [modern: Tacitus].

**Stenbock's group (the left-hand attack): 2 field battalions, 6 companies, 516 men**: one grenadier
platoon of Dalarna; Dalarna 1st bn (Stenbock, 4 coys); a Finnish battalion of 2 coys under Lt Col.
J. Hastfer [modern: Velikanov `swedish-bo-narva`]. Adlerfelt: "commanded by Count Stenbock a Colonel,
supported by a battalion of Finland commanded by Lieutenant-Colonel Hasfehr" [attested: Adlerfelt,
lines 5538–5547]. sv Wikipedia (Stenbock): "516 man, bestående av ett femtiotal grenadjärer, en
bataljon dalkarlar (Dalregementet) och en understödjande bataljon ur ett finskt tremänningsregemente"
(516 men: some fifty grenadiers, a battalion of Dalecarlians and a supporting battalion of a Finnish
3-männing regiment) [modern: wpsv-Magnus_Stenbock]. Tacitus puts the whole Tavastehus 3-männing
regiment here [modern: Tacitus]. Split: Dalarna ~330, Hastfehr ~186 [inferred].

**Left-wing cavalry: 10 companies, 736 men** [modern: Velikanov; sv Wikipedia "736 ryttare under
Rehnskiölds direkta befäl"]:

| Column | Unit | Commander | Coys | Men |
|---|---|---|---|---|
| right | Drabant Corps, two squadrons | the King; Capt.-Lt Arvid Horn | 2 | 158 |
| right | Life Dragoons | Maj. F. Rotlieb | 4 | 257 |
| left | Åbo, Nyland & Viborg 3-männing horse | ? | 2 | 170 |
| left | Karelian dragoon bn | ? | 2 | 151 |

Sperling: "tog så drabanterna, som woro delte i twenne esqvadroner, den ena förde konungen, den
2:dra förde Generalmajoren och Captenlieutnant Horn, och så marcherade Hans Maij:tt i fult galopp,
med lijf dragonerna på wänstra flygeln in till retranchementet igenom moras och alt" (took the
Drabants, who were divided into two squadrons, the one led by the King, the second by the Major
General and Captain-Lieutenant Horn, and so His Majesty rode at full gallop with the Life Dragoons on
the left wing into the entrenchment through morass and all) [attested: Sperling, lines 1967–1972].

**Reserve cavalry under Ribbing: 13 companies, 1,650 men**: right column Åbo län cavalry (Col.
Bernhard Rehbinder, 7 coys, 750); left column Estonian recruited cavalry (Col. H. H. Tiesenhausen, 3,
500) and Estonian adelsfana (Lt Col. R. Liewen, 3, 400) [modern: Velikanov; sv Wikipedia]. Tacitus
puts the Life Dragoons and the Drabants in the reserve with Åbo and the Estonians in the left
column; Velikanov's version adds up exactly (736 + 1,650) and is taken.

### 3.5 The guns

37 guns, 334 gunners: left battery 21 (Siöblad), right battery 16 (Appelman) [modern: Velikanov;
Ustrialov; sv Wikipedia]. Sperling: the King "lätt ... artolleriet avancera uppå een liten högd framb
för som linien" (had the artillery advance onto a small height in front of the line) and it fired
the double Swedish watchword about 11 [attested: Sperling, lines 1945–1947]. sv Wikipedia also names
"Granatenhielms batteri" firing on the wagenburg in the evening [modern: sv Wikipedia, Slaget]. In
the evening "wår wänstra flygel, som hade ett batterie inne uppå een backe" (our left wing, which
had a battery inside on a hill) fired on the Swedes by the river by mistake [attested: Sperling,
line 2058]. Calibres: not found (regimental 3-pounders and field pieces; not in my sources).

### 3.6 Deployment: lines or columns

- Velikanov / General Staff: the infantry of each attack in columns of two or three battalions
  abreast, four "lines" deep, grenadiers at the head with fascines [modern: Velikanov].
- ru Wikipedia: the army "построилась в две линии" (formed in two lines): right Vellingk in the
  first line with Wachtmeister's horse in the second; centre Posse in the first, Maidel in the second;
  left Rehnskiöld and Horn in the first, Ribbing's reserve in the second; Guard grenadiers and the
  Dalecarlians between the lines [modern: ru Wikipedia]. This reads Posse and Maidel as one centre
  and is not followed.
- sv Wikipedia: "två kolonner, med fotsoldater framifrån och ryttare snett bakifrån" (two columns,
  foot in front and horse obliquely behind) [modern: sv Wikipedia].
- Sperling: the march from Lagena "i 3 linier" (in three lines), the left wing leading because it
  was nearest the road [attested: Sperling, lines 1914–1923].

## 4. The Russian army in its lines

### 4.1 Command

- **Peter I** left the army for Novgorod: "Против 18 числа Государь пошел от армии в Новгород"
  (in the night before the 18th [Julian] the Sovereign left the army for Novgorod) [attested:
  Journal, line 1034], taking Field Marshal **Fyodor Golovin**; "а команда над войском поручена
  Герцогу фон Крою, да Генералу Комисару Князю Якову Долгорукову" (and the command of the army was
  given to the Duke von Croÿ and the General Commissary Prince Yakov Dolgorukov) [attested: Journal,
  lines 1042–1044]. The written order is dated the day the Swedes arrived (30 Nov. G) [modern: en
  Wikipedia, after Petrov 1901].
- **Duke Charles Eugène de Croÿ**, field marshal of Augustus II, commander in chief from the day
  before [attested: Journal]; **Lt Gen. Ludwig Nicolaus von Hallart**, Saxon engineer, directing the
  siege; **Maj. Gen. von Langen**, Saxon envoy [attested: Journal, lines 1076–1080].
- Three generalstva ("divisions"): **Gen. Avtonom (Avtamon) Mikhailovich Golovin**, **Gen. Adam
  Adamovich Weide**, and **Prince Ivan Yurievich Trubetskoy**, governor of Novgorod, with the
  Novgorod troops; **Maj. Gen. Ivan Ivanovich Buturlin** brought the two Guards regiments and served
  under Golovin [attested: Journal; modern: Ustrialov, lines 574–600, 625–630; Velikanov
  `army-after-narva`]. Prince Repnin's generalstvo (9 regiments, 10,834) never arrived [modern:
  Ustrialov, line 640].
- **Prince Alexander Archilovich of Imereti**, General Feldzeugmeister, the artillery; Col. Casimir
  Krage of the artillery, "быть на главной батарее" (to be at the main battery) in Croÿ's order of
  18 Nov. (J) [modern: Ustrialov, line 3054].
- **Boris Sheremetev**: no rank in the regular army; from October commanded the levy cavalry
  [modern: Velikanov `army-after-narva`; en Wikipedia].

### 4.2 Where each division stood, north to south

- **Journal (camps on arrival)**: Weide's division (Werden, Ivan and Vilim von Delden, Nikolai and
  Fyodor Balk, Alexander Gordon, Gulits's dragoons) "стали в лагерь со стороны порогов, которые выше
  города" (camped on the side of the rapids, which are above [upstream of] the town) [attested:
  Journal, lines 791–797]; Golovin's later regiments (Devson, Matvei and Ivan Treiden, Ivanitsky,
  Mevs, Bolman, Bils, Schnevenz's dragoons) "стали между Трубецкаго и Бутурлина лагерей" (camped
  between Trubetskoy's and Buturlin's camps) [attested: Journal, lines 878–884].
- **Ustrialov**: right flank, below Narva opposite Kamperholm island, Trubetskoy's and Buturlin's
  troops, "у самой речки Преображенский, за ним Семеновский" (by the river itself the
  Preobrazhensky, then the Semyonovsky); left flank above Narva from the rapids, Sheremetev's horse,
  near him Weide; in the centre Avtonom Golovin; the camp stretched "на семь верст" (seven versts)
  [modern: Ustrialov, lines 1270–1281]. This is the camp on arrival in October.
- **Hansen**: Buturlin's (Preobrazhensky, Semyonovsky, Lefort, Fliverk, Junger, Schweden) and
  Golovin's commands "welche den rechten Flügel bildeten und deren Lager an der Narova bei dem Dorfe
  Wepsküll seinen Anfang nahm" (which formed the right wing, whose camp began on the Narova at the
  village of Vepsküla); Weide the left wing "oberhalb Narva in der Gegend des Wasserfalls bei Joala"
  (above Narva near the waterfall at Joala); Sheremetev's reiters camped at Joala [modern: Hansen,
  lines 8781–8835].
- **ru Wikipedia (the day)**: right flank Golovin ~14,000; centre on the Hermansberg Trubetskoy's
  6,000; left Weide; beyond him to the river Sheremetev's 5,000 horse; HQ on Kamperholm island
  [modern: ru Wikipedia, Расстановка русских войск]. ru Wikipedia gives Weide "3 тысячи", which is a
  slip (his division was ~9–11,000).
- **General Staff (via Tacitus, from Wolff's and de Fer's plans)**: right (north) wing 14,141;
  centre 3,447; left (south) wing 15,383 (incl. Sheremetev's 4,000) [modern: Tacitus].
- **Korret (major of A. Gordon's regiment, report of 1720)**: Devson's and Gordon's regiments stood
  **south of the Hermansberg**, side by side; the Swedes "прошли ставку господина генерала ... Адама
  Адамовича Вейде и пришли в полк Александра Ахантова [Гордона] и прошли редуты" (passed General
  Adam Weide's headquarters, came to Alexander Gordon's regiment and passed the redoubts); Korret with
  20 men retook a redoubt, turned its guns on the Swedish flank and was then driven back "до полку
  Петра Девсон, который был в дивизии Автонома Головина" (as far as Peter Devson's regiment, which was
  in Avtonom Golovin's division) [attested: Korret 1720, via Velikanov `narva-weide-episode`].
  Velikanov concludes Weide's headquarters was near the Hermansberg, "not at Narwa river, as usually
  shown", and that the Swedish account of the counter-attack (*KPS* p. 347, Russian tr. p. 98)
  credits it to Lima's (Lefort) regiment [modern: Velikanov].

So: **Guards and Golovin north (Russian right, by Vepsküla and the Kamperholm bridge); Trubetskoy's
Novgorod troops in the centre at the camp below the Hermansberg; Weide south to Joala and the
rapids; Sheremetev's horse at the far south by the river** [inferred from all the above].

### 4.3 The regiments, by sector

Strengths: **ordered** = the 1720 list's "по наряду послано" (Ustrialov pril. lines 29060–29150, OCR
read with the "absent" column as a check; = Hansen's figures); **Jan. 1701** = "на лицо" at Novgorod
after the battle (the same list; = the General Staff's "battle" figures in Tacitus). Order inside
each sector follows Wolff/de Fer as tabulated by Velikanov [modern: `rusmilhist-russian-bo-narva.txt`]
and the General Staff [modern: Tacitus `narva-russians`].

**Right (north) wing: Golovin's generalstvo with the Guards (Buturlin)**, from the river at Vepsküla
southwards:

| # | Regiment (colonel) | Type | Ordered | Jan. 1701 (GS) | Notes |
|---|---|---|---|---|---|
| 1 | Preobrazhensky | Guard foot | 1,698 (Hansen) | GS 1,766 | with Semyonovsky "3.738" in the 1720 list = strength on leaving Moscow (Velikanov) |
| 2 | Semyonovsky | Guard foot | 1,238 (Hansen) | GS 1,262 | |
| 3 | Matvei Fliverk | foot | 1,180 | 800 | Fliverk killed |
| 4 | Schnevenz (Шневенц) | dragoons | 996 | 721 | GS puts it in the line of foot |
| 5 | Karl Ivanitsky | foot | 1,308 | 860 | Ivanitsky wounded and taken |
| 6 | Ivan Mevs | foot | 1,222 | 815 | 13 officers lost (Velikanov) |
| 7 | Ilya Bils (Bieltz) | foot | 953 | 708 | |
| 8 | Ostafy Bolman | foot | 1,211 | 890 (GS 972) | Bolman killed |
| 9 | Matvei Treiden | foot | 1,322 | 1,122 | |
| 10 | Ivan Treiden | foot | 1,304 | 1,103 | GS puts him on the left wing |
| 11 | Peter Devson (Dewitzon) | foot | 1,286 | 908 | GS: centre; Korret: south of the Hermansberg; Devson killed |

GS right-wing sum: 9,026 foot and dragoons + "irregular cavalry: 5 000 men" + ~25 guns, 115 gunners
= 14,141 [modern: Tacitus]. The 5,000 irregular horse on the right are Hansen's "10,000 Mann, die
bei dem rechten Flügel standen" (Novgorod nobles and the Moscow and Smolensk nobility) halved; on the
day the Moscow and Smolensk horse were with Sheremetev on the left (Velikanov), and Wolff put the
Novgorod horse on the east bank opposite Ivangorod [modern: Velikanov `russian-bo-narva`].

**Centre: Trubetskoy's Novgorod generalstvo, the camp at the foot of the Hermansberg**:

| # | Regiment | Type | Ordered / strength | Jan. 1701 (GS) | Notes |
|---|---|---|---|---|---|
| 12 | Ivan Kulom (Colomb) | foot (raised 1700 in Novgorod) | 858 (Hansen) | 255 (GS 258) | Kulom killed |
| 13 | Roman Bruce | foot (Novgorod) | 843 (Hansen) | 343 (GS) | |
| 14 | Zakhary Westhof | Novgorod streltsy | – | GS 729 | |
| 15 | Miron Bashev (Амиров/Байхофф on the plans) | Novgorod streltsy | – | GS "Amirof" 486, "M. Bajov" 647 | Velikanov: Amirov and Baihoff are perhaps one unit |

Streltsy of Trubetskoy (Z. Westhof, M. Bashev, Yu. Westhof, Kozodavlev) "2184 Mann" in all [modern:
Hansen, line 8746]; Velikanov: Trubetskoy's generalstvo was Bruce, Kulom, Z. Westhof, M. Bashev and
part of Kokoshkin's reiters, "всего 4-4,5 тыс. чел." (4,000–4,500 in all), later joined by
Kozodavlev's Pskov streltsy (1,000) and part of Yu. Westhof's (600) [modern: Velikanov
`army-after-narva`]. GS centre: 3,369 foot + ~17 guns, 78 gunners = 3,447 [modern: Tacitus].

**Left (south) wing: Weide's generalstvo**, from the centre southwards to Joala:

| # | Regiment | Type | Ordered | Jan. 1701 (GS) | Notes |
|---|---|---|---|---|---|
| 16 | Stepan Strekalov | Moscow streltsy (from Belgorod) | – | 239 | GS: north end of the left wing; Velikanov: before Ivangorod, east bank |
| 17 | Vasily Elchaninov | Moscow streltsy | – | 467 | Elchaninov killed in a sortie from Ivangorod on 24 Nov. (G) (Velikanov) |
| 18 | Martemyan Sukharev | Moscow streltsy | – | 385 | the Journal lists "Ухарев" among colonels killed; Velikanov: killed in a sortie before the battle |
| 19 | Yuri Lima (Lefortovsky, the old 1st Moscow Select) | foot | 1,018 | 937 (GS 934) | the "only old regiment" (Journal) |
| 20 | Alexander Gordon | foot | 1,079 | 951 | Korret's regiment; Gordon wounded and taken |
| 21 | Gulits | dragoons | 800 | 667 | |
| 22 | (Ivan Treiden, GS) | foot | | 1,103 | see 10 |
| 23 | Irik von Werden | foot | 1,181 | 807 | Werden killed (Velikanov) |
| 24 | Nikolai Balk | foot | 1,187 | 1,061 | "никто не убит, ни ранен" (none killed or wounded) (1703 list) |
| 25 | Vilim von Schweden (Швейден) | foot | 1,306 | 933 | |
| 26 | Thomas Junger | foot | 1,185 | 957 | |
| 27 | Fyodor Balk | foot | 1,011 | 801 | |
| 28 | Vilim von Delden | foot | 1,192 | 964 | Delden wounded and taken |
| 29 | Ivan von Delden | foot | 1,205 | 986 | |

The 1720 list for Weide: 9 foot regiments ordered 10,361, present 8,394; with Gulits's dragoons
11,161 / 9,061 [attested: 1720 list, Ustrialov pril. lines 29120–29135]. The three Moscow streltsy
regiments (Sukharev, Elchaninov, Strekalov) were "всего 1 757 офицеров и стрельцов" (1,757 officers
and streltsy in all) and belonged to Field Marshal Golovin's own command [modern: Velikanov
`army-after-narva`]. GS left wing: 11,255 foot and dragoons, "Sheremetev's cavalry: 4000 men", ~28
guns, 128 gunners = 15,383 [modern: Tacitus].

**The cavalry (Sheremetev)**, south end, by the river near Joala and the rapids:
- the Gosudarev polk (Moscow court ranks), "около 2,5-3 тыс. чел." (about 2,500–3,000); the
  Smolensk szlachta (Bogdan Korsak, 7 companies, 898); Grigory Rydvansky's reiters (12 companies,
  1,146) [modern: Velikanov `army-after-narva`];
- Journal: on 14 Oct. (J) Field Marshal Golovin came "с нерегулярною конницею ... Дворяне Московские и
  Смоленская Шляхта с их слугами, которых всех было около 5000 человек" (with the irregular horse ...
  Moscow nobles and Smolensk szlachta with their servants, about 5,000 in all) [attested: Journal,
  lines 869–874]; Sheremetev took them west on 26 Oct. (J) and came back on 18 Nov. (J);
- Swedish figures: 6,000 at Pühajõgi [modern: sv Wikipedia; Ustrialov line 2886]; Sperling "wid pass
  6000 hästar" [attested: Sperling, line 1807]; Hansen 6,600 reiters [modern: Hansen].
- **Novgorod reiters (Ivan Kokoshkin)**: part of Trubetskoy's command; Wolff draws them on the east
  bank opposite Ivangorod; "Russian sources don't mention their place" [modern: Velikanov].

**Siege works and before Ivangorod** (GS: 4,000 men defending the trenches against the garrison):
Fyodor Bashev (647), Yuri Westhof's Pskov streltsy (500), von Belt (972), Kozodavlev's Pskov streltsy
(500), and 1,582 detached from the field regiments [modern: Tacitus]. Velikanov: Strekalov,
Elchaninov and Sukharev were opposite Ivangorod on the east bank [modern: Velikanov]; the Journal has
two streltsy regiments sent on 6 Nov. (J) "к полисадам Иваня города" (to the palisades of
Ivangorod) [attested: Journal, lines 984–990].

### 4.4 The artillery and its batteries

- **In the lines on the day**: GS ~70 guns: right ~25 (115 gunners), centre ~17 (78), left ~28 (128)
  [modern: Tacitus; sv Wikipedia "70 artilleripjäser"]; ru Wikipedia "22 пушки и 17 мортир были
  расположены вдоль валов, а вся остальная артиллерия была расположена на позициях у Ивангорода"
  (22 guns and 17 mortars along the ramparts, all the rest at the positions near Ivangorod).
- **The "fortlet" in the centre**: "на возвышении в центре линии устроена крепостца, с 16 орудиями"
  (on a rise in the centre of the line a small fort with 16 guns) [modern: Ustrialov, line 3145]. Croÿ
  gave the alarm from "eine Höhe, wo die große Bastei war" (a height where the great bastion was),
  which Hansen identifies with the Vepsberg [modern: Hansen, lines 8917–8923]. The Swedes took "вал и
  десять орудий главной батареи" (the rampart and ten guns of the main battery) in the first half
  hour [modern: Chirkin p. 388]; but after dark the King still ordered Siöblad, Maidel and Stenbock
  "to go with some troops and attack a hill where the enemy had their principal battery, which
  commanded all the intrenchments" [attested: Adlerfelt, line 5956; Ustrialov, line 3350].
- **Siege batteries against the town** (Journal, Oct. J): 5 Oct. a battery "под 16 пушек, и один
  редут"; 6 Oct. a battery at Ivangorod for 8 guns; 8 Oct. on the hill by Ivangorod a battery for 8;
  13 Oct. two mortar batteries (keшели) of 8 mortars each; 15 Oct. a battery for 15 guns and a mortar
  battery for 8; 17 Oct. a mortar battery for 8 "по левую сторону города близ Наровы реки" (on the
  left side of the town near the river); 19 Oct. a battery for 12 guns [attested: Journal, lines
  826–890]. Ustrialov: the attack was against the bastions Christervall and Triumph by the castle, a
  false attack against Fama and Gloria, and a strong battery beyond Ivangorod by the Russian chapel
  550 sazhens off to fire on the bridge [modern: Ustrialov, lines 1284–1295].
- **Totals**: Journal: 63 heavy guns (4 cartouns and 30-pounders, 26 24- and 18-pounders, 33 of 12,
  10 and 6 pounds), 25 mortars, 7 howitzers, 50 regimental 3-pounders = 145 pieces [attested:
  Journal, lines 1310–1318; Ustrialov, line 3647]. Lt Decker (Swedish artillery), report made at once:
  195 pieces taken, "64 осадные и 79 полковых (калибром до 3 фунтов) пушек, 4 гаубицы и 48 мортир" (64
  siege and 79 regimental guns up to 3 pounds, 4 howitzers and 48 mortars), including those at Yam
  and Ivangorod [modern: Velikanov & Lobin `narva-artillery`]. Hallart: 229 (64 siege, 70 regimental,
  95 mortars) [modern: same].

## 5. The fortifications as the forces saw them

- **Length**: "на семь верст" (7 versts ≈ 7.5 km) [modern: Ustrialov, line 1273]; "слишком на 7
  верст от деревни Вепскюлы до Юалы" (more than 7 versts from the village of Vepsküla to Joala)
  [modern: Ustrialov, line 3147]; Adlerfelt: "from the mill of Porte[?] on the river which runs
  through Narva quite to Joola on the other side of the town ... which makes a league in length"
  [attested: Adlerfelt, line 5424]; sv Wikipedia: the circumvallation "2,5 meter hög och över
  7 kilometer lång".
- **Two lines**: contravallation facing the town and circumvallation facing out, the circumvallation
  built "против двух только дивизий, Вейдовой и Трубецкаго" (only in front of two divisions, Weide's
  and Trubetskoy's) [attested: Journal, lines 905–906]. Distance between them: "на правом фланге 600
  сажен, в центре 120 сажен, а на левом фланге 41—50 сажен" (600 sazhens on the right, 120 in the
  centre, 41–50 on the left; ≈ 1,280 m, 256 m, 87–107 m), the narrow space on the left built over
  with huts [modern: ru Wikipedia]. Hallart: even 70,000 men would not have been many for such a
  line; "в некоторых местах солдаты стояли более сажени друг от друга" (in places the soldiers stood
  more than a sazhen [2.1 m] apart) [modern: Ustrialov, lines 3148–3153, after Hallart]; the Journal:
  "по нескольку сажен один от другова, и то во един человек" (several sazhens one from another, and
  that in a single rank) [attested: Journal, lines 1063–1066].
- **Profile**: "обнесен высоким валом с бруствером, окружен глубоким рвом и огражден рогатками с
  палисадом" (a high rampart with breastwork, a deep ditch, chevaux-de-frise and palisade) [modern:
  Ustrialov, lines 3141–3144]; Hochmuth: "плотных валов и глубокого рва, бруствер был унизан
  испанскими рогатками и кольями, снабжен верками и батареями" [attested via Chirkin p. 387]. The
  night before, the Swedish Maj. Gen. Ribbing measured the ditch unseen [modern: Ustrialov, line
  3069]; sv Wikipedia gives the party as Col. Bernhard Otto Rehbinder, Capt. Carl Gustaf Örnestedt
  and fortification officers.
- **Redoubts**: "båda linjerna förstärktes av redutter, varav den största kallades för Rathshof"
  (both lines strengthened with redoubts, the largest called Rathshof) [modern: sv Wikipedia]. Korret
  retook "the redoubt" in Gordon's sector; in the night after, "ein Redoute außerhalb der Stadt" held
  700 men (Wrede's letter, garbled OCR) — not used.
- **The wagenburg**: by the bridge at the north end, near Vepsküla: "Alt därföre gaf fienden sig i
  hoop in uti sina hyttor, och emellan dem giorde sig en wagnborg hwar utur dhe ohörligen begynte
  skiuta" (so the enemy crowded into his huts and between them made a wagon-fort from which they
  fired without stop) [attested: Sperling, lines 1990–1992]; "оградив себя повозками артиллерийского
  парка" (fencing themselves with the wagons of the artillery park) [modern: Ustrialov, line 3319];
  sv Wikipedia: built "med material från baracker och trossvagnar" (from huts and baggage wagons).
  Ustrialov notes the siege park had been guarded by the Guards [line 1282]. Who defended it:
  Preobrazhensky and Semyonovsky (all sources), with Lefort's (Lima's) regiment (ru Wikipedia,
  Chirkin) and men of Golovin's division.
- **The bridge at Kamperholm**: a floating bridge from Vepsküla to Kamperholm island: "über die von
  Wepsküll nach Kamperholm geschlagene Floßbrücke" [modern: Hansen, line 9021]; "мост ... который
  сделан был плавный" (the bridge, which was a floating one) [attested: Journal, line 1101];
  the Tsar's headquarters was on Kamperholm [modern: sv Wikipedia; ru Wikipedia]. It broke under the
  crowd in the afternoon; Swedish and Russian sappers repaired it from about 23:00 and it was ready at
  04:00 next morning [attested: Sperling, line 2101; modern: Ustrialov, line 3379; sv Wikipedia].
- **The Hermansberg**: the Swedes came out of the wood onto it at about 11:00, "about 1 kilometre"
  from the Russian line [modern: Ustrialov, line 3133; sv Wikipedia]; Trubetskoy's camp lay "у
  подножия горы Германсберг на расстоянии примерно 1 700 метров («800 саженей») от крепостной стены"
  (at the foot of the Hermansberg, about 1,700 m (800 sazhens) from the town wall) [modern: Velikanov
  `narva-chronology`]. (Where exactly: `topography.md`.)

## 6. Losses

### 6.1 Swedish

| Source | Killed | Wounded | Notes |
|---|---|---|---|
| General Staff (via Tacitus) | 31 officers, 636 men (667) | 66 officers, 1,181 men (1,247) | by unit below [modern: Tacitus `narva`] |
| Sperling | "wid pass döda och blesserade officerare och gemena 2,000 man" (about 2,000 killed and wounded) | | [attested: Sperling, line 2403] |
| Adlerfelt / Swedish declaration | "not above 2000, either killed or wounded" | | [attested: Adlerfelt, line 6078] |
| Peter (Journal) | "слух был, что около 3000" (the rumour was about 3,000) | | [attested: Journal, line 1414] |
| Artamonov (via ru Wikipedia) | 646 | 1,265 | |
| sv Wikipedia | "nästan 900" (another report); ~40 % of the wounded later died | | |

General Staff by unit [modern: Tacitus `narva`]:

| Unit | Officers killed | Men killed | Officers wounded | Men wounded |
|---|---|---|---|---|
| Drabant Corps | 12 | – | 26 | – |
| Life Guard | 7 | 120 | 14 | 170 |
| Life Dragoons | – | 45 | 9 | 93 |
| Dalarna | 3 | 55 | 7 | 121 |
| Hälsinge | 2 | 24 | 2 | 100 |
| Västmanland | 1 | 92 | 4 | 197 |
| Närke-Värmland | 3 | 100 | 3 | 200 |
| Other units | 3 | 200 | 1 | 300 |
| **Sum** | **31** | **636** | **66** | **1,181** |

Sperling's own list agrees for the foot: Guard 6 officers killed, 15 wounded, "Gemena aff regementet
äro döda 120 och blesserade 170"; Life Dragoons 7 officers wounded, 40 men killed, 98 wounded;
Dalarna 3 officers killed, 7 wounded, 55 and 121; Västmanland 1 and 4, 92 and 147; Närke-Värmland 3
and 3, 100 and 200; Hälsinge 2 and 2, 24 and 100; Drabants 2 officers and 9 drabants killed, 2
officers and 25 drabants wounded, 42 horses; "Af Finnarna äro och een hoop officerare blefne, men som
dhe intet äro rätt bekante, så gåss dhe förbij" (of the Finns a lot of officers also fell, but as they
are not well known they are passed over) [attested: Sperling, lines 2171–2402]. Part of the Guard's
and Dalarna's loss came from the two firing on each other in the dark (§ 8) [attested: Sperling,
editor's note line 2262; modern: Hansen, lines 9060–9068].

Named: **Maj. Gen. Johan Ribbing killed**; Rehnskiöld, Maidel and Stenbock wounded; the King's horse
killed [modern: sv Wikipedia, Förluster; ru Wikipedia]. Stenbock "i foten litet skutin, men intet som
skadar" (slightly shot in the foot, nothing that harms) [attested: Sperling, line 2341]; his column
lost "omkring 60 stupat och 149 var svårt sårade" (about 60 killed and 149 badly wounded)
[modern: wpsv-Magnus_Stenbock]. Adjutant-general Knut Leijonhufvud killed [attested: Sperling, line
2175]. Officers of the Guard wounded include Lt Col. Palmquist, Capts Posse, Sparre ("illa skuten i
lifwet", badly shot in the body), Wrangel, Gyllenkrok, Sperling, Rosenstierna, Siegroth, Lt
Rehnskiöld ("illa genom högra armen") [attested: Sperling, lines 2274–2300]; Västmanland: Maj.
Feilitzen, Capt. Casimir Wrangel ("illa i bröstet"), Capts Knut Kurck and Feilitzen; Närke-Värmland:
Capt. Fock wounded; Hälsinge: Maj. Wulf "illa blesserat" [attested: Sperling, lines 2358–2395].

### 6.2 Russian

| Source | Killed | Notes |
|---|---|---|
| Journal (Makarov) | "от голода померло в шанцах, и на бою побито, и потонуло в реке Нарове, и дорогою идучи к Новугороду от стужи и с голода померло около 5800 и до 6000" (died of hunger in the trenches, killed in battle, drowned in the Narova, and died of cold and hunger on the way to Novgorod, about 5,800–6,000) | [attested: Journal, lines 1398–1407] |
| Ustrialov | 28,675 marched, 23,967 reached Novgorod (Golovin with Guards 11,698, Weide 9,040, Trubetskoy 9,999 [Journal: 2,299; sum 22,969]): loss ~5,700, plus the Guards, streltsy and the irregular horse: "навернoе более 6.000" | [modern: Ustrialov, lines 3584–3600] |
| Hallart | 8–9,000 (to Augustus); in his description "не более 4.000" killed on the spot and 2,000 drowned | [attested via Ustrialov, line 3631] |
| Alexander Gordon | up to 12,000 ("19" in the OCR) | [attested via Ustrialov] |
| Adlerfelt / Swedish declaration | "at least 18000 men, including those who were drowned" | [attested: Adlerfelt, line 6072] |
| Sperling | "in mot några och 20000:de blefwo, doch mest druchnade" (some 20,000-odd lost, most drowned) | [attested: Sperling, line 2157] |
| Tacitus | 8,000–9,000 killed or wounded | [modern: Tacitus] |
| Velikanov | irreplaceable loss of other ranks over the whole campaign "не менее 7 тыс. чел." (at least 7,000); wounded ~800–900; officers of the new regiments killed, wounded and taken 140–150 | [modern: Velikanov `army-after-narva`] |

- **Drowned**: Sheremetev's horse "побежала чрез реку Нарову вплавь, в которой больше 1000 человек
  потонуло" (fled swimming across the Narova, in which more than 1,000 drowned) [attested: Journal,
  lines 1094–1096]; but Sheremetev's own reports and an Austrian plan show the horse **rode south
  along the west bank to Syrensk (Vasknarva) and crossed by a bridge**, and the court ranks lost only
  ~256 men in the year [modern: Velikanov `army-after-narva`; en Wikipedia]. The Kamperholm bridge
  broke: "многое число людей и багажа потонуло" (a great number of men and baggage drowned)
  [attested: Journal, lines 1108–1110].
- **Colonels killed** (Journal): Fliverk, Bolman, Kulom, Devsin, Kroe, "Ухарев" (Sukharev); Lt Cols
  Kondrat von Werden, Pitscher Minsterman; 3 majors, 1 engineer; of the Saxon officers 1 colonel, 1
  engineer, 2 adjutants, 3 captains; "служителей Герцога фон Кроа и прочих Генералов 9" (servants of
  the Duke von Croÿ and other generals, 9) [attested: Journal, lines 1269–1306]. Velikanov: killed
  regimental commanders Devson, Fliverk, Bolman, Irik Werden [modern: `army-after-narva`].
- **Taken (kept against the terms)**: Journal's list: Field Marshal Duke von Croÿ; General
  Feldzeugmeister Prince Alexander of Imereti; General Commissary Prince Yakov Dolgorukov; Generals of
  Infantry Avtonom Golovin and Adam Weide; the Governor of Novgorod Prince Ivan Trubetskoy; Maj. Gen.
  Buturlin; Colonels Karl Ivanitsky, Vilim von Delden, Yakov Gordon, Alexander Gordon, Gulits, West
  [Westhof], Peter Lefort; Blumberg ("Сей не яко пленник, но более своею волею, оставя свою команду
  к неприятелю ушел, и напередь" (this one not as a prisoner but rather of his own will, leaving his
  command, went over to the enemy, and before the others)); Lt Cols Gordon, Baltzer, Prince Dmitry
  Meshchersky, von Witten; 5 majors, 14 captains, 7 lieutenants, 7 ensigns, 7 sergeants, 9
  fireworkers and bombardiers, the physician Carbonari and 8 others; of the Saxons Lt Gen. Hallart,
  Maj. Gen. de Langen, an ober-engineer and others [attested: Journal, lines 1218–1300]. Ustrialov
  (from Hallart): 79 men, 10 generals incl. the ober-engineer Maj. Gen. Schacher, 10 colonels incl.
  the artillery colonel Casimir Krage [modern: Ustrialov, lines 3483–3520]. sv Wikipedia's "700
  officers" is a misreading of ~700 men in all with ~134 officers [modern: en Wikipedia note d].
- **Trophies**: Adlerfelt: "145 pieces of brass cannon ... 28 new mortars ... six pair of
  kettle-drums, 151 colours; 20 standards, without reckoning those taken in the action" and the
  military chest [attested: Adlerfelt, lines 6052–6056]; Swedish declaration: 145 guns, 28 mortars,
  4 howitzers (177 pieces), 151 colours, 20 standards [modern: Ustrialov, lines 3697–3702]; Sperling's
  list handed to the arsenal: colours by regiment (Westhof 11, Devson 9, Werden 8, Bruce 11, Junger 9,
  Mevs 11, "Plommer" 10, Semyonovsky 9, Balk 7 and 4, Schweden 10, Delden 8 and 4, Bils 3,
  Preobrazhensky 8, Gulits standards 6, Schnevenz 6+1, streltsy 6 standards and 22 colours ...),
  "Stycken af metall alt till 46 pund, 146 st." (146 metal guns up to 46 pounds), 4 howitzers, 28
  mortars [attested: Sperling, lines 2492–2557]; Velikanov: 116 standards and 146 colours [modern:
  `army-after-narva`]; sv Wikipedia: 171 colours, 24,000 muskets, 32,000 roubles.

## 7. Proposed map units

Rules for frontage × depth (all [inferred]; the Poltava site's rules, adjusted):

- **Swedish battalion in line**: men ÷ 4 × 1.0 m wide, 8 m deep (four ranks with officers).
  In 1700 the regulation still allowed six ranks; four is the Poltava rule and is kept. **In
  attack column** (the approach and the storm): ~35 m wide × ~40 m deep per 4-company battalion,
  ~25 × 30 m for a 2-company one.
- **Swedish squadron/company of horse**: ~28 m × 10 m per 70–100 riders; two companies ≈ 60 m.
- **Russian regiment in the lines**: the sources say the men stood in one rank along the parapet,
  "more than a sazhen apart" (Hallart). A regiment of ~900 in one or two ranks covered **400–700 m**;
  with the line 7.5 km long and ~24,000 men in it, ~3 men per metre [inferred]. Draw each regiment
  as a thin block along the parapet, frontage = its sector, depth ~10 m; a reserve block of a
  third of the men 50–100 m behind where the sources speak of reserves ("прочие были в резерве"
  [modern: Ustrialov, line 3232]).
- **Russian levy horse**: loose, ~100 m per 1,000 riders, depth 30 m.
- **Guns**: 15 m per gun.

Times are local; A = afternoon of 30 Nov. (G); N = night; M = morning of 1 Dec. (G). Sectors are
north to south (see `topography.md` for the ground).

### 7.1 Swedish infantry, right wing (Vellingk; Posse), 12 units

| id | name | short | type | echelon | men | commander | where and when |
|---|---|---|---|---|---|---|---|
| se-lg-grenplat | Life Guard grenadier platoon | LG gren pl | grenadiers | point | 50 | Lt Rehnskiöld | heads the right attack with fascines; 14:00 at the ditch; merge into `se-lg-gren` if too small |
| se-lg-gren | Life Guard grenadier battalion | LG gren | infantry | point | 375 | Capt. Count Sperling | 14:00 storm; breaks in within ¼ hour against the streltsy / Trubetskoy's camp front |
| se-lg-numers | Life Guard (Numers) | LG Numers | infantry | 1st line, right | 190 | Maj. von Numers | as above |
| se-lg-1 | Life Guard 1st battalion | LG 1 | infantry | 1st line, centre | 375 | Lt Col. Palmquist (wounded) | as above |
| se-lg-ehrensteen | Life Guard (Ehrensteen) | LG Ehrensteen | infantry | 1st line, left | 190 | Capt. Ehrensteen | as above |
| se-lg-posse | Life Guard (C. M. Posse) | LG Posse | infantry | 2nd line, right | 190 | Capt. Carl Magnus Posse (wounded) | follows; evening called north to the wagenburg with the Guards; 23:00 occupies it ("Generalmajor Posse intog med guardj") |
| se-lg-sparre | Life Guard (Sparre) | LG Sparre | infantry | 2nd line, left | 190 | Capt. Sparre (badly wounded) | as `se-lg-posse` |
| se-halsinge-1 | Hälsinge 1st battalion | Häls 1 | infantry | 3rd line, right | 285 | Col. von Knorring | storm; then turns south against Weide; evening in the camp |
| se-vastm-wrangel | Västmanland (C. Wrangel) | Västm Wrangel | infantry | 3rd line, left | 185 | Capt. Casimir Wrangel (badly wounded) | as above |
| se-tiesenhausen | Tiesenhausen's 3-männing foot | Ties 3m | infantry | 4th line, right | 360 | Col. M. G. von Tiesenhausen | as above; Finns plunder at the crossing next morning |
| se-halsinge-2 | Hälsinge 2nd battalion | Häls 2 | infantry | 4th line, centre | 285 | Maj. Wolffen (badly wounded) | as above |
| se-vastm-kurck | Västmanland (Kurck) | Västm Kurck | infantry | 4th line, left | 185 | Capt. Knut Kurck (wounded) | as above |

### 7.2 Swedish cavalry, right wing (Wachtmeister), 3 units

| id | name | short | type | echelon | men | commander | where and when |
|---|---|---|---|---|---|---|---|
| se-r-karelian | Karelian cavalry, Karelian dragoons (2 coys), 3-männing horse (2 coys) | Karelians | cavalry | right column | 1,021 | Col. H. H. Rehbinder | behind the right attack; after the break-in rides through or outside the line to the south, cutting off Weide and driving fugitives back |
| se-r-livdrag | Life Dragoons, 4 companies | LD (R) | dragoons | left column | 257 | Lt Col. Hamilton | as above |
| se-nyland | Nyland cavalry | Nyland | cavalry | left column | 650 | Lt Col. Klingspor | as above |

### 7.3 Swedish infantry, left wing (Rehnskiöld), 10 units

| id | name | short | type | echelon | men | commander | where and when |
|---|---|---|---|---|---|---|---|
| se-nv-roos | Närke-Värmland 1st battalion | NV Roos | infantry | Maidel, right col., 1st | 366 | Lt Col. Roos | 14:00 storm against Golovin's front / the battery; turns north along the line towards the bridge |
| se-nv-fock | Närke-Värmland 2nd battalion | NV Fock | infantry | right col., 2nd | 366 | Capt. Fock (wounded) | as above |
| se-vastm-feilitzen | Västmanland (Feilitzen) | Västm Feil | infantry | right col., 3rd | 278 | Maj. von Feilitzen (wounded) | as above |
| se-fin-sass | Finnish battalion (Sass) | Fin Sass | infantry | right col., 4th | 233 | Capt. Sass | as above |
| se-dal-grundel | Dalarna 2nd battalion | Dal 2 | infantry | left col., 1st | 330 | Lt Col. Grundel | as above; evening in the camp fight; collides with the Guard in the dark |
| se-fin-mellin | Finnish battalion (Mellin) | Fin Mellin | infantry | left col., 2nd | 233 | Col. Mellin | as above |
| se-fin-lode | Finnish battalion (Lode) | Fin Lode | infantry | left col., 3rd | 233 | Lt Col. Lode | as above |
| se-fin-berg | Finnish battalion (Berg) | Fin Berg | infantry | left col., 4th | 233 | Maj. Berg | as above |
| se-dal-stenbock | Dalarna 1st battalion with grenadier platoon | Dal 1 | infantry | Stenbock, storm | 330 | Col. Stenbock (wounded) | 14:00 storms the redoubt (Rathshof?) on the left; ~17:00 takes Croÿ's party; evening attacks the camp huts |
| se-fin-hastfehr | Hastfehr's 3-männing battalion (2 coys) | Hastfehr | infantry | Stenbock, support | 186 | Lt Col. Hastfehr | as above |

### 7.4 Swedish cavalry, left wing and reserve, 5 units

| id | name | short | type | echelon | men | commander | where and when |
|---|---|---|---|---|---|---|---|
| se-drabants | Drabant Corps, two squadrons | Drabants | cavalry (guard) | left wing, right col. | 158 | the King; Arvid Horn | rides with the King; enters the lines by a gap; fights to the river and the wagenburg till dark |
| se-l-livdrag | Life Dragoons, 4 companies | LD (L) | dragoons | left wing, right col. | 257 | Maj. Rotlieb | with the King "i fult galopp ... igenom moras"; outside the line driving fugitives back into it; posted to stop anyone escaping |
| se-l-karelian | Karelian dragoons and 3-männing horse, 4 companies | L Karel | dragoons/cavalry | left wing, left col. | 321 | ? | left flank of the left attack, towards Vepsküla and the river |
| se-abo | Åbo län cavalry | Åbo | cavalry | reserve, right col. | 750 | Col. B. Rehbinder | behind the left wing; on the field outside the line ("på fältet cavalleriet") |
| se-estonians | Estonian recruited cavalry and adelsfana | Estonians | cavalry | reserve, left col. | 900 | Col. H. H. Tiesenhausen; Lt Col. Liewen | as `se-abo`; Ribbing killed with the reserve |

### 7.5 Swedish guns, the King's group and the garrison, 5 units

| id | name | short | type | echelon | men | commander | where and when |
|---|---|---|---|---|---|---|---|
| se-art-left | Left battery, 21 guns | Siöblad | artillery | left wing | ~190 | Gen. Feldzeugmeister Siöblad | on a small rise in front of the line; fires from ~11:00 to 14:00; after dark sent with Maidel and Stenbock against the main Russian battery |
| se-art-right | Right battery, 16 guns | Appelman | artillery | right wing | ~145 | Maj. Appelman | on the Hermansberg; as above |
| se-king | The King and his staff | King | HQ | left wing | ~10 | Charles XII | see `people.md` |
| se-garrison | Narva garrison: Ingermanland regiment and burghers | Garrison | infantry | town | 1,800 (+400) | Col. H. R. Horn | in the town and bastions; fires on the siege works; contact with Vellingk in the evening; refuses Croÿ's surrender at the wall |
| se-garrison-cav | Narva garrison horse (Estonian cavalry 2 coys, Ingermanland adelsfana) | Garr. horse | cavalry | town | ~200 | ? | inside the town; optional |

**Swedish total: 35 units** (12 + 3 + 10 + 5 + 5).

### 7.6 Russian foot and dragoons in the lines, north to south, 30 units

Strength = 1720 "ordered" less ~10 % [inferred], or the General Staff's figure where only that exists.

| id | name | short | type | sector | men | commander | where and when |
|---|---|---|---|---|---|---|---|
| ru-preobr | Preobrazhensky Guard | Preobr | guard infantry | north end, by the river at Vepsküla | 1,700 | Col. Blumberg (goes over to the Swedes); then Buturlin | by the bridge; forms the wagenburg; holds till dark; capitulates ~20:00–23:00; crosses first at 04:00 with arms and colours |
| ru-semen | Semyonovsky Guard | Semen | guard infantry | north, beside Preobr | 1,250 | ? | as `ru-preobr` |
| ru-fliverk | Fliverk's regiment | Fliverk | infantry | north | 1,000 | Col. Fliverk (killed) | broken by Maidel's columns; flees to the bridge; part into the wagenburg |
| ru-schnevenz | Schnevenz's dragoons | Schnevenz | dragoons (dismounted?) | north | 850 | Col. Schnevenz | as `ru-fliverk` |
| ru-ivanitsky | Ivanitsky's regiment | Ivanitsky | infantry | north | 1,100 | Col. Ivanitsky (wounded, taken) | as above |
| ru-mevs | Mevs's regiment | Mevs | infantry | north | 1,050 | Col. Mevs | as above |
| ru-bils | Bils's regiment | Bils | infantry | north | 850 | Col. Bils | as above |
| ru-bolman | Bolman's regiment | Bolman | infantry | north | 1,050 | Col. Bolman (killed) | as above |
| ru-m-treiden | Matvei Treiden's regiment | M Treiden | infantry | north, towards the centre | 1,150 | Col. M. Treiden | as above |
| ru-i-treiden | Ivan Treiden's regiment | I Treiden | infantry | north (Journal: Golovin's); GS: south | 1,150 | Col. I. Treiden | see § 8 |
| ru-devson | Devson's regiment | Devson | infantry | centre, south of the Hermansberg (Korret) | 1,100 | Col. Devson (killed) | the Swedes break the line on Devson's front (Korret) |
| ru-kulom | Kulom's regiment | Kulom | infantry | centre, Trubetskoy's camp | 600 | Col. Kulom (killed) | broken at the first storm |
| ru-bruce | Bruce's regiment | Bruce | infantry | centre | 650 | Col. Roman Bruce | as above |
| ru-westhof-z | Zakhary Westhof's Novgorod streltsy | Westhof | streltsy | centre | 700 | Col. Westhof (taken) | as above; Trubetskoy's camp fought hut by hut in the evening |
| ru-bashev | Miron Bashev's Novgorod streltsy | Bashev | streltsy | centre | 600 | ? | as above |
| ru-strekalov | Strekalov's Moscow streltsy | Strekalov | streltsy | GS: centre-left, where Vellingk struck; Velikanov: before Ivangorod | 240 | Col. Strekalov | the first post attacked "где стояли Стрельцы" (Journal) |
| ru-elchaninov | Elchaninov's Moscow streltsy | Elchaninov | streltsy | as above | 450 | (colonel killed 24 Nov.) | as above |
| ru-sukharev | Sukharev's Moscow streltsy | Sukharev | streltsy | as above | 380 | (colonel killed?) | as above |
| ru-gordon | Alexander Gordon's regiment | Gordon | infantry | south of Devson (Korret) | 1,000 | Col. A. Gordon (wounded, taken); Maj. Korret | Weide's HQ overrun; Korret retakes a redoubt and turns its guns; driven back to Devson's |
| ru-lima | Lima's (Lefort) regiment | Lima | infantry | left wing, north part | 950 | Col. Yuri Lima | the counter-attack from the quarries east of the line retakes the works (*KPS*); stays formed |
| ru-gulits | Gulits's dragoons | Gulits | dragoons | left wing | 720 | Col. Gulits (taken) | stays in the lines |
| ru-werden | Werden's regiment | Werden | infantry | left wing | 1,050 | Col. Irik Werden (killed) | first shock, then holds |
| ru-n-balk | Nikolai Balk's regiment | N Balk | infantry | left wing | 1,050 | Col. N. Balk | "none killed or wounded" (1703 list): never in action |
| ru-schweden | Schweden's regiment | Schweden | infantry | left wing | 1,150 | Col. von Schweden | holds; surrenders in the morning |
| ru-junger | Junger's regiment | Junger | infantry | left wing | 1,050 | Col. Junger | as above |
| ru-f-balk | Fyodor Balk's regiment | F Balk | infantry | left wing | 900 | Col. F. Balk | as above |
| ru-w-delden | Vilim von Delden's regiment | W Delden | infantry | left wing | 1,050 | Col. W. von Delden (wounded, taken) | as above |
| ru-i-delden | Ivan von Delden's regiment | I Delden | infantry | left wing, south end by Joala | 1,100 | Col. I. von Delden | as above |
| ru-siege | Troops in the siege works before Narva (F. Bashev, Yu. Westhof, von Belt, detachments) | Siege works | infantry/streltsy | contravallation and approaches | 2,500 | ? | hold off the garrison; in the night some withdraw south; disarmed in the morning |
| ru-ivangorod | Troops before Ivangorod, east bank (Kozodavlev's Pskov streltsy; Novgorod reiters) | Ivangorod | streltsy/horse | east bank | 1,500 | ? | east bank; escape east ("somblige woro på Ivangros sijdan och der ifrån salverade sig" [Sperling, line 2165]) |

To cut: merge the three Moscow streltsy into one (`ru-moscow-streltsy`, 1,070), Mevs+Bils, Bolman+M.
Treiden, Werden+N. Balk, F. Balk+Junger, the two Deldens (−6 → 24).

### 7.7 Russian horse, guns and command, 7 units

| id | name | short | type | sector | men | commander | where and when |
|---|---|---|---|---|---|---|---|
| ru-gosudarev | Gosudarev polk (Moscow court ranks) | Gosudarev | levy cavalry | south end, by the river near Joala | 2,700 | B. P. Sheremetev | at the first news of the break-in flees: rides south along the west bank to Syrensk (Velikanov) or swims the river by the rapids (Journal: >1,000 drowned); gone by dusk |
| ru-smolensk | Smolensk szlachta and Rydvansky's reiters | Smolensk | levy cavalry | south end | 2,000 | Korsak; Rydvansky | as `ru-gosudarev` |
| ru-art-north | Guns of the right wing (~25) | Guns N | artillery | north | 115 | Col. Krage? | taken in the lines; the park becomes the wagenburg |
| ru-art-centre | The fortlet / main battery in the centre (~16–17 guns) | Main battery | artillery | centre | 80 | ? | partly taken in the storm (10 guns, Chirkin); the hill still to take after dark (Adlerfelt) |
| ru-art-south | Guns of the left wing (~28) | Guns S | artillery | south | 130 | ? | stay with Weide; handed over in the morning |
| ru-siege-art | Siege batteries and mortar batteries before the town and Ivangorod (~60 heavy guns, ~25–48 mortars) | Siege guns | artillery | contravallation | 200 | Prince Alexander of Imereti | fixed; all taken |
| ru-hq | Croÿ's headquarters (Croÿ, Hallart, Langen, Blumberg, servants) | HQ | HQ | north, near the bridge / Kamperholm | ~30 | Duke de Croÿ | ~15:00–17:00 leaves the lines, offers surrender at the town wall, gives up to Stenbock; see `people.md` |

**Russian total: 37 units** (30 + 7), or 31 after the cuts.

## 8. Choices the map has to make

1. **Russian strengths.** The General Staff's regimental figures (Tacitus, sv Wikipedia) are the
   post-battle Novgorod musters (Velikanov). *Recommend* the 1720 "ordered" figures less ~10 %, total
   ~24,000 foot and dragoons in the lines, ~4,000 in the siege works, ~5,000 levy horse; state the
   General Staff's 32,971 and Velikanov's 34–36,000 in a moment's text.
2. **Where Weide stood, and the regiments of the centre.** The usual plans (Wolff, de Fer) put Weide's
   division at the south end by Joala and Devson in Trubetskoy's centre; Korret puts Devson and
   Gordon side by side south of the Hermansberg with Weide's headquarters close by, overrun at once.
   *Recommend* Weide's regiments from just south of the Hermansberg to Joala, his HQ near the
   Hermansberg, Devson at the boundary of the centre and the left, Gordon next south; so Weide's
   wounding comes early (A ~14:30).
3. **Which regiments Vellingk's attack hit.** Journal and Ustrialov: the streltsy (Strekalov,
   Elchaninov, Sukharev) at the junction of Trubetskoy and Weide; Velikanov: those three were before
   Ivangorod. *Recommend* following the Journal ("напал на пост, где стояли Стрельцы") and putting the
   three Moscow streltsy as one unit at the junction, with Velikanov's doubt in the note.
4. **Ivan Treiden's regiment**: Journal (Golovin's) vs General Staff (left wing). *Recommend* the
   Journal (north), which also leaves Weide with exactly his nine regiments of the 1720 list (Lima,
   Junger, Werden, two Deldens, Schweden, two Balks, Gordon) plus Gulits.
5. **The Swedish order of battle.** *Recommend* Velikanov's table (§§ 3.2–3.4): it names every field
   battalion, line and commander, its cavalry sums match the General Staff exactly, and Adlerfelt's
   broken page confirms the names. Tacitus's grid is the same units differently arranged.
6. **Infantry strengths inside the groups.** The group totals (2,998 / 2,375 / 516) are the General
   Staff's; the battalion figures are reckoned from companies and do not add up exactly (± 4 %).
   *Recommend* the battalion figures above, with the group totals in the note.
7. **Where the two attacks went in.** Adlerfelt: the right wing "on the side of Rathsof", the left
   "on the side of Fepschyle" (Vepsküla); sv Wikipedia: Stenbock (left) against the Rathshof redoubt,
   Maidel between Rathshof and the camp, Posse at the camp; Ustrialov: Stenbock at the height by
   "Galdenhof", Maidel at Golovin's regiments, Vellingk at Trubetskoy's streltsy; Hansen: the attack
   "auf den rechten russischen Flügel bei Wepsküll". *Recommend* two breaches about 1–1.5 km apart
   on both sides of the Russian centre: the left wing (Maidel, Stenbock) north of the camp against
   Golovin's front and the redoubt there, the right wing (Posse) south of the camp at the
   streltsy/Devson; the left wing then turns north to the bridge, the right south against Weide.
   Exact points from `topography.md`.
8. **Sheremetev's horse**: swam (Journal, Ustrialov, all Swedish texts, >1,000 drowned) or rode south
   to Syrensk (Sheremetev's reports via Velikanov). *Recommend* the ride south along the bank, leaving
   the map by dusk, with the drowning as the "usual telling" in a moment.
9. **Russian frontages**: regiments as thin blocks along the parapet (one rank, "more than a sazhen
   apart") rather than formed battalions; the wagenburg as a dense block ~200 × 150 m by the bridge
   [inferred]; Weide's division forming a solid line inside its works after the first shock.
10. **The Swedish friendly-fire clash** between the Guard and Dalarna in the dark (Hansen; Sperling's
    editor; ru Wikipedia "Два шведских батальона в темноте приняли друг друга за русских"): *recommend*
    showing it as both units "engaged" for a short span near the camp at ~17:00–18:00 with a moment,
    since Hansen says the Swedes counted this loss higher than the battle's.
11. **Peter I**: not on the field (left the night before the 18th J, or on the 18th J). *Recommend*
    no unit or track; a moment on the eve.
12. **Units to leave out if the count must fall**: the garrison horse, `se-lg-grenplat`, the two
    siege groups as one, the cuts in § 7.6 → about 33 Swedish and 30 Russian units.
