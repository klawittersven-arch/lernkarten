# lernkarten
Digitale Lernkarten zu den Ich-kann-Listen

Die Schülerinnen und Schüler scannen den QR-Code am Ende einer Ich-kann-Liste und lernen am
Smartphone mit Karteikarten (ähnlich wie Quizlet): **vorne die Kompetenz, hinten die Beispielantwort.**

| Kartensatz | Adresse (QR-Code) |
|---|---|
| KB I – Notfallsituationen (Klausur 15.12.2026), 76 Karten | https://klawittersven-arch.github.io/lernkarten/kb1-notfall/ |
| KB II – Kommunikation in Notfall- und Krisensituationen (Klausur 15.12.2026), 70 Karten | https://klawittersven-arch.github.io/lernkarten/kb2-notfall/ |
| ETH – Glaube, Krise und Bewältigung (Klausur 15.12.2026), 61 Karten | https://klawittersven-arch.github.io/lernkarten/eth-notfall/ |
| KB I – Diabetes mellitus (Klausur 09.11.2026), 77 Karten | https://klawittersven-arch.github.io/lernkarten/kb1-diabetes/ |
| KB II – Beratung (Klausur 09.11.2026), 81 Karten | https://klawittersven-arch.github.io/lernkarten/kb2-beratung/ |

Übersicht aller Kartensätze: https://klawittersven-arch.github.io/lernkarten/ ·
Highscore-Listen: https://klawittersven-arch.github.io/lernkarten/highscore/

## So funktioniert es für die SuS

- Karte antippen → sie dreht sich um. Dann **„Gewusst“** oder **„Noch nicht“** tippen
  (oder nach rechts/links wischen). „Zurück“ (Pfeil oben rechts) nimmt einen Fehltipp zurück.
- Am Ende einer Runde: „x Karten wiederholen“ – so lange, bis alles sitzt.
- Auf der Startseite: Themen einzeln an- und abwählen, „Karten mischen“, Lernstand pro
  Thema. Eine angefangene Runde lässt sich später fortsetzen.
- **Belohnung:** Wer alle Karten eines Satzes einmal durchgegangen ist, schaltet eine Runde des
  Spiels „Notfall-Run!“ frei – siehe unten.
- **Datenschutz:** keine Anmeldung, keine Cookies, keine fremden Schriften. Der Lernstand liegt nur
  im Browser des Handys. Nach dem ersten Aufruf funktioniert alles auch offline. Nur wer nach einer
  Spielrunde seinen Namen einträgt, sendet Name und Punkte an die Highscore-Liste (Ihre Google-Tabelle).

## Spielrunden „Notfall-Run!“ und Highscore-Listen

Seit Themenblock 2 heißt das Spiel **„KBS Notfall-Run!“**: Grafik wie in der KÖRPERWELTEN-Challenge
(Nachtdienst mit Mond und Sternen, Krankenhaus im Hintergrund; Notfallkoffer, Defi-Koffer, Leitkegel,
Notfallwagen und Schlaglöcher überspringen, unter Rauch ducken, über den Rettungswagen mit Doppelsprung).
Die Spielmechanik ist unverändert wie beim früheren „Diabetes Run!“ (Tempo, Dichte, Abstände, Punkte).
Tag oder Nacht: `tageszeit` in `docs/app/einstellungen.js` (`'nacht'` oder `'tag'`), zum Ausprobieren
`…/spiel/?satz=kb1-notfall&tag=1`.

- **Freischalten:** Jede Karte zählt +1, wenn sie umgedreht und dann mit „Gewusst“ oder
  „Noch nicht“ bewertet wurde – auch wiederholte Karten, egal ob gewusst oder nicht (Fleiß zählt,
  nicht Auswendiglernen). **Je 50 Karten gibt es eine Spielrunde** (`kartenProSpiel`; wird der Wert verkleinert, bekommen
  schon gezählte Karten ihre Runden beim nächsten Öffnen gutgeschrieben). Gegen
  bloßes Durchwischen zählt eine Karte nur, wenn Vorder- und Rückseite jeweils mindestens 1 Sekunde
  zu sehen waren (`mindestSekundenJeSeite`). Wer eine Karte ohne Umdrehen bewertet, sieht kurz den
  Hinweis, dass sie so nicht zählt. „Zurück“ nimmt auch die Zählung zurück. KB I und KB II zählen getrennt.
- **Nicht zu übersehen:** Sobald die 50. Karte bewertet ist, erscheint bildschirmfüllend
  „Super! … Zur Belohnung dürfen Sie jetzt eine Runde „Notfall-Run!“ spielen …“ mit den Knöpfen
  „🎮 Jetzt spielen“ und „Nein, danke – weiterlernen“. Wurde die App vorher geschlossen, erscheint die
  Gratulation beim nächsten Öffnen. Beim Lernen zeigt die Kopfzeile „🎮 noch x Karten bis zur
  Spielrunde“ – sie zählt mit jeder Karte eins herunter. Auf der Startseite zeigt der Kasten
  „🎮 Belohnungsspiel: Notfall-Run!“ den Fortschritt („x von 50 Karten“) und freie Runden.
- **Spielen:** Jede freie Runde lässt sich genau einmal spielen. Danach tragen sich die SuS mit
  Vorname und erstem Buchstaben des Nachnamens ein („Mia S.“).
- **Highscore:** eine Liste je Kartensatz, je Name zählt die beste Runde. Erreichbar über den
  unauffälligen Link „🏆 Highscore-Liste“ ganz unten auf jeder Startseite.
- Ohne Internet erspielte Punkte werden auf dem Handy aufbewahrt und beim nächsten Öffnen der
  Lernkarten oder der Highscore-Liste nachgetragen.

### Schwierigkeit des Spiels

Kein Zeitlimit – gute Spielerinnen und Spieler können lange spielen, die Punkte streuen deshalb.
Gemessen mit `tests/schwierigkeit.test.js` (schwerstes Hindernis-Muster je Zeitpunkt; zum Vergleich:
Reaktionszeit beim Menschen mit Entscheidung „springen oder ducken?“ ca. 0,3–0,45 s):

| Zeit | Tempo | Hindernisse/min | Zeit zum Reagieren | |
|---|---|---|---|---|
| 0:00–0:30 | 150–210 px/s | 42, nur einfache | über 1 s | alle kommen mit |
| 1:00 | 280 px/s | 46 | 0,85 s | |
| 2:00 | 420 px/s | 51 | 0,54 s | |
| 3:00 | 560 px/s | 59 | 0,38 s | schwer – für gute Reaktion machbar |
| 4:00 | 700 px/s | 66 | 0,28 s | kaum noch zu schaffen |
| 5:00 | 840 px/s | 67 | 0,21 s | praktisch unmöglich |

Ab 30 Sekunden steigen Tempo, Zahl der Hindernisse und der Anteil schwieriger Abfolgen (Rettungswagen mit
Doppelsprung, Schlaglöcher, Hindernis mit Rauch dahinter) gleichmäßig bis zur 4. Minute;
danach wird nur noch das Tempo höher. Jedes Muster bleibt mit der richtigen Eingabe machbar.
Stellschrauben: Funktion `muster()` und die Konstanten darüber in `docs/spiel/spiel.js`.
(Die Fassung im Repository `kb2-beratung` für den Unterricht endet weiterhin nach etwa 2 Minuten.)

### Klassen: eigene QR-Codes und eigene Highscore-Listen

Jede Klasse bekommt eigene QR-Codes. Die Adresse enthält die Klasse, z. B.
`…/lernkarten/kb1-diabetes/?klasse=3bfp2-1`. Das Handy merkt sich die Klasse beim ersten Scannen;
Lernkarten, Spiel und Highscore sind für alle Klassen gleich, nur die Highscore-Listen sind getrennt
(in der Google-Tabelle je ein Blatt, z. B. `kb1-diabetes-3bfp2-1`). Die SuS sehen nur die Listen
ihrer Klasse; oben in der App steht „Klasse 3BFP2/1“.

| | 3BFP2/1 | 3BFP2/2 |
|---|---|---|
| KB I Notfall | `qr/qr_kb1-notfall_3bfp2-1.png` | `qr/qr_kb1-notfall_3bfp2-2.png` |
| KB II Notfall | `qr/qr_kb2-notfall_3bfp2-1.png` | `qr/qr_kb2-notfall_3bfp2-2.png` |
| ETH Notfall | `qr/qr_eth-notfall_3bfp2-1.png` | `qr/qr_eth-notfall_3bfp2-2.png` |
| KB I Diabetes | `qr/qr_kb1-diabetes_3bfp2-1.png` | `qr/qr_kb1-diabetes_3bfp2-2.png` |
| KB II Beratung | `qr/qr_kb2-beratung_3bfp2-1.png` | `qr/qr_kb2-beratung_3bfp2-2.png` |

- **Handy ohne Klasse:** Kennt ein Handy noch keine Klasse (z. B. App über den Startbildschirm des
  iPhones geöffnet – der hat einen eigenen Speicher –, Link ohne Klasse weitergeleitet bekommen oder
  anderer Browser), fragt die App einmal „In welche Klasse gehen Sie?“ mit je einem Knopf pro Klasse
  aus `klassen`. „Ohne Klasse weiter“ ist möglich; dann fragt sie nicht noch einmal. Auf dem
  Lehrkraft-Handy (`?nichtzaehlen=1`) fragt sie nie. Texte in `einstellungen.js` (`klasseFrage…`).
- **Klassen ändern oder ergänzen:** in `docs/app/einstellungen.js` bei `klassen`, danach QR-Codes erzeugen:
  `python werkzeuge/qr_erzeugen.py --sammelblatt QR-Codes_Klassen.docx` (alle Kästen zum Kopieren in die
  Ich-kann-Listen) oder einzeln `python werkzeuge/qr_erzeugen.py kb1-diabetes --klasse 3bfp2-1 Liste.docx`.
- **Zurücksetzen** je Klasse und Kartensatz:
  `…/highscore/?liste=kb1-diabetes&klasse=3bfp2-1&zuruecksetzen=SCHLÜSSEL`.
- Ohne Klasse in der Adresse (alte QR-Codes `qr_kb1-diabetes.png`) landen Einträge in den Listen ohne Klasse.
- Das Google-Apps-Script muss dafür nicht geändert werden.

### Highscore-Liste einrichten (einmalig, ca. 10 Minuten)

1. In Google Drive: **Neu → Google Tabellen → Leere Tabelle**, Name z. B. „Lernkarten Highscore“.
2. In der Tabelle: **Erweiterungen → Apps Script**.
3. Den vorhandenen Text (`function myFunction() …`) komplett löschen und den gesamten Inhalt von
   `werkzeuge/highscore-apps-script.gs` einfügen. In der Zeile `var RESET_SCHLUESSEL = '…'` einen
   eigenen geheimen Schlüssel eintragen (mindestens 12 Buchstaben/Ziffern). **Speichern** (Diskette).
4. Oben rechts **Bereitstellen → Neue Bereitstellung**. Beim Zahnrad neben „Typ auswählen“ **Web-App**
   wählen. *Ausführen als:* **Ich**, *Zugriff:* **Jeder** → **Bereitstellen**.
5. **Zugriff autorisieren** → Ihr Google-Konto → Hinweis „Google hat diese App nicht überprüft“ →
   **Erweitert** → **Zu „…“ wechseln (unsicher)** → **Zulassen**. (Die Warnung erscheint bei jedem
   selbst geschriebenen Skript; es greift nur auf diese eine Tabelle zu.)
6. Die **Web-App-URL** kopieren (endet auf `/exec`).
7. In `docs/app/einstellungen.js` die Adresse bei `highscoreAdresse: ''` zwischen die Hochkommas
   setzen → „Commit changes“. Nach 1–2 Minuten ist die Liste aktiv.

Den geheimen Schlüssel **nie** in das Repository schreiben – es ist öffentlich.

### Highscore-Liste betreuen

- **Zurücksetzen** (nur mit Ihrem Schlüssel), je Liste ein eigener Link:
  `https://klawittersven-arch.github.io/lernkarten/highscore/?liste=kb1-diabetes&zuruecksetzen=SCHLÜSSEL`
  bzw. `…?liste=kb2-beratung&zuruecksetzen=SCHLÜSSEL`. Die Seite fragt noch einmal nach und entfernt
  den Schlüssel sofort aus der Adresszeile.
- **Verbindung testen:** Auf derselben Seite (über den Zurücksetzen-Link) sendet „Testeintrag senden“
  einen Eintrag „Test T.“ mit 1 Punkt. Erscheint er in der Liste, funktioniert alles. Danach die Zeile
  in der Tabelle löschen oder die Liste zurücksetzen.
- **Einzelne Einträge löschen:** in der Google-Tabelle die Zeile löschen. Jedes Kartenset hat ein
  eigenes Tabellenblatt (`kb1-diabetes`, `kb2-beratung`), jede Zeile ist eine gespielte Runde.
  Versehentlich zurückgesetzt? *Datei → Versionsverlauf* in der Tabelle.
- **Gespeichert** werden nur Zeitpunkt, Name („Mia S.“), Punkte und zwei Zufallskennungen
  (Gerät, Runde – gegen doppelte Einträge und Massen-Einträge); dazu die anonyme Nutzungszählung
  (siehe „Nutzung (anonym)“).
- **Skript geändert?** *Bereitstellen → Bereitstellungen verwalten → Stift → Version: Neue Version →
  Bereitstellen* – die Adresse bleibt gleich.
- **Einstellungen** in `docs/app/einstellungen.js`: Karten pro Spielrunde (`kartenProSpiel`),
  Mindestzeit je Kartenseite (`mindestSekundenJeSeite`),
  Spiel aus-/einschalten (`spielAn`), Namensfilter (`sperrwoerter`), alle Texte rund ums Spiel und
  die „Wusstest du?“-Sätze.
- **Viele gleichzeitig:** Das Skript schreibt immer nur einen Eintrag auf einmal (Sperre). Highscore-Einträge
  warten bis zu 25 Sekunden, die anonymen Zählungen nur 3 Sekunden – so haben Einträge Vorrang. Ist das
  Skript trotzdem ausgelastet, bleibt der Eintrag auf dem Handy („Gerade tragen sich viele gleichzeitig
  ein …“) und wird automatisch nach etwa 15 Sekunden, dann in wachsenden Abständen, spätestens beim
  nächsten Öffnen nachgetragen; der Hinweis wird dann zu „Eingetragen: Platz …“.
- **Grenzen:** Alles läuft auf dem Handy. Technisch versierte SuS könnten Freischaltung oder Punkte
  manipulieren; das Skript lehnt unplausible Werte ab (z. B. mehr als 20 000 Punkte, mehr als
  15 Einträge pro Stunde und Gerät), unpassende Einträge löschen Sie in der Tabelle.

### Nutzung (anonym)

Damit Sie sehen, ob und wie viel die App genutzt wird, zählt sie anonym mit. In derselben
Google-Tabelle legt das Skript beim ersten Aufruf das Blatt **„Nutzung (anonym)“** an:

| Datum | Kartensatz | Klasse | Bereich | Aufrufe | Geräte |
|---|---|---|---|---|---|
| Mo., 19.10.2026 | kb1-diabetes | 3bfp2-1 | Lernkarten | 23 | 9 |

- **Bereich:** Lernkarten, Klausur-Challenge oder Diabetes Run! (so heißt der Bereich im Apps Script weiterhin – gemeint ist das Spiel)
- **Aufrufe:** wie oft die Seite geöffnet wurde; dasselbe Handy zählt höchstens alle 30 Minuten einmal.
- **Geräte:** wie viele verschiedene Handys an diesem Tag – ungefähr die Zahl der SuS, die geübt haben.
- **Gesendet** werden nur Kartensatz, Klasse, Bereich und ob das Handy heute zum ersten Mal zählt –
  keine Namen, keine Gerätekennung, nichts über den Lernstand. Ohne Netz wird nichts nachgereicht;
  die Zahlen sind deshalb Richtwerte.
- **Eigenes Handy nicht mitzählen:** eine Seite einmal mit `?nichtzaehlen=1` öffnen, z. B.
  `https://klawittersven-arch.github.io/lernkarten/kb1-diabetes/?nichtzaehlen=1` (gilt für alle
  Kartensätze auf diesem Handy; rückgängig mit `?nichtzaehlen=0`).
- **Ausschalten:** in `docs/app/einstellungen.js` `nutzungZaehlen: false`.
- Die Zeilen von heute stehen unten. Das Blatt bitte nicht sortieren (zum Auswerten lieber einen
  Filter oder eine Kopie verwenden), sonst beginnt für den laufenden Tag eine zweite Zeile.
- Dafür braucht die Tabelle die aktuelle Fassung von `werkzeuge/highscore-apps-script.gs`
  (einfügen, eigenen Schlüssel wieder eintragen, dann wie unter „Skript geändert?“ neu bereitstellen).

### Ereignisse (anonym)

Was in der App passiert, zählt das Skript in einem eigenen Blatt **„Ereignisse (anonym)“** –
getrennt von „Nutzung (anonym)“, damit eigene Auswertungen dort unverändert bleiben:

| Datum | Kartensatz | Klasse | Ereignis | Anzahl | Geräte |
|---|---|---|---|---|---|
| Mo., 02.11.2026 | kb1-diabetes | 3bfp2-1 | Karten bewertet | 412 | 7 |

- **Ereignisse:** Karten bewertet (jedes „Gewusst“/„Noch nicht“), Challenge begonnen, Challenge beendet
  (alle 20 Aufgaben gelöst), Spielrunde angeboten (Gratulation erschienen), Spielrunde abgelehnt
  („Nein, danke – weiterlernen“), Spielrunde gespielt (Lauf gestartet).
- **Anzahl:** wie oft das an diesem Tag passiert ist. **Geräte:** wie viele verschiedene Handys.
- **Für die SuS unsichtbar:** keine Anzeige, keine Wartezeit. Bewertete Karten werden gesammelt und
  je 10 Karten bzw. beim Verlassen der Seite als ein Paket gesendet; ohne Netz bleibt das Paket auf dem
  Handy und wird später nachgereicht. Jedes Paket hat eine neue Zufallskennung, damit das Skript
  doppelt gesendete Pakete nur einmal zählt – dem Handy lässt sie sich nicht zuordnen.
- **Gesendet** werden nur Kartensatz, Klasse, Ereignis, Anzahl und ob das Handy heute zum ersten Mal
  für dieses Ereignis zählt – keine Namen, keine Gerätekennung, nicht welche Karten gewusst wurden.
- `?nichtzaehlen=1` und `nutzungZaehlen: false` gelten auch hier.

### Neue Karten und Tagesziel (anonym, nur für die Lehrkraft)

Ob die SuS der Empfehlung „32 Karten pro Tag“ folgen (bis 06.12.2026: 16), zählt die App im selben Blatt unter dem
Kartensatz **„alle“** (alle Kartensätze eines Handys zusammen):

| Datum | Kartensatz | Klasse | Ereignis | Anzahl | Geräte |
|---|---|---|---|---|---|
| Mo., 07.12.2026 | alle | 3bfp2-1 | Neue Karten gelernt | 460 | 14 |
| Mo., 07.12.2026 | alle | 3bfp2-1 | Tagesziel geschafft (32 neue Karten) | 8 | 8 |

- **Neue Karte:** eine Karte, die auf diesem Handy zum ersten Mal umgedreht und bewertet wurde
  (wie beim Spiel: Vorder- und Rückseite je mindestens 1 Sekunde). Wiederholte Karten zählen nicht,
  auch nicht nach „Lernstand zurücksetzen“; „Zurück“ nimmt eine neue Karte wieder zurück. Karten, die vor
  dieser Fassung schon bewertet wurden, gelten als gelernt.
- **Geräte** bei „Neue Karten gelernt“: Handys, die an dem Tag mindestens eine neue Karte gelernt haben.
  **Tagesziel geschafft:** Handys, die an dem Tag (Mitternacht bis Mitternacht) so viele neue Karten
  gelernt haben – jedes Handy höchstens einmal am Tag. Im Beispiel: 8 von 14 Handys.
- **Ansehen:** Siegerehrung → „📊 Nutzung der App ansehen“ → Abschnitt „Tagesziel“ („Heute: 8 von 14 Handys
  haben 32 neue Karten geschafft“, darunter eine Zeile je Tag; Tage mit einem früheren Ziel tragen den Zusatz „(Ziel 16)“).
- **Für die SuS unsichtbar** – keine Anzeige, kein Fortschritt „heute x/16“.
- **Tagesziel ändern:** in `docs/app/einstellungen.js` `neueKartenProTag` (0 = nicht zählen). Das Skript
  muss dafür nicht geändert werden; ein neues Ziel bekommt eine eigene Zeile.
- Dafür braucht die Tabelle die aktuelle Fassung von `werkzeuge/highscore-apps-script.gs` (wie unter
  „Skript geändert?“ neu bereitstellen). **Erst das Skript, dann die App** – das alte Skript lehnt die neuen
  Meldungen ab, und die App verwirft abgelehnte Meldungen.

### Siegerehrung am Beamer und Nutzungsübersicht (nur Lehrkraft)

**https://klawittersven-arch.github.io/lernkarten/siegerehrung/** – nirgends in der App verlinkt.

- **Bildschirm 1 „Welche Klasse?“:** 3BFP2/1 oder 3BFP2/2. Die Klasse wird bei jedem Öffnen neu gefragt.
- **Bildschirm 2 „Siegerehrung“:** Liste wählen (Klausur-Challenge KB I, Klausur-Challenge KB II,
  Minispiel Notfall-Run!), dann „🏆 Siegerehrung starten“. Die zuletzt gewählte Liste ist vorausgewählt;
  „Klasse wechseln“ führt zurück zu Bildschirm 1.
- **Siegerehrung:** Siegertreppchen 2 – 1 – 3, Pokal neben dem Namen auf Platz 1, darunter die Plätze 4–12.
  Die Plätze werden zügig nacheinander enthüllt (Platz 1 zuletzt, nach knapp 2 Sekunden, mit Konfetti). Tasten: **F** Vollbild,
  **R** oder Leertaste nochmal, **A** aktualisieren, **Rücktaste** zur Listenauswahl. Die Knöpfe unten
  rechts verschwinden nach 3 Sekunden ohne Mausbewegung.
- **Direkt-Link** für eine Liste (z. B. als Lesezeichen): `…/siegerehrung/?k=3bfp2-1&l=kb1-diabetes-challenge`
  (`l` = `kb1-diabetes-challenge`, `kb2-beratung-challenge` oder `diabetes-run`).
- **Notfall-Run!** fasst die Spiel-Listen aller Kartensätze zusammen (je Name die beste Runde).
- **„📊 Nutzung der App ansehen“** (`…/siegerehrung/nutzung.html?k=3bfp2-1`) zeigt **nur die gewählte Klasse**
  – kein Klassenvergleich: Zahl der Aufrufe und ein Säulendiagramm „Aufrufe pro Tag“ (alle Bereiche
  zusammen), mit Filtern für Zeitraum und Kartensatz, Tooltip beim Zeigen auf einen Tag und Tabellenansicht.
  Die Zahlen kommen aus „Nutzung (anonym)“ (nur Anzahlen, keine Namen, keine Gerätekennungen).
  Darüber der Abschnitt **„Tagesziel: 32 neue Karten pro Tag“** (siehe „Neue Karten und Tagesziel“).
- Ein Rechner, auf dem eine dieser Seiten geöffnet wurde, zählt bei der Nutzungszählung nicht mit
  (wie `?nichtzaehlen=1`).
- Dafür braucht die Tabelle die aktuelle Fassung von `werkzeuge/highscore-apps-script.gs` (Aktion `nutzung`).

## Klausur-Challenge

Auf der Startseite beider Kartensätze steht ein Knopf **„🏁 Klausur-Challenge starten“**
(Seite `challenge/?satz=kb1-diabetes`). Wer sich fit fühlt, macht einen Abschlusstest am Handy:

- **20 Aufgaben**, zufällig aus dem Aufgabenpool des Kartensatzes gezogen – aus jedem Thema
  mindestens eine, in zufälliger Reihenfolge; auch die Antwortmöglichkeiten werden gemischt.
- **Gewichtung nach Klausurrelevanz:** Jedes Thema in `fragen.js` hat ein `gewicht` von 0 bis 3.
  Nach der einen Pflichtaufgabe je Thema werden die übrigen Plätze nach diesem Gewicht verteilt;
  Gewicht 0 = genau eine Aufgabe je Challenge.
- Aufgabenarten: eine richtige Antwort auswählen (oft als „Wie beurteilen Sie die Aussage – und
  warum?“ mit Begründung), **alle richtigen antippen**, zuordnen, Reihenfolge,
  Zahl eingeben (z. B. mg/dl in mmol/l), **Zeile finden** (in einem Falltext mit
  Zeilennummern die passenden Zeilen antippen – übt die Zeilenangaben der Klausur) und vereinzelt
  richtig/falsch.
- Start- und Auswertungsseite erinnern daran, dass in der Klausur selbst formuliert und begründet
  wird – das üben die Lernkarten.
- **Punkte:** 150 je richtig gelöster Aufgabe (beim Zuordnen, bei Reihenfolgen, beim Zeilenfinden
  und bei „Alle richtigen antippen“ anteilig; falsch gewählte Zeilen bzw. Antworten ziehen ab –
  wer einfach alles antippt, bekommt 0 Punkte),
  dazu ein **Zeitbonus** bis 750 Punkte: Er sinkt ab der ersten Sekunde gleichmäßig, ab
  15 Minuten gibt es keinen mehr – jede Sekunde zählt, Gleichstand an der Spitze ist kaum möglich.
  Der Bonus zählt nur anteilig zu den richtigen Antworten (Raten lohnt nicht). Theoretisch höchstens
  3 750 Punkte (nur bei 0 Sekunden), davon 80 % aus den Aufgaben; alles richtig in 4 Minuten ergibt
  3 550. Werte in `docs/app/einstellungen.js`
  (`challenge: { … }`).
- Der Timer läuft von der ersten bis zur letzten Aufgabe. Die **Lösungen** gibt es erst am Ende:
  Übersicht aller Fehler mit der richtigen Lösung.
- Die Auswertung zeigt außerdem die **Punkte je Thema** (schwächste oben) mit dem Link
  „📚 Mit den Lernkarten üben“. Er öffnet die Lernkarten mit genau diesem Thema ausgewählt
  (Adresse `…/kb1-diabetes/?thema=<Thementitel>`).
- Darunter steht eine **Schreibübung ohne Punkte** (bevorzugt aus einem Thema mit Fehlern): selbst
  formulieren, dann Musterantwort und Checkliste zur Selbstkontrolle aufdecken. Der Text wird
  nirgends gespeichert. Die Übungen stehen je Thema unter `schreiben: [ … ]` in `fragen.js`.
- Ein automatischer Test achtet darauf, dass sich die richtige Antwort nicht durch ihre Länge
  verrät (höchstens 20 % länger als die längste falsche, und nur selten die längste).
- Danach Eintrag in eine **eigene Highscore-Liste je Klasse** (Tabellenblätter
  `kb1-diabetes-challenge-3bfp2-1` usw.). Auf der Highscore-Seite wechseln die Reiter
  „🎮 Notfall-Run!“ / „🏁 Klausur-Challenge“. Zurücksetzen mit
  `…/highscore/?liste=kb1-diabetes&art=challenge&klasse=3bfp2-1&zuruecksetzen=SCHLÜSSEL`.
- **Aufgaben ändern:** `docs/<kartensatz>/fragen.js` – Anleitung oben in der Datei
  (bei Auswahlaufgaben ist immer die erste Antwort die richtige).
- **Ein-/Ausschalten:** in `docs/app/einstellungen.js` `challengeAn: true` (sichtbar, Stand jetzt)
  bzw. `false` (für die SuS unsichtbar). Auch ausgeschaltet lässt sie sich zum Ausprobieren mit
  `?vorschau=1` öffnen (z. B. `…/kb1-diabetes/?vorschau=1`).

## Karten ändern

Alle Texte eines Kartensatzes stehen in **`docs/<kartensatz>/karten.js`**, also
`docs/kb1-diabetes/karten.js` bzw. `docs/kb2-beratung/karten.js`.
Auf GitHub die Datei öffnen, auf den Stift („Edit this file“) klicken, ändern, unten „Commit changes“.
Nach 1–2 Minuten ist die Änderung online.

- Nur den Text **zwischen den einfachen Hochkommas** `' … '` ändern; Hochkommas, Kommas und
  Klammern `{ } [ ]` stehen lassen. Ein einfaches Hochkomma im Text schreiben Sie als `\'`.
- `**fett**` und `*kursiv*` funktionieren wie in der Ich-kann-Liste.
- Eine Karte hat `vorne` (Kompetenz), optional `fall` (Kasten mit Fall oder Aussage) oder
  `zeilen: ['…', '…']` (Falltext mit Zeilennummern wie in der Klausur),
  `hinten` (ein Text oder eine Liste von Stichpunkten) und optional `hinweis` (Kasten unten).
  `nr` (Nummer in der Ich-kann-Liste) und `afb` (z. B. `'I + II'`) erscheinen oben auf der Karte.
  Die genaue Anleitung steht oben in der Datei.
- Listen zum Nachschlagen: Eine Karte mit `hilfe: 'stopp'` bekommt unter der Karte einen Knopf
  (z. B. „📋 STOPP-Checkliste anzeigen“), der die Liste `hilfen: { stopp: { … } }` oben in
  `karten.js` in einem kleinen Fenster zeigt.
- Ganz oben in `karten.js` steht optional `hinweis: '…'` – ein Kasten auf der Startseite
  (bei beiden Kartensätzen: „In der Klausur kommt ein anderer Fall …“).
- Jedes Thema hat einen neutralen Namen (`titel: '…'`) – bewusst keine AB-Titel, weil die
  Arbeitsblätter in den Klassen unterschiedlich heißen.
  Ist das zu lang, setzt `titel: '…'` einen kürzeren Namen für die Liste und die Karten.
- Neue Karte: eine vorhandene Karte samt `{ … },` kopieren und darunter einfügen.

## GitHub Pages einschalten (einmalig)

1. Im Repository oben **Settings** → links **Pages**.
2. „Build and deployment“ → Source: **Deploy from a branch**.
3. Branch: **main**, Ordner: **/docs** → **Save**.
4. Nach etwa 1–5 Minuten sind die Seiten unter den Adressen oben erreichbar.

## Neuer Kartensatz für eine andere Ich-kann-Liste

1. Den Ordner `docs/kb1-diabetes/` kopieren, z. B. nach `docs/kb3-herzinsuffizienz/`
   (Ordnername = Teil der Adresse: klein, ohne Umlaute und Leerzeichen).
2. In der Kopie `karten.js` neu befüllen und dort `speicherName` ändern (z. B. `'kb3-herzinsuffizienz'`).
   In `index.html` und `manifest.json` den Titel anpassen.
3. In `docs/index.html` eine Zeile für den neuen Kartensatz ergänzen.
4. QR-Code erzeugen (siehe unten).
5. Für die automatischen Tests in `tests/lernkarten.test.js` oben bei `SAETZE` eine Zeile ergänzen.

Programmlogik und Gestaltung (`docs/app/`) gelten für alle Kartensätze gemeinsam.

## QR-Code

`qr/qr_kb1-diabetes.png` und `qr/qr_kb2-beratung.png` zeigen auf die Adressen der Kartensätze.
Neu erzeugen und gleich unten in die Ich-kann-Liste setzen:

```
pip install segno python-docx zxing-cpp pillow
python werkzeuge/qr_erzeugen.py kb1-diabetes 00_KB1_Ich_kann_Liste_Diabetes_v14_FINAL.docx
python werkzeuge/qr_erzeugen.py kb2-beratung 00_KB2_Ich_kann_Liste_Beratung_v11_FINAL.docx
```

Ergebnis: `…_mit_QR.docx` neben der Originaldatei, das Original bleibt unverändert. Die Ich-kann-Listen
selbst liegen bewusst nicht in diesem Repository, denn es ist öffentlich.

## Dateien

```
docs/                       ← alles, was GitHub Pages veröffentlicht
  index.html                ← Übersicht aller Kartensätze
  app/                      ← gemeinsame Programmlogik und Gestaltung
    einstellungen.js        ← Spielrunden und Highscore: Einstellungen und Texte
    lernkarten.js, lernkarten.css, highscore.js, icon-192.png, icon-512.png
  spiel/                    ← „Notfall-Run!“ (spiel/?satz=kb1-notfall)
  challenge/                ← Klausur-Challenge (challenge/?satz=kb1-diabetes)
  highscore/                ← Highscore-Listen (highscore/?liste=kb1-diabetes)
  siegerehrung/             ← Siegerehrung am Beamer und Nutzungsübersicht (nur Lehrkraft)
  kb1-diabetes/             ← Kartensatz KB I – Diabetes mellitus
    karten.js               ← ALLE Kartentexte
    fragen.js               ← Aufgabenpool der Klausur-Challenge
    index.html, manifest.json, sw.js (Offline-Speicher)
  kb2-beratung/             ← Kartensatz KB II – Beratung (gleicher Aufbau)
  kb1-notfall/, kb2-notfall/, eth-notfall/ ← Kartensätze Themenblock 2 Notfallsituationen (Klausur 15.12.2026)
qr/                         ← QR-Codes (PNG)
werkzeuge/qr_erzeugen.py    ← erzeugt QR-Codes und setzt sie in die Ich-kann-Liste
werkzeuge/highscore-apps-script.gs ← Skript für die Google-Tabelle (Highscore)
tests/                      ← automatische Tests (siehe tests/README.md)
```

Nach größeren Änderungen an `docs/app/` in jedem `docs/<kartensatz>/sw.js` die Zeile `var VERSION = 'v1';`
auf `'v2'` usw. erhöhen, dann erneuern alle Handys ihren Offline-Speicher. Textänderungen in
`karten.js` kommen auch ohne das an, sobald ein Handy Netz hat.
