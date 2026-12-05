/* Siegerehrung (Beamer) und Nutzungsübersicht:
 * 1. Apps Script: aktion=nutzung liefert die anonymen Tageszahlen
 * 2. Siegerehrung: Klassenfrage, Auswahl, Siegertreppchen mit Pokal, Spiel-Listen zusammengeführt, leere Liste, Fehler
 * 3. Nutzung: nur die gewählte Klasse, Kennzahl Aufrufe, Aufrufe pro Tag, Filter, Tabellenansicht, Tooltip, dunkles Design */
'use strict';
const path = require('path');
const H = require('./hilfen');
const { attrappeErstellen } = require('./apps-script-attrappe');

const ERGEBNISSE = path.join(__dirname, 'ergebnisse');
const TAG = 24 * 3600 * 1000;
// Tagesziel aus den Einstellungen (z. B. 32) und ein früheres, anderes Ziel für den Wechsel
const ZIEL = Number(/neueKartenProTag:\s*(\d+)/.exec(require('fs').readFileSync(path.join(H.DOCS, 'app', 'einstellungen.js'), 'utf8'))[1]);
const ALT = ZIEL === 16 ? 20 : 16;
let lauf = 0;
const kennung = (v) => (v + String(++lauf).padStart(12, '0')).slice(-12);

function eintragen(a, liste, name, punkte) {
  const r = a.post(JSON.stringify({ aktion: 'eintragen', liste, name, punkte, geraet: kennung('g'), lauf: kennung('l') }));
  if (!r.ok) throw new Error('Eintrag fehlgeschlagen: ' + JSON.stringify(r));
}

async function main() {
  /* ---------------- 1. Apps Script ---------------- */
  console.log('\n1. Apps Script: aktion=nutzung');
  const a = attrappeErstellen();
  let r = a.get({ aktion: 'nutzung' });
  H.pruefe(r.ok && Array.isArray(r.nutzung) && !r.nutzung.length && Array.isArray(r.ereignisse) && !r.ereignisse.length,
    'leere Tabelle → leere Listen', r);

  // 10 Tage Nutzung: heute bis vor 9 Tagen (Wochenende ohne Nutzung = Lücke)
  const erwartet = { aufrufe: 0, k1: 0, k2: 0, ohne: 0, karten: 0, beendet: 0, begonnen: 0, gespielt: 0 };
  for (let d = 9; d >= 0; d--) {
    if (d === 4 || d === 5) continue;
    a.uhr.versatz = -d * TAG;
    const n = 3 + (d % 4);
    for (let i = 0; i < n; i++) {
      a.post(JSON.stringify({ aktion: 'zaehlen', satz: 'kb1-diabetes', klasse: '3bfp2-1', bereich: 'lernkarten', neu: i === 0 }));
      a.post(JSON.stringify({ aktion: 'zaehlen', satz: 'kb2-beratung', klasse: '3bfp2-2', bereich: 'lernkarten', neu: i === 0 }));
      erwartet.aufrufe += 2; erwartet.k1++; erwartet.k2++;
    }
    a.post(JSON.stringify({ aktion: 'zaehlen', satz: 'kb1-diabetes', klasse: '3bfp2-2', bereich: 'challenge', neu: true }));
    a.post(JSON.stringify({ aktion: 'zaehlen', satz: 'kb1-diabetes', klasse: '', bereich: 'spiel', neu: true }));
    erwartet.aufrufe += 2; erwartet.k2++; erwartet.ohne++;
    if (d <= 6) { // Ereignisse erst seit 6 Tagen
      a.post(JSON.stringify({ aktion: 'ereignis', satz: 'kb1-diabetes', klasse: '3bfp2-1', ereignis: 'karten', anzahl: 10 + d, paket: kennung('p') }));
      a.post(JSON.stringify({ aktion: 'ereignis', satz: 'kb1-diabetes', klasse: '3bfp2-2', ereignis: 'challenge-start', anzahl: 2, paket: kennung('p') }));
      a.post(JSON.stringify({ aktion: 'ereignis', satz: 'kb1-diabetes', klasse: '3bfp2-2', ereignis: 'challenge-ende', anzahl: 1, paket: kennung('p') }));
      a.post(JSON.stringify({ aktion: 'ereignis', satz: 'kb1-diabetes', klasse: '', ereignis: 'runde-gespielt', anzahl: 1, paket: kennung('p') }));
      erwartet.karten += 10 + d; erwartet.begonnen += 2; erwartet.beendet += 1; erwartet.gespielt += 1;
    }
  }
  // Neue Karten und Tagesziel (Kartensatz „alle“) – erst seit 3 Tagen; vorgestern galt noch ein anderes Ziel (ALT)
  const neueKarten = (klasse, handys, ziel, wert = ZIEL) => {
    handys.forEach((anzahl) => a.post(JSON.stringify({ aktion: 'ereignis', satz: 'alle', klasse, ereignis: 'neue-karten', anzahl, neu: true, paket: kennung('p') })));
    for (let i = 0; i < ziel; i++) a.post(JSON.stringify({ aktion: 'ereignis', satz: 'alle', klasse, ereignis: 'tagesziel-' + wert, anzahl: 1, neu: true, paket: kennung('p') }));
  };
  a.uhr.versatz = -2 * TAG; neueKarten('3bfp2-1', [20, 20, 20, 20, 20], 3, ALT);
  a.uhr.versatz = -1 * TAG; neueKarten('3bfp2-1', [10, 10, 10, 10], 0);
  a.uhr.versatz = 0; neueKarten('3bfp2-1', [12, 20, 30], 2); neueKarten('3bfp2-2', [16, 16, 16, 16, 16, 16, 16], 7);
  a.uhr.versatz = 0;
  // eine Testzeile mit unbekanntem Kartensatz (wird auf der Seite nicht mitgezählt)
  a.post(JSON.stringify({ aktion: 'zaehlen', satz: 'test', klasse: '', bereich: 'lernkarten', neu: true }));

  r = a.get({ aktion: 'nutzung' });
  H.pruefe(r.ok && r.nutzung.length > 0 && r.ereignisse.length > 0, 'liefert Nutzung und Ereignisse', { n: r.nutzung.length, e: r.ereignisse.length });
  H.pruefe(r.nutzung.every((z) => /^\d{4}-\d{2}-\d{2}$/.test(z[0]) && z.length === 6 && typeof z[4] === 'number'),
    'jede Zeile: [Tag yyyy-MM-dd, Kartensatz, Klasse, Bereich, Aufrufe, Geräte]', r.nutzung[0]);
  const summe = r.nutzung.filter((z) => z[1] !== 'test').reduce((s, z) => s + z[4], 0);
  H.pruefe(summe === erwartet.aufrufe, 'Summe der Aufrufe stimmt', { summe, erwartet: erwartet.aufrufe });
  H.pruefe(r.nutzung.some((z) => z[2] === 'ohne Klasse' && z[3] === 'Diabetes Run!'), 'ohne Klasse und Bereichstext kommen an');
  H.pruefe(new Set(r.nutzung.map((z) => z[0])).size === 8, '8 verschiedene Tage', [...new Set(r.nutzung.map((z) => z[0]))]);
  H.pruefe(JSON.stringify(r).indexOf('G-') === -1 && JSON.stringify(r).indexOf('L-') === -1, 'keine Gerätekennungen in der Antwort');
  // ältere Zeile mit Text-Datum („Mo, 19.10.2026“)
  const b = a.blaetter.get('Nutzung (anonym)');
  b.zeilen.splice(1, 0, ['Mo, 19.10.2026', 'kb2-beratung', '3bfp2-1', 'Lernkarten', 4, 2]);
  r = a.get({ aktion: 'nutzung' });
  H.pruefe(r.nutzung.some((z) => z[0] === '2026-10-19' && z[4] === 4), 'ältere Zeile mit Text-Datum wird gelesen');
  b.zeilen.splice(1, 1);
  H.pruefe(a.get({ aktion: 'gibtsnicht' }).ok === false, 'unbekannte Aktion bleibt abgelehnt');

  /* Highscore-Listen für die Siegerehrung */
  const challenge = [['Mia S.', 2840], ['Ben K.', 2610], ['Lea M.', 2475], ['Tom R.', 2100], ['Ida F.', 1980], ['Noah B.', 1720], ['Emma W.', 1500]];
  challenge.forEach(([n, p]) => eintragen(a, 'kb1-diabetes-challenge-3bfp2-2', n, p));
  eintragen(a, 'kb1-diabetes-challenge-3bfp2-2', 'Mia S.', 1200); // schlechtere Runde: bleibt unsichtbar
  eintragen(a, 'kb1-diabetes-3bfp2-2', 'Jonas P.', 900);
  eintragen(a, 'kb1-diabetes-3bfp2-2', 'Ali D.', 1200);
  eintragen(a, 'kb2-beratung-3bfp2-2', 'Jonas P.', 1500); // gleicher Name im anderen Kartensatz: beste Runde zählt
  eintragen(a, 'kb2-beratung-3bfp2-2', 'Sara L.', 300);

  /* ---------------- 2. Siegerehrung ---------------- */
  const { server, basis, attrappeAdresse } = await H.serverStarten({ attrappe: a });
  const browser = await H.chromium.launch();
  const protokoll = { konsole: [], extern: [] };
  try {
    console.log('\n2. Siegerehrung');
    const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 }, timezoneId: 'Europe/Berlin' });
    await ctx.addInitScript((x) => { window.HIGHSCORE_TEST_ADRESSE = x; }, attrappeAdresse);
    const p = await ctx.newPage();
    H.beobachten(p, protokoll, 'siegerehrung');
    await p.goto(basis + 'siegerehrung/');
    // Bildschirm 1: nur die Klassenfrage
    await p.waitForSelector('#klassenwahl:not([hidden])');
    H.pruefe(await p.evaluate(() => localStorage.getItem('lernkarten:nicht-zaehlen')) === 'true', 'Lehrkraft-Rechner zählt nicht mit');
    H.pruefe(await p.locator('#auswahl').isHidden() && await p.locator('#buehne').isHidden(), 'zuerst eigener Bildschirm nur mit der Klassenfrage');
    const klassenKnoepfe = await p.locator('#wahl-klasse button').allTextContents();
    H.pruefe(klassenKnoepfe.join('|') === '3BFP2/1|3BFP2/2', 'zwei Klassen zur Auswahl', klassenKnoepfe);
    H.pruefe(await p.locator('#wahl-klasse [aria-checked="true"]').count() === 0, 'keine Klasse vorausgewählt');
    await p.screenshot({ path: path.join(ERGEBNISSE, 'siegerehrung-klasse.png') });
    await p.click('#wahl-klasse button:has-text("3BFP2/2")');
    // Bildschirm 2: Liste wählen
    await p.waitForSelector('#auswahl:not([hidden])');
    H.pruefe(await p.locator('#klassenwahl').isHidden(), 'nach der Klasse: Bildschirm „Siegerehrung“');
    H.pruefe(await p.locator('#klasse-name').textContent() === 'Klasse 3BFP2/2', 'gewählte Klasse wird angezeigt');
    H.pruefe(/\?k=3bfp2-2$/.test(p.url()), 'Adresse merkt die Klasse', p.url());
    const kacheln = await p.locator('#wahl-liste button .titel').allTextContents();
    H.pruefe(JSON.stringify(kacheln) === JSON.stringify(['Klausur-Challenge KB I', 'Klausur-Challenge KB II', 'Klausur-Challenge ETH', 'Klausur-Challenge KB I', 'Klausur-Challenge KB II', 'Minispiel Notfall-Run!']),
      'Listen: je Kartensatz eine Challenge, dazu Notfall-Run!', kacheln);
    const unter = await p.locator('#wahl-liste button .unter').allTextContents();
    H.pruefe(new Set(unter).size === unter.length && unter.includes('Notfallsituationen') && unter.includes('Diabetes mellitus'),
      'gleich benannte Challenges unterscheiden sich am Untertitel (Thema)', unter);
    H.pruefe(await p.locator('#los').isDisabled(), 'Start erst nach Auswahl der Liste');
    H.pruefe(await p.locator('#nutzung-link').getAttribute('href') === 'nutzung.html?k=3bfp2-2', 'Knopf zur Nutzungsübersicht – nur für diese Klasse');
    await p.click('#wahl-liste button:has-text("Diabetes mellitus")');
    H.pruefe(await p.locator('#wahl-liste button[aria-checked="true"] .titel').textContent() === 'Klausur-Challenge KB I', 'gewählte Liste markiert');
    await p.screenshot({ path: path.join(ERGEBNISSE, 'siegerehrung-auswahl.png') });
    const startZeit = Date.now();
    await p.click('#los');
    await p.waitForSelector('#buehne:not([hidden])');
    H.pruefe(/\?k=3bfp2-2&l=kb1-diabetes-challenge$/.test(p.url()), 'Adresse enthält die Auswahl (direkt wieder aufrufbar)', p.url());
    H.pruefe(await p.locator('#buehne-titel').textContent() === 'Klasse 3BFP2/2', 'Überschrift: Klasse');
    H.pruefe((await p.locator('#buehne-art').textContent()).includes('Klausur-Challenge KB I'), 'Art der Liste steht darüber');
    await p.waitForSelector('#buehne.zeige-3');
    H.pruefe(!(await p.locator('#buehne').evaluate((e) => e.classList.contains('zeige-1'))), 'Platz 1 wird zuletzt enthüllt');
    await p.waitForSelector('#buehne.zeige-1', { timeout: 8000 });
    const dauer = Date.now() - startZeit;
    H.pruefe(dauer < 2600, 'zügiger Ablauf: Platz 1 nach unter 2,6 Sekunden', dauer);
    const reihenfolge = await p.locator('#podest .platz').evaluateAll((l) => l.map((e) => e.getAttribute('data-platz')));
    H.pruefe(reihenfolge.join() === '2,1,3', 'Treppchen in der Reihenfolge 2 – 1 – 3', reihenfolge);
    H.pruefe(await p.locator('.platz-1 .name').textContent() === 'Mia S.', 'Platz 1: Mia S.');
    H.pruefe(await p.locator('.platz-1 .punkte').textContent() === '2.840 Punkte', 'Punkte deutsch formatiert');
    H.pruefe(await p.locator('.platz-2 .name').textContent() === 'Ben K.' && await p.locator('.platz-3 .name').textContent() === 'Lea M.', 'Plätze 2 und 3');
    H.pruefe(await p.locator('.platz-1 .name-zeile .pokal-sieger').count() === 1 && await p.locator('.platz-2 .pokal-sieger, .platz-3 .pokal-sieger').count() === 0,
      'Pokal neben dem Namen auf Platz 1 – nur dort');
    const pokalLinks = await p.evaluate(() => {
      const k = document.querySelector('.platz-1 .pokal-sieger').getBoundingClientRect();
      const n = document.querySelector('.platz-1 .name').getBoundingClientRect();
      return k.right <= n.left + 1 && Math.abs((k.top + k.bottom) / 2 - (n.top + n.bottom) / 2) < 40;
    });
    H.pruefe(pokalLinks, 'Pokal steht links neben dem Namen');
    const hoehen = await p.evaluate(() => [1, 2, 3].map((i) => document.querySelector('.platz-' + i + ' .block').getBoundingClientRect().height));
    H.pruefe(hoehen[0] > hoehen[1] && hoehen[1] > hoehen[2], 'Treppchen: 1 am höchsten, dann 2, dann 3', hoehen);
    const weitere = await p.locator('#weitere .weiterer').allTextContents();
    H.pruefe(weitere.length === 4 && weitere[0].startsWith('4.Tom R.'), 'Plätze 4–7 darunter', weitere);
    H.pruefe(/^Stand: /.test(await p.locator('#stand').textContent()), 'Stand mit Datum und Uhrzeit');
    await H.warte(800);
    H.pruefe(await p.locator('#konfetti span').count() > 50, 'Konfetti für Platz 1');
    const passt = await p.evaluate(() => document.documentElement.scrollHeight <= window.innerHeight + 1 && document.documentElement.scrollWidth <= window.innerWidth + 1);
    H.pruefe(passt, 'alles passt ohne Scrollen auf 1920×1080');
    await p.mouse.move(900, 500);
    await p.screenshot({ path: path.join(ERGEBNISSE, 'siegerehrung-buehne.png') });
    const weg = await H.bis(() => p.evaluate(() => document.body.classList.contains('ruhig') && getComputedStyle(document.querySelector('.steuerung')).opacity === '0'), { zeit: 6000 });
    H.pruefe(weg, 'Steuerung verschwindet ohne Mausbewegung');
    await p.screenshot({ path: path.join(ERGEBNISSE, 'siegerehrung-buehne-ruhig.png') });

    // Nochmal (Taste R) startet die Enthüllung neu
    await p.keyboard.press('r');
    H.pruefe(!(await p.locator('#buehne').evaluate((e) => e.classList.contains('zeige-1'))), 'Taste R: Enthüllung beginnt von vorn');
    await p.waitForSelector('#buehne.zeige-1', { timeout: 8000 });

    // Kleiner Beamer (1024×768) – nichts abgeschnitten
    await p.setViewportSize({ width: 1024, height: 768 });
    await H.warte(300);
    const klein = await p.evaluate(() => {
      const r = document.querySelector('#weitere').getBoundingClientRect();
      const n = document.querySelector('.platz-1 .name').getBoundingClientRect();
      return r.bottom <= window.innerHeight && n.top >= 0;
    });
    H.pruefe(klein, 'passt auch auf 1024×768');
    await p.screenshot({ path: path.join(ERGEBNISSE, 'siegerehrung-1024.png') });
    await p.setViewportSize({ width: 1920, height: 1080 });

    // Zurück zur Auswahl, Spiel-Liste (beide Kartensätze zusammen)
    await p.click('#zurueck');
    await p.waitForSelector('#auswahl:not([hidden])');
    H.pruefe(/\?k=3bfp2-2$/.test(p.url()) && await p.locator('#klasse-name').textContent() === 'Klasse 3BFP2/2', 'zurück: Listenauswahl, Klasse bleibt');
    await p.click('#wahl-liste button:has-text("Notfall-Run!")');
    await p.click('#los');
    await p.waitForSelector('#buehne.zeige-1', { timeout: 8000 });
    const spiel = await p.locator('#podest .platz .name').allTextContents();
    H.pruefe(spiel.join('|') === 'Ali D.|Jonas P.|Sara L.', 'Notfall-Run!: alle Kartensätze zusammen, je Name die beste Runde', spiel);
    H.pruefe(await p.locator('.platz-1 .punkte').textContent() === '1.500 Punkte', 'beste Runde von Jonas zählt (1.500)');
    H.pruefe(await p.locator('#weitere').isHidden(), 'keine weiteren Plätze → kein leerer Kasten');

    // Leere Liste
    await p.click('#zurueck');
    await p.click('#wahl-liste button:has-text("Beratung")');
    await p.click('#los');
    await p.waitForFunction(() => /Noch keine Einträge/.test(document.getElementById('leer').textContent));
    H.pruefe(await p.locator('#podest').isHidden() && await p.locator('#leer').isVisible(), 'leere Liste: freundlicher Hinweis statt Treppchen');
    await p.screenshot({ path: path.join(ERGEBNISSE, 'siegerehrung-leer.png') });

    // Nur 2 Einträge: Platz 3 bleibt frei
    eintragen(a, 'kb2-beratung-challenge-3bfp2-1', 'Finn H.', 800);
    eintragen(a, 'kb2-beratung-challenge-3bfp2-1', 'Lina T.', 950);
    await p.goto(basis + 'siegerehrung/?k=3bfp2-1&l=kb2-beratung-challenge');
    await p.waitForSelector('#buehne.zeige-1', { timeout: 8000 });
    H.pruefe(await p.locator('#buehne-titel').textContent() === 'Klasse 3BFP2/1', 'Adresse mit Auswahl öffnet direkt die Siegerehrung');
    H.pruefe(await p.locator('.platz-1 .name').textContent() === 'Lina T.' && await p.locator('.platz-3.unbesetzt').count() === 1, 'zwei Einträge: Platz 3 bleibt frei');

    // Fehler: Tabelle nicht erreichbar
    a.aus = true;
    await p.click('#aktualisieren');
    await p.waitForFunction(() => /nicht erreichbar/.test(document.getElementById('leer').textContent));
    H.pruefe(true, 'nicht erreichbar → Hinweis, „Aktualisieren“ nochmal drücken');
    a.aus = false;

    // Neu öffnen: Klasse wird wieder gefragt, die Liste ist gemerkt
    await p.goto(basis + 'siegerehrung/');
    await p.waitForSelector('#klassenwahl:not([hidden])');
    H.pruefe(true, 'neu geöffnet: wieder zuerst die Klassenfrage');
    await p.click('#wahl-klasse button:has-text("3BFP2/1")');
    await p.waitForSelector('#auswahl:not([hidden])');
    H.pruefe(!(await p.locator('#los').isDisabled()) && await p.locator('#nutzung-link').getAttribute('href') === 'nutzung.html?k=3bfp2-1',
      'zuletzt gewählte Liste ist vorausgewählt; Nutzungs-Link passt zur neuen Klasse');
    await p.click('#klasse-wechseln');
    await p.waitForSelector('#klassenwahl:not([hidden])');
    H.pruefe(!/\?/.test(p.url()), '„Klasse wechseln“ führt zurück zur Klassenfrage');

    // Weniger Bewegung: alles sofort sichtbar, kein Konfetti
    const ctxRuhig = await browser.newContext({ viewport: { width: 1920, height: 1080 }, reducedMotion: 'reduce', timezoneId: 'Europe/Berlin' });
    await ctxRuhig.addInitScript((x) => { window.HIGHSCORE_TEST_ADRESSE = x; }, attrappeAdresse);
    const q = await ctxRuhig.newPage();
    H.beobachten(q, protokoll, 'ruhig');
    await q.goto(basis + 'siegerehrung/?k=3bfp2-2&l=kb1-diabetes-challenge');
    await q.waitForSelector('#buehne.zeige-1', { timeout: 3000 });
    await H.warte(800);
    H.pruefe(await q.locator('#konfetti span').count() === 0, '„Weniger Bewegung“: sofort alles da, kein Konfetti');
    await ctxRuhig.close();

    /* ---------------- 3. Nutzung (nur eine Klasse) ---------------- */
    console.log('\n3. Nutzungsübersicht');
    await p.goto(basis + 'siegerehrung/?k=3bfp2-1');
    await p.waitForSelector('#auswahl:not([hidden])');
    await p.click('#nutzung-link');
    await p.waitForURL(/nutzung\.html\?k=3bfp2-1$/);
    await p.setViewportSize({ width: 1440, height: 900 });
    await p.waitForSelector('#inhalt:not([hidden])');
    const de = (n) => n.toLocaleString('de-DE');
    H.pruefe(await p.locator('#klasse').textContent() === 'Klasse 3BFP2/1', 'Überschrift nennt die Klasse');
    H.pruefe(await p.locator('#f-klasse').count() === 0, 'kein Klassenfilter');
    const text = await p.locator('body').innerText();
    H.pruefe(!/3BFP2\/2|ohne Klasse|Klassen im Vergleich/i.test(text), 'keine andere Klasse, kein Klassenvergleich', text.match(/3BFP2\/2|ohne Klasse|Klassen im Vergleich/i));
    H.pruefe(!/Bewertete Lernkarten pro Tag/.test(text) && await p.locator('#d-karten').count() === 0, 'Abschnitt „Bewertete Lernkarten pro Tag“ entfernt');
    H.pruefe(!/gezählt seit/.test(text), 'Hinweis „gezählt seit …“ entfernt');
    const kz = await p.locator('#kennzahlen .wert').allTextContents();
    H.pruefe(kz.length === 1 && kz[0] === de(erwartet.k1), 'nur eine Kachel: Aufrufe dieser Klasse', { kz, erwartet: erwartet.k1 });
    H.pruefe(!/Lernkarten bewertet|Challenges beendet|Spielrunden gespielt/.test(text), 'Kacheln „Lernkarten bewertet“, „Klausur-Challenges beendet“, „Spielrunden gespielt“ entfernt');
    H.pruefe((await p.locator('#kennzahlen .zusatz').first().textContent()) === 'an 8 von 10 Tagen genutzt', 'Tage mit Nutzung');
    H.pruefe(await p.locator('#d-aufrufe [data-i]').count() === 10, 'Aufrufe pro Tag: 10 Tage durchgehend (auch Tage ohne Nutzung)');
    const farben = await p.locator('#d-aufrufe path').evaluateAll((l) => [...new Set(l.map((e) => e.getAttribute('fill')))]);
    H.pruefe(farben.length === 1 && await p.locator('.legende').count() === 0, 'eine Farbe, keine Aufschlüsselung nach Bereich', farben);
    H.pruefe(await p.locator('#d-aufrufe path').count() === 8, 'eine Säule je Tag mit Nutzung');

    // Tagesziel: neue Karten pro Tag (alle Kartensätze zusammen)
    H.pruefe((await p.locator('#t-ziel').textContent()) === `Tagesziel: ${ZIEL} neue Karten pro Tag`, `Abschnitt „Tagesziel: ${ZIEL} neue Karten pro Tag“`);
    H.pruefe((await p.locator('.ziel-heute').textContent()) === `Heute: 2 von 3 Handys haben ${ZIEL} neue Karten geschafft.`,
      `Heute: 2 von 3 Handys haben ${ZIEL} neue Karten geschafft`, await p.locator('.ziel-heute').textContent());
    const zielZeilen = await p.locator('#ziel tbody tr').evaluateAll((l) => l.map((tr) => [...tr.children].map((c) => c.textContent.trim())));
    H.pruefe(zielZeilen.length === 3 && zielZeilen[0].slice(1).join('|') === '3|2 von 3|62|21' && zielZeilen[1].slice(1).join('|') === '4|0 von 4|40|10'
      && zielZeilen[2].slice(1).join('|') === `5|3 von 5 (Ziel ${ALT})|100|20`,
      `Tabelle: neuester Tag oben; Handys, Tagesziel, neue Karten, pro Handy; Tag mit früherem Ziel zeigt „(Ziel ${ALT})“`, zielZeilen);
    H.pruefe(await p.locator('#ziel .balken i').first().evaluate((e) => e.style.width) === '67%', 'Balken zeigt den Anteil (2 von 3 = 67 %)');
    await p.locator('#ziel-karte').screenshot({ path: path.join(ERGEBNISSE, 'nutzung-tagesziel.png') });

    // Tooltip: Tag und Aufrufe zusammen
    const saeule = p.locator('#d-aufrufe [data-i="9"]');
    await p.locator('#d-aufrufe').scrollIntoViewIfNeeded(); // das Diagramm steht unter dem Abschnitt „Tagesziel“
    const box = await saeule.boundingBox();
    await p.mouse.move(box.x + box.width / 2, box.y + box.height - 20);
    await p.waitForSelector('#tooltip:not([hidden])');
    const tip = await p.locator('#tooltip').textContent();
    H.pruefe(/\d{2}\.\d{2}\.\d{4}/.test(tip) && /Aufrufe3$/.test(tip) && !/Lernkarten|Challenge/.test(tip), 'Tooltip: Tag und Aufrufe zusammen', tip);
    await p.screenshot({ path: path.join(ERGEBNISSE, 'nutzung-hell.png'), fullPage: true });
    await p.mouse.move(5, 5);
    await p.waitForSelector('#tooltip', { state: 'hidden' });

    // Tastatur: Pfeiltasten wandern durch die Tage
    await p.focus('#d-aufrufe svg');
    await p.keyboard.press('Home');
    H.pruefe(await p.locator('#tooltip').isVisible(), 'Tastatur: Tooltip auch ohne Maus');

    // Tabelle
    await p.click('[data-tabelle="aufrufe"]');
    H.pruefe(await p.locator('#tab-aufrufe tbody tr').count() === 10 && await p.locator('#d-aufrufe').isHidden(), 'Tabellenansicht statt Diagramm');
    H.pruefe(await p.locator('#tab-aufrufe thead th').count() === 2, 'Tabelle: nur Tag und Aufrufe');
    H.pruefe((await p.locator('#tab-aufrufe tfoot td').last().textContent()) === de(erwartet.k1), 'Tabelle: Summe');
    await p.click('[data-tabelle="aufrufe"]');
    H.pruefe(await p.locator('#d-aufrufe').isVisible(), 'zurück zum Diagramm');

    // Filter
    await p.selectOption('#f-satz', 'kb2-beratung');
    H.pruefe((await p.locator('#kennzahlen .wert').first().textContent()) === '0', 'Filter Kartensatz KB II (3BFP2/1 hat dort keine Aufrufe)');
    H.pruefe(/Keine Aufrufe/.test(await p.locator('#d-aufrufe').textContent()), 'keine Aufrufe → Hinweis statt leerem Diagramm');
    H.pruefe(await p.locator('#ziel tbody tr').count() === 3, 'Filter Kartensatz gilt nicht für das Tagesziel (alle Kartensätze zusammen)');
    await p.selectOption('#f-satz', 'alle');
    await p.selectOption('#f-zeitraum', '7');
    H.pruefe(await p.locator('#d-aufrufe [data-i]').count() === 7, 'Zeitraum: letzte 7 Tage');
    await p.reload();
    await p.waitForSelector('#inhalt:not([hidden])');
    H.pruefe(await p.locator('#f-zeitraum').inputValue() === '7', 'Filter werden gemerkt');
    await p.selectOption('#f-zeitraum', 'alle');

    // Andere Klasse
    await p.goto(basis + 'siegerehrung/nutzung.html?k=3bfp2-2');
    await p.waitForSelector('#inhalt:not([hidden])');
    H.pruefe((await p.locator('#kennzahlen .wert').first().textContent()) === de(erwartet.k2), 'Klasse 3BFP2/2: eigene Zahlen');
    H.pruefe((await p.locator('.ziel-heute').textContent()) === `Heute: 7 von 7 Handys haben ${ZIEL} neue Karten geschafft.`
      && await p.locator('#ziel tbody tr').count() === 1, 'Klasse 3BFP2/2: eigenes Tagesziel (7 von 7), keine Zahlen der 3BFP2/1');
    H.pruefe(!/3BFP2\/1/.test(await p.locator('body').innerText()), 'Klasse 3BFP2/2: 3BFP2/1 kommt nicht vor');
    H.pruefe(/index\.html\?k=3bfp2-2$/.test(await p.locator('#zurueck').getAttribute('href')), '„Zur Siegerehrung“ führt zur Listenauswahl dieser Klasse');

    // Ohne Klasse in der Adresse: nichts anzeigen, zur Klassenwahl schicken
    await p.goto(basis + 'siegerehrung/nutzung.html');
    await p.waitForSelector('#meldung:not([hidden])');
    H.pruefe(/Klasse wählen/.test(await p.locator('#meldung').textContent()) && await p.locator('#inhalt').isHidden() && await p.locator('#filter').isHidden(),
      'ohne Klasse: Hinweis und Link zur Klassenwahl, keine Zahlen');
    await p.goto(basis + 'siegerehrung/nutzung.html?k=3bfp2-1');
    await p.waitForSelector('#inhalt:not([hidden])');

    // Dunkles Design
    await p.emulateMedia({ colorScheme: 'dark' });
    await H.warte(200);
    H.pruefe(await p.evaluate(() => getComputedStyle(document.body).backgroundColor) === 'rgb(26, 26, 25)', 'dunkles Design');
    await p.screenshot({ path: path.join(ERGEBNISSE, 'nutzung-dunkel.png'), fullPage: true });
    await p.emulateMedia({ colorScheme: 'light' });

    // Handy-Breite: nichts läuft seitlich heraus
    await p.setViewportSize({ width: 390, height: 844 });
    await H.warte(400);
    H.pruefe(await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), 'schmale Bildschirme: kein seitliches Scrollen');

    // Fehler
    a.aus = true;
    await p.setViewportSize({ width: 1440, height: 900 });
    await p.reload();
    await p.waitForSelector('#meldung:not([hidden])');
    H.pruefe(/nicht erreichbar/.test(await p.locator('#meldung').textContent()) && await p.locator('#inhalt').isHidden(), 'nicht erreichbar → Hinweis');
    a.aus = false;

    H.pruefe(protokoll.konsole.filter((t) => !/503|Failed to load resource/.test(t)).length === 0, 'keine Fehler in der Konsole', protokoll.konsole);
    H.pruefe(protokoll.extern.length === 0, 'keine Anfragen an fremde Adressen', protokoll.extern);
  } finally {
    await browser.close();
    server.close();
  }
  process.exit(H.ergebnis() ? 0 : 1);
}

main().catch((e) => { console.error(e); process.exit(1); });
