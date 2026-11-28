/* =====================================================================
 * KLAUSUR-CHALLENGE KB II – Kommunikation in Notfall- und Krisensituationen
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
  satz: 'kb2-notfall',

  themen: [

    /* ------------------------------------------------------------------ */
    {
      titel: 'Notfall und Stress',
      gewicht: 0,
      fragen: [
        { typ: 'zuordnen',
          frage: 'Ordnen Sie die **Stressreaktionen** im Notfall zu.',
          zuordnung: {
            'Körper': ['Herzrasen', 'Zittern'],
            'Denken': ['Tunnelblick', 'Anweisungen kommen nicht an'],
            'Gefühle': ['Hilflosigkeit', 'Angst']
          } },
        { typ: 'auswahl',
          frage: 'Eine erfahrene Pflegefachkraft „stand nur herum“, obwohl sie das nötige Wissen hat. Wie erklären Sie das?',
          antworten: [
            'Starker Stress blockiert das Denken – Erstarren ist normal, auch bei Erfahrenen.',
            'Sie hatte zu wenig Fachwissen und wusste deshalb gar nicht, was sie tun sollte.',
            'Sie wollte die Verantwortung ganz bewusst den beiden Schülerinnen überlassen.',
            'Erfahrene Pflegende erstarren nur, wenn sie krank oder übermüdet sind.'
          ] },
        { typ: 'mehrfach',
          frage: 'Welche **Gruppen von Beteiligten** unterscheiden Sie in einem Notfall? Tippen Sie alle richtigen an.',
          richtig: ['Betroffene', 'Helfende', 'Angehörige', 'Zuschauende'],
          falsch: ['Verursacher', 'Behörden'] },
        { typ: 'auswahl',
          frage: 'Bewohner am Nachbartisch schauen zu, einer ruft: „Oh Gott, der stirbt!“ Was brauchen diese **Zuschauenden**?',
          antworten: [
            'Abstand, Beruhigung und eine kurze Information',
            'eine genaue Erklärung der Diagnose',
            'eine eigene Aufgabe bei der Wiederbelebung',
            'nichts – sie sind am Notfall nicht beteiligt'
          ] },
        { typ: 'mehrfach',
          frage: 'Was brauchen **Angehörige** nach einem Notfall? Tippen Sie alle richtigen an.',
          richtig: ['ehrliche, verständliche Information', 'wissen, wohin die Person gebracht wurde', 'eine feste Ansprechperson', 'Raum für ihre Gefühle'],
          falsch: ['alle Fachbegriffe zur Reanimation', 'eine Vermutung zur Ursache'] },
        { typ: 'auswahl',
          frage: 'Christin war bei der Reanimation wie erstarrt. Welche Aussage am Tag danach ist am **hilfreichsten**?',
          antworten: [
            '„Dass du erstarrt bist, ist eine normale Reaktion – und du hast sofort Hilfe holen lassen.“',
            '„Das darf dir als Pflegekraft eigentlich nicht passieren. Nächstes Mal musst du schneller sein.“',
            '„Vergiss es einfach, das ist doch jetzt vorbei und war gar nicht so schlimm.“',
            '„Ich weiß genau, wie du dich fühlst. Mir ist das früher auch ständig passiert.“'
          ] },
        { typ: 'auswahl',
          frage: 'Was passiert im Körper bei einem **plötzlichen Notfall**?',
          antworten: [
            'Der Sympathikus wird aktiviert, der Körper stellt sich auf Kampf oder Flucht ein.',
            'Der Körper fährt alle Funktionen herunter, um so möglichst viel Energie zu sparen.',
            'Das Gehirn arbeitet unter Stress viel schneller und besser als im Alltag.',
            'Herz und Atmung werden langsamer, damit man ruhig bleiben kann.'
          ] },
        { typ: 'auswahl',
          frage: 'Was braucht Christin **während** der Reanimation am meisten?',
          antworten: [
            'eine klare, kurze Anweisung mit ihrem Namen',
            'eine ausführliche Erklärung der Reanimation',
            'eine Pause allein im Aufenthaltsraum',
            'ein Lob für ihre bisherige Arbeit'
          ] }
      ],
      schreiben: [
        { typ: 'schreiben',
          frage: 'Formulieren Sie in wörtlicher Rede, wie Sie Christin am Tag nach dem Notfall erklären, dass ihre Reaktion normal war. Würdigen Sie dabei, was sie richtig gemacht hat.',
          muster: [
            '„Christin, dass du wie erstarrt warst und nicht verstanden hast, was du tun sollst, ist eine ganz normale Reaktion auf so eine extreme Situation. Dein Körper hat auf Alarm geschaltet. Das passiert auch erfahrenen Pflegenden – deiner Kollegin ging es genauso. Und du hast richtig gehandelt: Du hast sofort eine Mitschülerin losgeschickt, um Hilfe zu holen.“'
          ],
          checkliste: [
            'In wörtlicher Rede?',
            'Als normale Reaktion erklärt (auch bei Erfahrenen)?',
            'Etwas gewürdigt, das Christin richtig gemacht hat?',
            'Nicht beschwichtigt („Ist doch nicht so schlimm“)?'
          ] }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      titel: 'Begleiten im Notfall',
      gewicht: 3,
      fragen: [
        { typ: 'zuordnen',
          frage: 'Ordnen Sie jede Maßnahme einem **Wirkprinzip nach Hobfoll et al.** zu.',
          zuordnung: {
            'Sicherheit': ['Zuschauende bitten, den Raum zu verlassen'],
            'Beruhigung': ['ruhig und langsam sprechen'],
            'Selbstwirksamkeit': ['der Tochter eine kleine Aufgabe geben'],
            'Verbundenheit': ['die Tochter anrufen lassen'],
            'Hoffnung': ['„Der Rettungsdienst ist gleich da.“']
          } },
        { typ: 'mehrfach',
          frage: 'Was sind die **Ziele der psychologischen Ersten Hilfe**? Tippen Sie alle richtigen an.',
          richtig: ['Sicherheit geben', 'Stress verringern', 'Kontrolle zurückgeben'],
          falsch: ['eine Diagnose stellen', 'eine Therapie ersetzen'] },
        { typ: 'reihenfolge',
          frage: 'Sie sollen die Aussage einer Kollegin **beurteilen**. Bringen Sie Ihr Vorgehen in die richtige Reihenfolge.',
          schritte: [
            'die Aussage zitieren',
            'die Gesprächsbremse benennen',
            'erklären, warum sie hinderlich ist',
            'die Wirkung auf die Person beschreiben',
            'ein Urteil fällen'
          ] },
        { typ: 'zuordnen',
          frage: 'Ordnen Sie zu: Zu welcher **Basisregel nach Lasogga und Gasch** gehört die Handlung?',
          zuordnung: {
            'da sein und sagen, was geschieht': ['„Ich bleibe bei Ihnen. Die Ärztin ist unterwegs.“'],
            'vor Zuschauern abschirmen': ['den Vorhang zum Nachbarbett zuziehen'],
            'vorsichtig Körperkontakt suchen': ['„Darf ich Ihre Hand halten?“'],
            'sprechen und zuhören': ['ruhig, langsam und in kurzen Sätzen antworten']
          } },
        { typ: 'auswahl',
          frage: '„Jetzt regen Sie sich mal nicht so auf! Das ist doch nur eine kleine Allergie.“ Welche **Gesprächsbremsen** stecken darin?',
          antworten: [
            'Befehlen und Bagatellisieren',
            'Ratschläge geben und Drohen',
            'Belehren und Vermutungen äußern',
            'Gefühle benennen und Hoffnung geben'
          ] },
        { typ: 'auswahl',
          frage: 'Ein Helfer sagt zu einer Patientin mit Atemnot: „Gleich ist alles wieder gut.“ Wie beurteilen Sie das?',
          antworten: [
            'Beschwichtigen: ein leeres Versprechen, das niemand sicher halten kann',
            'Hoffnung: eine hilfreiche, realistische Zuversicht im Sinne von Hobfoll',
            'Beruhigung: ruhige Worte senken den Stress und helfen in jedem Fall',
            'Selbstwirksamkeit: Die Patientin bekommt damit eine kleine Aufgabe.'
          ] },
        { typ: 'auswahl',
          frage: 'Eine Helferin sagt neben dem Patienten: „Das sieht nach einem Herzinfarkt aus!“ Wie beurteilen Sie das?',
          antworten: [
            'Ungünstig: eine Vermutung – der Patient hört mit und bekommt mehr Angst.',
            'Hilfreich: Der Patient weiß so gleich, was mit ihm los ist, und kann sich darauf einstellen.',
            'Hilfreich: So weiß die Kollegin sofort, was zu tun ist.',
            'Ungünstig: Sie hätte besser „Schlaganfall“ sagen sollen.'
          ] },
        { typ: 'auswahl',
          frage: 'Frau K. ist heiser und hat Angst: „Muss ich jetzt sterben?“ Welche Antwort ist am **hilfreichsten**?',
          antworten: [
            '„Ich bin bei Ihnen. Die Ärztin ist unterwegs. Ich sehe, dass Sie Angst haben.“',
            '„Nein, Sie sterben nicht. Keine Sorge, alles wird gut.“',
            '„Jetzt regen Sie sich mal nicht so auf, das ist doch nur eine Allergie.“',
            '„Das sieht ganz nach einem allergischen Schock aus. Das kann sehr gefährlich sein.“'
          ] },
        { typ: 'mehrfach',
          frage: 'Basisregel „Suche vorsichtig Körperkontakt“: Was ist richtig? Tippen Sie alle richtigen an.',
          richtig: ['auf Augenhöhe gehen', 'vorher fragen', 'Hand, Arm oder Schulter berühren', 'loslassen, wenn die Person es nicht möchte'],
          falsch: ['die Person fest in den Arm nehmen', 'über die Quaddeln im Gesicht streichen'] },
        { typ: 'auswahl',
          frage: 'Ben (8) bleibt während des Notfalls bei seiner Mutter. Zu welchem Wirkprinzip nach Hobfoll et al. gehört das?',
          antworten: ['Verbundenheit', 'Selbstwirksamkeit', 'Hoffnung', 'Beruhigung'] },
        { typ: 'mehrfach',
          frage: 'Welche gehören zu den **fünf Wirkprinzipien nach Hobfoll et al.**? Tippen Sie alle richtigen an.',
          richtig: ['Sicherheit', 'Beruhigung', 'Selbst- und kollektive Wirksamkeit', 'Verbundenheit', 'Hoffnung'],
          falsch: ['Belehrung', 'Ablenkung'] },
        { typ: 'auswahl',
          frage: 'Warum reicht in der Klausur die Antwort „Ich beruhige sie.“ nicht?',
          antworten: [
            'Es fehlt, wer was wie tut – ohne Fallbezug passt es auf jeden Notfall.',
            'Weil „Beruhigen“ gar kein Wirkprinzip nach Hobfoll et al. ist.',
            'Weil man im Notfall niemanden beruhigen darf.',
            'Weil man in der Klausur immer alle fünf Prinzipien gleichzeitig nennen muss.'
          ] },
        { typ: 'richtigfalsch',
          aussage: 'Psychologische Erste Hilfe kann eine Psychotherapie ersetzen, wenn die Pflegenden gut geschult sind.',
          richtig: false,
          erklaerung: 'Falsch: Psychologische Erste Hilfe ist „Erste Hilfe für die Seele“. Sie gibt Sicherheit, verringert Stress und gibt Kontrolle zurück – eine Therapie ersetzt sie nicht.' }
      ],
      schreiben: [
        { typ: 'schreiben',
          frage: 'Sie bleiben bei Frau Kowalski, bis die Ärztin kommt. Erläutern Sie an diesem Fall, wie Sie jede der vier Basisregeln nach Lasogga und Gasch umsetzen: Was tun Sie konkret, und was sagen Sie wörtlich?',
          fall: 'Frau Kowalski (64) liegt im Dreibettzimmer. Nach Plätzchen mit Haselnüssen bekommt sie Quaddeln und sagt heiser: „Mir ist so eng im Hals … Muss ich jetzt sterben?“ Die Mitpatientin und ihr Besuch schauen zu. Die Pflegefachkraft Frau Ahrens übernimmt die Sofortmaßnahmen und bittet Sie, bei Frau Kowalski zu bleiben.',
          muster: [
            'Regel 1: „Hallo Frau Kowalski, mein Name ist …, ich bin Auszubildende. Ich bleibe bei Ihnen. Die Ärztin ist schon unterwegs.“',
            'Regel 2: den Vorhang zum Nachbarbett zuziehen; den Besuch freundlich, aber bestimmt hinausbitten: „Bitte warten Sie kurz draußen.“',
            'Regel 3: auf Augenhöhe gehen und fragen: „Darf ich Ihre Hand halten?“ – nicht Gesicht und Hals berühren (Quaddeln), loslassen, wenn sie es nicht möchte.',
            'Regel 4: ruhig und kurz sprechen, ehrlich bleiben: „Sie bekommen jetzt Hilfe. Ich bleibe bei Ihnen. Soll Ihre Tochter bei Ihnen bleiben?“'
          ],
          checkliste: [
            'Alle vier Regeln mit Fallbezug?',
            'Wörtliche Rede statt „Ich stelle mich vor“?',
            'Keine Gesprächsbremse (z. B. „Alles wird gut“)?'
          ] },
        { typ: 'schreiben',
          frage: 'Wie wirkt diese Aussage auf Frau Kowalski? Benennen Sie die Gesprächsbremsen und fällen Sie ein begründetes Urteil.',
          fall: 'Der Pflegehelfer sagt zu Frau Kowalski, die heiser ist und Angst hat: „Jetzt regen Sie sich mal nicht so auf! Das ist doch nur eine kleine Allergie. Gleich ist alles wieder gut.“',
          muster: [
            '„Jetzt regen Sie sich mal nicht so auf!“ ist ein Befehl: Ihre Angst wird verboten. „Nur eine kleine Allergie“ bagatellisiert die Lebensgefahr. „Gleich ist alles wieder gut“ beschwichtigt mit einem leeren Versprechen.',
            'Wirkung: Ihre Angst steigt, sie fühlt sich nicht ernst genommen; Angst kann die Atemnot verstärken. Urteil: Die Aussage ist ungünstig.'
          ],
          checkliste: [
            'Die Gesprächsbremsen benannt?',
            'Die Wirkung beschrieben?',
            'Ein klares Urteil?'
          ] }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      titel: 'Krisen nach einem Notfall',
      gewicht: 2,
      fragen: [
        { typ: 'reihenfolge',
          frage: 'Bringen Sie die Schritte des **SAFER-Modells** in die richtige Reihenfolge.',
          schritte: [
            'Situation beruhigen, an Grundbedürfnisse denken',
            'erzählen lassen, Gefühle anerkennen',
            'Reaktionen als normal erklären, informieren',
            'nach Ressourcen fragen, nächste Schritte planen',
            'Handlungsfähigkeit prüfen, sonst weitervermitteln'
          ] },
        { typ: 'zuordnen',
          frage: 'Ordnen Sie jeden Gesprächsbeitrag einem **SAFER-Schritt** zu.',
          zuordnung: {
            'S – Stabilisierung': ['„Darf ich mich zu Ihnen setzen? Ich hole Ihnen ein Glas Wasser.“'],
            'A – Anerkennen der Krise': ['„Möchten Sie mir erzählen, was Sie gesehen haben?“'],
            'F – Fördern des Verstehens': ['„Dass Sie zittern, ist eine normale Reaktion auf so etwas Schlimmes.“'],
            'E – Ermutigung zur Bewältigung': ['„Was hat Ihnen früher geholfen, wenn Sie traurig waren?“'],
            'R – Rückkehr zur Selbstständigkeit': ['„Fühlen Sie sich in der Lage, jetzt zum Abendessen zu gehen?“']
          } },
        { typ: 'auswahl',
          frage: '„Ich weiß genau, wie Sie sich fühlen. Mir ging es beim ersten Notfall genauso, ich erzähl Ihnen mal …“ Wie beurteilen Sie das?',
          antworten: [
            'Ungünstig: Das lenkt auf die eigene Person – die Betroffene kommt nicht zu Wort.',
            'Hilfreich: Das zeigt Verständnis und gehört deshalb zum Schritt „Anerkennen der Krise“.',
            'Hilfreich: Eigene Erlebnisse beruhigen immer und schaffen schnell Vertrauen.',
            'Ungünstig: Man darf in einem Krisengespräch nie über Gefühle sprechen.'
          ] },
        { typ: 'auswahl',
          frage: 'Ein Kollege zittert direkt nach einem Notfall und erzählt immer wieder davon. Was tun Sie?',
          antworten: [
            'Mit SAFER selbst begleiten – das ist eine normale akute Stressreaktion.',
            'Sofort die Ärztin rufen – Zittern ist ein sicheres Zeichen einer Traumafolge.',
            'Ihn sofort nach Hause schicken, damit er sich nicht noch weiter aufregt.',
            'Ihm sagen, dass er sich zusammenreißen soll, damit er weiterarbeiten kann.'
          ] },
        { typ: 'auswahl',
          frage: 'Eine Mitbewohnerin sagt nach dem Notfall: „Am liebsten wäre ich auch nicht mehr da.“ Was tun Sie?',
          antworten: [
            'Sie nicht allein lassen und sofort Hilfe holen (Ärztin oder Arzt, Notruf).',
            'Ihr für morgen ein Gespräch anbieten und jetzt erst einmal gehen.',
            'Schnell das Thema wechseln, damit sie auf andere Gedanken kommt.',
            'Ihr sagen, dass sie so etwas nicht sagen darf.'
          ] },
        { typ: 'mehrfach',
          frage: 'Welche Anzeichen sind **Warnsignale**, bei denen Sie weitervermitteln? Tippen Sie alle richtigen an.',
          richtig: ['Albträume über mehrere Wochen', 'Rückzug von Freunden und Kollegen', 'jeden Abend Alkohol „zur Beruhigung“', 'meldet sich immer wieder krank'],
          falsch: ['zittert direkt nach dem Notfall', 'denkt am selben Tag noch oft an den Notfall'] },
        { typ: 'mehrfach',
          frage: 'Welche **Anlaufstellen** gibt es für Menschen in einer Krise? Tippen Sie alle richtigen an.',
          richtig: ['Notfallseelsorge', 'Kriseninterventionsteam', 'Betriebsärztin oder Betriebsarzt', 'Psychotherapie'],
          falsch: ['Ordnungsamt', 'Hausverwaltung'] },
        { typ: 'auswahl',
          frage: 'Was gehört **nicht** zu den Aufgaben der Pflege in der Krisenintervention?',
          antworten: [
            'eine Therapie durchführen oder eine Diagnose stellen',
            'die Person stabilisieren und ihr in aller Ruhe zuhören',
            'die Reaktionen der Person als normal erklären',
            'den Weg zu weiterer, professioneller Hilfe öffnen'
          ] },
        { typ: 'auswahl',
          frage: 'Ein Pflegehelfer sagt nach dem Nachtdienst: „Ich weiß nicht, wie ich jetzt Auto fahren soll.“ Was gehört zum Schritt **R**?',
          antworten: [
            'Nicht selbst fahren lassen, Abholung oder Taxi organisieren, Nachgespräch vereinbaren.',
            'Ihm einen starken Kaffee geben, damit er danach sicher nach Hause fahren kann.',
            'Ihm sagen, dass die Gedanken bestimmt bald ganz von allein wieder aufhören.',
            'Ihn bitten, noch zu bleiben und die Dokumentation fertig zu machen.'
          ] },
        { typ: 'auswahl',
          frage: 'Welcher Satz gehört zum Schritt **F – Fördern des Verstehens**?',
          antworten: [
            '„Dass Sie die Bilder nicht loswerden, ist eine normale Reaktion.“',
            '„Erzählen Sie mir ruhig, wie Sie das alles erlebt haben.“',
            '„Mit wem können Sie heute Abend über das alles reden?“',
            '„Setzen Sie sich bitte erst einmal hin, ich hole Ihnen schnell ein Wasser.“'
          ] },
        { typ: 'zuordnen',
          frage: 'Normale Reaktion oder Warnsignal? Ordnen Sie die **Belastungsreaktionen** nach einem Notfall zu.',
          zuordnung: {
            'normale Reaktion': ['Zittern kurz nach dem Notfall', 'Schuldgefühle in den ersten Tagen', 'Bilder im Kopf in den ersten Nächten'],
            'Warnsignal: weitervermitteln': ['Albträume seit vielen Wochen', 'zieht sich seit dem Notfall von allen zurück'],
            'sofort Hilfe holen': ['äußert Suizidgedanken']
          } },
        { typ: 'auswahl',
          frage: 'Ein Pflegehelfer trinkt seit dem Notfall jeden Abend mehrere Bier „zur Beruhigung“ und hat sich zweimal krankgemeldet. Was tun Sie?',
          antworten: [
            'Weitervermitteln (Betriebsarzt, Leitung) – das sind Warnsignale.',
            'Selbst mit SAFER begleiten – das ist eine normale akute Stressreaktion.',
            'Abwarten – nach einem Notfall trinken viele eine Zeit lang etwas mehr.',
            'Ihm sagen, dass er sich zusammenreißen und wieder zur Arbeit kommen soll.'
          ] }
      ],
      schreiben: [
        { typ: 'schreiben',
          frage: 'Sie sprechen um 6 Uhr mit Herrn Petrović. Beschreiben Sie für jeden der fünf SAFER-Schritte, was Sie in diesem Gespräch sagen oder tun.',
          fall: 'Herr Petrović (34), Pflegehelfer im Nachtdienst, fand um 4 Uhr einen Bewohner leblos im Bett. Die Reanimation blieb erfolglos. Um 6 Uhr sitzt er mit Jacke im Dienstzimmer: „Ich hätte früher reinschauen müssen. Ich sehe ihn die ganze Zeit vor mir. Ich weiß nicht, wie ich jetzt Auto fahren soll.“',
          muster: [
            'S – Stabilisierung: „Setzen Sie sich bitte noch einen Moment. Ich mache uns einen Tee.“ Jacke ausziehen lassen, Ruhe schaffen.',
            'A – Anerkennen der Krise: „Erzählen Sie mir, wie die Nacht für Sie war.“ – „Das war ein schlimmes Erlebnis.“',
            'F – Fördern des Verstehens: „Dass Sie ihn vor sich sehen und sich Vorwürfe machen, ist eine normale Reaktion. Sie haben ihn gefunden und sofort Hilfe geholt.“',
            'E – Ermutigung zur Bewältigung: „Wer ist zu Hause? Was tut Ihnen gut, wenn Sie nicht schlafen können?“',
            'R – Rückkehr oder Weitervermittlung: nicht selbst fahren lassen, Abholung oder Taxi organisieren; Leitung informieren, Betriebsarzt oder Kriseninterventionsteam anbieten, Nachgespräch vereinbaren.'
          ],
          checkliste: [
            'Alle fünf Schritte benannt?',
            'Jeder Schritt mit Fallbezug (gern wörtlich)?',
            'Bei R an das Autofahren gedacht?'
          ] },
        { typ: 'schreiben',
          frage: 'Beurteilen Sie, ob Christin Unterstützung über Gespräche im Team hinaus braucht. Begründen Sie Ihr Urteil mit Angaben aus dem Fall.',
          fall: 'Im nächsten Schulblock erzählt Christin: „Mir geht dieser Tag immer noch im Kopf herum, häufig träume ich davon und wache nachts kaltschweißig auf.“',
          muster: [
            'Ja – Christin sollte Unterstützung über das Team hinaus angeboten bekommen.',
            'Sie erzählt das erst im nächsten Schulblock, also vermutlich Wochen nach dem Notfall. Der Tag geht ihr „immer noch“ im Kopf herum, sie träumt „häufig“ davon und wacht kaltschweißig auf. Die Beschwerden halten an – das ist ein Warnsignal.',
            'Ich biete ein Gespräch an und vermittle weiter, z. B. an Praxisanleitung, Lehrkraft, Betriebsarzt, Hausarzt oder Psychotherapie.'
          ],
          checkliste: [
            'Ein klares Urteil?',
            'Mindestens zwei Belege aus dem Fall?',
            'Eine Anlaufstelle genannt?'
          ] }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      titel: 'Gespräche mit Angehörigen',
      gewicht: 2,
      fragen: [
        { typ: 'zuordnen',
          frage: 'Wer sagt den Angehörigen was? Ordnen Sie zu.',
          zuordnung: {
            'Pflege': ['was passiert ist', 'was getan wurde', 'wohin sie gebracht wurde', 'wer Ansprechperson ist'],
            'Ärztin oder Arzt': ['die Diagnose', 'die Untersuchungen', 'die Behandlung', 'wie es weitergeht']
          } },
        { typ: 'zuordnen',
          frage: 'Ordnen Sie jede Antwort dem passenden **NURSE-Element** zu.',
          zuordnung: {
            'Naming': ['„Kann es sein, dass Sie gerade sehr wütend sind?“'],
            'Understanding': ['„An Ihrer Stelle würde ich mir diese Frage auch stellen.“'],
            'Respecting': ['„Sie sind heute sofort gekommen – Sie kümmern sich sehr.“'],
            'Supporting': ['„Sollen wir zusammen im Krankenhaus anrufen?“'],
            'Exploring': ['„Was geht Ihnen gerade am meisten durch den Kopf?“']
          } },
        { typ: 'reihenfolge',
          frage: 'Die Tochter fragt: „Was ist gestern passiert?“ In welcher **Reihenfolge** geben Sie die Informationen?',
          schritte: [
            '„Gestern gegen Mittag ging es Ihrer Mutter plötzlich sehr schlecht.“',
            '„Ihr Herz hat nicht mehr geschlagen. Wir haben sofort mit der Wiederbelebung begonnen.“',
            '„Der Notarzt kam schnell und hat sie ins Krankenhaus gebracht.“',
            '„Wie es ihr jetzt geht, können Ihnen die Ärzte im Krankenhaus sagen.“'
          ] },
        { typ: 'auswahl',
          frage: 'Wie prüfen Sie am besten, ob die Tochter die Information **verstanden** hat?',
          antworten: [
            '„Was haben Sie verstanden?“',
            '„Haben Sie das verstanden?“',
            '„Alles klar so weit?“',
            '„Sie haben doch sicher alles mitbekommen, oder?“'
          ] },
        { typ: 'mehrfach',
          frage: 'Welche Faktoren **stören** die Informationsgabe in einer Krise? Tippen Sie alle richtigen an.',
          richtig: ['viele Fachbegriffe', 'alles auf einmal in einem Redeschwall', 'Vermutungen zur Ursache', 'die Frage „Haben Sie das verstanden?“'],
          falsch: ['kurze Sätze, das Wichtigste zuerst', 'nach einer schweren Information eine Pause'] },
        { typ: 'auswahl',
          frage: 'Welche Information **lassen Sie weg** im ersten Gespräch mit der Tochter?',
          antworten: [
            '„Wahrscheinlich hatte Ihre Mutter eine Lungenembolie.“',
            '„Gestern gegen Mittag ging es Ihrer Mutter plötzlich sehr schlecht.“',
            '„Der Notarzt hat Ihre Mutter ins Krankenhaus gebracht.“',
            '„Ich schreibe Ihnen die Telefonnummer der Station auf.“'
          ] },
        { typ: 'auswahl',
          frage: 'Die Tochter fragt: „Warum hat das keiner gemerkt?“ Antwort: „Wir haben alles richtig gemacht. Der Notarzt war nach zehn Minuten da.“ Was ist das?',
          antworten: [
            'eine Rechtfertigung – sie geht nicht auf das Gefühl ein',
            'Supporting – sie bietet der Tochter konkrete Hilfe an',
            'Understanding – sie zeigt Verständnis für die Tochter',
            'Exploring – sie fragt nach, was die Tochter beschäftigt'
          ] },
        { typ: 'mehrfach',
          frage: 'Welche Antworten sind **Stolperfallen** beim Umgang mit starken Gefühlen? Tippen Sie alle richtigen an.',
          richtig: ['sich rechtfertigen', 'beschwichtigen', 'die Schuld anderen geben', 'spekulieren'],
          falsch: ['das Gefühl benennen', 'offen nachfragen'] },
        { typ: 'auswahl',
          frage: '„Ich hätte gestern früh noch anrufen sollen.“ Welches Gefühl steckt am ehesten dahinter?',
          antworten: ['Schuldgefühle', 'Erleichterung', 'Langeweile', 'Gleichgültigkeit'] },
        { typ: 'auswahl',
          frage: 'Welche Antwort ist ein gutes **Naming**?',
          antworten: [
            '„Ich merke, dass Sie sich große Vorwürfe machen.“',
            '„Sie müssen sich doch keine Vorwürfe machen.“',
            '„Sie sind wütend! Das merkt man sofort.“',
            '„Machen Sie sich keine Sorgen, das wird schon.“'
          ] },
        { typ: 'auswahl',
          frage: 'Eine Angehörige fragt: „Wie geht es ihm denn jetzt?“ Sie wissen nur, dass er im Krankenhaus liegt. Was antworten Sie?',
          antworten: [
            '„Das kann ich nicht genau sagen. Die Ärzte dort wissen es – ich gebe Ihnen die Nummer.“',
            '„Bestimmt geht es ihm schon wieder viel besser, er ist dort ja in guten Händen.“',
            '„Wahrscheinlich liegt er jetzt auf der Intensivstation – das wäre dann leider sehr ernst.“',
            '„Darüber darf ich mit Ihnen leider überhaupt nicht sprechen.“'
          ] },
        { typ: 'auswahl',
          frage: 'Die Tochter **nickt** nach der Information. Was bedeutet das?',
          antworten: [
            'Nur, dass sie zugehört hat – im Schock nimmt sie wenig auf.',
            'Dass sie wirklich alles verstanden hat und keine Fragen mehr hat.',
            'Dass sie mit dem ganzen Ablauf einverstanden ist.',
            'Dass sie jetzt lieber allein sein möchte.'
          ] },
        { typ: 'zuordnen',
          frage: 'Informationsgabe in einer Krise: Ordnen Sie jeder Regel ihre **Begründung** zu.',
          zuordnung: {
            'Informationen dosieren': ['Stress senkt die Aufnahmefähigkeit.'],
            'einfache Sprache': ['Fachwörter verunsichern zusätzlich.'],
            'Schweigen aushalten': ['Eine schlimme Nachricht braucht Zeit.'],
            'ehrlich bleiben': ['Falsche Hoffnung zerstört Vertrauen.'],
            'wiederholen und aufschreiben': ['Im Stress vergisst man viel.']
          } },
        { typ: 'zeile',
          frage: 'Eine Kollegin informiert die Tochter von Herrn Vogt. Tippen Sie die **drei Zeilen** an, in denen sie gegen die Regeln der Informationsgabe verstößt.',
          zeilen: [
            '„Guten Tag. Gut, dass Sie gleich gekommen sind.',
            'Ihr Vater hatte heute früh eine akute Dyspnoe und eine Tachykardie.',
            'Wahrscheinlich war es ein Herzinfarkt.',
            'Der Rettungsdienst hat ihn ins Klinikum gebracht.',
            'Aber keine Sorge, das wird bestimmt schon wieder.',
            'Ich schreibe Ihnen die Telefonnummer der Station auf.“'
          ],
          richtig: [2, 3, 5],
          erklaerung: 'Z. 2: Fachbegriffe statt einfacher Sprache. Z. 3: eine Vermutung – die Diagnose teilt die Ärztin oder der Arzt mit. Z. 5: ein Versprechen, das niemand halten kann.' },
        { typ: 'auswahl',
          frage: 'Die Tochter ist gerade angekommen. Welche Information geben Sie **erst später** – wenn sie genauer nachfragt?',
          antworten: [
            '„Wir haben 30-mal gedrückt und 2-mal beatmet, immer im Wechsel.“',
            '„Ihr Herz hat nicht mehr geschlagen. Wir haben sofort mit der Wiederbelebung begonnen.“',
            '„Wie es ihr jetzt geht, können Ihnen die Ärzte im Krankenhaus sagen.“',
            '„Der Notarzt kam schnell und hat sie ins Krankenhaus gebracht.“'
          ] }
      ],
      schreiben: [
        { typ: 'schreiben',
          frage: 'Welche Gefühle hören Sie bei Frau Kern? Antworten Sie ihr mit zwei Sätzen nach dem NURSE-Modell – mit zwei verschiedenen Elementen – und schreiben Sie das Element jeweils dazu.',
          fall: 'Frau Kern ruft am Abend an. Ihr Vater kam mit Atemnot ins Krankenhaus, sie und ihr Sohn Ben (8) waren dabei. Ihre Stimme zittert: „Ich saß direkt neben ihm und habe nichts gemacht. Und Ben musste das alles mit ansehen. Sie sind doch die Profis! Warum hat ihm vorher keiner etwas angesehen?“',
          muster: [
            'Gefühle: Schuldgefühle („habe nichts gemacht“), Sorge um Ben, Wut auf das Team („Sie sind doch die Profis!“).',
            'Naming: „Ich höre, dass Sie sich große Vorwürfe machen – und dass Sie auch wütend auf uns sind.“',
            'Respecting: „Sie sind bei Ihrem Vater geblieben und haben sich gleichzeitig um Ben gekümmert. Das war sehr viel auf einmal.“',
            '(ebenso möglich: Understanding, Supporting, Exploring – z. B. „Was macht Ihnen im Moment am meisten Sorgen – Ihr Vater oder Ben?“)'
          ],
          checkliste: [
            'Die Gefühle hinter ihren Worten erkannt?',
            'Zwei verschiedene Antworten in wörtlicher Rede?',
            'Jeweils das NURSE-Element richtig benannt?',
            'Keine Rechtfertigung, kein Beschwichtigen, keine Schuldzuweisung?'
          ] },
        { typ: 'schreiben',
          frage: 'Die Tochter ruft an und möchte alles wissen. Was sagen Sie ihr als Pflegekraft selbst – und wofür verweisen Sie sie an die Ärztin oder den Arzt? Grenzen Sie beides voneinander ab.',
          muster: [
            'Die Pflege sagt, was passiert ist und was getan wurde, wohin die Mutter gebracht wurde und wer Ansprechperson ist.',
            'Die Diagnose, die Untersuchungen, die Behandlung und wie es weitergeht, erklärt die Ärztin oder der Arzt.'
          ],
          checkliste: [
            'Beide Seiten genannt?',
            'Die Diagnose der Ärztin oder dem Arzt zugeordnet?'
          ] }
      ]
    }
  ]
};
