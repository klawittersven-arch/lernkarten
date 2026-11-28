/* =====================================================================
 * LERNKARTEN KB II – Kommunikation in Notfall- und Krisensituationen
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
  titel: 'KB II – Kommunikation in Notfall- und Krisensituationen',
  untertitel: 'Lernkarten zur Ich-kann-Liste',
  klausur: 'Klausur am 15.12.2026',
  // Kasten auf der Startseite (weglassen, wenn nicht gebraucht)
  hinweis: 'In der Klausur kommt ein anderer Fall – lernen und verstehen Sie das Vorgehen, nicht nur die Beispielsätze!',
  // Schlüssel für den Lernstand auf dem Handy – nur ändern, wenn alle neu beginnen sollen
  speicherName: 'kb2-notfall',

  themen: [

    /* ------------------------------------------------------------------ */
    {
      titel: 'Notfall und Stress',
      karten: [
        { nr: 1,
          vorne: 'Ich kann in einer Notfallsituation die **Beteiligten** *identifizieren*: **die vier Gruppen**',
          hinten: [
            '**Betroffene**',
            '**Helfende** – Profis und Laien, auch wer Hilfe holt oder telefoniert',
            '**Angehörige**',
            '**Zuschauende**'
          ],
          hinweis: 'Leitfrage: Was braucht diese Person in diesem Moment? Begründen Sie das Bedürfnis immer mit dem Fall.' },
        { nr: 1,
          vorne: 'Ich kann vier Beteiligte *identifizieren* und für jede Person ein **Bedürfnis** *beschreiben*:',
          fall: 'Sonntag im Aufenthaltsraum: Herr Albers (79) bekommt plötzlich kaum Luft. Seine Tochter Frau Kern springt auf: „Papa! Tut doch was!“ Ihr Sohn Ben (8) weint. Am Nachbartisch schauen Bewohner zu, einer ruft: „Oh Gott, der stirbt!“ Eine Kollegin setzt den Notruf ab, die Pflegefachkraft übernimmt die Sofortmaßnahmen.',
          hinten: [
            '**Herr Albers** (Betroffener): Luft, Sicherheit, nicht allein gelassen werden',
            '**Frau Kern** (Angehörige): ehrliche Information, etwas tun können, bei ihrem Vater bleiben',
            '**Ben** (Angehöriger, Kind): Schutz, nicht allein sein, eine kindgerechte Erklärung',
            '**Bewohner am Nachbartisch** (Zuschauende): Abstand, Beruhigung, kurze Information',
            '**Kollegin und Pflegefachkraft** (Helfende): Platz und Ruhe zum Arbeiten, klare Absprachen'
          ],
          hinweis: 'Vier verschiedene Personen – nicht nur die betroffene Person.' },
        { nr: 1,
          vorne: 'Ich kann im Leitfall Beteiligte *identifizieren*, die **oft übersehen** werden, und ihre Bedürfnisse *beschreiben*.',
          hinten: [
            '**Christin** (Schülerin): eine klare, kurze Anweisung; nicht allein gelassen werden',
            '**die andere Schülerin**, die Hilfe holt: ein klarer Auftrag (wen holen, wohin)',
            '**die zweite Pflegefachkraft**, die „nur herumstand“: eine konkrete Aufgabe, später Entlastung ohne Vorwürfe',
            '**der Notarzt**: eine kurze, klare Übergabe, Platz',
            '**die Fachkraft, die die Angehörigen anruft**: Ruhe für das Telefonat, danach Entlastung'
          ] },
        { nr: 2,
          vorne: 'Ich kann **Unterstützungsbedarfe von Angehörigen** nach einem Notfall *identifizieren*.',
          hinten: [
            '**ehrliche, verständliche Information**, was passiert ist – in kleinen Schritten, ohne Fachsprache',
            'wissen, **wohin** die Person gebracht wurde und wie es weitergeht',
            'eine **feste Ansprechperson** und die Möglichkeit, zurückzurufen',
            '**Raum für Gefühle** (Schock, Angst, Wut, Trauer) – zuhören, aushalten, nicht beschwichtigen',
            '**Sicherheit** beim Telefonat: nicht allein sein, nicht am Steuer'
          ] },
        { nr: 3,
          vorne: 'Ich kann *erklären*, warum **Stressreaktionen** im Notfall **normal** sind.',
          hinten: [
            'Plötzliche Lebensgefahr → der **Sympathikus** wird aktiviert, Stresshormone wie Adrenalin → der Körper stellt sich auf **Kampf oder Flucht** ein.',
            'Unter starkem Stress arbeitet der Teil des Gehirns schlechter, der für **Nachdenken, Planen und Erinnern** zuständig ist.',
            'Das ist ein **angeborenes Schutzprogramm** – es trifft auch Erfahrene und ist keine Schwäche.'
          ],
          hinweis: 'Wissen allein schützt nicht – Übung, klare Anweisungen und Nachbesprechung helfen.' },
        { nr: 3,
          vorne: 'Ich kann **typische Stressreaktionen** im Notfall *nennen*.',
          hinten: [
            '**Körper:** Herzrasen, Zittern, Schwitzen, schnelle Atmung, angespannte Muskeln',
            '**Denken:** Tunnelblick, Anweisungen kommen nicht an, Gelerntes ist schwer abrufbar, Erstarren',
            '**Gefühle:** Angst, Hilflosigkeit, Erschrecken, später Schuldgefühle'
          ] },
        { nr: 3,
          vorne: 'Ich kann *erklären*, warum eine erfahrene Pflegefachkraft im Notfall nicht handeln konnte – obwohl sie das Wissen hat:',
          fall: 'Christin berichtet: „Die andere war genauso überfordert wie ich und stand nur herum.“',
          hinten: [
            '**Auslöser:** ein plötzlicher, lebensbedrohlicher Notfall, unerwartet, große Verantwortung',
            '**Alarm im Körper:** Sympathikus, Stresshormone → Herzrasen, Zittern, Schwitzen',
            '**Folgen für das Denken:** Tunnelblick, Anweisungen kommen nicht an, Erstarren („stand nur herum“)',
            '**Einordnung:** eine normale Reaktion auf ein außergewöhnliches Ereignis – Wissen allein schützt nicht.'
          ] },
        { nr: 4,
          vorne: 'Ich kann in wörtlicher Rede *formulieren*, wie ich einer Helferin erkläre, dass ihre Reaktion **normal** war:',
          fall: 'Christin war bei der Reanimation wie erstarrt. Sie hat aber sofort eine Mitschülerin losgeschickt, um Hilfe zu holen.',
          hinten: '„Christin, dass du wie erstarrt warst und nicht verstanden hast, was du tun sollst, ist eine ganz normale Reaktion auf so eine extreme Situation. Dein Körper hat auf Alarm geschaltet. Das passiert auch erfahrenen Pflegenden – deiner Kollegin ging es genauso. Und du hast richtig gehandelt: Du hast sofort Hilfe holen lassen.“',
          hinweis: 'Erwartet: als normal erklären (auch bei Erfahrenen) und etwas würdigen, das richtig war. Nicht beschwichtigen.' }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      titel: 'Begleiten im Notfall',
      karten: [
        { nr: 5,
          vorne: 'Ich kann die **Ziele der psychologischen Ersten Hilfe** *nennen*.',
          hinten: [
            '**Sicherheit** geben',
            '**Stress** verringern',
            '**Kontrolle** zurückgeben'
          ],
          hinweis: 'Psychologische Erste Hilfe ist „Erste Hilfe für die Seele“. Sie ersetzt keine Therapie.' },
        { nr: 6,
          vorne: 'Ich kann die **fünf Wirkprinzipien nach Hobfoll et al.** *nennen*.',
          hinten: [
            'Sicherheit',
            'Beruhigung',
            'Selbst- und kollektive Wirksamkeit',
            'Verbundenheit',
            'Hoffnung'
          ],
          nummeriert: true,
          hinweis: 'Die fünf Namen müssen sitzen – in der Klausur gibt es keine Hilfsmittel.' },
        { nr: 6,
          vorne: 'Ich kann das Wirkprinzip nach Hobfoll et al. an einem Beispiel *erläutern*: **Sicherheit**',
          hinten: [
            'Gefahren beseitigen, vor Zuschauern abschirmen, nicht allein lassen',
            'Beispiel: „Ich bleibe bei Ihnen.“'
          ] },
        { nr: 6,
          vorne: 'Ich kann das Wirkprinzip nach Hobfoll et al. an einem Beispiel *erläutern*: **Beruhigung**',
          hinten: [
            'ruhig und langsam sprechen, Reize verringern, gemeinsam langsam atmen',
            'Beispiel: den laufenden Fernseher ausschalten'
          ] },
        { nr: 6,
          vorne: 'Ich kann das Wirkprinzip nach Hobfoll et al. an einem Beispiel *erläutern*: **Selbst- und kollektive Wirksamkeit**',
          hinten: [
            'kleine, klare Aufgaben geben, eine Wahl lassen – erleben: „Ich kann etwas tun.“ / „Wir schaffen das gemeinsam.“',
            'Beispiel: „Bitte halten Sie die Kompresse fest.“'
          ] },
        { nr: 6,
          vorne: 'Ich kann das Wirkprinzip nach Hobfoll et al. an einem Beispiel *erläutern*: **Verbundenheit**',
          hinten: [
            'vertraute Menschen einbeziehen, Angehörige informieren, Kontakt halten',
            'Beispiel: die Tochter anrufen lassen'
          ] },
        { nr: 6,
          vorne: 'Ich kann das Wirkprinzip nach Hobfoll et al. an einem Beispiel *erläutern*: **Hoffnung**',
          hinten: [
            'ehrliche, realistische Zuversicht geben – keine leeren Versprechen',
            'Beispiel: „Der Rettungsdienst ist gleich da.“'
          ] },
        { nr: 7,
          vorne: 'Ich kann **drei Maßnahmen** *beschreiben*, mit denen ich die Beteiligten psychisch stabilisiere:',
          fall: 'Herr Albers (79) bekommt im Aufenthaltsraum kaum Luft. Seine Tochter Frau Kern ruft: „Tut doch was!“, Enkel Ben (8) weint, Bewohner schauen zu. Die Pflegefachkraft übernimmt die medizinischen Sofortmaßnahmen – Sie kümmern sich um die Menschen im Raum.',
          hinten: [
            'bei **Herrn Albers** bleiben, sich vorstellen, ruhig in kurzen Sätzen sprechen: „Herr Albers, ich bin bei Ihnen. Der Notarzt ist unterwegs.“',
            'die **Zuschauenden** ansprechen und bitten, den Raum zu verlassen; Sichtschutz',
            '**Frau Kern** mit Namen ansprechen, ehrlich informieren und ihr eine Aufgabe geben: „Bitte halten Sie die Hand Ihres Vaters und sprechen Sie mit ihm.“',
            '**Ben** nicht allein lassen: Er bleibt bei seiner Mutter oder eine Kollegin kümmert sich um ihn.'
          ],
          hinweis: 'Konkret beschreiben: Wer handelt? Was genau? Wie (gern wörtlich)? Mit Bezug zum Fall – „Ich beruhige sie“ reicht nicht.' },
        { nr: 7,
          vorne: 'Ich kann Maßnahmen den **Wirkprinzipien nach Hobfoll et al.** *zuordnen*:',
          fall: 'a) Zuschauende bitten, den Raum zu verlassen · b) ruhig und langsam sprechen · c) der Tochter eine Aufgabe geben · d) das Kind bleibt bei seiner Mutter · e) „Der Notarzt ist unterwegs.“',
          hinten: [
            'a → **Sicherheit**',
            'b → **Beruhigung**',
            'c → **Selbstwirksamkeit**',
            'd → **Verbundenheit**',
            'e → **Hoffnung** (mit Begründung auch Sicherheit)'
          ],
          hinweis: 'Erst die Maßnahme beschreiben, dann das Wirkprinzip nennen – nur „Beruhigung“ zu schreiben reicht nicht. Auch eine Blutung stillen lässt sich zuordnen: Sicherheit.' },
        { nr: 8,
          vorne: 'Ich kann die **vier Basisregeln nach Lasogga und Gasch** *nennen*.',
          hinten: [
            '„Sage, dass du da bist und dass etwas geschieht.“',
            '„Schirme die betroffene Person vor Zuschauern ab.“',
            '„Suche vorsichtig Körperkontakt.“',
            '„Sprich und höre zu.“'
          ],
          nummeriert: true,
          hinweis: 'Vor dem Helfen: tief durchatmen, gehen statt rennen – ein ruhiger Auftritt entlastet.' },
        { nr: 8,
          vorne: 'Ich kann die Basisregel nach Lasogga und Gasch *erläutern*: **„Sage, dass du da bist und dass etwas geschieht.“** – Was tue ich, was sage ich?',
          hinten: [
            'mich **vorstellen** (Name, Funktion), sagen, dass ich bleibe und was gerade passiert',
            'wörtlich: „Hallo Frau Kowalski, mein Name ist …, ich bin Auszubildende. Ich bleibe bei Ihnen. Die Ärztin ist schon unterwegs.“',
            '**Warum:** Die Person ist nicht allein und weiß, was passiert – das gibt Sicherheit.'
          ] },
        { nr: 8,
          vorne: 'Ich kann die Basisregel nach Lasogga und Gasch *erläutern*: **„Schirme die betroffene Person vor Zuschauern ab.“** – Was tue ich, was sage ich?',
          hinten: [
            'den **Vorhang** oder einen Sichtschutz nutzen; Zuschauende freundlich, aber bestimmt wegschicken oder ihnen eine Aufgabe geben',
            'wörtlich zum Besuch: „Bitte warten Sie kurz draußen im Aufenthaltsraum.“',
            '**Warum:** Neugierige Blicke machen Angst und Scham.'
          ] },
        { nr: 8,
          vorne: 'Ich kann die Basisregel nach Lasogga und Gasch *erläutern*: **„Suche vorsichtig Körperkontakt.“** – Was tue ich, was sage ich?',
          hinten: [
            'auf **Augenhöhe** gehen, **vorher fragen**, Hand, Arm oder Schulter berühren – nicht die Verletzung; loslassen, wenn die Person es nicht möchte',
            'wörtlich: „Darf ich Ihre Hand halten?“',
            '**Warum:** Leichter Körperkontakt beruhigt und zeigt: Ich bin da.'
          ] },
        { nr: 8,
          vorne: 'Ich kann die Basisregel nach Lasogga und Gasch *erläutern*: **„Sprich und höre zu.“** – Was tue ich, was sage ich?',
          hinten: [
            'ruhig, langsam, in kurzen Sätzen sprechen, zuhören, ehrlich antworten; keine Vorwürfe, keine Vermutungen zur Diagnose; Hilfe anbieten',
            'wörtlich: „Sie bekommen jetzt Hilfe. Ich bleibe bei Ihnen. Soll Ihre Tochter bei Ihnen bleiben?“',
            '**Warum:** Die Person kann ihre Angst aussprechen. Ehrlichkeit schafft Vertrauen.'
          ],
          hinweis: 'In der Klausur jede Regel mit konkretem Fallbezug – „Ich stelle mich vor.“ allein gibt keinen Punkt.' },
        { nr: 9,
          vorne: 'Ich kann **ungünstige Aussagen (Gesprächsbremsen)** im Notfall *identifizieren*.',
          hinten: [
            '**Befehlen** („Jetzt regen Sie sich nicht so auf!“), **Drohen**, **Belehren**, **Ratschläge geben**',
            '**Bagatellisieren** („Das ist doch nur eine kleine Allergie.“)',
            'neu im Notfall: **Beschwichtigen** = leere Versprechen („Alles wird gut!“)',
            'neu im Notfall: **Vermutungen äußern** („Das sieht nach einem Schock aus!“) – die Person hört mit'
          ],
          hinweis: 'Im Notfall schaden Gesprächsbremsen besonders, weil die Person große Angst hat.' },
        { nr: 9,
          vorne: 'Ich kann die Aussage eines Pflegehelfers *beurteilen*:',
          fall: 'Frau Kowalski hat eine allergische Reaktion. Sie ist heiser und fragt: „Muss ich jetzt sterben?“ Der Pflegehelfer sagt: „Jetzt regen Sie sich mal nicht so auf! Das ist doch nur eine kleine Allergie. Gleich ist alles wieder gut.“',
          hinten: [
            '„Jetzt regen Sie sich mal nicht so auf!“ = **Befehlen**: setzt sie unter Druck, ihre Angst wird „verboten“.',
            '„nur eine kleine Allergie“ = **Bagatellisieren**: verharmlost Angst und Lebensgefahr.',
            '„Gleich ist alles wieder gut.“ = **Beschwichtigen**: Niemand weiß das sicher; wird es schlimmer, ist das Vertrauen weg.',
            '**Wirkung:** Ihre Angst steigt, sie fühlt sich nicht ernst genommen – Angst kann die Atemnot verstärken.',
            '**Urteil:** ungünstig – die Aussage verstärkt den Stress, statt zu helfen.'
          ],
          hinweis: 'Vorgehen beim Beurteilen: Zitat → Gesprächsbremse → warum hinderlich? → Wirkung → Urteil.' },
        { nr: 9,
          vorne: 'Ich kann eine Aussage im Notfall *beurteilen*:',
          fall: 'Neben der Patientin sagt eine Helferin zur Kollegin: „Das sieht nach einem Herzinfarkt aus!“',
          hinten: [
            '**Vermutung äußern** – ungünstig.',
            'Die Patientin hört mit. Die Vermutung macht ihr zusätzlich Angst.',
            'Eine Diagnose stellt die Ärztin oder der Arzt. Ich sage nur, was gerade geschieht.'
          ] },
        { nr: 10,
          vorne: 'Ich kann eine **hilfreichere Aussage** *formulieren* – mit den Basisregeln 1 und 4:',
          fall: 'Statt: „Jetzt regen Sie sich mal nicht so auf! Das ist doch nur eine kleine Allergie. Gleich ist alles wieder gut.“ (Frau Kowalski ist heiser und hat Angst. Die Pflegefachkraft Frau Ahrens stellt das Kopfteil hoch, die Ärztin ist alarmiert.)',
          hinten: '„Frau Kowalski, ich bin bei Ihnen. Die Ärztin ist schon unterwegs. Frau Ahrens stellt das Kopfteil hoch, damit Sie besser Luft bekommen. Ich sehe, dass Sie Angst haben. Ich bleibe hier.“',
          hinweis: 'Achtung: keine neue Gesprächsbremse einbauen, z. B. „Keine Sorge, alles wird gut.“' }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      titel: 'Krisen nach einem Notfall',
      karten: [
        { nr: 11,
          vorne: 'Ich kann Belastungsreaktionen nach einem Notfall *unterscheiden*: **normale Reaktion oder Warnsignal?**',
          hinten: [
            '**normal** (akute Stressreaktion): Zittern, Gedankenkreisen, Bilder im Kopf, Hilflosigkeit, Schuldgefühle, schlechter Schlaf in den ersten Tagen',
            '**Warnsignal:** Beschwerden halten **über Wochen** an (Schlafstörungen, Albträume, Wiedererleben), Rückzug, Vermeiden, Arbeitsunfähigkeit, Alkohol- oder Medikamentenmissbrauch',
            '**sofort Hilfe holen:** Suizidgedanken, Gefährdung von sich oder anderen'
          ] },
        { nr: 11,
          vorne: 'Ich kann Belastungsreaktionen *identifizieren* und *unterscheiden*: normale Reaktion oder Warnsignal?',
          fall: 'Christin direkt nach dem Notfall: „Ich verstand nicht, was ich machen sollte. Diese Hilflosigkeit war für mich sehr erschreckend.“ Wochen später: „Mir geht dieser Tag immer noch im Kopf herum, häufig träume ich davon und wache nachts kaltschweißig auf.“',
          hinten: [
            '**Denken:** verstand nicht, was sie tun sollte (Erstarren) – in der Situation **normal**',
            '**Gefühle:** Hilflosigkeit, Erschrecken – **normal**, braucht aber Anerkennung',
            '**Schlaf, Körper:** träumt häufig davon, wacht kaltschweißig auf – hält es **über Wochen** an: **Warnsignal** → weitervermitteln'
          ] },
        { nr: 12,
          vorne: 'Ich kann die **fünf Schritte des SAFER-Modells** *beschreiben*.',
          hinten: [
            '**S – Stabilisierung:** ruhiger Ort, Grundbedürfnisse (hinsetzen, trinken), sich vorstellen, Zeit haben',
            '**A – Anerkennen der Krise:** erzählen lassen, zuhören, nicht werten, Gefühle anerkennen',
            '**F – Fördern des Verstehens:** Reaktionen als normal erklären, informieren',
            '**E – Ermutigung zur Bewältigung:** nach Ressourcen fragen, nächste Schritte planen',
            '**R – Rückkehr zur Selbstständigkeit oder Weitervermittlung:** handlungsfähig? Sonst weitervermitteln.'
          ],
          hinweis: 'Ziel: Die Person kann wieder selbst handeln – keine Therapie.' },
        { nr: 12,
          vorne: 'Ich kann das SAFER-Modell auf eine Person in einer akuten Krise *anwenden*:',
          fall: 'Herr Aydin hat beim Kreissägenunfall seines Kollegen auf die Wunde gedrückt. Eine Stunde später sitzt er im Pausenraum, die Hände zittern: „Ich krieg die Bilder nicht weg. Hätte ich ihn doch gewarnt!“',
          hinten: [
            '**S:** ruhiger Raum, Wasser anbieten: „Ich bin Lena, ich habe jetzt Zeit für Sie.“',
            '**A:** „Erzählen Sie mir, wie Sie es erlebt haben.“ – „Das war ein schlimmes Erlebnis.“',
            '**F:** „Dass Ihre Hände zittern und Sie die Bilder nicht loswerden, ist eine normale Reaktion. Sie haben richtig gehandelt.“',
            '**E:** „Was hilft Ihnen sonst, wenn es Ihnen schlecht geht? Mit wem können Sie heute reden?“',
            '**R:** nicht selbst nach Hause fahren lassen; Betriebsarzt oder Kriseninterventionsteam anbieten, Nachgespräch vereinbaren'
          ],
          hinweis: 'So wenden Sie an: Schritt benennen → worum es geht → konkret für die Person (gern wörtlich). Nur aufzählen gibt keinen Punkt.' },
        { nr: 12,
          vorne: 'Ich kann die fünf Schritte des SAFER-Modells auf eine Person *anwenden*:',
          fall: 'Herr Petrović (34), Pflegehelfer im Nachtdienst, fand um 4 Uhr einen Bewohner leblos im Bett. Die Reanimation blieb erfolglos. Um 6 Uhr sitzt er mit Jacke im Dienstzimmer: „Ich hätte früher reinschauen müssen. Ich sehe ihn die ganze Zeit vor mir. Ich weiß nicht, wie ich jetzt Auto fahren soll.“',
          hinten: [
            '**S:** „Setzen Sie sich bitte noch einen Moment. Ich mache uns einen Tee.“ Jacke ausziehen lassen, Ruhe schaffen.',
            '**A:** „Erzählen Sie mir, wie die Nacht für Sie war.“ – „Das war ein schlimmes Erlebnis.“',
            '**F:** „Dass Sie ihn vor sich sehen und sich Vorwürfe machen, ist eine normale Reaktion. Sie haben ihn gefunden und sofort Hilfe geholt.“',
            '**E:** „Wer ist zu Hause? Was tut Ihnen gut, wenn Sie nicht schlafen können?“',
            '**R:** nicht selbst Auto fahren lassen, Abholung oder Taxi organisieren; Leitung informieren, Betriebsarzt oder Kriseninterventionsteam anbieten, Nachgespräch vereinbaren'
          ] },
        { nr: 12,
          vorne: 'Ich kann *beschreiben*, was ich tue, wenn die Person im SAFER-Gespräch **wieder sehr aufgewühlt** wird.',
          hinten: 'Ich gehe einen **Schritt zurück**, zum Beispiel zur **Stabilisierung** – die Schritte bauen aufeinander auf.' },
        { nr: 13,
          vorne: 'Ich kann den Gesprächsbeitrag einem SAFER-Schritt *zuordnen*:',
          fall: '„Frau Roth, ich bin Mia, Auszubildende. Darf ich mich zu Ihnen setzen? Ich hole Ihnen ein Glas Wasser.“',
          hinten: '**S – Stabilisierung:** sich vorstellen, Grundbedürfnisse (hinsetzen, trinken).' },
        { nr: 13,
          vorne: 'Ich kann den Gesprächsbeitrag einem SAFER-Schritt *zuordnen*:',
          fall: '„Möchten Sie mir erzählen, was Sie gesehen haben?“',
          hinten: '**A – Anerkennen der Krise:** erzählen lassen und zuhören.' },
        { nr: 13,
          vorne: 'Ich kann den Gesprächsbeitrag einem SAFER-Schritt *zuordnen*:',
          fall: '„Dass Sie zittern und immer wieder daran denken müssen, ist eine ganz normale Reaktion auf so etwas Schlimmes.“',
          hinten: '**F – Fördern des Verstehens:** die Reaktion als normal erklären.' },
        { nr: 13,
          vorne: 'Ich kann den Gesprächsbeitrag einem SAFER-Schritt *zuordnen*:',
          fall: '„Was hat Ihnen früher geholfen, wenn Sie traurig waren?“ – „Mit meiner Tochter telefonieren.“ – „Sollen wir sie gleich zusammen anrufen?“',
          hinten: '**E – Ermutigung zur Bewältigung:** nach Ressourcen fragen, nächste Schritte planen.' },
        { nr: 13,
          vorne: 'Ich kann den Gesprächsbeitrag einem SAFER-Schritt *zuordnen*:',
          fall: '„Fühlen Sie sich jetzt in der Lage, zum Abendessen zu gehen? Ich sage der Spätschicht Bescheid, dass sie nachher noch mal nach Ihnen schaut.“',
          hinten: '**R – Rückkehr zur Selbstständigkeit:** prüfen, ob die Person wieder handlungsfähig ist, und Unterstützung sichern.' },
        { nr: 13,
          vorne: 'Ich kann einen ungünstigen Gesprächsbeitrag *beurteilen*:',
          fall: '„Jetzt hören Sie mal auf zu weinen, Frau Maler ist ja in guten Händen.“',
          hinten: [
            '**Stolperfalle:** Befehl und Verharmlosung – die Gefühle werden nicht ernst genommen.',
            'Besser: „Das war ein schlimmer Moment für Sie. Ich bin bei Ihnen.“'
          ] },
        { nr: 13,
          vorne: 'Ich kann einen ungünstigen Gesprächsbeitrag *beurteilen*:',
          fall: '„Ich weiß genau, wie Sie sich fühlen. Mir ging es beim ersten Notfall genauso, ich erzähl Ihnen mal …“',
          hinten: [
            '**Stolperfalle:** anmaßend und lenkt auf die eigene Person – die Betroffene kommt nicht mehr zu Wort.',
            'Besser: „Wie geht es Ihnen gerade?“'
          ] },
        { nr: 14,
          vorne: 'Ich kann die **Grenzen der Pflege** in der Krisenintervention *beschreiben*.',
          hinten: [
            'Pflegende leisten „Erste Hilfe für die Seele“, aber **keine Therapie**.',
            'Sie können stabilisieren, zuhören, normalisieren und den **Weg zu weiterer Hilfe** öffnen.',
            'Sie müssen erkennen, **wann ihre Möglichkeiten enden** – dann vermitteln sie weiter.',
            'Eine Diagnose (z. B. eine posttraumatische Belastungsstörung) stellen Fachleute.'
          ] },
        { nr: 15,
          vorne: 'Ich kann *begründen*, **wann ich weitervermittle**.',
          hinten: [
            '**sofort:** bei Suizidgedanken oder wenn jemand sich oder andere gefährdet → nicht allein lassen, sofort Ärztin oder Arzt bzw. Notruf',
            '**weitervermitteln:** bei anhaltender Belastung über Wochen (Schlafstörungen, Albträume, Wiedererleben), bei Rückzug, Arbeitsunfähigkeit, Alkohol- oder Medikamentenmissbrauch',
            '**weil** die Belastung dann die Möglichkeiten der Pflege übersteigt und professionelle Hilfe nötig ist'
          ] },
        { nr: 15,
          vorne: 'Ich kann *beurteilen*, ob eine belastete Person **Unterstützung über Gespräche im Team hinaus** braucht:',
          fall: 'Im nächsten Schulblock erzählt Christin: „Mir geht dieser Tag immer noch im Kopf herum, häufig träume ich davon und wache nachts kaltschweißig auf.“',
          hinten: [
            '**Ja** – Christin sollte Unterstützung über das Team hinaus angeboten bekommen.',
            '**Begründung:** Es ist vermutlich Wochen nach dem Notfall, und der Tag geht ihr „immer noch“ im Kopf herum. Sie träumt „häufig“ davon und wacht kaltschweißig auf. Die Beschwerden halten an → Warnsignal.',
            '**Vorgehen:** Gespräch anbieten und weitervermitteln (Praxisanleitung, Lehrkraft, Betriebsarzt, Hausarzt, Psychotherapie).'
          ],
          hinweis: 'Erwartet: ein klares Urteil und mindestens zwei Belege aus dem Fall.' },
        { nr: 15,
          vorne: 'Ich kann *beurteilen*, ob ich selbst begleite oder weitervermittle:',
          fall: 'Ein Kollege zittert direkt nach einem Notfall und erzählt immer wieder davon.',
          hinten: '**Selbst begleiten (mit SAFER):** Das ist eine normale akute Stressreaktion.' },
        { nr: 15,
          vorne: 'Ich kann *beurteilen*, ob ich selbst begleite oder weitervermittle:',
          fall: 'Ein Pflegehelfer trinkt seit dem Notfall „zur Beruhigung“ jeden Abend mehrere Bier und hat sich zweimal krankgemeldet.',
          hinten: '**Weitervermitteln:** Alkohol und Arbeitsunfähigkeit sind Warnsignale → Betriebsarzt, Leitung, Beratungsstelle.' },
        { nr: 15,
          vorne: 'Ich kann *beurteilen*, ob ich selbst begleite oder weitervermittle:',
          fall: 'Eine Mitbewohnerin sagt nach dem Notfall: „Am liebsten wäre ich auch nicht mehr da. Dann hätte ich das alles hinter mir.“',
          hinten: '**Sofort Hilfe holen:** Hinweis auf Suizidgedanken → nicht allein lassen, sofort Ärztin oder Arzt bzw. Notruf, Pflegefachkraft informieren.' },
        { nr: 16,
          vorne: 'Ich kann **Anlaufstellen** für Menschen in einer Krise *nennen*.',
          hinten: [
            '**psychosoziale Notfallversorgung (PSNV):** Notfallseelsorge und Kriseninterventionsteams – auch für Helfende',
            '**Hausärztin oder Hausarzt**, **Betriebsärztin oder Betriebsarzt**',
            '**Psychotherapie**',
            'in der Ausbildung: **Praxisanleitung, Lehrkräfte, Schulsozialarbeit**'
          ] }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      titel: 'Gespräche mit Angehörigen',
      karten: [
        { nr: 17,
          vorne: 'Ich kann **Regeln für die Informationsgabe** in emotionalen Krisen *nennen*.',
          hinten: [
            'Informationen **dosieren**',
            '**einfache Sprache**',
            '**Schweigen aushalten**',
            '**Verständnis prüfen**',
            '**ehrlich bleiben**',
            '**wiederholen und aufschreiben**'
          ],
          nummeriert: true },
        { nr: 17,
          vorne: 'Ich kann die Regeln für die Informationsgabe in emotionalen Krisen *begründen*.',
          hinten: [
            '**dosieren** (kleine Einheiten, das Wichtigste zuerst), **weil** Stress die Aufnahmefähigkeit senkt – viele erinnern sich nur an den ersten Satz',
            '**einfache Sprache** („Wiederbelebung“ statt „Reanimation“), **weil** Fachwörter zusätzlich verunsichern',
            '**Schweigen aushalten**, **weil** Menschen Zeit brauchen, eine schlimme Information zu verarbeiten',
            '**Verständnis offen prüfen**, **weil** auf „Haben Sie …?“ fast alle „Ja“ sagen',
            '**ehrlich bleiben** (nichts versprechen, nicht spekulieren), **weil** falsche Hoffnung Vertrauen zerstört',
            '**wiederholen und aufschreiben**, **weil** man im Stress viel vergisst'
          ] },
        { nr: 18,
          vorne: 'Ich kann **kommunikationshemmende Faktoren** in einem Gespräch *identifizieren* (mit Zeile):',
          zeilen: [
            '„Ach, Sie sind die Tochter von Frau Maler? Also, Ihre Mutter hatte gestern eine Dyspnoe',
            'und eine Tachykardie. Dann war sie zyanotisch und pulslos. Wir haben sofort reanimiert,',
            '30 zu 2, und der Notarzt hat sie intubiert. Wahrscheinlich war es eine Lungenembolie,',
            'das kommt nach einer Hüft-TEP öfter vor. Aber keine Sorge, das wird schon wieder!',
            'Ach ja, rufen Sie gleich auf der Station an, die Nummer ist 0123 456789.',
            'Haben Sie das verstanden?“ – Die Tochter nickt und sagt nichts. Frau Gerber redet',
            'sofort weiter: „Gut. Ich muss jetzt los.“'
          ],
          hinten: [
            '**Z. 1–3: Fachbegriffe** (Dyspnoe, Tachykardie, reanimiert, intubiert …) – verletzt „einfache Sprache“',
            '**Z. 1–6: alles auf einmal** in einem Redeschwall – verletzt „dosieren“',
            '**Z. 3–4: spekuliert** („wahrscheinlich eine Lungenembolie“) und **verspricht** („das wird schon wieder“) – verletzt „ehrlich bleiben“',
            '**Z. 6–7: geschlossene Frage** „Haben Sie das verstanden?“ und redet sofort weiter – verletzt „Verständnis prüfen“ und „Schweigen aushalten“',
            'ebenso: Nummer nur gesagt, nicht aufgeschrieben (Z. 5); im Flur und in Eile'
          ] },
        { nr: 19,
          vorne: 'Ich kann *erklären*, wie ich prüfe, ob Angehörige eine Information **verstanden** haben.',
          hinten: [
            '**offen fragen:** „Was haben Sie verstanden?“ oder „Was ist für Sie jetzt am wichtigsten?“',
            '**nicht:** „Haben Sie das verstanden?“ – darauf sagen fast alle „Ja“',
            'Bei einem Missverständnis: ruhig wiederholen und erneut offen prüfen.'
          ] },
        { nr: 19,
          vorne: 'Ich kann *erklären*, warum ein **Nicken** nicht bedeutet, dass die Tochter alles verstanden hat.',
          hinten: [
            'Sie steht unter Schock: Stress senkt die Aufnahmefähigkeit (Tunnelblick) – sie hat nur einen Teil aufgenommen.',
            'Auf die geschlossene Frage „Haben Sie das verstanden?“ sagen fast alle „Ja“ – aus Höflichkeit, aus Scham oder weil die Pflegekraft in Eile ist.',
            'Das Nicken zeigt nur, dass sie zugehört hat.'
          ] },
        { nr: 20,
          vorne: 'Ich kann *begründen*, welche Informationen ich Angehörigen **zuerst** gebe – in welcher Reihenfolge?',
          fall: 'Die Tochter von Frau Maler fragt am Tag nach dem Notfall: „Bitte sagen Sie mir: Was ist gestern passiert?“',
          hinten: [
            '„Gestern gegen Mittag ging es Ihrer Mutter plötzlich sehr schlecht.“',
            '„Ihr Herz hat nicht mehr geschlagen. Wir haben sofort mit der Wiederbelebung begonnen.“',
            '„Der Notarzt kam schnell und hat Ihre Mutter ins Krankenhaus gebracht.“',
            '„Wie es Ihrer Mutter jetzt geht, können Ihnen die Ärztinnen und Ärzte im Krankenhaus sagen.“',
            '„Ich schreibe Ihnen die Telefonnummer der Station im Krankenhaus auf.“'
          ],
          nummeriert: true,
          hinweis: 'In kleinen Einheiten, das Wichtigste zuerst – nach einer schweren Information eine Pause machen.' },
        { nr: 20,
          vorne: 'Ich kann *begründen*, welche Informationen ich **später** gebe – nur, wenn Angehörige danach fragen.',
          fall: '„Wir haben 30-mal auf den Brustkorb gedrückt und dann 2-mal beatmet – immer im Wechsel.“',
          hinten: 'Das ist nicht falsch, aber **jetzt zu viel und belastend**. Ich sage es nur, wenn die Tochter genauer nachfragt.' },
        { nr: 20,
          vorne: 'Ich kann *begründen*, welche Informationen ich **weglasse**.',
          fall: 'a) „Wahrscheinlich hatte Ihre Mutter eine Lungenembolie.“ · b) „Keine Sorge, Ihre Mutter ist stark. Das wird schon wieder.“',
          hinten: [
            'a) **Vermutung** – nicht spekulieren. Die Diagnose teilt die Ärztin oder der Arzt mit.',
            'b) **Versprechen**, das niemand halten kann – beschönigt und nimmt die Sorge nicht ernst.'
          ] },
        { nr: 21,
          vorne: 'Ich kann *abgrenzen*, welche Informationen Angehörige **von der Pflege** und welche sie **von der Ärztin oder dem Arzt** bekommen.',
          hinten: [
            '**Pflege:** was passiert ist, was getan wurde, wohin die Person kam, wer Ansprechperson ist',
            '**Ärztin oder Arzt:** die Diagnose, die Untersuchungen, die Behandlung, wie es weitergeht'
          ],
          hinweis: 'Merksatz: Die Pflege sagt, was sie beobachtet und getan hat und wer Ansprechperson ist. Diagnose, Untersuchungen, Behandlung und wie es weitergeht, erklärt die Ärztin oder der Arzt.' },
        { nr: 21,
          vorne: 'Ich kann *abgrenzen*, was ich als Pflegefachperson auf diese Frage antworte:',
          fall: 'Eine Angehörige fragt am Telefon: „Wie geht es ihm denn jetzt?“ Sie wissen nur, dass er auf einer Station im Krankenhaus liegt.',
          hinten: [
            '„Das kann ich Ihnen leider nicht genau sagen. Die Ärztinnen und Ärzte auf der Station wissen das. Ich gebe Ihnen die Telefonnummer – haben Sie etwas zum Schreiben?“',
            '**Regel:** ehrlich bleiben und nicht spekulieren – über den Zustand gibt die Ärztin oder der Arzt Auskunft. Wichtiges aufschreiben, weil man im Stress viel vergisst.'
          ] },
        { nr: 22,
          vorne: 'Ich kann die **fünf Elemente des NURSE-Modells** *nennen*.',
          hinten: [
            '**N – Naming:** das Gefühl benennen („Ich merke, dass Sie …“)',
            '**U – Understanding:** Verständnis zeigen („Ich kann gut verstehen, dass …“)',
            '**R – Respecting:** Anerkennung zeigen („Man merkt, wie sehr Sie …“)',
            '**S – Supporting:** Unterstützung anbieten („Ich bin für Sie da.“)',
            '**E – Exploring:** offen nachfragen („Was beschäftigt Sie am meisten?“)'
          ],
          hinweis: 'Erst das Gefühl ernst nehmen, dann informieren. Die Reihenfolge ist egal – oft reichen ein oder zwei passende Sätze.' },
        { nr: 22,
          vorne: 'Ich kann die Antwort einem NURSE-Element *zuordnen*:',
          fall: '„Kann es sein, dass Sie gerade sehr wütend und verzweifelt sind?“',
          hinten: '**N – Naming:** Das Gefühl wird vorsichtig, als Vermutung, benannt.' },
        { nr: 22,
          vorne: 'Ich kann die Antwort einem NURSE-Element *zuordnen*:',
          fall: '„An Ihrer Stelle würde ich mir diese Frage auch stellen. Sie hatten sich auf uns verlassen.“',
          hinten: '**U – Understanding:** Das Gefühl wird als nachvollziehbar gezeigt.' },
        { nr: 22,
          vorne: 'Ich kann die Antwort einem NURSE-Element *zuordnen*:',
          fall: '„Obwohl Sie kaum geschlafen haben, sind Sie heute sofort gekommen. Sie kümmern sich wirklich gut um Ihre Mutter.“',
          hinten: '**R – Respecting:** Die Leistung der Person wird gewürdigt.' },
        { nr: 22,
          vorne: 'Ich kann die Antwort einem NURSE-Element *zuordnen*:',
          fall: '„Sollen wir zusammen im Krankenhaus anrufen? Ich kann heute auch noch ein Gespräch mit der Wohnbereichsleitung für Sie vereinbaren.“',
          hinten: '**S – Supporting:** Konkrete Hilfe wird angeboten.' },
        { nr: 22,
          vorne: 'Ich kann die Antwort einem NURSE-Element *zuordnen*:',
          fall: '„Erzählen Sie mir ruhig: Was geht Ihnen gerade am meisten durch den Kopf?“',
          hinten: '**E – Exploring:** offen nachfragen, was die Person beschäftigt.' },
        { nr: 23,
          vorne: 'Ich kann **Stolperfallen** in Antworten *identifizieren* und *begründen*, warum sie das Gespräch stören.',
          hinten: [
            'sich **rechtfertigen**',
            '**beschwichtigen**',
            'die **Schuld anderen** geben',
            '**spekulieren**',
            '„**Ich weiß genau, wie Sie sich fühlen.**“',
            '**Warum sie stören:** Die Person fühlt sich nicht ernst genommen – ihr Gefühl wird stärker.'
          ] },
        { nr: 23,
          vorne: 'Ich kann die Stolperfalle *identifizieren* und *begründen*, warum sie das Gespräch stört:',
          fall: 'Die Tochter fragt: „Warum hat denn niemand gemerkt, dass es meiner Mutter schlecht ging?“ – Antwort: „Wir haben alles richtig gemacht. Der Notarzt war nach zehn Minuten da.“',
          hinten: '**Rechtfertigung:** verteidigt das Team und geht nicht auf das Gefühl ein. Die Tochter fühlt sich nicht ernst genommen, der Streit kann eskalieren.' },
        { nr: 23,
          vorne: 'Ich kann die Stolperfalle *identifizieren* und *begründen*, warum sie das Gespräch stört:',
          fall: '„Die Schülerin hat das mit dem Bein leider nicht weitergegeben.“',
          hinten: '**Schuld zuweisen:** stellt eine Kollegin bloß und vermutet eine Ursache. Fehler klärt man im Team und mit der Leitung – nicht nebenbei.' },
        { nr: 23,
          vorne: 'Ich kann die Stolperfalle *identifizieren* und *begründen*, warum sie das Gespräch stört:',
          fall: '„Jetzt beruhigen Sie sich erst einmal. Machen Sie sich keine Vorwürfe.“',
          hinten: '**Beschwichtigen** (und Befehlen): Das Gefühl wird kleingeredet und nicht ernst genommen.' },
        { nr: 24,
          vorne: 'Ich kann das **Gefühl** hinter der Aussage *identifizieren* und eine Antwort nach **Naming** *formulieren*:',
          fall: '„Ich hätte gestern früh noch anrufen sollen. Dann hätte ich vielleicht gemerkt, dass etwas nicht stimmt.“',
          hinten: [
            '**Gefühl:** Schuldgefühle (auch Trauer)',
            '**Naming:** „Ich merke, dass Sie sich große Vorwürfe machen.“'
          ],
          hinweis: 'Naming vorsichtig als Vermutung („Ich merke …“, „Kann es sein, dass …“) – nicht widersprechen („Sie müssen sich keine Vorwürfe machen“), das wäre Beschwichtigen.' },
        { nr: 24,
          vorne: 'Ich kann das **Gefühl** hinter der Aussage *identifizieren* und eine Antwort nach **Naming** *formulieren*:',
          fall: '„Im Krankenhaus sagt mir auch keiner, was los ist!“',
          hinten: [
            '**Gefühl:** Ärger, Wut, Hilflosigkeit, Unsicherheit',
            '**Naming:** „Ich merke, dass es Sie ärgert, dass Sie noch nichts Genaues wissen.“'
          ] },
        { nr: 24,
          vorne: 'Ich kann das **Gefühl** hinter der Aussage *identifizieren* und eine Antwort nach **Naming** *formulieren*:',
          fall: '„Wird sie wieder gesund? Und was ist, wenn nicht?“',
          hinten: [
            '**Gefühl:** Angst, Sorge, Unsicherheit',
            '**Naming:** „Ich merke, dass Sie große Angst um Ihre Mutter haben.“'
          ] },
        { nr: 24,
          vorne: 'Ich kann **zwei empathische Antworten** nach dem NURSE-Modell *formulieren* und das Element benennen:',
          fall: 'Frau Kern ruft am Abend auf dem Wohnbereich an. Ihr Vater kam am Nachmittag mit Atemnot ins Krankenhaus, sie und ihr Sohn Ben (8) waren dabei. Ihre Stimme zittert: „Ich saß direkt neben ihm und habe nichts gemacht. Und Ben musste das alles mit ansehen. Sie sind doch die Profis! Warum hat ihm vorher keiner etwas angesehen?“',
          hinten: [
            '**Naming:** „Ich höre, dass Sie sich große Vorwürfe machen – und dass Sie auch wütend auf uns sind.“',
            '**Understanding:** „Ich kann gut verstehen, dass Sie das sehr mitnimmt. Sie haben alles direkt miterlebt.“',
            '**Respecting:** „Sie sind bei Ihrem Vater geblieben und haben sich gleichzeitig um Ben gekümmert.“',
            '**Supporting:** „Wir lassen Sie damit nicht allein. Wenn Sie möchten, vereinbare ich ein Gespräch mit der Wohnbereichsleitung.“',
            '**Exploring:** „Was macht Ihnen im Moment am meisten Sorgen – Ihr Vater oder Ben?“'
          ],
          hinweis: 'Zwei davon reichen – je Antwort das Element richtig benennen. Rechtfertigen, beschwichtigen oder Schuld zuweisen gibt keinen Punkt.' }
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
