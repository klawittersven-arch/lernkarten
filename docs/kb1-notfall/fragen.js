/* =====================================================================
 * KLAUSUR-CHALLENGE KB I – Notfallsituationen
 * Alle Aufgaben der Challenge stehen in dieser Datei (Aufgabenpool).
 * Bei jeder Challenge werden 20 Aufgaben gezogen – aus jedem Thema
 * mindestens eine – und in zufälliger Reihenfolge gestellt.
 * =====================================================================
 *
 * So ändern Sie eine Aufgabe (direkt auf GitHub: Stift „Edit this file“):
 *  - Nur den Text zwischen den einfachen Hochkommas  ' … '  ändern.
 *  - Hochkommas, Kommas am Zeilenende und Klammern { } [ ] bleiben stehen.
 *  - **fett** und *kursiv* funktionieren wie in den Lernkarten.
 *
 * Aufgabenarten:
 *   { typ: 'auswahl', frage: '…', antworten: ['RICHTIG', 'falsch', 'falsch', 'falsch'] }
 *       → Die ERSTE Antwort ist immer die richtige; die App mischt die Reihenfolge.
 *   { typ: 'richtigfalsch', aussage: '…', richtig: true oder false, erklaerung: '…' }
 *   { typ: 'zuordnen', frage: '…', zuordnung: { 'Gruppe A': ['…', '…'], 'Gruppe B': ['…'] } }
 *       → Jeder Eintrag wird einer Gruppe zugeordnet (Teilpunkte je richtigem Eintrag).
 *         Eine Gruppe mit [] ist nur eine zusätzliche, falsche Wahlmöglichkeit.
 *   { typ: 'reihenfolge', frage: '…', schritte: ['erster', 'zweiter', '…'] }
 *       → Schritte in der richtigen Reihenfolge eintragen; die App mischt sie.
 *   { typ: 'zahl', frage: '…', loesung: 11.9, toleranz: 0.1, einheit: 'mmol/l' }
 *       → Zahlen mit Punkt schreiben (11.9); als richtig gilt loesung ± toleranz.
 *   { typ: 'zeile', frage: '…', zeilen: ['Zeile 1', 'Zeile 2', '…'], richtig: [2, 4] }
 *       → Falltext mit Zeilennummern; die SuS tippen die passenden Zeilen an
 *         (richtig = Nummern ab 1; Teilpunkte, falsch gewählte Zeilen ziehen ab).
 *   { typ: 'mehrfach', frage: '…', richtig: ['…', '…'], falsch: ['…', '…'] }
 *       → „Alle richtigen antippen“; die App mischt die Antworten
 *         (Teilpunkte; falsch gewählte Antworten ziehen ab – wer alles antippt, bekommt 0).
 * Optional bei jeder Aufgabe: fall: '…' (eingerahmter Fall) und
 * erklaerung: '…' (erscheint in der Auswertung bei den Lösungen).
 *
 * Je Thema:
 *   gewicht: 0 bis 3 – wie oft das Thema über die eine Pflichtaufgabe hinaus
 *            drankommt (Klausurrelevanz). 0 = genau eine Aufgabe je Challenge.
 *   schreiben: [ { typ: 'schreiben', frage: '…', fall: '…', muster: ['…'], checkliste: ['…'] } ]
 *            – optionale Schreibübungen ohne Punkte; eine davon erscheint in der Auswertung.
 * ===================================================================== */

var CHALLENGE_FRAGEN = {
  satz: 'kb1-notfall',

  themen: [

    /* ------------------------------------------------------------------ */
    {
      titel: 'Kreislauf und Schock',
      gewicht: 1,
      fragen: [
        { typ: 'auswahl',
          frage: 'Warum kann der Blutdruck zu Beginn eines Schocks noch **fast normal** sein?',
          antworten: [
            'Der Sympathikus steigert den Puls und verengt die Gefäße – der Körper gleicht aus.',
            'Das Herz pumpt im Schock immer mehr Blut, weil sich dabei alle Gefäße weit stellen.',
            'Der Blutdruck wird am Arm gemessen, dort fällt er immer erst ganz zum Schluss.',
            'Das Blut wird im Schock dicker und hält dadurch den Druck in den Gefäßen hoch.'
          ] },
        { typ: 'reihenfolge',
          frage: 'Bringen Sie die Schritte der **Schockspirale** in die richtige Reihenfolge.',
          schritte: [
            'Die Zellen bekommen zu wenig Sauerstoff.',
            'Energie ohne Sauerstoff: Laktat entsteht, das Blut wird sauer.',
            'Die Gefäße werden weit und durchlässig, Flüssigkeit tritt aus.',
            'Weniger Blut fließt zum Herzen zurück, der Blutdruck fällt.',
            'Die Organe versagen.'
          ] },
        { typ: 'zuordnen',
          frage: 'Ordnen Sie die Zeichen der **Früh-** oder der **Spätphase** eines Schocks zu.',
          zuordnung: {
            'Frühphase': ['Puls über 100/min, Blutdruck noch normal', 'Haut blass, kühl und feucht', 'unruhig, ängstlich'],
            'Spätphase': ['systolischer Blutdruck unter 100 mmHg, fällt weiter', 'Lippen und Finger bläulich, klebriger Schweiß', 'teilnahmslos, benommen']
          } },
        { typ: 'zuordnen',
          frage: 'Ordnen Sie jede Ursache der passenden **Schockform** zu.',
          zuordnung: {
            'hypovolämisch': ['starke Blutung', 'großflächige Verbrennung'],
            'distributiv': ['allergische Reaktion auf ein Medikament', 'Verletzung des Rückenmarks'],
            'kardiogen': ['Herzinfarkt'],
            'obstruktiv': ['Lungenembolie']
          } },
        { typ: 'mehrfach',
          frage: 'Welche Befunde sind **Frühzeichen** eines Schocks? Tippen Sie alle richtigen an.',
          richtig: ['Puls steigt über 100/min', 'blasse, kühle, feuchte Haut', 'Unruhe, Angst', 'weniger Urin'],
          falsch: ['Puls wird langsamer', 'systolischer Blutdruck unter 80 mmHg', 'Bewusstlosigkeit'] },
        { typ: 'auswahl',
          frage: 'Puls 121/min, Blutdruck 110/75 mmHg, Schockindex 1,1. Eine Kollegin meint, das sei unbedenklich. Wie beurteilen Sie das – und warum?',
          antworten: [
            'Warnzeichen: Ein Schockindex über 1 spricht für einen Schock – auch über 100 mmHg.',
            'Unbedenklich: Solange der systolische Wert über 100 mmHg liegt, ist kein Schock da.',
            'Unbedenklich: Ein Schockindex zwischen 1 und 1,5 ist bei älteren Menschen normal.',
            'Warnzeichen: Ab einem Schockindex von 1,1 muss man immer sofort reanimieren.'
          ] },
        { typ: 'auswahl',
          frage: 'Woran erkennen Pflegende, dass im Schock die **Niere** versagt?',
          antworten: [
            'Die Niere scheidet kaum noch Urin aus.',
            'Der Urin wird sehr hell und reichlich.',
            'Die Person hat starke Schmerzen im Rücken.',
            'Die Haut färbt sich gelb.'
          ] },
        { typ: 'auswahl',
          frage: 'Was bewirken **RAAS und ADH**, wenn der Blutdruck sinkt?',
          antworten: [
            'Sie halten Wasser und Natrium zurück und verengen die Gefäße.',
            'Sie weiten die Gefäße und lassen mehr Urin ausscheiden.',
            'Sie senken den Puls, damit das Herz geschont wird.',
            'Sie lösen kleine Gerinnsel auf, damit das Blut wieder besser fließen kann.'
          ] },
        { typ: 'auswahl',
          frage: 'Wie verändert sich die **Haut** im kompensierten Schock – und warum?',
          antworten: [
            'blass und kühl, weil die Gefäße der Haut eng werden (Zentralisation)',
            'rot und warm, weil der Körper das Blut in die Haut schickt, um Wärme abzugeben',
            'gelb, weil die Leber im Schock sofort ihre Arbeit einstellt',
            'unverändert rosig, weil die Haut im Schock bevorzugt versorgt wird'
          ] }
      ],
      schreiben: [
        { typ: 'schreiben',
          frage: 'Beurteilen Sie die Aussage der Kollegin. Erläutern Sie dabei, wie der Körper von Frau Ilić den Blutdruck noch hält.',
          fall: 'Frau Ilić (58) wurde heute am Knie operiert. Der Verband ist durchgeblutet. Puls 112/min (vorhin 78/min), Blutdruck 116/78 mmHg (vorhin 124/80 mmHg). Ihre Haut ist blass und kühl. Eine Kollegin sagt: „Der Blutdruck ist doch fast wie vorhin – ein Schock ist das nicht.“',
          muster: [
            'Die Aussage ist falsch. Der Puls ist deutlich gestiegen, die Haut ist blass und kühl – das sind Frühzeichen eines Schocks.',
            'Sinkt der Blutdruck, melden das die Barorezeptoren. Der Sympathikus wird aktiviert: Das Herz schlägt schneller und kräftiger, die Gefäße in Haut, Muskeln, Nieren und Darm werden eng (Zentralisation). RAAS und ADH halten zusätzlich Wasser zurück.',
            'So bleibt der Blutdruck eine Zeit lang fast normal (Kompensation). Er fällt erst spät – ein fast normaler Wert schließt einen Schock deshalb nicht aus.'
          ],
          checkliste: [
            'Ein klares Urteil?',
            'Frühzeichen aus dem Fall genannt?',
            'Sympathikus und Zentralisation erklärt?',
            'Begründet, dass der Blutdruck erst spät fällt?'
          ] },
        { typ: 'schreiben',
          frage: 'Beschreiben Sie die Schockspirale in Schritten. Erklären Sie, warum man von einer „Spirale“ spricht.',
          muster: [
            'Die Ursache bleibt bestehen, der Ausgleich reicht nicht mehr. Die Zellen bekommen zu wenig Sauerstoff.',
            'Sie gewinnen Energie ohne Sauerstoff (anaerob). Dabei entsteht Laktat, das Blut wird sauer (Azidose).',
            'Die Gefäße erschlaffen und werden weit und durchlässig. Flüssigkeit tritt ins Gewebe aus, das Blut „versackt“.',
            'Noch weniger Blut fließt zum Herzen zurück, der Blutdruck fällt – die Organe bekommen noch weniger Sauerstoff. Am Ende stehen Organversagen und Tod.',
            '„Spirale“: Jede Folge verstärkt die Ursache – ein Teufelskreis.'
          ],
          checkliste: [
            'Sauerstoffmangel und Laktat (Azidose) genannt?',
            'Weite, durchlässige Gefäße beschrieben?',
            'Blutdruckabfall und Organversagen am Ende?',
            'Den Begriff „Spirale“ erklärt?'
          ] }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      titel: 'Schockformen und Sofortmaßnahmen',
      gewicht: 3,
      fragen: [
        { typ: 'auswahl',
          frage: 'Herr S. hat nach einem Kopfsprung Nackenschmerzen und kann die Beine nicht bewegen. Puls 50/min, Blutdruck 80/45 mmHg, die Haut an den Beinen ist warm. Welche Schockform liegt am ehesten vor?',
          antworten: [
            'neurogener Schock',
            'hypovolämischer Schock',
            'kardiogener Schock',
            'anaphylaktischer Schock'
          ] },
        { typ: 'auswahl',
          frage: 'Nach einem Wespenstich ist Frau P. heiser und atmet pfeifend (28/min). Blutdruck 90/60 mmHg. Wie positionieren Sie sie – und warum?',
          antworten: [
            'Oberkörper hoch, weil die Atemnot das Leitsymptom ist.',
            'Flach mit Beinen hoch, weil der Blutdruck niedrig ist.',
            'Stabile Seitenlage, weil sie bestimmt gleich bewusstlos wird.',
            'Auf die Bettkante setzen, damit sie besser abhusten kann.'
          ] },
        { typ: 'zuordnen',
          frage: 'Welche Positionierung passt zum **Leitsymptom**?',
          zuordnung: {
            'Oberkörper hoch': ['Atemnot steht im Vordergrund'],
            'flach, Beine hoch': ['Schockzeichen ohne Atemnot'],
            'stabile Seitenlage': ['bewusstlos, Atmung normal'],
            'nicht bewegen': ['Verdacht auf Wirbelsäulenverletzung']
          } },
        { typ: 'zuordnen',
          frage: 'Anaphylaxie: Wer darf diese Maßnahme durchführen?',
          zuordnung: {
            'selbst (eigenverantwortlich)': ['Infusion stoppen, Zugang belassen', 'nach Leitsymptom lagern', 'Hilfe holen'],
            'nur nach Anordnung oder SOP': ['Adrenalin i. m. geben', 'Sauerstoff geben', 'Antihistaminikum geben'],
            'ärztliche Aufgabe': ['Diagnose „anaphylaktischer Schock“ stellen']
          } },
        { typ: 'auswahl',
          frage: 'Warum ist **Adrenalin i. m.** bei einer Anaphylaxie das Mittel der ersten Wahl?',
          antworten: [
            'Es wirkt am schnellsten, hebt den Blutdruck und weitet die Bronchien.',
            'Es blockiert nur das Histamin und wirkt deshalb besonders sanft.',
            'Es wirkt erst nach Stunden, schützt dafür aber lange vor einem Rückfall.',
            'Es beruhigt die Person, sodass sie weniger Sauerstoff braucht.'
          ] },
        { typ: 'mehrfach',
          frage: 'Welche Zeichen passen zu einem **anaphylaktischen Schock**? Tippen Sie alle richtigen an.',
          richtig: ['Quaddeln und Juckreiz', 'Heiserkeit, Atemnot', 'schneller Puls, Blutdruck fällt', 'Übelkeit, Bauchkrämpfe'],
          falsch: ['langsamer Puls trotz niedrigem Blutdruck', 'Lähmung beider Beine'] },
        { typ: 'auswahl',
          frage: 'Eine Kollegin sagt bei einer Anaphylaxie: „Geben wir erst mal das Antihistaminikum. Adrenalin ist zu heftig.“ Wie beurteilen Sie das – und warum?',
          antworten: [
            'Falsch: Adrenalin i. m. hat Vorrang; das Antihistaminikum wirkt zu langsam und zu schwach.',
            'Richtig: Ein Antihistaminikum reicht bei jeder Anaphylaxie und hat weniger Nebenwirkungen.',
            'Richtig: Adrenalin darf man erst geben, wenn ein Kreislaufstillstand eingetreten ist.',
            'Falsch: Zuerst muss immer Kortison gegeben werden, danach erst das Antihistaminikum.'
          ] },
        { typ: 'reihenfolge',
          frage: 'Frau Maler: Bringen Sie die **Kausalkette** bis zum Kreislaufstillstand in die richtige Reihenfolge.',
          schritte: [
            'Immobilität nach der Hüft-TEP',
            'tiefe Beinvenenthrombose',
            'Lungenembolie',
            'obstruktiver Schock',
            'Kreislaufstillstand'
          ] },
        { typ: 'auswahl',
          frage: 'Warum ist der Puls beim **neurogenen Schock** langsam oder normal?',
          antworten: [
            'Der Sympathikus fällt aus, der Körper kann nicht gegensteuern.',
            'Das Herz hat noch genug Volumen und muss deshalb nicht schneller schlagen.',
            'Histamin verlangsamt den Herzschlag sehr stark.',
            'Die Person ist ruhig, weil sie unterhalb nichts mehr spürt.'
          ] },
        { typ: 'mehrfach',
          frage: 'Hypovolämischer Schock ohne Atemnot: Welche Sofortmaßnahmen sind richtig? Tippen Sie alle richtigen an.',
          richtig: ['Blutung stillen', 'flach lagern, Beine hoch', 'zudecken, nicht allein lassen', 'Vitalzeichen engmaschig überwachen'],
          falsch: ['viel zu trinken geben', 'aufsetzen, damit der Kreislauf in Schwung kommt'] },
        { typ: 'auswahl',
          frage: 'Bei der **Zentralisation** wird das Blut …',
          antworten: [
            'zu Gehirn und Herz umverteilt.',
            'vor allem zu Haut und Nieren geleitet.',
            'gezielt in den Beinen gesammelt.',
            'aus der Lunge in den Bauch verschoben.'
          ] },
        { typ: 'auswahl',
          frage: 'Was haben der hypovolämische, der anaphylaktische und der neurogene Schock **gemeinsam**?',
          antworten: [
            'Der Blutdruck fällt, die Organe bekommen zu wenig Sauerstoff.',
            'Bei allen dreien ist der Puls langsam, weil der Sympathikus ausfällt.',
            'Die Ursache ist bei allen drei Schockformen ein Blutverlust.',
            'Die Haut ist bei allen dreien warm, trocken und rosig.'
          ] },
        { typ: 'mehrfach',
          frage: 'Welche Ursachen können zu einem **hypovolämischen Schock** führen? Tippen Sie alle richtigen an.',
          richtig: ['starke Blutung nach außen', 'Magen-Darm-Blutung', 'großflächige Verbrennung', 'starker Durchfall und Erbrechen'],
          falsch: ['Herzinfarkt', 'Insektenstich bei einer Allergie'] },
        { typ: 'auswahl',
          frage: 'Warum zählen der anaphylaktische und der neurogene Schock zu den **distributiven** Schockformen?',
          antworten: [
            'Die Gefäße sind weit gestellt (relativer Volumenmangel).',
            'Bei beiden verliert der Körper sehr viel Blut nach außen.',
            'Bei beiden versagt das Herz als Pumpe.',
            'Bei beiden behindert ein Gerinnsel den Blutfluss.'
          ] }
      ],
      schreiben: [
        { typ: 'schreiben',
          frage: 'Identifizieren Sie die Schockform bei Frau Lorenz. Begründen Sie Ihre Einschätzung mit mindestens vier Befunden aus der Situation.',
          fall: 'Frau Lorenz (52) hat eine Fischallergie. 15 Minuten nach einem Essen mit Fischsauce kratzt sie sich, am Bauch sind Quaddeln. „Mir ist so schwindelig und übel.“ Sie ist blass und unruhig. Puls 124/min, Blutdruck 86/52 mmHg (morgens: 72/min, 128/78 mmHg).',
          muster: [
            'Bei Frau Lorenz liegt ein anaphylaktischer Schock vor.',
            'Die Beschwerden beginnen 15 Minuten nach dem Essen mit Fischsauce – sie hat eine bekannte Fischallergie. Die Haut zeigt Juckreiz und Quaddeln. Der Kreislauf ist beteiligt: Puls 124/min, der Blutdruck ist von 128/78 auf 86/52 mmHg gefallen, sie ist blass und schwindelig. Dazu kommt Übelkeit.'
          ],
          checkliste: [
            'Die Schockform benannt?',
            'Mindestens vier Befunde aus dem Fall genannt?',
            'Die Kreislaufbeteiligung genannt?'
          ] },
        { typ: 'schreiben',
          frage: 'Was tun Sie bei Herrn Martens, bis der Rettungsdienst da ist? Beschreiben Sie Ihre Sofortmaßnahmen und begründen Sie, wie Sie ihn positionieren.',
          fall: 'Herr Martens (74) wird in der Tagespflege von einer Wespe in die Oberlippe gestochen. Nach 5 Minuten: Lippe stark geschwollen, Quaddeln am Hals, kloßige Stimme, pfeifende Einatmung. AF 28/min, Puls 124/min, Blutdruck 92/60 mmHg. Keine Ärztin im Haus, kein Notfallset.',
          muster: [
            'Hilfe holen: Eine Kollegin setzt den Notruf 112 ab; Herrn Martens nicht allein lassen.',
            'Oberkörper hoch, weil Atemnot und Schwellung im Vordergrund stehen – keine Schocklage. Nicht aufstehen lassen.',
            'Vitalzeichen engmaschig überwachen (Atmung, Puls, Blutdruck, Bewusstsein).',
            'Beengende Kleidung am Hals öffnen, Einstichstelle kühlen.',
            'Nichts essen oder trinken lassen; Uhrzeit, Werte und Maßnahmen notieren. Adrenalin i. m. und Sauerstoff nur n. ä. A. – hier durch die Notärztin.'
          ],
          checkliste: [
            'Mindestens fünf Maßnahmen beschrieben?',
            'Positionierung mit dem Leitsymptom begründet?',
            'Medikamente und Sauerstoff als „nach Anordnung“ gekennzeichnet?'
          ] }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      titel: 'Verletzungen an Armen und Beinen',
      gewicht: 2,
      fragen: [
        { typ: 'reihenfolge',
          frage: 'Lebensbedrohliche Blutung am Unterarm: Bringen Sie Ihr Vorgehen in die richtige Reihenfolge („NA DANN“).',
          schritte: [
            'Gefahr beseitigen, Handschuhe, um Hilfe rufen',
            'fest direkt auf die Wunde drücken',
            'Druckverband anlegen',
            'Tourniquet, wenn die Blutung so nicht steht',
            'Uhrzeit notieren, nicht lockern',
            'nicht allein lassen, Schockzeichen beobachten'
          ] },
        { typ: 'auswahl',
          frage: 'Wo legen Sie ein **Tourniquet** an?',
          antworten: [
            '5–7 cm oberhalb der Wunde, nicht über einem Gelenk',
            'direkt auf der Wunde, damit der Druck dort am größten ist',
            'auf dem nächsten Gelenk, weil es dort besonders gut hält',
            'unterhalb der Wunde, damit kein Blut mehr nachfließen kann'
          ] },
        { typ: 'mehrfach',
          frage: 'Welche Regeln gelten für ein **Tourniquet**? Tippen Sie alle richtigen an.',
          richtig: ['Uhrzeit der Anlage notieren', 'fest anziehen, bis die Blutung steht', 'nicht wieder lockern'],
          falsch: ['nach 10 Minuten kurz lockern', 'möglichst spät anlegen', 'direkt über dem Ellenbogen anlegen'] },
        { typ: 'auswahl',
          frage: '„Man bindet bei jeder starken Blutung sofort ab.“ Wie beurteilen Sie die Aussage – und warum?',
          antworten: [
            'Falsch: Erst drücken und Druckverband – abbinden, wenn die Blutung so nicht steht.',
            'Richtig: Ein Tourniquet ist bei jeder Blutung die schnellste und sicherste Maßnahme.',
            'Falsch: Ein Tourniquet darf nur eine Ärztin oder ein Arzt anlegen, nie die Pflege.',
            'Richtig: Druck auf die Wunde gilt als veraltet und wird heute nicht mehr empfohlen.'
          ] },
        { typ: 'zuordnen',
          frage: 'Offene Fraktur: Ordnen Sie jeder Maßnahme ihre **Begründung** zu.',
          zuordnung: {
            'sonst kommen Keime an den Knochen': ['Wunde steril abdecken'],
            'sonst werden Gefäße und Nerven verletzt': ['Knochen nicht zurückschieben'],
            'jede Bewegung macht Schmerzen und Schäden': ['in der vorgefundenen Lage ruhigstellen'],
            'so erkenne ich Schäden an Gefäßen und Nerven': ['DMS unterhalb des Bruchs kontrollieren']
          } },
        { typ: 'auswahl',
          frage: 'Wie versorgen Sie ein **abgetrenntes Fingerglied** für den Transport?',
          antworten: [
            'in sterile Kompressen und einen Beutel, diesen in einen Beutel mit Eiswasser',
            'gründlich unter fließendem Wasser reinigen und dann direkt auf Eis legen',
            'in ein verschlossenes Glas mit Desinfektionsmittel legen und mitgeben',
            'trocken in ein Tuch wickeln und zum Wärmen in die Jackentasche stecken'
          ] },
        { typ: 'auswahl',
          frage: 'Woran erkennen Sie eine **offene Fraktur**?',
          antworten: [
            'Die Haut über dem Bruch ist verletzt, manchmal sieht man Knochen.',
            'Der Bruch tut deutlich stärker weh als ein geschlossener Bruch.',
            'Das Bein ist stark geschwollen und blau verfärbt.',
            'Die Person kann den Fuß unterhalb des Bruchs nicht bewegen.'
          ] },
        { typ: 'zeile',
          frage: 'Ein Kollege berichtet, wie er Herrn Wolf (offene Unterschenkelfraktur) versorgt hat. Tippen Sie die **drei Zeilen** an, in denen er falsch gehandelt hat.',
          zeilen: [
            '„Ich habe Herrn Wolf im Garten gefunden.',
            'Ich habe sofort Einmalhandschuhe angezogen. Ein Knochenstück war zu sehen.',
            'Ich habe es vorsichtig zurückgeschoben, dann war die Wunde zu.',
            'Danach habe ich die Wunde mit einer sterilen Kompresse abgedeckt.',
            'Mit dem Gärtner habe ich Herrn Wolf auf die Bank geholfen.',
            'Am Fuß habe ich geprüft, ob er warm ist und ob er die Zehen bewegen kann.',
            'Er hat auch gespürt, wo ich ihn berühre. Er war ganz blass.',
            'Deshalb habe ich ihm ein Glas Wasser gegeben, damit es ihm besser geht.“'
          ],
          richtig: [3, 5, 8],
          erklaerung: 'Z. 3: Knochen nicht zurückschieben. Z. 5: nicht aufstehen lassen, ruhigstellen. Z. 8: nichts zu trinken geben – „blass“ ist ein Schockzeichen.' },
        { typ: 'mehrfach',
          frage: 'Welche Zeichen sprechen für eine **lebensbedrohliche Blutung**? Tippen Sie alle richtigen an.',
          richtig: ['Blut spritzt stoßweise', 'hellrotes Blut', 'in kurzer Zeit sehr viel Blut'],
          falsch: ['dunkles Blut sickert langsam', 'die Wunde ist schon verschorft'] },
        { typ: 'mehrfach',
          frage: 'Amputationsverletzung: Wie versorgen Sie den **Stumpf**? Tippen Sie alle richtigen an.',
          richtig: ['fest auf die Wunde drücken', 'Stumpfverband mit Druckpolster', 'steril abdecken', 'Schockzeichen beobachten'],
          falsch: ['den Stumpf unter fließendem Wasser abspülen', 'den Stumpf direkt auf Eis legen'] },
        { typ: 'auswahl',
          frage: 'In einer Wunde am Oberschenkel steckt noch ein **Messer**. Was tun Sie damit?',
          antworten: [
            'Es bleibt drin – ich polstere es ab und mache es fest.',
            'Ich ziehe es vorsichtig heraus und drücke dann fest auf die Wunde.',
            'Ich ziehe es heraus und spüle die Wunde gründlich mit Wasser aus.',
            'Ich lasse es drin und lege direkt an der Wunde ein Tourniquet an.'
          ] }
      ],
      schreiben: [
        { typ: 'schreiben',
          frage: 'Eine Mitschülerin hat noch nie eine starke Blutung versorgt. Beschreiben Sie ihr Schritt für Schritt, wie Sie die Blutung bei Herrn Demir stillen, und begründen Sie die Reihenfolge.',
          fall: 'Der Koch Herr Demir hat sich an der laufenden Aufschnittmaschine tief in den rechten Unterarm geschnitten. Hellrotes Blut spritzt stoßweise aus der Wunde. Eine Kollegin setzt den Notruf ab.',
          muster: [
            'Eigenschutz: Aufschnittmaschine ausschalten bzw. Stecker ziehen, Einmalhandschuhe anziehen.',
            'Herrn Demir hinsetzen, sofort fest direkt auf die Wunde drücken – das stoppt die Blutung am schnellsten. Dann Druckverband anlegen, damit der Druck bleibt, wenn die Hände frei werden (Wundauflage, Druckpolster; blutet es durch: zweites Polster; Nagelbettprobe).',
            'Steht die lebensbedrohliche Blutung so nicht: so früh wie möglich ein Tourniquet 5–7 cm oberhalb der Wunde anlegen, nicht über einem Gelenk.',
            'Uhrzeit notieren, nicht lockern, an den Rettungsdienst übergeben; Schockzeichen beobachten, nicht allein lassen.'
          ],
          checkliste: [
            'Vier Schritte in der richtigen Reihenfolge?',
            'Jeder Schritt mit Fallbezug (z. B. Maschine ausschalten)?',
            'Die Reihenfolge begründet (z. B. Druck stoppt die Blutung am schnellsten)?',
            'Tourniquet: Ort, Uhrzeit, nicht lockern?'
          ] },
        { typ: 'schreiben',
          frage: 'Welche zwei Maßnahmen sind bei diesem offenen Bruch besonders wichtig? Nennen Sie sie und begründen Sie jede mit „weil …“ oder „sonst …“.',
          fall: 'Eine Bewohnerin ist gestürzt. Am linken Unterarm ist eine Wunde, ein Knochenstück ist zu sehen. Sie ist wach, die Blutung ist gering. Der Notruf ist abgesetzt.',
          muster: [
            'Ich decke die Wunde steril ab, weil sonst Keime an den Knochen gelangen (Knochenentzündung).',
            'Ich schiebe den Knochen nicht zurück und stelle den Arm in der vorgefundenen Lage gepolstert ruhig, weil jede Bewegung Gefäße, Nerven und Weichteile weiter schädigt und Schmerzen macht.'
          ],
          checkliste: [
            'Zwei verschiedene Maßnahmen?',
            'Jede Maßnahme mit „weil …“ oder „sonst …“ begründet?'
          ] }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      titel: 'Verletzungen an Wirbelsäule und Rumpf',
      gewicht: 0,
      fragen: [
        { typ: 'mehrfach',
          frage: 'Herr Pfeiffer (79, Diabetes, Brille) ist rückwärts die Treppe hinuntergestürzt. Welche Befunde sind **Hinweise auf eine Wirbelsäulenverletzung**? Tippen Sie alle richtigen an.',
          richtig: ['Sturz mit Kopfanprall', 'Nackenschmerzen', 'Kribbeln in beiden Händen'],
          falsch: ['Diabetes mellitus', 'Schürfwunde am Ellenbogen', 'zerbrochene Brille'] },
        { typ: 'auswahl',
          frage: 'Warum soll eine Person mit Verdacht auf eine Wirbelsäulenverletzung **möglichst nicht bewegt** werden?',
          antworten: [
            'Jede Bewegung kann das Rückenmark quetschen – es droht eine Querschnittlähmung.',
            'Die Person soll sich zuerst ausruhen, damit sie später nicht so müde wird.',
            'Jede Bewegung erhöht den Blutdruck und führt dadurch schnell zu einem Schock.',
            'Wer sich bewegt, kühlt schneller aus und bekommt dann leicht eine Erkältung.'
          ] },
        { typ: 'zuordnen',
          frage: 'Welche Ausfälle drohen bei welcher **Höhe** der Rückenmarksverletzung?',
          zuordnung: {
            'Tetraplegie mit Atemlähmung': ['HWS, sehr hoch'],
            'Tetraplegie': ['HWS'],
            'Paraplegie': ['BWS oder LWS']
          } },
        { typ: 'auswahl',
          frage: 'Welcher Verlauf spricht am ehesten für eine **innere Blutung**?',
          antworten: [
            'Puls 76 → 88 → 104/min, der Abstand der Blutdruckwerte wird kleiner',
            'Puls 104 → 88 → 76/min, der Blutdruck bleibt über Stunden gleich',
            'Puls 70/min und Blutdruck 96/58 mmHg – genau wie am Vortag',
            'Puls 112/min direkt nach 50 m Gehen, nach 5 Minuten Ruhe 84/min'
          ] },
        { typ: 'zahl',
          frage: 'Finn hat um 07:20 Uhr einen Blutdruck von 118/88 mmHg. Wie groß ist der **Abstand** zwischen oberem und unterem Wert?',
          loesung: 30,
          toleranz: 0,
          einheit: 'mmHg',
          erklaerung: '118 – 88 = 30 mmHg. Um 06:00 Uhr waren es noch 46 mmHg – der Abstand wird kleiner, weil die Gefäße eng werden.' },
        { typ: 'auswahl',
          frage: 'Warum wird eine innere Blutung bei jungen Menschen oft **erst spät** erkannt?',
          antworten: [
            'Sie gleichen lange aus – der Blutdruck fällt erst spät.',
            'Eine innere Blutung verursacht keinerlei Beschwerden.',
            'Das Blut fließt über den Darm sofort nach außen ab.',
            'Der Puls sinkt dabei, deshalb fällt sie nicht auf.'
          ] },
        { typ: 'auswahl',
          frage: 'Jana (24): Puls 70/min, Blutdruck 96/58 mmHg (gestern 72/min, 98/60 mmHg). Haut warm und rosig, sie fühlt sich wohl. Wie beurteilen Sie das?',
          antworten: [
            'Kein Schock: Die Werte sind stabil, die Haut ist rosig, sie hat keine Beschwerden.',
            'Schock: Der systolische Blutdruck liegt unter 100 mmHg, das reicht als Zeichen.',
            'Schock: Der Schockindex liegt bei Jana schon deutlich über 1.',
            'Kein Schock, aber sofort den Notruf wählen wegen des niedrigen Blutdrucks.'
          ] },
        { typ: 'auswahl',
          frage: 'Woran können Sie einen **neurogenen Schock** von einem Schock durch eine innere Blutung unterscheiden?',
          antworten: [
            'Der Puls ist langsam oder normal statt schnell.',
            'Der Blutdruck ist niedrig.',
            'Die Person hat Durst und ist blass.',
            'Die Atmung ist schnell, der Puls rast, die Haut ist kalt.'
          ] }
      ],
      schreiben: [
        { typ: 'schreiben',
          frage: 'Herr Pfeiffer möchte, dass Sie ihm aufhelfen. Begründen Sie, warum Sie das nicht tun, und beschreiben Sie, was Sie stattdessen tun.',
          fall: 'Herr Pfeiffer (79) ist rückwärts sechs Stufen gestürzt und mit dem Kopf gegen die Wand geprallt. „Mein Nacken tut so weh. Und meine Hände kribbeln.“ Er ruft: „Helfen Sie mir hoch!“',
          muster: [
            'Der Sturz mit Kopfanprall, die Nackenschmerzen und das Kribbeln in beiden Händen weisen auf eine Verletzung der Halswirbelsäule mit Beteiligung des Rückenmarks hin. Jede Bewegung kann das Rückenmark weiter schädigen – es droht eine Querschnittlähmung, bei hoher Verletzung eine Atemlähmung.',
            'Maßnahme: Ich halte seinen Kopf mit beiden Händen in der vorgefundenen Lage, bitte ihn, still zu liegen, und lasse ihn nicht aufsetzen oder aufstehen.'
          ],
          checkliste: [
            'Hinweise aus dem Fall genannt?',
            'Folge der Bewegung (Querschnittlähmung) erklärt?',
            'Eine Maßnahme genau beschrieben?'
          ] },
        { typ: 'schreiben',
          frage: 'Identifizieren Sie am Verlauf der Vitalzeichen Hinweise auf eine innere Blutung. Begründen Sie, ob Sie weiter beobachten, nachmessen oder einen Notfall melden.',
          fall: 'Herr Kaya (34) hatte gestern einen Autounfall, der Gurt hat stark auf seinen Bauch gedrückt. 14:00 Uhr: Puls 80/min, RR 126/80 · 15:00 Uhr: Puls 94/min, RR 124/86 · 15:30 Uhr: Puls 108/min, RR 118/90 mmHg. Er ist blass und unruhig: „Mein Bauch tut weh. Und ich hab so Durst.“',
          muster: [
            'Der Puls steigt von Messung zu Messung: 80 → 94 → 108/min.',
            'Der Abstand zwischen oberem und unterem Blutdruckwert wird kleiner: 46 → 38 → 28 mmHg.',
            'Dazu kommen Blässe, Unruhe, Durst und Bauchschmerzen – Hinweise auf eine innere Blutung mit Volumenmangel.',
            'Ich melde einen Notfall: Die Werte zeigen einen Trend über mehrere Messungen, und er hat Beschwerden. Ich rufe sofort die Ärztin oder den Arzt und lasse ihn nicht allein. Junge Menschen gleichen lange aus – der Blutdruck fällt erst spät.'
          ],
          checkliste: [
            'Den Puls-Verlauf mit Werten genannt?',
            'Den kleiner werdenden Abstand der Blutdruckwerte erkannt?',
            'Weitere Zeichen aus dem Fall genannt?',
            'Eine klare Entscheidung (Notfall melden) begründet?'
          ] }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      titel: 'Atemwegsverlegung',
      gewicht: 2,
      fragen: [
        { typ: 'zuordnen',
          frage: 'Leichte oder schwere **Atemwegsverlegung**?',
          zuordnung: {
            'leichte Verlegung': ['hustet kräftig und laut', 'kann sprechen: „Geht schon …“'],
            'schwere Verlegung': ['Husten wird leise und kraftlos', 'kann nicht mehr sprechen', 'greift sich mit beiden Händen an den Hals']
          } },
        { typ: 'reihenfolge',
          frage: 'Bringen Sie den **Weg der Luft** in die richtige Reihenfolge.',
          schritte: ['Nase oder Mund', 'Rachen', 'Kehlkopf', 'Luftröhre', 'Hauptbronchus', 'Lungenbläschen'] },
        { typ: 'reihenfolge',
          frage: 'Schwere Atemwegsverlegung bei einem Erwachsenen: Bringen Sie Ihr Vorgehen in die richtige Reihenfolge.',
          schritte: [
            'Hilfe rufen, Notruf veranlassen',
            'bis zu 5 Schläge zwischen die Schulterblätter',
            'bis zu 5 Oberbauchkompressionen',
            '5 Schläge und 5 Kompressionen im Wechsel',
            'danach ärztlich untersuchen lassen'
          ] },
        { typ: 'auswahl',
          frage: 'Ein Bewohner hustet kräftig und sagt: „Ich hab mich verschluckt.“ Was tun Sie?',
          antworten: [
            'zum Husten auffordern, bei ihm bleiben und beobachten',
            'sofort kräftig mit der flachen Hand auf den Rücken klopfen',
            'ein Glas Wasser geben, damit der Bissen rutscht',
            'sofort den Heimlich-Handgriff anwenden'
          ] },
        { typ: 'auswahl',
          frage: 'Ein **Säugling** (8 Monate) hat eine schwere Atemwegsverlegung. Was ist richtig?',
          antworten: [
            '5 Rückenschläge im Wechsel mit 5 Thoraxkompressionen – kein Heimlich-Handgriff',
            'bis zu 5 Oberbauchkompressionen (Heimlich-Handgriff) im Wechsel mit 5 Rückenschlägen',
            'mit dem Finger im Mund nach dem Fremdkörper suchen und ihn herausholen',
            'den Säugling an den Beinen kopfüber hochhalten und kräftig schütteln'
          ] },
        { typ: 'mehrfach',
          frage: 'Welche Maßnahmen gehören zur **Aspirationsprophylaxe** bei Dysphagie? Tippen Sie alle richtigen an.',
          richtig: ['aufrecht sitzen beim Essen und etwa 30 Minuten danach', 'kleine Bissen, langsam essen', 'Kostform nach logopädischer Empfehlung', 'sorgfältige Mundpflege'],
          falsch: ['im Liegen essen lassen, damit es entspannter ist', 'beim Essen den Fernseher laufen lassen'] },
        { typ: 'auswahl',
          frage: 'Warum kann eine schwere Atemwegsverlegung in **wenigen Minuten** zur Bewusstlosigkeit führen?',
          antworten: [
            'Es kommt kein Sauerstoff ins Blut – das Gehirn reagiert am empfindlichsten.',
            'Der Fremdkörper drückt auf die Halsschlagader und stoppt so den ganzen Blutfluss.',
            'Durch das Husten steigt der Blutdruck so stark, dass man ohnmächtig wird.',
            'Die Angst vor dem Ersticken löst immer sofort eine Ohnmacht aus.'
          ] },
        { typ: 'auswahl',
          frage: 'Ein Kind hat eine Münze verschluckt. Sie ist in den Magen gerutscht, das Kind atmet normal. Wie heißt das?',
          antworten: ['Ingestion', 'Aspiration', 'Atemwegsverlegung', 'Obstruktion'] },
        { typ: 'auswahl',
          frage: '„Solange die Lippen nicht blau sind, ist es nicht schlimm.“ Wie beurteilen Sie die Aussage – und warum?',
          antworten: [
            'Falsch: Wer nicht sprechen oder husten kann, ist in Gefahr – die Zyanose kommt spät.',
            'Richtig: Erst die blauen Lippen zeigen, dass wirklich Sauerstoff fehlt.',
            'Richtig: Vor der Zyanose kann man immer noch in Ruhe abwarten und beobachten.',
            'Falsch: Blaue Lippen sind bei einer Atemwegsverlegung harmlos und gehen von allein weg.'
          ] },
        { typ: 'zeile',
          frage: 'Tippen Sie die Zeilen an, die Zeichen einer **schweren** Atemwegsverlegung enthalten.',
          zeilen: [
            'Herr Roth (80) hat eine Parkinson-Krankheit; seine Hände zittern leicht, wie immer.',
            'Beim Abendessen trinkt er Tee und isst ein Wurstbrot. Am Nachbartisch lacht jemand laut.',
            'Plötzlich hustet er kräftig und laut. Er hebt die Hand und sagt: „Geht schon …“',
            'Nach etwa 20 Sekunden wird sein Husten leise und kraftlos. Er kann nicht mehr sprechen.',
            'Er greift sich mit beiden Händen an den Hals. Seine Lippen werden bläulich.'
          ],
          richtig: [4, 5],
          erklaerung: 'Z. 3 zeigt eine leichte Verlegung (kräftiger Husten, er kann sprechen). Z. 4–5: schwacher Husten, kann nicht sprechen, Griff an den Hals, Zyanose = schwer.' },
        { typ: 'auswahl',
          frage: 'Ein Kind hat eine **Knopfbatterie** verschluckt. Es atmet normal und hustet nicht. Was ist richtig?',
          antworten: [
            'sofort ärztlich abklären lassen – auch ohne Atemnot',
            'abwarten, denn ohne Atemnot ist eine Ingestion harmlos',
            'Rückenschläge geben, damit die Batterie wieder herauskommt',
            'mit dem Finger im Mund nach der Batterie suchen'
          ] }
      ],
      schreiben: [
        { typ: 'schreiben',
          frage: 'Die Atemwegsverlegung von Herrn Roth verändert sich innerhalb von 20 Sekunden. Unterscheiden Sie die beiden Phasen: Woran erkennen Sie jeweils, wie schwer die Verlegung ist?',
          fall: 'Herr Roth (80) isst ein Wurstbrot. Plötzlich hustet er kräftig und laut und sagt: „Geht schon …“ Nach etwa 20 Sekunden wird sein Husten leise und kraftlos. Er kann nicht mehr sprechen, greift sich an den Hals, seine Lippen werden bläulich.',
          muster: [
            'Leichte Verlegung: Herr Roth hustet zu Beginn kräftig und laut und kann sprechen („Geht schon …“) – er bekommt noch Luft.',
            'Schwere Verlegung: Nach 20 Sekunden wird der Husten leise und kraftlos, er kann nicht mehr sprechen, greift sich an den Hals und die Lippen werden bläulich.'
          ],
          checkliste: [
            'Beide Formen mit Merkmalen beschrieben?',
            'Jede Form mit dem Fall verknüpft?'
          ] },
        { typ: 'schreiben',
          frage: 'Ein Bewohner (82) kann nach einem Bissen nicht mehr husten und nicht mehr sprechen. Beschreiben Sie Schritt für Schritt, wie Sie ihm helfen – auch, was Sie tun, wenn er bewusstlos wird.',
          muster: [
            'Laut um Hilfe rufen, Notruf veranlassen.',
            'Neben und etwas hinter ihn stellen, den Oberkörper nach vorn beugen und stützen: bis zu 5 kräftige Schläge mit dem Handballen zwischen die Schulterblätter.',
            'Hilft das nicht: bis zu 5 Oberbauchkompressionen – von hinten umfassen, Faust zwischen Nabel und Brustbeinspitze, ruckartig nach innen und oben.',
            'Im Wechsel wiederholen. Wird er bewusstlos: hinlegen, Wiederbelebung. Danach immer ärztlich untersuchen lassen.'
          ],
          checkliste: [
            'Rückenschläge vor Oberbauchkompressionen?',
            'Technik beider Handgriffe beschrieben?',
            'Bewusstlosigkeit oder ärztliche Kontrolle erwähnt?'
          ] }
      ]
    }
  ]
};
