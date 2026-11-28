/* =====================================================================
 * LERNKARTEN ETH – Glaube, Krise und Bewältigung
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
  titel: 'ETH – Glaube, Krise und Bewältigung',
  untertitel: 'Lernkarten zur Ich-kann-Liste',
  klausur: 'Klausur am 15.12.2026',
  // Kasten auf der Startseite (weglassen, wenn nicht gebraucht)
  hinweis: 'In der Klausur kommt ein anderer Fall – lernen und verstehen Sie das Vorgehen, nicht nur die Beispielsätze!',
  // Schlüssel für den Lernstand auf dem Handy – nur ändern, wenn alle neu beginnen sollen
  speicherName: 'eth-notfall',

  themen: [

    /* ------------------------------------------------------------------ */
    {
      titel: 'Religiöses Urteil nach Oser und Gmünder',
      karten: [
        { nr: 1,
          vorne: 'Ich kann die **fünf Stufen** des religiösen Urteils nach Oser und Gmünder *nennen*.',
          hinten: [
            '„Gott bestimmt alles“ (deus ex machina)',
            '„Ich gebe, damit du gibst“ (do ut des)',
            '„Der Mensch bestimmt selbst“ (Deismus oder Atheismus)',
            '„Glaube und Autonomie passen zusammen“ (Sinn, Heilsplan)',
            '„Angenommen sein – ohne Plan und ohne Zwang“'
          ],
          nummeriert: true,
          hinweis: 'Das Modell beschreibt, wie Menschen über Religion denken. Es bewertet nicht, welcher Glaube „besser“ ist.' },
        { nr: 1,
          vorne: 'Ich kann **Stufe 1** nach Oser und Gmünder *beschreiben*: „Gott bestimmt alles“',
          hinten: [
            'Gott kann alles und **greift direkt ein**.',
            'Der Mensch kann nur reagieren – Gott lässt sich **nicht beeinflussen**.',
            'Typisch: „Gott will das so.“ – „Gott wird helfen.“',
            'Gott wird oft sehr menschlich vorgestellt.'
          ] },
        { nr: 1,
          vorne: 'Ich kann **Stufe 2** nach Oser und Gmünder *beschreiben*: „Ich gebe, damit du gibst“',
          hinten: [
            'Gott ist mächtig und kann **belohnen oder bestrafen**.',
            'Der Mensch **kann Gott beeinflussen** – durch Gebet, Opfer oder Versprechen.',
            'Es wirkt wie ein **Tausch**: „Wenn ich etwas tue, hilft Gott mir.“'
          ] },
        { nr: 1,
          vorne: 'Ich kann **Stufe 3** nach Oser und Gmünder *beschreiben*: „Der Mensch bestimmt selbst“',
          hinten: [
            'Im Mittelpunkt steht die **eigene Autonomie**.',
            '„Gott spielt keine Rolle“ oder „Wenn es Gott gibt, greift er nicht ein.“',
            'Religiöse Autoritäten werden oft abgelehnt.',
            'Wichtig ist: „**Ich entscheide selbst.**“'
          ] },
        { nr: 1,
          vorne: 'Ich kann **Stufe 4** nach Oser und Gmünder *beschreiben*: „Glaube und Autonomie passen zusammen“',
          hinten: [
            'Gott ist vorstellbar, aber nicht als jemand, der ständig eingreift – eher als **Kraft, Sinn oder Grundlage**.',
            '„Ich muss handeln, aber ich schaffe nicht alles allein.“',
            'Orientierung an **Werten**; manche glauben an einen Sinn oder „Plan“.'
          ] },
        { nr: 1,
          vorne: 'Ich kann **Stufe 5** nach Oser und Gmünder *beschreiben*: „Angenommen sein“',
          hinten: [
            'Glaube wird sehr **persönlich und innerlich** erlebt.',
            'Ein fester Heilsplan ist nicht nötig, Kirche oder Gemeinschaft sind nicht unbedingt wichtig.',
            'Zentral: „**Ich bin angenommen, so wie ich bin.**“ Das gibt Ruhe und Vertrauen.'
          ] },
        { nr: 2,
          vorne: 'Ich kann **Stufe 1 und Stufe 2** *unterscheiden*.',
          hinten: [
            '**Stufe 1:** Gott greift ein, aber man kann ihn **nicht beeinflussen** → der Mensch wartet ab.',
            '**Stufe 2:** Gott **belohnt oder bestraft** – das eigene Verhalten zählt → Tausch, Schuld, Strafe.',
            'Prüffrage: Glaubt die Person, dass ihr Tun etwas an Gottes Handeln ändert? Dann Stufe 2.'
          ] },
        { nr: 2,
          vorne: 'Ich kann die Aussage einer Stufe nach Oser und Gmünder *zuordnen* und meine Zuordnung *begründen*:',
          fall: 'Frau B. (29) beim Aufnahmegespräch: „Bitte fangen Sie nicht mit Religion an. Ich will keine Seelsorge. Ich brauche klare Informationen und will selbst entscheiden.“',
          hinten: '**Stufe 3:** Sie lehnt Religion ab und betont ihre Autonomie: „Ich will selbst entscheiden.“' },
        { nr: 2,
          vorne: 'Ich kann die Aussage einer Stufe nach Oser und Gmünder *zuordnen* und meine Zuordnung *begründen*:',
          fall: 'Frau K. (82) nach einem Schlaganfall: „Gott hat entschieden, dass das jetzt so ist. Ich warte ab, Gott wird schon zeigen, was passiert.“',
          hinten: '**Stufe 1:** Gott greift direkt ein, sie selbst kann nichts tun – sie wartet passiv ab.' },
        { nr: 2,
          vorne: 'Ich kann die Aussage einer Stufe nach Oser und Gmünder *zuordnen* und meine Zuordnung *begründen*:',
          fall: 'Herr M. (54, Krebs): „Ich habe wohl nicht genug geglaubt, deshalb habe ich jetzt Krebs. Wenn ich jetzt genug bete, geht der Krebs zurück?“',
          hinten: '**Stufe 2:** Schuld und Strafe („nicht genug geglaubt“) und Tauschdenken („wenn ich bete, dann …“).' },
        { nr: 2,
          vorne: 'Ich kann die Aussage einer Stufe nach Oser und Gmünder *zuordnen* und meine Zuordnung *begründen*:',
          fall: 'Herr T. (67, Herzinsuffizienz): „Ich glaube nicht, dass Gott alles einfach wegmacht. Aber ich frage mich: Wozu ist das gut? Was ist jetzt noch wichtig?“',
          hinten: '**Stufe 4:** Gott ist kein Problemlöser. Herr T. fragt nach Sinn und Werten und will selbst mitentscheiden.' },
        { nr: 2,
          vorne: 'Ich kann die Aussage einer Stufe nach Oser und Gmünder *zuordnen* und meine Zuordnung *begründen*:',
          fall: 'Frau L. (76, Palliativstation): „Ich habe keine Antworten. Aber ich spüre manchmal einfach Ruhe. Ich fühle mich angenommen, so wie ich bin.“',
          hinten: '**Stufe 5:** Kein Plan, keine Antworten nötig – entscheidend ist das Gefühl, angenommen zu sein.' },
        { nr: 2,
          vorne: 'Ich kann Karl Marx einer Stufe nach Oser und Gmünder *zuordnen* und *begründen*.',
          hinten: '**Stufe 3:** Gott spielt für Marx keine Rolle, religiöse Autoritäten lehnt er ab. Die Menschen sollen ihre Verhältnisse selbst verändern.' },
        { nr: 3,
          vorne: 'Ich kann zu **Stufe 1** eine passende, wertfreie Reaktion als Pflegekraft *ableiten*.',
          hinten: [
            'Aussagen wie „Gott will das so“ wertfrei annehmen, auf Wunsch religiöse Praxis unterstützen (Gebet, Ruhe, Seelsorge).',
            'Gleichzeitig Teilhabe stärken, Resignation vermeiden: „Wobei soll ich Sie unterstützen?“'
          ] },
        { nr: 3,
          vorne: 'Ich kann zu **Stufe 2** eine passende, wertfreie Reaktion als Pflegekraft *ableiten*.',
          hinten: [
            'Schuld- und Angstgefühle ernst nehmen, aber **keine Straf- oder Tauschlogik verstärken**.',
            'Vorsichtig nachfragen: „Was macht Ihnen daran am meisten Angst?“',
            'Seelsorge oder Rituale als Angebot – ohne zu versprechen, dass dadurch „etwas zurückkommt“.'
          ] },
        { nr: 3,
          vorne: 'Ich kann zu **Stufe 3** eine passende, wertfreie Reaktion als Pflegekraft *ableiten*.',
          hinten: [
            'Respektieren, wenn jemand Religion ablehnt: kein Drängen, keine religiösen Deutungen.',
            'Weltanschaulich offen fragen: „Was gibt Ihnen gerade Halt – unabhängig von Religion?“',
            'Alternativen anbieten: Musik, Besuch, Gespräch, Ruhe, Tagesstruktur.'
          ] },
        { nr: 3,
          vorne: 'Ich kann zu **Stufe 4** eine passende, wertfreie Reaktion als Pflegekraft *ableiten*.',
          hinten: [
            'Sinn- und Wertefragen begleiten, Entscheidungen unterstützen: „Was ist Ihnen jetzt am wichtigsten?“',
            'Biografisches Erzählen fördern, Prioritäten klären; Begleitung je nach Wunsch (Gespräch, Seelsorge, Ritual).'
          ] },
        { nr: 3,
          vorne: 'Ich kann zu **Stufe 5** eine passende, wertfreie Reaktion als Pflegekraft *ableiten*.',
          hinten: [
            'Raum für Stille, Präsenz und Intimsphäre geben; kleine persönliche Rituale unterstützen, ohne etwas zu deuten.',
            'Fragen: „Möchten Sie gerade lieber Ruhe – oder soll ich kurz bleiben?“'
          ] }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      titel: 'Glaube – Halt oder Last?',
      karten: [
        { nr: 4,
          vorne: 'Ich kann *erklären*, wovon es abhängt, ob der Glaube einem Menschen **guttut oder ihn belastet**.',
          hinten: [
            '**Person:** Biografie, Persönlichkeit, Erfahrungen – was den einen stärkt, kann die andere belasten.',
            '**Situation:** Krankheit, Verlust, Sterben, Krise.',
            '**Art des Glaubens:** freiwillig und unterstützend – oder mit Druck, Angst, Zwang, Schuld.',
            '**Umfeld:** Familie und Gemeinde können stützen oder Druck machen.',
            '**Folgen:** Gibt der Glaube Kraft – oder nimmt er Freiheit und macht Leid?'
          ],
          hinweis: 'Nicht einfach „viel Religion = schlecht“: Entscheidend sind Art, Bedeutung, Umgang und Folgen.' },
        { nr: 4,
          vorne: 'Ich kann *beschreiben*, wie der Glaube **heilsam** wirken kann.',
          hinten: [
            'Er gibt **Halt, Trost, Hoffnung**, Orientierung und Sinn.',
            'Er hilft, mit Krankheit, Verlust oder einer Krise umzugehen.',
            'Gemeinschaft, Gebet und Rituale geben **Sicherheit und Zugehörigkeit**.'
          ] },
        { nr: 4,
          vorne: 'Ich kann *beschreiben*, wie der Glaube **belastend** wirken kann.',
          hinten: [
            'Er macht **Angst, Schuldgefühle** oder Druck.',
            'Menschen fühlen sich eingeschränkt oder glauben, bestimmte Dinge tun zu **müssen**.',
            'Er kann **abhängig** machen, Konflikte verstärken oder Entscheidungen erschweren.'
          ] },
        { nr: 5,
          vorne: 'Ich kann die **acht Prüffragen** *nennen*, an denen man ein Heilmittel von einem Rauschgift unterscheidet.',
          hinten: [
            '**Dosis** – Wie viel, wie oft?',
            '**Reinheit** – Was steckt drin?',
            '**Zweck** – Wofür wird es genommen?',
            '**Professionelle Begleitung** – Wer begleitet die Einnahme?',
            '**Wechselwirkungen** – Wie verträgt es sich mit anderem?',
            '**Nebenwirkungen** – Was passiert außerdem, und wird darüber gesprochen?',
            '**Abhängigkeit** – Macht es selbstständiger oder abhängiger?',
            '**Soziales Stigma** – Wie sieht die Gesellschaft den, der es nimmt?'
          ],
          nummeriert: true },
        { nr: 5,
          vorne: 'Ich kann Heilmittel und Rauschgift mit den **Prüffragen 1–4** *unterscheiden*.',
          hinten: [
            '**Dosis:** genau verordnet ↔ unkontrolliert, die Dosis steigt',
            '**Reinheit:** geprüft, Gehalt bekannt ↔ gestreckt, Gehalt unbekannt',
            '**Zweck:** Krankheit behandeln, Schmerz lindern ↔ Rausch, Flucht vor Problemen',
            '**Begleitung:** Ärztin, Apotheke, Pflege klären auf ↔ der Dealer verdient daran'
          ] },
        { nr: 5,
          vorne: 'Ich kann Heilmittel und Rauschgift mit den **Prüffragen 5–8** *unterscheiden*.',
          hinten: [
            '**Wechselwirkungen:** werden geprüft und abgestimmt ↔ Mischkonsum, unbekannte Folgen',
            '**Nebenwirkungen:** offen im Beipackzettel ↔ verschwiegen, verharmlost',
            '**Abhängigkeit:** Ziel Selbstständigkeit ↔ Sucht, Kontrollverlust, Entzug',
            '**Soziales Stigma:** „Patient“, unterstützt ↔ „Junkie“, ausgegrenzt'
          ] },
        { nr: 5,
          vorne: 'Ich kann *erklären*, warum **derselbe Wirkstoff** Heilmittel oder Rauschgift sein kann.',
          hinten: [
            'Ob ein Stoff hilft oder schadet, steht nicht im Molekül: **Diamorphin** (in der Ambulanz) = **Heroin** (auf der Straße).',
            'Paracelsus: „Allein die Dosis macht, dass ein Ding kein Gift sei.“',
            'Die Dosis ist aber **nicht die einzige Bedingung** – deshalb gibt es acht Prüffragen.'
          ] },
        { nr: 6,
          vorne: 'Ich kann die **Prüffragen 1–4** auf den Glauben übertragen: Woran *identifiziere* ich heilsamen oder belastenden Glauben?',
          hinten: [
            '**Dosis:** hat seinen Platz neben Familie und Arbeit ↔ verdrängt alles, Regeln bestimmen jede Minute',
            '**Reinheit:** Vertrauen, Hoffnung, Nächstenliebe ↔ „gestreckt“ mit Macht, Geld, Hass, Angst',
            '**Zweck:** Halt, Trost, Sinn, Kraft zum Handeln ↔ Flucht vor Problemen: „Gott regelt das“',
            '**Begleitung:** Seelsorge, Gemeinschaft, Zweifel erlaubt ↔ Leiter mit Eigeninteresse, Kontrolle'
          ] },
        { nr: 6,
          vorne: 'Ich kann die **Prüffragen 5–8** auf den Glauben übertragen: Woran *identifiziere* ich heilsamen oder belastenden Glauben?',
          hinten: [
            '**Wechselwirkungen:** verträgt sich mit Medizin und Andersdenkenden ↔ „Glaube statt Medizin“',
            '**Nebenwirkungen:** Schuld und Druck dürfen angesprochen werden ↔ Angst, Schuld, Scham werden verschwiegen',
            '**Abhängigkeit:** macht stark, Zweifel und Austritt möglich ↔ Angst vor Austritt, Kontaktabbruch',
            '**Soziales Stigma:** Ansehen sagt nichts über die Wirkung ↔ Ausgrenzung führt zu Rückzug'
          ] },
        { nr: 7,
          vorne: 'Ich kann mit einer passenden **Prüffrage** *begründen*, ob der Glaube hier heilsam oder belastend wirkt:',
          fall: 'Herr B. hat Diabetes. Sein Gemeindeleiter rät ihm, das Insulin wegzulassen und stattdessen mehr zu beten.',
          hinten: '**Belastend.** Prüffrage 4 Begleitung: Der Gemeindeleiter handelt wie ein „Dealer“. Prüffrage 5 Wechselwirkungen: Der Glaube verdrängt die Medizin.' },
        { nr: 7,
          vorne: 'Ich kann mit einer passenden **Prüffrage** *begründen*, ob der Glaube hier heilsam oder belastend wirkt:',
          fall: 'Herr N. ist seit drei Jahren trocken. Er sagt: „Ich musste lernen, dass ich auf eine höhere Macht angewiesen bin. Das hat mich gerettet.“',
          hinten: '**Heilsam.** Prüffrage 7 Abhängigkeit: Der Glaube hat ihn aus der Sucht geholt und stark gemacht.' },
        { nr: 7,
          vorne: 'Ich kann mit einer passenden **Prüffrage** *begründen*, ob der Glaube hier heilsam oder belastend wirkt:',
          fall: 'Eine Gemeinde sagt: „Nur wir haben den reinen Glauben. Wer anders glaubt, ist unrein.“',
          hinten: '**Belastend.** Prüffrage 2 Reinheit: Der Glaube ist „gestreckt“ mit Abwertung und Ausgrenzung anderer.' },
        { nr: 7,
          vorne: 'Ich kann mit einer passenden **Prüffrage** *begründen*, ob der Glaube hier heilsam oder belastend wirkt:',
          fall: 'Herr A. (71) liegt vor einer Herz-OP. „Der Imam hat mich besucht. Mit ihm konnte ich über meine Angst vor der Operation sprechen.“',
          hinten: '**Heilsam.** Prüffrage 4 Begleitung: Der Imam begleitet ihn, Herr A. darf über seine Angst sprechen.' },
        { nr: 7,
          vorne: 'Ich kann mit einer passenden **Prüffrage** *begründen*, ob der Glaube hier heilsam oder belastend wirkt:',
          fall: 'Herr R. hat starke Schmerzen nach einer Operation. Er lehnt jedes Schmerzmittel ab: „Mein Leiden ist eine Prüfung Gottes. Die muss ich aushalten.“',
          hinten: '**Belastend.** Prüffrage 5 Wechselwirkungen: Der Glaube verdrängt die Medizin. Auch möglich: 6 Nebenwirkungen – er leidet unnötig.' },
        { nr: 7,
          vorne: 'Ich kann mit einer passenden **Prüffrage** *begründen*, ob der Glaube hier heilsam oder belastend wirkt:',
          fall: 'Frau P. (38): Ihr Baby liegt auf der Intensivstation. „Meine Gemeinde betet für mich und bringt meiner Familie jeden Tag Essen.“',
          hinten: '**Heilsam.** Prüffrage 4 Begleitung bzw. 3 Zweck: Die Gemeinschaft trägt sie durch die Krise und gibt praktische Hilfe.' },
        { nr: 8,
          vorne: 'Ich kann *erklären*, was Karl Marx mit dem Satz „Die Religion ist das **Opium des Volkes**“ meint.',
          hinten: [
            '**Bild:** Opium war 1844 vor allem ein verbreitetes **Schmerz- und Beruhigungsmittel**.',
            '**Wirkung:** Die Religion **tröstet** die Menschen in ihrem Leid – wie ein Schmerzmittel.',
            '**Kritik:** Sie **heilt die Ursache nicht**. Die Menschen ertragen ihr Leid, statt die ungerechten Verhältnisse zu ändern.'
          ],
          nummeriert: true,
          hinweis: '„Marx meint, Religion ist eine Droge und macht süchtig“ ist zu kurz – Opium war damals vor allem ein Schmerzmittel.' },
        { nr: 8,
          vorne: 'Ich kann *erklären*, welches **Leid** Marx im Zitat meint.',
          hinten: [
            '„bedrängte Kreatur“ = der leidende Mensch, „herzlose Welt“, „geistlose Zustände“',
            'Gemeint ist kein körperlicher Schmerz, sondern Leid an **unmenschlichen Lebensverhältnissen**: Armut, Ausbeutung, Ungerechtigkeit.'
          ] },
        { nr: 8,
          vorne: 'Ich kann *erklären*, mit welcher **Prüffrage** Marx die Religion vor allem beurteilt.',
          hinten: [
            '**Zweck:** Die Religion betäubt den Schmerz, statt die Ursache zu heilen – sie schenkt nur „illusorisches“ (eingebildetes) Glück.',
            'Dazu **Nebenwirkung und Abhängigkeit:** Sie macht passiv.',
            'Dosis und Reinheit sind für Marx nicht das Problem.'
          ] },
        { nr: 8,
          vorne: 'Ich kann *erklären*, was sich laut Marx ändern müsste, damit die Menschen kein „Opium“ mehr brauchen.',
          hinten: 'Die **unmenschlichen Lebensverhältnisse** müssen sich ändern: „wirkliches Glück“ statt „illusorisches Glück“. Dann wird Religion überflüssig – nicht verboten.' },
        { nr: 9,
          vorne: 'Ich kann *beurteilen*, ob der Vergleich „**Glaube = Wirkstoff**“ passt.',
          hinten: [
            '**Er passt**, wo es um Bedingungen und Folgen geht: Der Gemeindeleiter, der Insulin durch Beten ersetzen will, handelt wie ein „Dealer“.',
            '**Er hinkt** bei Schwester Maria (betet fünfmal am Tag, ist zufrieden – viel Glaube schadet nicht automatisch) und bei Menschen, die nicht glauben, „damit es wirkt“.',
            '**Fazit:** Als Brille, um die Wirkung zu prüfen, passt er – als Erklärung, was Glaube ist, nicht.'
          ] },
        { nr: 9,
          vorne: 'Ich kann eine Aussage über Religion *beurteilen*:',
          fall: '„Wer jeden Tag mehrmals betet, dem schadet sein Glaube.“',
          hinten: [
            '**Nicht haltbar.** Schwester Maria betet fünfmal am Tag und ist zufrieden und ausgeglichen.',
            'Die Dosis allein entscheidet nicht – entscheidend sind Art, Umgang und Folgen des Glaubens.'
          ] },
        { nr: 9,
          vorne: 'Ich kann eine Aussage über Religion *beurteilen*:',
          fall: '„Religion ist Privatsache. In der Pflege hat sie nichts zu suchen.“',
          hinten: [
            '**Teilweise richtig:** Pflegende drängen niemandem Religion auf und bleiben wertfrei.',
            '**Aber:** In einer Krankheit kann der Glaube Halt geben oder belasten. Pflegende fragen nach Ressourcen („Was gibt Ihnen Halt?“), vermitteln auf Wunsch Seelsorge und nehmen Belastungen ernst.'
          ] }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      titel: 'Krise und Bewältigung',
      karten: [
        { nr: 10,
          vorne: 'Ich kann *erklären*, was eine **Krise** ist.',
          hinten: [
            'Eine **schwere Belastung**: Das Leben gerät aus dem Gleichgewicht.',
            'Die gewohnten Wege, mit Problemen umzugehen, **helfen nicht mehr**.',
            'Eine Krise ist ein **Wendepunkt**: Sie kann krank machen – man kann aber auch an ihr wachsen.'
          ] },
        { nr: 10,
          vorne: 'Ich kann **normative** und **nicht-normative** Krisen *unterscheiden*.',
          hinten: [
            '**normativ:** erwartbar, gehört zum Leben – z. B. Pubertät, Auszug, Rente',
            '**nicht-normativ:** plötzlich und unerwartet – z. B. Unfall, schwere Krankheit, Tod eines Menschen, ein Notfall'
          ] },
        { nr: 10,
          vorne: 'Ich kann die Krise *unterscheiden*: normativ oder nicht-normativ?',
          fall: 'Herr D. geht nach 45 Arbeitsjahren in Rente. Er weiß nicht, was er mit seinen Tagen anfangen soll.',
          hinten: '**Normativ:** Die Rente ist erwartbar und gehört zum Leben – trotzdem kann sie eine Krise auslösen.' },
        { nr: 10,
          vorne: 'Ich kann die Krise *unterscheiden*: normativ oder nicht-normativ?',
          fall: 'Eine Pflegeschülerin erlebt im Frühdienst, wie ein Bewohner reanimiert werden muss. Seitdem hat sie Albträume.',
          hinten: '**Nicht-normativ:** Der Notfall kam plötzlich und unerwartet.' },
        { nr: 11,
          vorne: 'Ich kann das **Spiralmodell** nach Erika Schuchardt *beschreiben*: der Aufbau',
          hinten: [
            'Der Weg durch die Krise verläuft wie eine **Spirale**.',
            '**8 Phasen** in **3 Stadien**: Eingangs-, Durchgangs- und Zielstadium.',
            'Nicht jeder erlebt alle Phasen. Die Reihenfolge kann sich ändern, **Rückfälle** sind möglich.',
            'Ziel: die Krise annehmen und wieder selbst handeln.'
          ] },
        { nr: 11,
          vorne: 'Ich kann das **Eingangsstadium** nach Schuchardt *beschreiben*.',
          hinten: [
            'Der **Kopf** versucht zu verstehen.',
            '**1 Ungewissheit:** „Was ist eigentlich los? Das ist bestimmt nichts Schlimmes.“',
            '**2 Gewissheit:** „Ja, es ist passiert – aber das kann doch nicht sein!“'
          ] },
        { nr: 11,
          vorne: 'Ich kann das **Durchgangsstadium** nach Schuchardt *beschreiben*.',
          hinten: [
            'Die **Gefühle** brechen durch.',
            '**3 Aggression:** Wut, Vorwürfe – „Warum gerade ich? Wer ist schuld?“',
            '**4 Verhandlung:** „Wenn ich …, dann wird alles wieder gut.“ – Man sucht nach Auswegen.',
            '**5 Depression:** Trauer, Rückzug – „Es hat alles keinen Sinn mehr.“'
          ] },
        { nr: 11,
          vorne: 'Ich kann das **Zielstadium** nach Schuchardt *beschreiben*.',
          hinten: [
            'Man **handelt** wieder selbst.',
            '**6 Annahme:** „Es ist so. Ich kann damit leben.“',
            '**7 Aktivität:** „Ich tue etwas und gestalte mein Leben neu.“',
            '**8 Solidarität:** „Ich setze mich mit anderen für andere ein.“'
          ] },
        { nr: 12,
          vorne: 'Ich kann die Aussage einer **Phase** nach Schuchardt *zuordnen* und meine Zuordnung *begründen*:',
          fall: 'Christin nach dem Notfall: „Was ist da eigentlich passiert? Vielleicht war es gar nicht so schlimm.“',
          hinten: '**1 Ungewissheit:** Sie versucht zu verstehen und hofft, dass es nichts Schlimmes war.' },
        { nr: 12,
          vorne: 'Ich kann die Aussage einer **Phase** nach Schuchardt *zuordnen* und meine Zuordnung *begründen*:',
          fall: 'Eine Mutter nach dem Unfall ihres Sohnes: „Die Ärztin hat es mir erklärt. Trotzdem denke ich die ganze Zeit: Das ist ein Albtraum, gleich wache ich auf.“',
          hinten: '**2 Gewissheit:** Sie weiß, was passiert ist, kann es aber noch nicht glauben.' },
        { nr: 12,
          vorne: 'Ich kann die Aussage einer **Phase** nach Schuchardt *zuordnen* und meine Zuordnung *begründen*:',
          fall: 'Christin: „Warum hat mir bei der Übergabe niemand gesagt, wie gefährlich das ist?“',
          hinten: '**3 Aggression:** Sie ist wütend, macht Vorwürfe und sucht Schuldige.' },
        { nr: 12,
          vorne: 'Ich kann die Aussage einer **Phase** nach Schuchardt *zuordnen* und meine Zuordnung *begründen*:',
          fall: 'Eine Frau nach einem Herzinfarkt ihres Mannes: „Wenn ich ab jetzt jeden Tag frisch koche, dann bekommt er bestimmt keinen zweiten Infarkt.“',
          hinten: '**4 Verhandlung:** „Wenn ich …, dann …“ – sie sucht einen Ausweg und will das Schicksal beeinflussen.' },
        { nr: 12,
          vorne: 'Ich kann die Aussage einer **Phase** nach Schuchardt *zuordnen* und meine Zuordnung *begründen*:',
          fall: 'Ein Bewohner nach dem Tod seiner Frau: „Ich gehe nicht mehr in den Speisesaal. Es hat doch alles keinen Sinn mehr.“',
          hinten: '**5 Depression:** Trauer und Rückzug, er sieht keinen Sinn mehr.' },
        { nr: 12,
          vorne: 'Ich kann die Aussage einer **Phase** nach Schuchardt *zuordnen* und meine Zuordnung *begründen*:',
          fall: 'Christin: „Ich hatte Angst und war hilflos. Das gehört zu diesem Erlebnis dazu.“',
          hinten: '**6 Annahme:** Sie nimmt an, was passiert ist, und kann damit leben.' },
        { nr: 12,
          vorne: 'Ich kann die Aussage einer **Phase** nach Schuchardt *zuordnen* und meine Zuordnung *begründen*:',
          fall: 'Christin: „Ich gehe die Warnzeichen noch einmal durch und übe Reanimation im Kurs.“',
          hinten: '**7 Aktivität:** Sie handelt wieder selbst und gestaltet ihren Weg neu.' },
        { nr: 12,
          vorne: 'Ich kann die Aussage einer **Phase** nach Schuchardt *zuordnen* und meine Zuordnung *begründen*:',
          fall: 'Ein Vater, dessen Sohn einen schweren Unfall hatte, gründet eine Gruppe für andere betroffene Eltern.',
          hinten: '**8 Solidarität:** Er setzt sich mit anderen für andere ein.' },
        { nr: 12,
          vorne: 'Ich kann Phase 4 nach Schuchardt und Stufe 2 nach Oser und Gmünder *unterscheiden*.',
          fall: '„Wenn ich jeden Abend bete, macht Gott mich wieder gesund.“',
          hinten: [
            '**Schuchardt** beschreibt den Weg durch die Krise: „Wenn …, dann …“ = **4 Verhandlung**.',
            '**Oser und Gmünder** beschreiben, wie jemand über Gott denkt: Tausch mit Gott = **Stufe 2**.',
            'Ein Satz kann zu beiden Modellen passen – achten Sie darauf, nach welchem Modell gefragt ist.'
          ] },
        { nr: 13,
          vorne: 'Ich kann **christliche** Hilfen in einer Krise *beschreiben*.',
          hinten: [
            'beten – auch **klagen** („Mein Gott, warum?“, wie in den Psalmen)',
            'Segen, Gottesdienst',
            'Gespräch mit einer Seelsorgerin oder einem Seelsorger',
            'Abendmahl bzw. Krankensalbung'
          ] },
        { nr: 13,
          vorne: 'Ich kann **muslimische** Hilfen in einer Krise *beschreiben*.',
          hinten: [
            'Gebet und Bittgebet (**Dua**)',
            'den Koran lesen oder hören',
            'Geduld (**Sabr**) und Vertrauen auf Gott',
            'Beistand von Familie und Gemeinde, Gespräch mit dem Imam oder der muslimischen Seelsorge'
          ] },
        { nr: 13,
          vorne: 'Ich kann **nicht religiöse** Hilfen in einer Krise *beschreiben*.',
          hinten: [
            'mit vertrauten Menschen reden',
            'Gefühle zulassen: weinen, aufschreiben',
            'Bewegung, Natur, Musik, feste Tagesabläufe',
            'Beratungsstelle oder Psychotherapie'
          ] },
        { nr: 13,
          vorne: 'Ich kann *erklären*, was **Notfallseelsorge** ist.',
          hinten: [
            'Teil der psychosozialen Notfallversorgung (**PSNV**), auch Krisenintervention genannt',
            'Geschulte Helferinnen und Helfer kommen nach schweren Notfällen – zu **Betroffenen, Angehörigen und Helfenden**.',
            'Sie helfen **unabhängig von der Religion** und kostenlos.',
            'Man erreicht sie über die **Leitstelle (112)**, oft fordert sie der Rettungsdienst an.'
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
