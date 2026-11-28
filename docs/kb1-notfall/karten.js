/* =====================================================================
 * LERNKARTEN KB I – Notfallsituationen
 * Alle Texte der Lernkarten stehen in dieser Datei.
 * =====================================================================
 *
 * So ändern Sie eine Karte (direkt auf GitHub: Stift „Edit this file“):
 *  - Ändern Sie nur den Text zwischen den einfachen Hochkommas  ' … '.
 *  - Hochkommas, Kommas am Zeilenende und Klammern { } [ ] bleiben stehen.
 *  - Deutsche Anführungszeichen „ … “ dürfen Sie frei verwenden;
 *    ein einfaches Hochkomma im Text schreiben Sie als  \'
 *  - **fett**  und  *kursiv*  funktionieren wie in der Ich-kann-Liste;
 *    <br> erzwingt einen Zeilenumbruch.
 *
 * Aufbau einer Karte:
 *   {
 *     nr: 2,                        ← Nummer der Kompetenz in der Ich-kann-Liste (optional)
 *     vorne: 'Ich kann …',          ← Vorderseite (die Kompetenz)
 *     fall: 'Jana ist …',           ← (optional) Fall oder Aussage, eingerahmt unter der Kompetenz
 *     zeilen: ['…', '…'],           ← (optional) statt fall: Falltext mit Zeilennummern wie in der Klausur
 *     hinten: ['Punkt 1', 'Punkt 2'],  ← Rückseite: jeder Eintrag wird ein Stichpunkt
 *     nummeriert: true,             ← (optional) 1., 2., 3. statt Punkten; start: 4 beginnt bei 4.
 *     hinweis: '…',                 ← (optional) kleiner Kasten unten auf der Rückseite
 *     hilfe: 'stopp'                ← (optional) Knopf unter der Karte, der eine Liste aus „hilfen“ zeigt
 *   },
 *
 * Neue Karte: eine vorhandene Karte samt { … }, kopieren und darunter einfügen.
 * Der Lernstand der SuS hängt am Text der Vorderseite: Wird die Vorderseite
 * geändert, gilt die Karte auf den Handys wieder als „neu“.
 * ===================================================================== */

var LERNKARTEN = {
  titel: 'KB I – Notfallsituationen',
  untertitel: 'Lernkarten zur Ich-kann-Liste',
  klausur: 'Klausur am 15.12.2026',
  // Kasten auf der Startseite (weglassen, wenn nicht gebraucht)
  hinweis: 'In der Klausur kommt ein anderer Fall – lernen und verstehen Sie das Vorgehen, nicht nur die Beispielsätze!',
  // Schlüssel für den Lernstand auf dem Handy – nur ändern, wenn alle neu beginnen sollen
  speicherName: 'kb1-notfall',

  themen: [

    /* ------------------------------------------------------------------ */
    {
      titel: 'Kreislauf und Schock',
      karten: [
        { nr: 1,
          vorne: 'Ich kann in einer Fallsituation **Frühzeichen eines Schocks** *identifizieren* – auch wenn der Blutdruck noch (fast) normal ist:',
          fall: 'Frau Maler (71) ist unruhig, atmet schnell und ist blass. Auf der Stirn hat sie kalten Schweiß. Puls 118/min, Blutdruck 105/70 mmHg.',
          hinten: [
            '**Unruhe**, **schnelle Atmung**',
            '**Puls 118/min** – über 100/min',
            '**blass, kalter Schweiß** (Zentralisation)',
            'Blutdruck **noch fast normal** – der Körper gleicht aus',
            'Schockindex 118 : 105 ≈ **1,1** – Warnzeichen'
          ],
          hinweis: 'Die Luftnot ist bei Frau Maler ein Hinweis auf die Ursache (Lungenembolie), kein typisches Schockzeichen.' },
        { nr: 1,
          vorne: 'Ich kann **Frühzeichen eines Schocks** im Vergleich mit den Vorwerten *identifizieren*:',
          fall: 'Frau Berger (58), 2. Tag nach einer Gallen-OP. 8 Uhr: Puls 84/min, Blutdruck 135/80 mmHg, „eigentlich ganz gut“. 10:30 Uhr: ängstlich, fragt immer wieder, ob sie trinken darf: „Mir ist so komisch.“ Haut blass und feucht, Hände kalt. Puls 118/min, Blutdruck 112/90 mmHg.',
          hinten: [
            '**Puls steigt** von 84 auf 118/min',
            'der **Abstand der Blutdruckwerte** wird kleiner (55 → 22 mmHg)',
            '**blasse, feuchte Haut, kalte Hände** (Zentralisation)',
            '**Angst, Unruhe** („Mir ist so komisch.“)',
            '**Durst** (Volumenmangel)',
            'Schockindex 118 : 112 ≈ **1,05** – über 1'
          ] },
        { nr: 2,
          vorne: 'Ich kann *erklären*, wie der Körper den Blutdruck reguliert: **die schnelle Reaktion (Sekunden)**',
          hinten: [
            'Der Blutdruck fällt. **Barorezeptoren** (Druckfühler im Aortenbogen und in der Halsschlagader) melden das.',
            'Das **Kreislaufzentrum** im Hirnstamm aktiviert den **Sympathikus**. Die Nebennieren schütten **Adrenalin und Noradrenalin** aus.',
            'Das Herz schlägt schneller und kräftiger → **Herzzeitvolumen steigt**.',
            'Die Gefäße in Haut, Muskeln, Nieren und Darm werden eng → das Blut geht zu Gehirn und Herz (**Zentralisation**).'
          ],
          nummeriert: true },
        { nr: 2,
          vorne: 'Ich kann *erklären*, wie der Körper den Blutdruck reguliert: **die langsame Reaktion (Minuten bis Stunden)**',
          hinten: [
            'Die schlechter durchblutete Niere setzt **Renin** frei.',
            'Das **RAAS** (Renin-Angiotensin-Aldosteron-System) macht die Gefäße noch enger und hält **Wasser und Natrium** zurück.',
            'Das Hormon **ADH** hält zusätzlich Wasser zurück.',
            'Folgen: **Durst**, **weniger Urin**'
          ] },
        { nr: 2,
          vorne: 'Ich kann *erklären*, was **Kompensation** im Schock bedeutet.',
          hinten: [
            'Solange Sympathikus, RAAS und ADH genug ausgleichen, bleibt der Blutdruck **nahezu normal**. Das heißt Kompensation (Ausgleich).',
            'Ein normaler Blutdruck beweist deshalb nicht, dass der Kreislauf in Ordnung ist – er kann das Ergebnis **harter Ausgleichsarbeit** sein.'
          ] },
        { nr: 3,
          vorne: 'Ich kann den Begriff **Schock** *erklären*.',
          hinten: 'Ein Schock ist ein **akutes Kreislaufversagen**: Die Organe bekommen zu wenig Blut und damit zu wenig **Sauerstoff**. Jeder Schock ist ein Notfall.' },
        { nr: 3,
          vorne: 'Ich kann die **vier Schockformen** mit je einer Ursache *nennen*.',
          hinten: [
            '**hypovolämischer Schock** (zu wenig Volumen): starke Blutung, Verbrennung, Durchfall und Erbrechen',
            '**distributiver Schock** (Gefäße weit gestellt): anaphylaktischer, neurogener oder septischer Schock',
            '**kardiogener Schock** (das Herz versagt als Pumpe): z. B. Herzinfarkt',
            '**obstruktiver Schock** (der Blutfluss ist behindert): z. B. Lungenembolie'
          ] },
        { nr: 4,
          vorne: 'Ich kann die **Schockspirale** in Schritten *beschreiben*.',
          hinten: [
            'Die Ursache bleibt bestehen – der **Ausgleich reicht nicht mehr**.',
            'Die Zellen bekommen zu wenig **Sauerstoff**.',
            'Sie gewinnen Energie ohne Sauerstoff (**anaerob**). Dabei entsteht **Laktat**, das Blut wird sauer (**Azidose**).',
            'Die Gefäße erschlaffen und werden **weit und durchlässig**. Flüssigkeit tritt ins Gewebe aus, das Blut „versackt“.',
            '**Noch weniger Blut** fließt zum Herzen zurück, der Herzmuskel wird schlechter versorgt – der Blutdruck fällt.',
            'Noch weniger Sauerstoff: Der **Teufelskreis** dreht sich weiter → Organversagen, Tod.'
          ],
          nummeriert: true,
          hinweis: 'Jede Folge verstärkt die Ursache – deshalb heißt es „Spirale“.' },
        { nr: 4,
          vorne: 'Ich kann eine Aussage zur Schockspirale *beurteilen* und fachlich korrigieren:',
          fall: '„Die Säure im Blut macht die Gefäße eng. Dadurch steigt der Blutdruck wieder.“',
          hinten: '**Falsch.** Die Azidose lässt die Gefäße **erschlaffen** – sie werden weit und durchlässig. Der Blutdruck **fällt** weiter.' },
        { nr: 5,
          vorne: 'Ich kann *beschreiben*, woran ich ein **Organversagen** im Schock erkenne.',
          hinten: [
            '**Gehirn:** Unruhe, Verwirrtheit, später Bewusstlosigkeit',
            '**Niere:** kaum noch Urin',
            '**Lunge:** Flüssigkeit sammelt sich, die Sauerstoffaufnahme wird schlechter → Atemnot',
            '**Darm, Leber, Gerinnung:** Die Darmwand wird geschädigt, die Leber bildet weniger Gerinnungsfaktoren → die Blutgerinnung entgleist',
            'Versagen mehrere Organe: **Multiorganversagen** – ohne Behandlung tödlich'
          ] },
        { nr: 6,
          vorne: 'Ich kann Früh- und Spätzeichen eines Schocks *unterscheiden*: **Frühphase** (der Körper gleicht noch aus)',
          hinten: [
            '**Puls:** schnell, über 100/min',
            '**Blutdruck:** noch normal',
            '**Haut:** blass, kühl, feucht, Frieren; Nagelbettprobe über 2 Sekunden',
            '**Atmung:** schneller',
            '**Bewusstsein:** unruhig, ängstlich',
            '**Urin:** weniger'
          ] },
        { nr: 6,
          vorne: 'Ich kann Früh- und Spätzeichen eines Schocks *unterscheiden*: **Spätphase** (der Ausgleich reicht nicht mehr)',
          hinten: [
            '**Puls:** sehr schnell, über 120/min, schwach tastbar',
            '**Blutdruck:** systolisch unter 100 mmHg, fällt weiter',
            '**Haut:** grau, klebriger Schweiß, Lippen und Finger bläulich (Zyanose)',
            '**Atmung:** sehr schnell',
            '**Bewusstsein:** teilnahmslos, benommen, später bewusstlos',
            '**Urin:** sehr wenig bis kein Urin'
          ] },
        { nr: 7,
          vorne: 'Ich kann *begründen*, warum ein (fast) normaler Blutdruck einen Schock **nicht ausschließt**.',
          hinten: [
            'Am Anfang **gleicht der Körper aus**: Puls steigt, Gefäße werden eng, RAAS und ADH halten Wasser zurück.',
            'Deshalb bleibt der Blutdruck lange fast normal. Ein deutlicher Blutdruckabfall ist ein **spätes Zeichen**.',
            'Frühzeichen zeigen Puls, Haut, Atmung, Bewusstsein und Urin – und der **Verlauf** der Werte.'
          ] },
        { nr: 8,
          vorne: 'Ich kann den **Schockindex** berechnen und *bewerten*: Formel und Grenzwert',
          hinten: [
            '**Schockindex = Puls : systolischer Blutdruck**',
            'normal: etwa **0,5**',
            '**über 1**: Warnzeichen für einen Schock'
          ],
          hinweis: 'Der Schockindex ist eine Faustregel. Ein Notfall kann auch schon unter 1 vorliegen – achten Sie auf den Verlauf.' },
        { nr: 8,
          vorne: 'Ich kann den Schockindex berechnen und *bewerten*:',
          fall: 'Puls 124/min, Blutdruck 92/60 mmHg',
          hinten: '124 : 92 ≈ **1,3** → über 1: Warnzeichen für einen Schock.' }

      ]
    },

    /* ------------------------------------------------------------------ */
    {
      titel: 'Schockformen und Sofortmaßnahmen',
      karten: [
        { nr: 9,
          vorne: 'Ich kann die Schockformen *vergleichen*: **hypovolämischer Schock** (Ursache, Entstehung, Zeichen)',
          hinten: [
            '**Ursache:** Blut- oder Flüssigkeitsverlust (Blutung, z. B. Magen-Darm-Blutung; Verbrennung; Durchfall, Erbrechen)',
            '**Entstehung:** Volumen ↓ → weniger Blut fließt zum Herzen zurück → Blutdruck ↓; der Sympathikus gleicht aus: Puls ↑, Zentralisation',
            '**Zeichen:** Puls schnell und schwach; Haut blass, kalt, schweißig; Durst, Unruhe, schnelle Atmung, wenig Urin'
          ] },
        { nr: 9,
          vorne: 'Ich kann die Schockformen *vergleichen*: **anaphylaktischer Schock** (Ursache, Entstehung, Zeichen)',
          hinten: [
            '**Ursache:** allergische Sofortreaktion auf ein Medikament, Insektengift oder Nahrungsmittel',
            '**Entstehung:** Histamin → Gefäße weit und durchlässig → relativer Volumenmangel → Blutdruck ↓; die Bronchien werden eng',
            '**Zeichen:** Puls schnell; Juckreiz, Rötung, Quaddeln, Schwellungen; Heiserkeit, Atemnot; Übelkeit, Erbrechen, Bauchkrämpfe, Schwindel'
          ] },
        { nr: 9,
          vorne: 'Ich kann die Schockformen *vergleichen*: **neurogener Schock** (Ursache, Entstehung, Zeichen)',
          hinten: [
            '**Ursache:** Verletzung des Rückenmarks (meist Halswirbelsäule), z. B. Kopfsprung, Sturz aus der Höhe',
            '**Entstehung:** Der Sympathikus fällt aus → Gefäße weit, das Blut versackt → Blutdruck ↓; keine Gegenregulation',
            '**Zeichen:** Puls langsam oder normal; Haut unterhalb der Verletzung warm, trocken, rosig; Lähmungen, Kribbeln, Taubheit, flache Atmung'
          ] },
        { nr: 9,
          vorne: 'Ich kann den hypovolämischen, den anaphylaktischen und den neurogenen Schock *vergleichen*: **Was haben sie gemeinsam?**',
          hinten: [
            'Bei allen drei fällt der **Blutdruck**. Die Organe werden schlecht durchblutet → **Sauerstoffmangel** → Lebensgefahr.',
            'Der anaphylaktische und der neurogene Schock sind **distributive** Schockformen: Die Gefäße sind weit gestellt (relativer Volumenmangel).'
          ] },
        { nr: 10,
          vorne: 'Ich kann anhand von Symptomen *begründen*, welche Schockform vorliegt:',
          fall: 'Frau Lorenz (52) hat eine Fischallergie. 15 Minuten nach einem Essen mit Fischsauce kratzt sie sich, am Bauch sind Quaddeln. „Mir ist so schwindelig und übel.“ Sie ist blass und unruhig. Puls 124/min, Blutdruck 86/52 mmHg (morgens: 72/min, 128/78 mmHg).',
          hinten: [
            '**Anaphylaktischer Schock**, weil:',
            '**zeitlicher Zusammenhang:** Beginn 15 Minuten nach dem Essen mit Fisch bei bekannter Fischallergie',
            '**Haut:** Juckreiz, Quaddeln',
            '**Kreislauf:** Puls 124/min, Blutdruckabfall von 128/78 auf 86/52 mmHg, Blässe, Schwindel',
            '**Magen-Darm:** Übelkeit'
          ],
          hinweis: 'Nennen Sie immer auch die Zeichen am Kreislauf – ein Schock zeigt sich immer am Kreislauf.' },
        { nr: 10,
          vorne: 'Ich kann anhand von Symptomen *begründen*, welche Schockform vorliegt:',
          fall: 'Herr Fuchs (81) hat seit dem Morgen Teerstuhl. Er ist blass und kaltschweißig. Puls 116/min, Blutdruck 98/72 mmHg. Er hat keine Atemnot.',
          hinten: [
            '**Hypovolämischer Schock** (Blutverlust), weil:',
            '**Teerstuhl** – Hinweis auf eine Blutung im Magen-Darm-Trakt',
            '**Puls 116/min**, Blutdruck sinkt, Schockindex ≈ 1,2',
            '**blass und kaltschweißig** – Zentralisation'
          ] },
        { nr: 10,
          vorne: 'Ich kann anhand von Symptomen *begründen*, welche Schockform vorliegt:',
          fall: 'Herr Stein (40) ist kopfüber in einen flachen See gesprungen. Er klagt über Nackenschmerzen und kann die Beine nicht bewegen. Puls 52/min, Blutdruck 85/50 mmHg. Die Haut an den Beinen ist warm, trocken und rosig.',
          hinten: [
            '**Neurogener Schock**, weil:',
            '**Kopfsprung** und **Nackenschmerz** – Hinweis auf eine Verletzung des Rückenmarks',
            '**Lähmung** der Beine',
            '**Puls langsam** trotz niedrigem Blutdruck – der Sympathikus fällt aus',
            '**Haut warm und rosig** – keine Zentralisation'
          ] },
        { nr: 11,
          vorne: 'Ich kann *erläutern*, wie es bei einer **Anaphylaxie** zum Schock kommt.',
          hinten: [
            'Ein Allergen löst eine allergische Sofortreaktion aus: Mastzellen setzen **Histamin** frei.',
            'Die Gefäße werden **weit und durchlässig**. Flüssigkeit tritt ins Gewebe (Quaddeln, Schwellungen).',
            'Im Gefäßsystem fehlt Volumen (**relativer Volumenmangel**) → der Blutdruck fällt, das Herz gleicht mit schnellem Puls aus.',
            'Die Schleimhäute schwellen an, die **Bronchien werden eng** → Heiserkeit, Atemnot, Sauerstoffmangel.'
          ],
          nummeriert: true },
        { nr: 11,
          vorne: 'Ich kann *erläutern*, warum der Puls beim hypovolämischen Schock **schnell** und beim neurogenen Schock **langsam** ist.',
          hinten: [
            '**Hypovolämisch:** Es fehlt Volumen. Der Sympathikus wird aktiviert und steigert den Puls, um den Blutdruck zu halten (Ausgleich).',
            '**Neurogen:** Das Rückenmark ist verletzt, der **Sympathikus fällt aus**. Der Körper kann nicht gegensteuern – der Puls steigt nicht, er ist sogar langsam.'
          ] },
        { nr: 11,
          vorne: 'Ich kann *erläutern*, warum sich die **Haut** bei den Schockformen unterscheidet.',
          hinten: [
            '**Hypovolämisch:** Der Sympathikus verengt die Hautgefäße (Zentralisation) → blass, kalt, schweißig.',
            '**Neurogen:** Der Sympathikus fällt aus, die Gefäße bleiben weit → unterhalb der Verletzung warm, trocken, rosig.',
            '**Anaphylaktisch:** Histamin weitet die Gefäße → Rötung, Quaddeln, Schwellungen (die Haut kann aber auch blass sein).'
          ] },
        { nr: 12,
          vorne: 'Ich kann in einer Fallsituation *erklären*, wie es bei Frau Maler Schritt für Schritt bis zum **Kreislaufstillstand** kam (Kausalkette).',
          hinten: [
            '**Immobilität:** Nach der Hüft-TEP liegt sie fast nur im Bett.',
            '**tiefe Beinvenenthrombose**',
            'Das Gerinnsel löst sich → **Lungenembolie**: Die Lungenstrombahn ist verlegt.',
            '**obstruktiver Schock**',
            '**Kreislaufstillstand**'
          ],
          nummeriert: true,
          hinweis: 'Um 11 Uhr wäre richtig gewesen: Oberkörper hoch (Luftnot), nicht mobilisieren, nicht allein lassen, sofort Hilfe holen, engmaschig überwachen.' },
        { nr: 13,
          vorne: 'Ich kann die **Lagerung (Positionierung) nach dem Leitsymptom** *beschreiben* und *begründen*.',
          hinten: [
            '**Atemnot** → Oberkörper hoch (halbsitzend): Die Atemhilfsmuskulatur kann besser arbeiten.',
            '**Schockzeichen ohne Atemnot** → flach, Beine hoch: Blut aus den Beinen fließt zum Herzen.',
            '**bewusstlos, Atmung normal** → stabile Seitenlage: Die Atemwege bleiben frei, Erbrochenes kann abfließen.',
            '**Verdacht auf Wirbelsäulenverletzung** → nicht bewegen, Kopf mit beiden Händen halten.'
          ],
          hinweis: 'Atmet die Person nicht normal → Wiederbelebung. Bei Anaphylaxie: nicht aufsetzen oder aufstehen lassen.' },
        { nr: 13,
          vorne: 'Ich kann *begründen*, wie ich lagere:',
          fall: 'Frau Yıldız (55) hat Kontrastmittel bekommen. Sie ist heiser und atmet pfeifend, 30 Atemzüge pro Minute. Blutdruck 90/55 mmHg.',
          hinten: [
            '**Oberkörper hoch**, weil die **Atemnot** das Leitsymptom ist – trotz niedrigem Blutdruck.',
            'So kann sie die Atemhilfsmuskulatur nutzen. Beine hoch würde die Atemnot verstärken.',
            'Nicht aufsetzen oder aufstehen lassen, den Kreislauf engmaschig überwachen.'
          ] },
        { nr: 13,
          vorne: 'Ich kann *begründen*, wann ich **keine Schocklage** (Beine hoch) wähle.',
          hinten: [
            'bei **Atemnot** – das Hochlegen der Beine erschwert die Atmung',
            'bei Verletzungen an **Beinen, Becken oder Wirbelsäule** – Bewegung kann schaden',
            'bei **Herzschwäche** (Herzinsuffizienz) – mehr Blut belastet das Herz zusätzlich'
          ] },
        { nr: 14,
          vorne: 'Ich kann Sofortmaßnahmen bei einem **anaphylaktischen Schock** *ableiten*.',
          hinten: [
            '**Allergen stoppen** (z. B. Infusion stoppen, Zugang belassen)',
            '**Hilfe holen**, nicht allein lassen',
            '**nach Leitsymptom lagern**, nicht aufstehen lassen',
            '**Adrenalin i. m.** nach Anordnung oder SOP (Außenseite Oberschenkel)',
            '**Sauerstoff**, Zugang, Volumen nach Anordnung',
            '**überwachen:** Puls, Blutdruck, Atmung, SpO₂, Bewusstsein',
            '**dokumentieren:** Uhrzeit, Symptome, Maßnahmen'
          ] },
        { nr: 14,
          vorne: 'Ich kann Sofortmaßnahmen bei einem **hypovolämischen Schock** *ableiten*.',
          hinten: [
            'die **Ursache** behandeln: Blutung stillen',
            '**Hilfe holen**, Notruf',
            '**flach lagern, Beine hoch** (wenn keine Atemnot und keine Verletzung an Beinen, Becken, Wirbelsäule)',
            '**zudecken**, beruhigen, nicht allein lassen',
            '**nichts zu trinken** geben',
            'Vitalzeichen engmaschig überwachen; Zugang und Volumen nach ärztlicher Anordnung'
          ] },
        { nr: 15,
          vorne: 'Ich kann *begründen*, warum **Adrenalin** bei einer Anaphylaxie das Mittel der ersten Wahl ist.',
          hinten: [
            'Adrenalin **wirkt am schnellsten**.',
            'Es stellt die Gefäße eng → der **Blutdruck steigt**.',
            'Es lässt die **Schleimhäute abschwellen**.',
            'Es **weitet die Bronchien**.',
            'Antihistaminika und Kortison wirken langsamer und zu schwach – sie kommen erst **nach** dem Adrenalin.'
          ],
          hinweis: 'In der Klausur gibt „Antihistaminikum statt Adrenalin“ keinen Punkt.' },
        { nr: 15,
          vorne: 'Ich kann die Aussage einer Pflegefachkraft *beurteilen*:',
          fall: '„Geben Sie ihr erst mal das Antihistaminikum aus dem Notfallkoffer. Adrenalin ist mir zu heftig.“',
          hinten: [
            '**Falsch.** Beim anaphylaktischen Schock ist Adrenalin i. m. das Mittel der ersten Wahl (nach SOP oder ärztlicher Anordnung).',
            'Adrenalin stellt die Gefäße eng, lässt die Schleimhäute abschwellen, weitet die Bronchien und wirkt am schnellsten.',
            'Ein Antihistaminikum wirkt langsamer und hebt weder den Blutdruck noch weitet es die Bronchien. Es darf das Adrenalin nicht verzögern.'
          ] },
        { nr: 16,
          vorne: 'Ich kann *unterscheiden*, welche Maßnahmen bei einer Anaphylaxie ich **selbst** durchführe, welche **nur nach Anordnung oder SOP** und welche eine **ärztliche Aufgabe** sind.',
          hinten: [
            '**selbst:** Gefahr erkennen, Hilfe holen, Allergen stoppen, nach Leitsymptom lagern, überwachen, dokumentieren',
            '**nur nach Anordnung oder SOP:** Adrenalin i. m., Antihistaminikum, Sauerstoff, Infusionen',
            '**ärztlich:** die Diagnose stellen'
          ],
          hinweis: 'SOP = schriftliche, ärztlich freigegebene Notfall-Anweisung. Als Auszubildende/r: sofort eine Pflegefachperson holen.' },
        { nr: 16,
          vorne: 'Ich kann *unterscheiden*, wer diese Maßnahme durchführen darf: **Sauerstoff geben**',
          hinten: 'nur **nach ärztlicher Anordnung oder SOP** (n. ä. A.)' },
        { nr: 16,
          vorne: 'Ich kann *unterscheiden*, wer diese Maßnahme durchführen darf: **die Infusion mit dem Allergen stoppen**',
          hinten: '**selbst** (eigenverantwortlich) – den Zugang dabei belassen' },
        { nr: 17,
          vorne: 'Ich kann eine Aussage zur Lagerung *beurteilen* und fachlich korrigieren:',
          fall: '„Bei einem Schock legt man immer die Beine hoch.“',
          hinten: [
            '**Falsch.** Die Schocklage hilft nur bei Schockzeichen **ohne Atemnot**, weil Blut aus den Beinen zum Herzen fließt.',
            'Entscheidend ist das **Leitsymptom**: bei Atemnot Oberkörper hoch, bei Bewusstlosigkeit mit normaler Atmung stabile Seitenlage, bei Verdacht auf Wirbelsäulenverletzung nicht bewegen.'
          ] },
        { nr: 17,
          vorne: 'Ich kann eine Aussage zum Schock *beurteilen* und fachlich korrigieren:',
          fall: '„Bei der Zentralisation werden vor allem Haut und Nieren geschützt.“',
          hinten: '**Falsch.** Bei der Zentralisation werden **Gehirn und Herz** mit Blut versorgt. Haut, Muskeln, Nieren und Darm werden dafür **schlechter** durchblutet.' }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      titel: 'Verletzungen an Armen und Beinen',
      karten: [
        { nr: 18,
          vorne: 'Ich kann Zeichen einer **lebensbedrohlichen Blutung** *nennen* und *erklären*, warum sie zu einem hypovolämischen Schock führt.',
          hinten: [
            '**Zeichen:** Das Blut spritzt **stoßweise** im Takt des Herzens und ist **hellrot** (Blut aus einer Arterie); es fließt schnell viel Blut.',
            '**Schock:** Der Mensch verliert schnell viel Blut → es fehlt Volumen → **hypovolämischer Schock** (Volumenmangelschock).'
          ] },
        { nr: 19,
          vorne: 'Ich kann mein Vorgehen bei einer lebensbedrohlichen Blutung an Arm oder Bein **in der richtigen Reihenfolge** *beschreiben*.',
          hinten: [
            '**N**icht selbst verletzen: Gefahr beseitigen (z. B. Maschine aus), Handschuhe, laut um Hilfe rufen (Notruf 112)',
            '**A**uf die Wunde drücken: sofort fest und direkt',
            '**D**ruckverband: Wundauflage, Druckpolster, rundherum befestigen; blutet es durch: zweites Polster; Nagelbettprobe',
            '**A**bbinden: Steht die Blutung so nicht, so früh wie möglich ein Tourniquet',
            '**N**otieren: Uhrzeit aufschreiben, nicht lockern, übergeben',
            '**N**icht allein lassen: Schockzeichen beobachten, zudecken, beruhigen'
          ],
          hinweis: 'Merkwort „NA DANN“. In der Klausur jeden Schritt mit Fallbezug: „Kreissäge ausschalten“ statt nur „Eigenschutz“.' },
        { nr: 19,
          vorne: 'Ich kann *begründen*, warum ich **zuerst direkt auf die Wunde drücke**.',
          hinten: 'Druck stoppt die Blutung **am schnellsten** – noch bevor Verbandmaterial da ist.' },
        { nr: 19,
          vorne: 'Ich kann *begründen*, warum ich danach einen **Druckverband** anlege.',
          hinten: [
            'Der Druck bleibt, auch wenn meine Hände frei werden.',
            'Die **Nagelbettprobe** zeigt, ob der Verband zu fest ist.'
          ] },
        { nr: 19,
          vorne: 'Ich kann *beschreiben*, was ich mit einem **Fremdkörper in der Wunde** (z. B. einem Messer) mache.',
          hinten: 'Der Fremdkörper **bleibt drin**. Er wird abgepolstert und festgemacht.' },
        { nr: 20,
          vorne: 'Ich kann **Regeln für das Anlegen eines Tourniquets** *nennen* und *begründen*.',
          hinten: [
            'nur bei einer **lebensbedrohlichen Blutung an Arm oder Bein**, die durch Druck nicht steht – dann **so früh wie möglich** (jede Minute zählt)',
            '**5–7 cm oberhalb** der Wunde, **nicht über einem Gelenk** – dort wirkt es nicht',
            '**fest anziehen**, bis die Blutung steht – unterhalb ist dann kein Puls mehr zu tasten',
            '**Uhrzeit notieren** – die Klinik muss wissen, wie lange der Arm oder das Bein ohne Blut war',
            '**nicht lockern** – sonst blutet es weiter; das macht nur die Ärztin oder der Arzt'
          ],
          hinweis: 'Ein Tourniquet tut sehr weh – das heißt nicht, dass es falsch sitzt.' },
        { nr: 20,
          vorne: 'Ich kann eine Aussage zum Tourniquet *beurteilen*:',
          fall: '„Nach 10 Minuten lockert man das Tourniquet kurz.“',
          hinten: '**Falsch.** Das Tourniquet wird **nicht gelockert** – sonst blutet es weiter. Das Lösen macht nur die Ärztin oder der Arzt.' },
        { nr: 20,
          vorne: 'Ich kann eine Aussage zum Tourniquet *beurteilen*:',
          fall: '„Man bindet bei jeder starken Blutung sofort ab.“',
          hinten: '**Falsch.** Zuerst fest drücken und einen Druckverband anlegen. Das Tourniquet kommt, wenn die Blutung an Arm oder Bein **lebensbedrohlich** ist und so nicht steht.' },
        { nr: 21,
          vorne: 'Ich kann eine **geschlossene** von einer **offenen Fraktur** *unterscheiden*.',
          hinten: [
            '**geschlossene Fraktur:** Die Haut über dem Bruch ist heil.',
            '**offene Fraktur:** Die Haut ist verletzt, manchmal sieht man Knochenstücke. Keime können an den Knochen kommen.',
            'Brüche großer Knochen können stark bluten – auch nach innen.'
          ] },
        { nr: 22,
          vorne: 'Ich kann **Maßnahmen bei einer offenen Fraktur** *nennen* und *begründen*.',
          hinten: [
            'Wunde **steril abdecken** – **sonst** kommen Keime an den Knochen (Knochenentzündung)',
            'Knochen **nicht zurückschieben** – **sonst** werden Gefäße und Nerven verletzt und Keime nach innen gebracht',
            'in der vorgefundenen Lage **ruhigstellen** – **weil** jede Bewegung Schmerzen und Schäden macht',
            '**DMS** unterhalb kontrollieren – so erkenne ich Schäden an Gefäßen oder Nerven',
            '**nichts zu trinken**, Schockzeichen beobachten – **weil** ein Schock droht und vielleicht eine OP nötig ist'
          ],
          hinweis: 'Maßnahme + „weil …“ oder „sonst …“ – ohne Begründung kein Punkt. Vorher: Notruf, Handschuhe, Blutung stillen.' },
        { nr: 22,
          vorne: 'Ich kann *nennen*, was ich bei der **DMS-Kontrolle** prüfe.',
          hinten: [
            '**D**urchblutung: Farbe, Wärme',
            '**M**otorik: Bewegung',
            '**S**ensibilität: Gefühl'
          ] },
        { nr: 23,
          vorne: 'Ich kann die Versorgung einer Amputationsverletzung *beschreiben*: **der Stumpf** (die Wunde am Körper)',
          hinten: [
            'Blutung stillen: fest drücken, **Stumpfverband** mit Druckpolster; bei lebensbedrohlicher Blutung Tourniquet',
            '**steril abdecken**',
            '**Schockzeichen** beobachten'
          ] },
        { nr: 23,
          vorne: 'Ich kann die Versorgung einer Amputationsverletzung *beschreiben*: **das Amputat** (der abgetrennte Teil)',
          hinten: [
            'suchen – **nicht reinigen**, nicht in Wasser legen',
            'in **sterile Kompressen** einwickeln und in einen Beutel geben',
            'diesen Beutel in einen **zweiten Beutel mit Eiswasser** (ca. 4 °C) legen – **nicht direkt auf Eis** (Erfrierung)',
            'mit **Name und Uhrzeit** beschriften und mit dem Verletzten in die Klinik geben'
          ],
          nummeriert: true },
        { nr: 24,
          vorne: 'Ich kann **Fehler bei einer Erstversorgung** *identifizieren* und das richtige Vorgehen *begründen*:',
          zeilen: [
            '„Herr Wolf (79) lag mit einer Wunde am Unterschenkel im Garten.',
            'Ich habe Handschuhe angezogen. Ein Knochenstück war zu sehen.',
            'Ich habe es vorsichtig zurückgeschoben, dann war die Wunde zu.',
            'Danach habe ich die Wunde steril abgedeckt.',
            'Mit dem Gärtner habe ich ihm auf die Bank geholfen.',
            'Am Fuß habe ich Wärme, Bewegung und Gefühl geprüft.',
            'Er war ganz blass. Deshalb habe ich ihm ein Glas Wasser gegeben.“'
          ],
          hinten: [
            '**Z. 3:** nicht zurückschieben – sonst werden Gefäße und Nerven verletzt und Keime nach innen gebracht',
            '**Z. 5:** nicht aufstehen lassen, in vorgefundener Lage ruhigstellen – Bewegung macht Schmerzen und Schäden',
            '**Z. 7:** nichts zu trinken; zudecken, Schockzeichen beobachten – „blass“ ist ein Schockzeichen, vielleicht ist eine OP nötig'
          ] }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      titel: 'Verletzungen an Wirbelsäule und Rumpf',
      karten: [
        { nr: 25,
          vorne: 'Ich kann **Hinweise auf eine Wirbelsäulenverletzung** *identifizieren*.',
          hinten: [
            '**Unfallhergang:** Sturz aus der Höhe (bei alten Menschen reichen wenige Stufen), Kopfsprung, Verkehrsunfall, Kopfanprall',
            '**Schmerzen** in Nacken oder Rücken',
            '**Ausfälle:** Kribbeln, Taubheit, Lähmung'
          ],
          hinweis: 'Auch wer Arme und Beine bewegen kann, kann einen instabilen Wirbelbruch haben.' },
        { nr: 25,
          vorne: 'Ich kann im Fall alle **Hinweise auf eine Wirbelsäulenverletzung** mit Zeilenangabe *identifizieren*:',
          zeilen: [
            'Herr Pfeiffer (79) hat einen Diabetes und trägt eine Brille.',
            'Er ist rückwärts sechs Stufen hinuntergestürzt und mit dem Kopf gegen die Wand geprallt.',
            'Seine Brille ist zerbrochen, am Ellenbogen hat er eine Schürfwunde.',
            'Er sagt: „Mein Nacken tut so weh. Und meine Hände kribbeln, beide.“',
            'Die Finger der rechten Hand kann er kaum bewegen, die Beine schon.',
            'Er ruft: „Helfen Sie mir hoch, ich muss zum Mittagessen!“'
          ],
          hinten: [
            '**Unfallhergang (Z. 2):** rückwärts die Treppe hinunter, Kopfanprall',
            '**Schmerzen (Z. 4):** „Mein Nacken tut so weh.“',
            '**Ausfälle (Z. 4–5):** Kribbeln in beiden Händen, Finger rechts kaum beweglich',
            '**Kein Hinweis:** Diabetes, Brille, Schürfwunde, Mittagessen. Dass er die Beine bewegen kann, schließt nichts aus.'
          ] },
        { nr: 26,
          vorne: 'Ich kann *erklären*, wie die **Höhe einer Rückenmarksverletzung** die Ausfälle bestimmt.',
          hinten: [
            'Das Rückenmark leitet Signale zwischen Gehirn und Körper. **Unterhalb** der Verletzung fallen Bewegung und Gefühl aus. Je höher, desto mehr fällt aus.',
            '**HWS, sehr hoch:** Arme, Beine **und die Atmung** (Zwerchfell) → Tetraplegie mit Atemlähmung',
            '**HWS:** Arme und Hände, meist auch die Beine → **Tetraplegie**',
            '**BWS oder LWS:** Beine (und Rumpf) – die Arme funktionieren → **Paraplegie**'
          ],
          hinweis: 'Für die Höhe zählt die höchste betroffene Stelle: Hände betroffen → Halswirbelsäule.' },
        { nr: 26,
          vorne: 'Ich kann *erklären*, warum eine hohe Rückenmarksverletzung zu einem **neurogenen Schock** führen kann.',
          hinten: 'Bei hohen Verletzungen fällt oft der **Sympathikus** aus: Die Gefäße werden weit → **Blutdruck niedrig, Puls langsam, Haut warm**.' },
        { nr: 27,
          vorne: 'Ich kann *begründen*, warum eine Person mit Verdacht auf eine Wirbelsäulenverletzung **möglichst nicht bewegt** wird.',
          hinten: 'Ein instabiler Wirbelbruch kann das Rückenmark bei **jeder Bewegung** quetschen, z. B. beim Aufsetzen oder Kopfdrehen. Folge: eine bleibende **Querschnittlähmung**, bei sehr hoher Verletzung auch eine **Atemlähmung**.' },
        { nr: 27,
          vorne: 'Ich kann **Maßnahmen** bei Verdacht auf eine Wirbelsäulenverletzung *beschreiben*.',
          hinten: [
            'die Person **ansprechen**, beruhigen und bitten, **still zu liegen**',
            'den **Kopf mit beiden Händen** seitlich in der vorgefundenen Lage halten – nicht ziehen, nicht anheben',
            'nicht aufsetzen, nicht aufstehen lassen',
            'drehen nur, wenn es sein muss (z. B. Erbrechen): **achsengerecht** mit mehreren Helfenden, auf Kommando – „wie ein Baumstamm“'
          ],
          hinweis: 'Eine HWS-Orthese anzulegen ist keine Aufgabe von Ersthelfenden.' },
        { nr: 28,
          vorne: 'Ich kann eine **innere Blutung** am Verlauf der Vitalzeichen *identifizieren*: **Woran erkenne ich sie?**',
          hinten: [
            'Der **Puls steigt** von Messung zu Messung.',
            'Der **Abstand** zwischen oberem und unterem Blutdruckwert wird **kleiner**.',
            'Blässe, kühle Hände, **Durst**, Unruhe, schnellere Atmung',
            'Bauchschmerz, ein **harter, gespannter Bauch** (Abwehrspannung), ein **zunehmender Bauchumfang**',
            'bei einer **Milzverletzung** oft Schmerz in der **linken Schulter**'
          ] },
        { nr: 28,
          vorne: 'Ich kann am Verlauf der Vitalzeichen *identifizieren*, dass eine **innere Blutung** vorliegt:',
          fall: 'Finn (17) ist gestern mit dem Fahrrad gestürzt, der Lenker traf ihn in den linken Oberbauch. 06:00 Uhr: Puls 76/min, RR 124/78 · 07:00 Uhr: Puls 88/min, RR 122/82 · 07:20 Uhr: Puls 104/min, RR 118/88 mmHg. Er ist blass, die Hände sind kühl: „Ich hab so Durst. Und meine linke Schulter tut komisch weh.“',
          hinten: [
            '**Puls steigt:** 76 → 88 → 104/min',
            '**Abstand der Blutdruckwerte** wird kleiner: 46 → 40 → 30 mmHg',
            '**blass, kühle Hände** (Zentralisation), **Durst** (Volumenmangel)',
            '**Schmerz in der linken Schulter** – Hinweis auf eine Milzverletzung: Blut reizt das Zwerchfell',
            'Der Schockindex steigt von 0,6 auf 0,9 – trotzdem ist das ein **Notfall**!'
          ] },
        { nr: 29,
          vorne: 'Ich kann *begründen*, warum eine **innere Blutung oft erst spät erkannt** wird.',
          hinten: [
            'Das Blut sammelt sich im Bauch – es ist **nicht sichtbar**.',
            'Junge Menschen **gleichen lange aus** (Puls steigt, Gefäße werden eng). Der Blutdruck fällt erst spät – etwa ab 30 % Blutverlust.',
            'Eine verletzte Milz kann auch erst **Stunden oder Tage später** reißen.'
          ] },
        { nr: 30,
          vorne: 'Ich kann bei veränderten Messwerten *begründen*, ob ich **weiter beobachte, nachmesse oder einen Notfall melde**.',
          hinten: [
            '**weiter wie geplant:** Werte normal oder stabil wie vorher, keine Beschwerden',
            '**genauer hinsehen:** Werte erklärbar verändert (z. B. direkt nach Anstrengung) oder ein leichter Trend → bald nachmessen, Pflegefachkraft informieren',
            '**Notfall melden:** Trend über mehrere Messungen plus Zeichen wie Blässe, Durst oder Schmerz → Ärztin oder Arzt sofort rufen, nicht allein lassen'
          ],
          hinweis: 'Ein einzelner Wert sagt wenig – Vorwert, Ursache und Beschwerden gehören dazu. Einen Notfall melde ich sofort, nicht erst bei einem Schockindex über 1.' },
        { nr: 30,
          vorne: 'Ich kann *beurteilen*, ob ein Schock vorliegt:',
          fall: 'Jana (24) wurde gestern am Unterarm operiert. Puls 70/min, Blutdruck 96/58 mmHg (gestern: 72/min, 98/60 mmHg). Ihre Haut ist warm und rosig. Sie fühlt sich wohl: „Mein Blutdruck ist immer so niedrig.“',
          hinten: [
            '**Kein Schock.**',
            'Der Puls ist ruhig, der Schockindex ≈ 0,7, die Werte sind stabil wie gestern, die Haut ist warm und rosig, sie hat keine Beschwerden.',
            'Ein niedriger Blutdruck allein ist noch kein Schock – entscheidend sind der Verlauf und Zeichen der Minderdurchblutung.'
          ] },
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      titel: 'Atemwegsverlegung',
      karten: [
        { nr: 31,
          vorne: 'Ich kann den **Weg der Luft** *beschreiben*.',
          hinten: [
            'Nase oder Mund → **Rachen**: Hier kreuzen sich Luftweg und Speiseweg.',
            'Beim Schlucken hebt sich der **Kehlkopf**, der **Kehldeckel** verschließt die Luftröhre. Gerät doch etwas in den Luftweg: kräftig husten (Hustenreflex).',
            '**Luftröhre** → sie teilt sich in den **rechten und linken Hauptbronchus**.',
            '**Lungenbläschen:** Hier geht Sauerstoff ins Blut.'
          ],
          nummeriert: true,
          hinweis: 'Der rechte Hauptbronchus ist kürzer, weiter und steiler – eingeatmete Fremdkörper landen häufiger rechts.' },
        { nr: 31,
          vorne: 'Ich kann *erklären*, warum eine **Verlegung der Atemwege lebensbedrohlich** ist.',
          hinten: [
            'Es kommt keine Luft mehr in die Lungenbläschen → kein Sauerstoff ins Blut (**Hypoxie**).',
            'Die Folgen kommen schnell: **Zyanose, Bewusstlosigkeit, Kreislaufstillstand** – in wenigen Minuten.',
            'Das **Gehirn** ist am empfindlichsten: Nach etwa 3–5 Minuten ohne Sauerstoff können Gehirnzellen bleibend geschädigt werden.'
          ] },
        { nr: 32,
          vorne: 'Ich kann eine **leichte** von einer **schweren Atemwegsverlegung** *unterscheiden*.',
          hinten: [
            '**leicht:** hustet **kräftig und laut**, kann sprechen und atmen, das Gesicht ist vom Husten oft rot',
            '**schwer:** Husten **schwach und leise** oder er hört auf, kann **nicht sprechen**, atmet kaum, evtl. leises Pfeifen; greift sich mit beiden Händen an den Hals; spät: blaue Lippen (Zyanose), dann bewusstlos'
          ],
          hinweis: 'Wer laut rufen kann, bekommt Luft. Nicht auf blaue Lippen warten!' },
        { nr: 32,
          vorne: 'Ich kann *beschreiben*, wie ich bei einer **leichten Atemwegsverlegung** handle.',
          hinten: [
            'zum **Husten auffordern**',
            'bei der Person **bleiben** und genau beobachten',
            '**nichts zu trinken** geben, **nicht auf den Rücken klopfen** – das stört den wirksamen Husten',
            'Wird der Husten schwach: sofort laut um Hilfe rufen und handeln.'
          ] },
        { nr: 32,
          vorne: 'Ich kann anhand der Situation eine leichte von einer schweren Atemwegsverlegung *unterscheiden* (mit Zeilen):',
          zeilen: [
            'Herr Walter Roth (80) hat eine Parkinson-Krankheit; seine Hände zittern leicht, wie immer. Er trägt eine Brille.',
            'Beim Abendessen trinkt er Pfefferminztee und isst ein Wurstbrot. Am Nachbartisch lacht jemand laut.',
            'Plötzlich hustet Herr Roth kräftig und laut. Er hebt die Hand und sagt: „Geht schon …“',
            'Nach etwa 20 Sekunden wird sein Husten leise und kraftlos. Herr Roth kann nicht mehr sprechen.',
            'Er greift sich mit beiden Händen an den Hals. Seine Lippen werden bläulich.'
          ],
          hinten: [
            '**Leichte Verlegung (Z. 3):** kräftiger, lauter Husten, er kann sprechen („Geht schon …“) und atmen – zu Beginn.',
            '**Schwere Verlegung (Z. 4–5):** Husten leise und kraftlos, kann nicht sprechen, greift sich an den Hals, Lippen bläulich – nach etwa 20 Sekunden.',
            '**Kein Merkmal:** Zittern (Parkinson, „wie immer“), Brille, Tee, Lachen am Nachbartisch.'
          ] },
        { nr: 32,
          vorne: 'Ich kann eine Aussage zur Atemwegsverlegung *beurteilen*:',
          fall: 'Eine Pflegehelferin sagt: „Solange die Lippen nicht blau sind, ist es nicht schlimm.“',
          hinten: [
            '**Falsch.** Entscheidend sind Husten, Sprechen und Atmung.',
            'Kann die Person nicht mehr sprechen oder wirksam husten, ist es eine **schwere** Verlegung – auch mit rosigen Lippen.',
            'Die Zyanose ist ein **spätes** Zeichen: Dann fehlt schon viel Sauerstoff. Deshalb sofort handeln.'
          ] },
        { nr: 33,
          vorne: 'Ich kann mein Vorgehen bei einer schweren Atemwegsverlegung *beschreiben*: **Erwachsene und Kinder über 1 Jahr**',
          hinten: [
            'laut um **Hilfe** rufen, **Notruf** veranlassen',
            'Oberkörper nach vorn beugen und stützen: **bis zu 5 kräftige Schläge** mit dem Handballen zwischen die Schulterblätter',
            'hilft das nicht: **bis zu 5 Oberbauchkompressionen** (Heimlich-Handgriff): von hinten umfassen, Faust zwischen Nabel und Brustbeinspitze, ruckartig nach innen und oben ziehen',
            '**im Wechsel**, bis der Fremdkörper draußen ist oder die Person bewusstlos wird',
            'danach immer **ärztlich untersuchen** lassen'
          ],
          nummeriert: true },
        { nr: 33,
          vorne: 'Ich kann mein Vorgehen bei einer schweren Atemwegsverlegung *beschreiben*: **Säuglinge** (unter 1 Jahr)',
          hinten: [
            'den Säugling **bäuchlings auf den Unterarm** legen, Kopf tiefer als der Körper, den Kopf am Kiefer stützen',
            '**5 Schläge** zwischen die Schulterblätter',
            'auf den Rücken drehen, Kopf tiefer: **5 Thoraxkompressionen** (Druck auf die untere Hälfte des Brustbeins)',
            'im Wechsel wiederholen, Notruf; danach ärztlich untersuchen lassen'
          ],
          nummeriert: true,
          hinweis: 'Beim Säugling kein Heimlich-Handgriff!' },
        { nr: 33,
          vorne: 'Ich kann *beschreiben*, was ich tue, wenn die Person mit der Atemwegsverlegung **bewusstlos** wird.',
          hinten: [
            'hinlegen, **Notruf**, mit der **Wiederbelebung** beginnen',
            'Erwachsene: **30 : 2** (Herzdruckmassage : Beatmung)',
            'Kinder und Säuglinge: Atemwege öffnen, zuerst **5 Beatmungen**, dann Wiederbelebung',
            '**nicht blind** mit den Fingern im Mund suchen'
          ] },
        { nr: 33,
          vorne: 'Ich kann *begründen*, warum nach Oberbauchkompressionen eine **ärztliche Kontrolle** nötig ist.',
          hinten: 'Die Kompressionen können **innere Organe** im Bauch verletzen. Das merkt man oft nicht sofort.' },
        { nr: 34,
          vorne: 'Ich kann **Maßnahmen zur Aspirationsprophylaxe** bei Menschen mit Schluckstörung (Dysphagie) *ableiten* und *begründen*.',
          hinten: [
            '**aufrecht sitzen** beim Essen und etwa 30 Minuten danach, Kopf leicht nach vorn – erleichtert sicheres Schlucken',
            '**Kostform** nach logopädischer Empfehlung (z. B. angedickte Getränke), Team informieren – damit nichts Ungeeignetes auf den Teller kommt',
            '**kleine Bissen, langsam**, nicht ablenken, beaufsichtigen – Zeit für jeden Schluck',
            '**Logopädie** einbeziehen, wenn sich das Schlucken verschlechtert',
            '**Mundpflege** – weniger Keime, falls doch etwas in die Lunge gelangt (Pneumonieprophylaxe)'
          ] },
        { nr: 34,
          vorne: 'Ich kann *nennen*, wer sich **häufiger verschluckt**.',
          hinten: [
            'Menschen mit **Parkinson** oder nach einem **Schlaganfall** (Schluckstörung)',
            'Menschen mit schlecht sitzender **Zahnprothese**',
            'wer beim Essen **spricht oder lacht**'
          ] },
        { nr: 35,
          vorne: 'Ich kann eine **Aspiration** von einer **Ingestion** *unterscheiden*.',
          hinten: [
            '**Aspiration:** Ein Fremdkörper oder Flüssigkeit gelangt in die **Atemwege** (Luftröhre, Bronchien) → Husten, Atemnot, Pfeifen – Gefahr zu ersticken.',
            '**Ingestion:** Etwas wird **verschluckt** und gelangt in die **Speiseröhre und den Magen** → oft zuerst keine Atemnot; evtl. Schluckbeschwerden, Würgen, Speichelfluss, Bauchschmerzen.',
            'Gefährlich bei einer Ingestion sind z. B. **Knopfbatterien**, Magnete, spitze Gegenstände oder ätzende Stoffe → sofort ärztlich abklären lassen.'
          ] }
      ]
    }
  ],

  /* ---------- Beschriftungen der Oberfläche ---------- */
  texte: {
    start: 'Lernen starten',
    weiterlernen: 'Weiterlernen',
    weiterlernenInfo: 'Karte {x} von {y}',
    nurOffene: 'Nur offene Karten lernen ({x})',
    alleNeu: 'Alle {x} Karten lernen',
    themenWaehlen: 'Was möchten Sie lernen?',
    alleThemen: 'Alle',
    keineThemen: 'Keine',
    mischen: 'Karten mischen',
    gewusst: 'Gewusst',
    nochNicht: 'Noch nicht',
    umdrehen: 'Tippen zum Umdrehen',
    vorderseite: 'Kompetenz',
    rueckseite: 'Beispielantwort',
    zurueck: 'Zurück',
    beenden: 'Zur Übersicht',
    rundeFertig: 'Runde geschafft!',
    allesGewusst: 'Alles gewusst – stark!',
    ergebnis: '{x} von {y} Karten gewusst',
    wiederholen: '{x} Karten wiederholen',
    wiederholenEine: '1 Karte wiederholen',
    nochmalAlle: 'Alle Karten noch einmal',
    stand: '{x} von {y} gewusst',
    gesamt: 'Ihr Lernstand: {x} von {y} Karten gewusst',
    insgesamt: 'Insgesamt: {x} von {y} Karten gewusst',
    zuruecksetzen: 'Lernstand löschen',
    zuruecksetzenFrage: 'Ihren gesamten Lernstand auf diesem Gerät löschen?',
    datenschutz: 'Keine Anmeldung, keine Cookies. Ihr Lernstand wird nur auf diesem Gerät gespeichert.',
    bedienung: 'Karte antippen zum Umdrehen. Wischen nach rechts = gewusst, nach links = noch nicht.',
    hilfeSchliessen: 'Schließen'
  }
};
