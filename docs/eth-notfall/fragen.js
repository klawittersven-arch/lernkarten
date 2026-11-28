/* =====================================================================
 * KLAUSUR-CHALLENGE ETH – Glaube, Krise und Bewältigung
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
  satz: 'eth-notfall',

  themen: [

    /* ------------------------------------------------------------------ */
    {
      titel: 'Religiöses Urteil nach Oser und Gmünder',
      gewicht: 1,
      fragen: [
        { typ: 'zuordnen',
          frage: 'Ordnen Sie jedem typischen Satz die passende **Stufe** nach Oser und Gmünder zu.',
          zuordnung: {
            'Stufe 1': ['„Gott will das so.“'],
            'Stufe 2': ['„Wenn ich bete, hilft Gott mir.“'],
            'Stufe 3': ['„Ich entscheide selbst.“'],
            'Stufe 4': ['„Ich muss handeln, aber ich schaffe nicht alles allein.“'],
            'Stufe 5': ['„Ich bin angenommen, so wie ich bin.“']
          } },
        { typ: 'reihenfolge',
          frage: 'Bringen Sie die Stufen des religiösen Urteils nach Oser und Gmünder in die richtige **Reihenfolge** (Stufe 1 bis 5).',
          schritte: [
            'Gott bestimmt alles',
            'Ich gebe, damit du gibst',
            'Der Mensch bestimmt selbst',
            'Glaube und Autonomie passen zusammen',
            'Angenommen sein – ohne Plan und ohne Zwang'
          ] },
        { typ: 'auswahl',
          frage: 'Herr W. (80) liegt nach einem Sturz im Bett: „Gott hat das so gewollt. Er wird mir schon helfen.“ Welche **Stufe** passt?',
          antworten: [
            'Stufe 1 – Gott greift ein, der Mensch wartet ab.',
            'Stufe 2 – Herr W. will mit Gott einen Tausch machen.',
            'Stufe 3 – Herr W. will ganz allein entscheiden.',
            'Stufe 5 – Herr W. fühlt sich angenommen, ohne Plan.'
          ] },
        { typ: 'auswahl',
          frage: 'Frau J. (66) nach einer schweren Operation: „Ich habe jeden Sonntag gespendet. Darum hat Gott mich die OP gut überstehen lassen.“ Welche **Stufe** passt?',
          antworten: [
            'Stufe 2 – Gott belohnt ihr Verhalten.',
            'Stufe 1 – Gott lässt sich nicht beeinflussen.',
            'Stufe 4 – Sie fragt nach Sinn und Werten.',
            'Stufe 3 – Gott spielt für sie keine Rolle.'
          ] },
        { typ: 'mehrfach',
          frage: 'Welche Aussagen passen zu **Stufe 3**? Tippen Sie alle richtigen an.',
          richtig: ['„Gott spielt für mich keine Rolle.“', '„Wenn es Gott gibt, greift er nicht ein.“', '„Ich entscheide selbst.“'],
          falsch: ['„Gott wird mir schon helfen.“', '„Ich bin angenommen, so wie ich bin.“'] },
        { typ: 'auswahl',
          frage: 'Ein Patient lehnt Religion klar ab. Welche Reaktion als Pflegekraft passt?',
          antworten: [
            '„Was gibt Ihnen gerade Halt – unabhängig von Religion?“',
            '„Darf ich trotzdem kurz die Seelsorgerin vorbeischicken?“',
            '„Ein Gebet hat noch niemandem geschadet, glauben Sie mir.“',
            '„Später werden Sie froh sein, wenn Sie doch glauben.“'
          ] },
        { typ: 'zuordnen',
          frage: 'Welche **Reaktion als Pflegekraft** passt zu welcher Stufe?',
          zuordnung: {
            'Stufe 2': ['Schuldgefühle ernst nehmen, keine Straflogik verstärken'],
            'Stufe 3': ['nicht drängen, nach nicht religiösem Halt fragen'],
            'Stufe 4': ['Sinnfragen begleiten: „Was ist Ihnen jetzt wichtig?“'],
            'Stufe 5': ['Stille und Präsenz geben, nichts deuten']
          } },
        { typ: 'auswahl',
          frage: 'Warum soll eine Pflegekraft bei Stufe 2 nicht versprechen, dass Beten „etwas zurückbringt“?',
          antworten: [
            'Sonst wächst der Druck: Bleibt die Heilung aus, fühlt sich die Person schuldig.',
            'Weil Menschen auf Stufe 2 grundsätzlich überhaupt nicht beten dürfen.',
            'Weil Pflegende mit Patienten niemals über Religion sprechen dürfen.',
            'Weil Stufe 2 die höchste Stufe ist und keine Hilfe mehr braucht.'
          ] },
        { typ: 'auswahl',
          frage: 'Welcher **Stufe** nach Oser und Gmünder würden Sie Karl Marx zuordnen?',
          antworten: [
            'Stufe 3 – für ihn spielt Gott keine Rolle.',
            'Stufe 1 – Gott bestimmt das Leid der Menschen.',
            'Stufe 2 – Wer betet, wird von Gott belohnt.',
            'Stufe 5 – Jeder ist angenommen, wie er ist.'
          ] },
        { typ: 'richtigfalsch',
          aussage: 'Das Modell nach Oser und Gmünder zeigt, welcher Glaube der richtige ist.',
          richtig: false,
          erklaerung: 'Falsch: Es beschreibt, wie Menschen über Religion denken. Pflegende ordnen Aussagen ein, ohne sie zu bewerten.' }
      ],
      schreiben: [
        { typ: 'schreiben',
          frage: 'Wie denkt Herr H. über Gott? Ordnen Sie seine Aussage einer Stufe nach Oser und Gmünder zu und begründen Sie mit seinen Worten.',
          fall: 'Herr H. (70) nach einem Herzinfarkt: „Ich habe mein Leben lang gespendet und gebetet. Dafür hat Gott mich jetzt gerettet.“',
          muster: [
            'Stufe 2 „Ich gebe, damit du gibst“.',
            'Herr H. glaubt, dass Gott ihn für sein Verhalten belohnt: Er hat gespendet und gebetet – „dafür“ hat Gott ihn gerettet. Das ist ein Tausch mit Gott.'
          ],
          checkliste: [
            'Die Stufe richtig benannt?',
            'Mit Worten aus der Aussage begründet („dafür“)?',
            'Tausch oder Belohnung erklärt?'
          ] },
        { typ: 'schreiben',
          frage: 'Leiten Sie eine passende, wertfreie Reaktion als Pflegekraft ab. Schreiben Sie auch einen Satz in wörtlicher Rede, den Sie zu Herrn P. sagen.',
          fall: 'Herr P. (50) nach einer Notoperation: „Bitte keine Seelsorge. Mit Gott habe ich nichts am Hut. Ich will einfach nur wissen, wie es weitergeht.“',
          muster: [
            'Herr P. denkt auf Stufe 3: Er lehnt Religion ab und will selbst entscheiden.',
            'Ich respektiere das: kein Drängen, keine religiösen Deutungen. Ich sorge dafür, dass er klare Informationen bekommt.',
            '„Ich verstehe. Was gibt Ihnen gerade Halt – vielleicht ein Mensch, mit dem Sie sprechen möchten?“'
          ],
          checkliste: [
            'Die Ablehnung respektiert (kein Drängen)?',
            'Nach nicht religiösem Halt gefragt oder Alternativen angeboten?',
            'Ein Satz in wörtlicher Rede?'
          ] }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      titel: 'Glaube – Halt oder Last?',
      gewicht: 3,
      fragen: [
        { typ: 'zuordnen',
          frage: 'Woran erkennt man ein **Heilmittel**, woran ein **Rauschgift**? Ordnen Sie zu.',
          zuordnung: {
            'Heilmittel': ['genau verordnet, an die Person angepasst', 'Nebenwirkungen stehen im Beipackzettel', 'Ziel: Selbstständigkeit'],
            'Rauschgift': ['gestreckt, Gehalt unbekannt', 'der Dealer verdient daran', 'Sucht, Kontrollverlust']
          } },
        { typ: 'zuordnen',
          frage: 'Wirkt der Glaube hier **heilsam** oder **belastend**? Ordnen Sie zu.',
          zuordnung: {
            'heilsam': ['hat seinen Platz neben Familie und Arbeit', 'Zweifel sind erlaubt', 'verträgt sich mit Medizin'],
            'belastend': ['Regeln bestimmen jede Minute', 'Angst vor dem Austritt', '„Glaube statt Medizin“']
          } },
        { typ: 'mehrfach',
          frage: 'Welche gehören zu den **acht Prüffragen**? Tippen Sie alle richtigen an.',
          richtig: ['Dosis', 'Reinheit', 'Zweck', 'Wechselwirkungen', 'Abhängigkeit'],
          falsch: ['Preis', 'Geschmack'] },
        { typ: 'zuordnen',
          frage: 'Welche **Prüffrage** passt zu welcher Situation?',
          zuordnung: {
            '1 Dosis': ['Die Regeln bestimmen jede Minute seines Tages.'],
            '4 Begleitung': ['Der Imam hört sich ihre Ängste an.'],
            '5 Wechselwirkungen': ['Er setzt das Insulin ab, um mehr zu beten.'],
            '6 Nebenwirkungen': ['Sie fühlt sich schuldig, traut sich aber nicht, darüber zu reden.']
          } },
        { typ: 'auswahl',
          frage: 'Ein Gemeindeleiter rät einer Frau mit Epilepsie, ihre Tabletten abzusetzen und nur noch zu beten. Welche **Prüffrage** passt am besten?',
          antworten: [
            '5 Wechselwirkungen: „Glaube statt Medizin“',
            '1 Dosis: Sie betet einfach zu viel am Tag.',
            '2 Reinheit: Ihr Glaube ist nicht rein genug.',
            '8 Soziales Stigma: Andere lachen über sie.'
          ] },
        { typ: 'auswahl',
          frage: 'Frau Z. (55) nach einer Krebsdiagnose: „Seit ich in der Gemeinde mit anderen Betroffenen bete, habe ich weniger Angst.“ Wie wirkt der Glaube – und warum?',
          antworten: [
            'Heilsam – Begleitung: Die Gemeinschaft trägt sie.',
            'Belastend – Abhängigkeit: Sie braucht die Gemeinde.',
            'Belastend – Dosis: Sie betet viel zu oft.',
            'Heilsam – Soziales Stigma: Alle finden sie gut.'
          ] },
        { typ: 'auswahl',
          frage: 'Herr L. (45) nach einem Unfall: „Ich habe Angst vor der Hölle. Aber darüber darf ich in meiner Gemeinde nicht sprechen.“ Wie wirkt der Glaube – und warum?',
          antworten: [
            'Belastend – Nebenwirkungen: Die Angst wird verschwiegen.',
            'Heilsam – Zweck: Der Glaube gibt ihm Halt und Trost.',
            'Belastend – Reinheit: Sein Glaube ist zu streng und rein.',
            'Heilsam – Begleitung: Die Gemeinde begleitet ihn gut.'
          ] },
        { typ: 'auswahl',
          frage: '„Wenn ich aus der Gemeinde austrete, redet meine Familie nie wieder mit mir.“ Wie wirkt der Glaube – und welche Prüffrage passt?',
          antworten: [
            'Belastend – 7 Abhängigkeit: Angst vor dem Austritt.',
            'Heilsam – 4 Begleitung: Die Familie hält zusammen.',
            'Heilsam – 1 Dosis: Der Glaube hat seinen festen Platz.',
            'Belastend – 2 Reinheit: Der Glaube ist zu streng.'
          ] },
        { typ: 'auswahl',
          frage: 'Frau U. (40) war alkoholabhängig: „In der Gruppe habe ich gelernt, Hilfe von einer höheren Macht anzunehmen. Heute lebe ich selbstständig.“ Welche **Prüffrage** passt?',
          antworten: [
            '7 Abhängigkeit – sie ist selbstständiger geworden.',
            '1 Dosis – sie glaubt genau richtig viel.',
            '2 Reinheit – ihr Glaube ist nicht gestreckt.',
            '8 Soziales Stigma – sie ist nicht mehr ausgegrenzt.'
          ] },
        { typ: 'zeile',
          frage: 'Tippen Sie die Zeilen an, in denen der Glaube Frau D. **guttut**.',
          zeilen: [
            'Frau D. (68) hat seit Kurzem Diabetes.',
            'Jeden Morgen liest sie in der Bibel: „Das gibt mir Ruhe für den Tag.“',
            'Ihr Pfarrer besucht sie und hört ihr lange zu.',
            'Eine Bekannte aus der Gemeinde sagt: „Diabetes ist eine Strafe für Sünden.“',
            'Seitdem schläft Frau D. schlecht und fühlt sich schuldig.',
            'Sie überlegt, ihr Insulin wegzulassen.'
          ],
          richtig: [2, 3],
          erklaerung: 'Z. 2: Die Bibel gibt ihr Ruhe (3 Zweck). Z. 3: Der Pfarrer hört zu (4 Begleitung). Z. 4–6 zeigen Belastungen: Schuld (6) und „Glaube statt Medizin“ (5).' },
        { typ: 'mehrfach',
          frage: 'Wovon hängt es ab, ob der Glaube heilsam oder belastend wirkt? Tippen Sie alle richtigen an.',
          richtig: ['von der Person und ihren Erfahrungen', 'von der Situation, z. B. einer Krankheit', 'von der Art des Glaubens: freiwillig oder mit Zwang', 'vom Umfeld: Unterstützung oder Druck'],
          falsch: ['nur davon, wie oft jemand betet', 'von der Religion – manche sind immer schädlich'] },
        { typ: 'auswahl',
          frage: 'Paracelsus sagt: „Allein die Dosis macht das Gift.“ Was zeigen die acht Prüffragen darüber hinaus?',
          antworten: [
            'Nicht nur die Dosis entscheidet, auch Zweck und Begleitung.',
            'Die Dosis ist das Einzige, was bei einem Wirkstoff zählt.',
            'Ein Wirkstoff ist immer ein Gift, egal wie man ihn nimmt.',
            'Nur der Preis entscheidet, ob ein Stoff heilt oder schadet.'
          ] },
        { typ: 'reihenfolge',
          frage: 'Erklären Sie Marx’ Satz „Die Religion ist das **Opium des Volkes**“: Bringen Sie die drei Schritte in die richtige Reihenfolge.',
          schritte: [
            'Bild: Opium war damals vor allem ein Schmerzmittel.',
            'Wirkung: Die Religion tröstet die Menschen in ihrem Leid.',
            'Kritik: Sie heilt die Ursache nicht – die Menschen ändern nichts.'
          ] },
        { typ: 'auswahl',
          frage: 'Was war **Opium** zur Zeit von Karl Marx (1844) vor allem?',
          antworten: [
            'ein verbreitetes Schmerz- und Beruhigungsmittel',
            'eine verbotene Partydroge für junge Leute',
            'ein teures Gewürz aus dem Orient',
            'ein Getränk aus Kirchen und Klöstern'
          ] },
        { typ: 'auswahl',
          frage: 'Mit welcher **Prüffrage** beurteilt Marx die Religion vor allem?',
          antworten: [
            'Zweck: Sie betäubt den Schmerz, statt die Ursache zu heilen.',
            'Reinheit: Die Religion seiner Zeit war einfach nicht rein genug.',
            'Dosis: Die Menschen beteten damals einfach viel zu oft.',
            'Soziales Stigma: Gläubige wurden damals oft ausgegrenzt.'
          ] },
        { typ: 'auswahl',
          frage: 'Was müsste sich laut Marx ändern, damit die Menschen kein „Opium“ mehr brauchen?',
          antworten: [
            'Die ungerechten Verhältnisse – dann braucht niemand Trost.',
            'Die Religion müsste verboten und streng bestraft werden.',
            'Die Menschen müssten jeden Tag noch mehr beten.',
            'Die Kirchen müssten bessere Medikamente verteilen.'
          ] },
        { typ: 'mehrfach',
          frage: 'Mit welchen Wörtern beschreibt Marx im Zitat das **Leid** der Menschen? Tippen Sie alle richtigen an.',
          richtig: ['bedrängte Kreatur', 'herzlose Welt', 'geistlose Zustände'],
          falsch: ['wirkliches Glück', 'Opium des Volkes'] },
        { typ: 'richtigfalsch',
          aussage: 'Marx wollte die Religion verbieten lassen.',
          richtig: false,
          erklaerung: 'Falsch: Für Marx wird die Religion überflüssig, wenn sich die ungerechten Verhältnisse ändern – sie soll nicht verboten werden.' },
        { typ: 'auswahl',
          frage: '„Schwester Maria betet fünfmal am Tag – das ist zu viel Religion.“ Wie beurteilen Sie die Aussage?',
          antworten: [
            'Nicht haltbar: Sie wirkt zufrieden – die Menge allein entscheidet nicht.',
            'Richtig: Ab dreimal Beten am Tag schadet der Glaube jedem Menschen.',
            'Richtig: Wer so oft betet, ist immer von seinem Glauben abhängig.',
            'Nicht haltbar: Fünfmal Beten am Tag ist eigentlich noch zu wenig.'
          ] },
        { typ: 'auswahl',
          frage: 'Wo **hinkt** der Vergleich „Glaube = Wirkstoff“?',
          antworten: [
            'Viele glauben, weil sie es für wahr halten – nicht wegen der Wirkung.',
            'Glaube kann niemals Angst oder Schuldgefühle bei Menschen auslösen.',
            'Religiöse Leiter haben nie eigene Interessen, anders als Dealer.',
            'Glaube und Medizin vertragen sich grundsätzlich überhaupt nicht.'
          ] }
      ],
      schreiben: [
        { typ: 'schreiben',
          frage: 'Wo tut der Glaube Frau G. gut, wo belastet er sie? Begründen Sie beides mit je einer Prüffrage.',
          fall: 'Frau G. (61) hat Brustkrebs. Jeden Sonntag geht sie in den Gottesdienst: „Dort treffe ich meine Freundinnen, das gibt mir Kraft.“ Seit der Diagnose fragt sie sich: „Habe ich zu wenig gebetet?“ Sie schläft schlecht.',
          muster: [
            'Heilsam: Der Gottesdienst und die Freundinnen geben ihr Kraft. Prüffrage 4 Begleitung – die Gemeinschaft trägt sie (auch möglich: 3 Zweck, der Glaube gibt Halt).',
            'Belastend: „Habe ich zu wenig gebetet?“ – sie fühlt sich schuldig und schläft schlecht. Prüffrage 6 Nebenwirkungen – der Glaube löst Schuldgefühle und Angst aus.'
          ],
          checkliste: [
            'Eine heilsame und eine belastende Stelle aus dem Fall?',
            'Zu jeder Stelle eine passende Prüffrage?',
            'Jeweils mit „weil …“ begründet?'
          ] },
        { typ: 'schreiben',
          frage: 'Ein Mitschüler sagt: „Marx meint, Religion ist eine Droge und macht süchtig.“ Erklären Sie ihm, was Marx mit dem „Opium des Volkes“ wirklich meint.',
          muster: [
            'Opium war zu Marx’ Zeit (1844) vor allem ein verbreitetes Schmerz- und Beruhigungsmittel.',
            'Die Religion tröstet die Menschen in ihrem Leid – Armut, Ausbeutung, Ungerechtigkeit – wie ein Schmerzmittel.',
            'Aber sie heilt die Ursache nicht. Die Menschen ertragen ihr Leid, statt die ungerechten Verhältnisse zu ändern.'
          ],
          checkliste: [
            'Opium als Schmerzmittel erklärt?',
            'Trost im Leid genannt?',
            'Kritik: Die Ursache wird nicht geheilt?'
          ] },
        { typ: 'schreiben',
          frage: 'Hat der Kollege recht? Beurteilen Sie seine Aussage mit zwei Argumenten.',
          fall: 'Ein Patient betet vor jeder Mahlzeit lange und still. Ein Kollege sagt: „Der übertreibt doch. So viel Religion kann nicht gesund sein.“',
          muster: [
            'Die Aussage ist nicht haltbar.',
            'Die Menge allein (Prüffrage 1 Dosis) sagt nichts über die Wirkung – Schwester Maria betet fünfmal am Tag und ist zufrieden.',
            'Entscheidend sind Art und Folgen: Nichts im Fall zeigt Angst, Zwang oder Nachteile für den Patienten. Pflegende begegnen seinem Glauben wertfrei und lassen ihm die Zeit für sein Gebet.'
          ],
          checkliste: [
            'Ein klares Urteil?',
            'Zwei Argumente, z. B. Dosis allein reicht nicht, wertfreie Haltung?',
            'Mit dem Fall verknüpft?'
          ] }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      titel: 'Krise und Bewältigung',
      gewicht: 1,
      fragen: [
        { typ: 'reihenfolge',
          frage: 'Bringen Sie die acht **Phasen** des Spiralmodells nach Schuchardt in die richtige Reihenfolge.',
          schritte: ['Ungewissheit', 'Gewissheit', 'Aggression', 'Verhandlung', 'Depression', 'Annahme', 'Aktivität', 'Solidarität'] },
        { typ: 'zuordnen',
          frage: 'Ordnen Sie jede Phase ihrem **Stadium** zu.',
          zuordnung: {
            'Eingangsstadium': ['Ungewissheit', 'Gewissheit'],
            'Durchgangsstadium': ['Aggression', 'Verhandlung', 'Depression'],
            'Zielstadium': ['Annahme', 'Aktivität', 'Solidarität']
          } },
        { typ: 'zuordnen',
          frage: '**Normative** oder **nicht-normative** Krise? Ordnen Sie zu.',
          zuordnung: {
            'normativ': ['Pubertät', 'Auszug aus dem Elternhaus', 'Renteneintritt'],
            'nicht-normativ': ['Verkehrsunfall', 'plötzliche schwere Krankheit', 'Tod eines Kindes']
          } },
        { typ: 'auswahl',
          frage: 'Was ist eine **Krise**?',
          antworten: [
            'Eine schwere Belastung, bei der gewohnte Lösungen nicht mehr helfen.',
            'Jede kleine Sorge, die man im ganz normalen Alltag hat.',
            'Eine psychische Krankheit, die immer behandelt werden muss.',
            'Ein kurzer Streit, den man schnell wieder beilegen kann.'
          ] },
        { typ: 'auswahl',
          frage: 'Ein Patient nach einer Krebsdiagnose: „Das ist bestimmt eine Verwechslung. Mir fehlt doch nichts.“ Welche **Phase** nach Schuchardt passt?',
          antworten: ['Phase 1 Ungewissheit', 'Phase 3 Aggression', 'Phase 6 Annahme', 'Phase 8 Solidarität'] },
        { typ: 'auswahl',
          frage: 'Ein Vater nach dem Unfall seines Sohnes: „Wer hat da nicht aufgepasst? Ich zeige alle an!“ Welche **Phase** nach Schuchardt passt?',
          antworten: ['Phase 3 Aggression', 'Phase 2 Gewissheit', 'Phase 5 Depression', 'Phase 7 Aktivität'] },
        { typ: 'auswahl',
          frage: 'Eine Angehörige: „Wir bauen jetzt das Bad um, damit mein Mann im Rollstuhl wieder allein duschen kann.“ Welche **Phase** nach Schuchardt passt?',
          antworten: ['Phase 7 Aktivität', 'Phase 4 Verhandlung', 'Phase 1 Ungewissheit', 'Phase 3 Aggression'] },
        { typ: 'auswahl',
          frage: '„Wenn ich jeden Tag bete, macht Gott mich wieder gesund.“ Welche **Phase** nach Schuchardt passt?',
          antworten: ['Phase 4 Verhandlung', 'Phase 2 Gewissheit', 'Phase 5 Depression', 'Phase 8 Solidarität'] },
        { typ: 'mehrfach',
          frage: 'Was gilt für das **Spiralmodell** nach Schuchardt? Tippen Sie alle richtigen an.',
          richtig: ['8 Phasen in 3 Stadien', 'Rückfälle sind möglich', 'Nicht jeder erlebt alle Phasen.', 'Ziel: die Krise annehmen und wieder handeln'],
          falsch: ['Die Phasen kommen immer genau in dieser Reihenfolge.', 'Nach Phase 8 kommt man nie wieder in eine Krise.'] },
        { typ: 'zuordnen',
          frage: 'Welche **Hilfe in der Krise** gehört wohin?',
          zuordnung: {
            'christlich': ['Krankensalbung', 'Segen'],
            'muslimisch': ['Dua (Bittgebet)', 'Sabr (Geduld)'],
            'nicht religiös': ['Gefühle aufschreiben', 'Beratungsstelle']
          } },
        { typ: 'auswahl',
          frage: 'Für wen ist die **Notfallseelsorge** da?',
          antworten: [
            'Betroffene, Angehörige und Helfende – jede Religion',
            'nur Mitglieder einer christlichen Kirche oder Gemeinde',
            'nur verletzte Menschen, nicht ihre Angehörigen',
            'nur Menschen, die privat dafür bezahlen können'
          ] },
        { typ: 'auswahl',
          frage: 'Wie erreicht man die **Notfallseelsorge**?',
          antworten: [
            'über die Leitstelle (112), oft über den Rettungsdienst',
            'nur über das Pfarrbüro der eigenen Kirchengemeinde',
            'über die Hausärztin, mit einer schriftlichen Überweisung',
            'gar nicht – sie kommt nur zu großen Katastrophen'
          ] }
      ],
      schreiben: [
        { typ: 'schreiben',
          frage: 'Welche Phase nach Schuchardt erkennen Sie bei Herrn V.? Begründen Sie mit seinen Worten und nennen Sie das Stadium.',
          fall: 'Herr V. (48) hatte einen Schlaganfall. In der Reha liegt er nur noch im Bett: „Ich werde nie wieder arbeiten können. Lassen Sie mich einfach liegen. Es hat alles keinen Sinn mehr.“',
          muster: [
            'Phase 5 Depression im Durchgangsstadium.',
            'Herr V. ist traurig und zieht sich zurück („Lassen Sie mich einfach liegen“). Er sieht keinen Sinn mehr („Es hat alles keinen Sinn mehr“).'
          ],
          checkliste: [
            'Die Phase richtig benannt?',
            'Mit Worten aus dem Fall begründet?',
            'Das Stadium genannt?'
          ] },
        { typ: 'schreiben',
          frage: 'Herr V. ist Muslim. Beschreiben Sie zwei religiöse und zwei nicht religiöse Hilfen, die ihm in seiner Krise helfen können.',
          muster: [
            'Religiös: Gebet und Bittgebet (Dua), den Koran hören, Gespräch mit dem Imam oder der muslimischen Seelsorge, Beistand der Familie und der Gemeinde.',
            'Nicht religiös: mit vertrauten Menschen reden, Gefühle zulassen oder aufschreiben, Bewegung und feste Tagesabläufe, Beratungsstelle oder Psychotherapie.'
          ],
          checkliste: [
            'Zwei religiöse Hilfen, die zum Islam passen?',
            'Zwei nicht religiöse Hilfen?',
            'Jede Hilfe kurz beschrieben?'
          ] }
      ]
    }
  ]
};
