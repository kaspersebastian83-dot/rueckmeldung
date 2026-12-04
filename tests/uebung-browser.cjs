// Rückmeldung 1.5.3 – Fehlersuche Dezember 2026, Lauf 2 (G5): Hinweis während der Übung der Projektzentrale. Nur erfundene Daten im OPFS.
//  • Gelber Hinweis oben im Formular und in der Auswertung nur in einer echten Übung: es gibt „archiv-echt“ UND „archiv“ liegt genau in
//    _Spektron-Uebung/Übung … (wie BüroKit 1.13.1, Funktion uebungPruefen) – und nur, wenn kein eigener Ordner gewählt ist.
//  • Kein Hinweis mit normalem Archiv, mit „archiv-echt“ neben dem echten Archiv, ohne „archiv-echt“, bei _Spektron-Uebung selbst oder tiefer.
//  • Eigener Ordner gewählt („Speicherort wählen …“) → Hinweis weg; Übung in einem anderen Fenster beendet → beim Zurückkommen weg.
//  • Gespeichert wird weiter nur dort, wo bisher (in der Übung im Übungsordner); nichts in die Browser-Datenbank geschrieben
//    (put/add/delete/clear mitgezählt, Vergleich mit 1.5.2). Ohne Übung sieht die Seite aus wie 1.5.2 (Git-Historie, GIT_HISTORIE_PFLICHT=1).
//  • Mit ../projektzentrale daneben (PROJEKTZENTRALE_PFLICHT=1): echte Übung der Projektzentrale, „Übung beenden“.
// node tests/uebung-browser.cjs [chromium]
const assert = require('node:assert/strict'), fs = require('node:fs'), os = require('node:os'), http = require('node:http'), path = require('node:path');
const { execFileSync } = require('node:child_process');
const playwright = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const root = path.join(__dirname, '..'), browserName = process.argv[2] || 'chromium';
const PZ = ['projektzentrale', 'Projektzentrale'].map(n => path.join(root, '..', n)).find(d => fs.existsSync(path.join(d, 'index.html'))) || '';
const ALT = '58c2748';   // Rückmeldung 1.5.2
const TYP = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.json': 'application/json', '.webmanifest': 'application/manifest+json' };
const TEXT = 'Du bist gerade in der Übung – diese Rückmeldung landet im Übungsordner und kommt nicht an. Bitte erst in der Projektzentrale „Übung beenden“, dann hier schreiben.';
const A = 'Mosaik Archivordner';
const ok = s => console.log(`OK ${browserName}: ${s}`);
let browser, server, altRoot = '';

(async () => {
  try{ altRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'rueckmeldung-1.5.2-')); execFileSync('sh', ['-c', `git -C "${root}" archive ${ALT} | tar -x -C "${altRoot}"`], { stdio: 'ignore' }); }
  catch(e){ if (process.env.GIT_HISTORIE_PFLICHT) throw Error(`Rückmeldung 1.5.2 (${ALT}) nicht in der Git-Historie`); fs.rmSync(altRoot, { recursive: true, force: true }); altRoot = ''; console.log('(Rückmeldung 1.5.2 nicht in der Git-Historie – Vergleich übersprungen)'); }
  if (!PZ){ if (process.env.PROJEKTZENTRALE_PFLICHT) throw Error('Projektzentrale fehlt neben Rückmeldung (../projektzentrale)'); console.log('(Projektzentrale nicht daneben – echte Übung übersprungen)'); }
  server = http.createServer((req, res) => {
    const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    const [b, rel] = p.startsWith('/rueckmeldung/') ? [root, p.slice(14)] : p.startsWith('/alt/') && altRoot ? [altRoot, p.slice(5)] : p.startsWith('/Projektzentrale/') && PZ ? [PZ, p.slice(17)] : [null, ''];
    const f = b && path.join(b, rel || 'index.html');
    if (!f){ res.writeHead(200, { 'content-type': TYP['.html'] }); return res.end('<!doctype html><title>Testziel</title>'); }
    if (!f.startsWith(b) || !fs.existsSync(f) || fs.statSync(f).isDirectory()){ res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'content-type': TYP[path.extname(f)] || 'application/octet-stream' }); res.end(fs.readFileSync(f));
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const url = p => `http://127.0.0.1:${server.address().port}${p}`;
  browser = await playwright[browserName].launch();
  if (PZ) require(path.join(PZ, 'tests', 'spektron-start-test.cjs'))(browser, '26.0560');
  const zaehlen = () => {
    window.__idb = [];
    for (const m of ['put', 'add', 'delete', 'clear']){ const o = IDBObjectStore.prototype[m]; IDBObjectStore.prototype[m] = function(...a){ window.__idb.push([this.name, m, m === 'put' || m === 'add' ? a[1] : a[0]]); return o.apply(this, a); }; }
  };
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 1000 }, serviceWorkers: 'block', acceptDownloads: true, timezoneId: 'Europe/Berlin', locale: 'de-DE' });
  await ctx.addInitScript(zaehlen);
  const page = await ctx.newPage(), errors = [], downloads = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/404|Failed to load resource/.test(m.text())) errors.push('console: ' + m.text()); });
  page.on('download', d => downloads.push(d));
  await page.goto(url('/leer/'));   // Testziel auf derselben Adresse (für OPFS und Browser-Datenbank)

  /* ---------- erfundenes Archiv mit Übungsordner (wie die Projektzentrale ihn anlegt) und ein eigener Ordner ---------- */
  await page.evaluate(async A => {
    const r = await navigator.storage.getDirectory(); for await (const [k] of r.entries()) await r.removeEntry(k, { recursive: true });
    const a = await r.getDirectoryHandle(A, { create: true });
    const u = await (await a.getDirectoryHandle('_Spektron-Uebung', { create: true })).getDirectoryHandle('Übung Nad', { create: true });
    await u.getDirectoryHandle('Unterordner', { create: true });
    await (await a.getDirectoryHandle('_Spektron-Uebung')).getDirectoryHandle('U\u0308bung Ben', { create: true });   // Name in NFD (wie macOS/manche Laufwerke)
    await (await a.getFileHandle('datei', { create: true }));
    await r.getDirectoryHandle('Eigener Ordner', { create: true });
  }, A);
  /** Griffe legen: archiv / archiv-echt in mosaik-suite, ordner in rueckmeldung (null = löschen) */
  const griffe = (archiv, echt, ordner = null) => page.evaluate(async ([A, archiv, echt, ordner]) => {
    const r = await navigator.storage.getDirectory(), a = await r.getDirectoryHandle(A);
    const h = async (basis, rel) => { if (rel == null) return null; let d = basis; for (const t of rel) d = await d.getDirectoryHandle(t); return d; };
    const setzen = (db, werte) => new Promise((ok, no) => { const q = indexedDB.open(db, 1); q.onupgradeneeded = () => q.result.createObjectStore('kv'); q.onerror = () => no(q.error);
      q.onsuccess = () => { const t = q.result.transaction('kv', 'readwrite'), s = t.objectStore('kv'); for (const [k, v] of Object.entries(werte)) v ? s.put(v, k) : s.delete(k); t.oncomplete = () => { q.result.close(); ok(); }; }; });
    await setzen('mosaik-suite', { archiv: await h(a, archiv), 'archiv-echt': await h(a, echt) });
    await setzen('rueckmeldung', { ordner: await h(r, ordner) });
  }, [A, archiv, echt, ordner]);
  const UEB = ['_Spektron-Uebung', 'Übung Nad'];
  const oeffnen = async (wo = '/rueckmeldung/', hash = '') => {
    await page.goto(url(wo + 'index.html?app=belegkit&version=1.18.1&projekt=26.9901' + hash)); await page.reload();   // immer neu laden (nur ein anderes Fragment lädt nicht neu)
    await page.locator('#speicherort.ok, #speicherort.warn').waitFor({ state: 'attached' });
    if (wo === '/alt/') await page.waitForTimeout(300);   // 1.5.2 kennt keine Prüfung
    else await page.waitForFunction(() => window.__uebungGeprueft >= 1);   // Prüfung fertig (statt fester Wartezeit)
  };
  /** „Zurückkommen ins Fenster“ auslösen und warten, bis die Prüfung danach fertig ist */
  const fokus = async () => { const n = await page.evaluate(() => window.__uebungGeprueft || 0); await page.evaluate(() => window.dispatchEvent(new Event('focus'))); await page.waitForFunction(n => window.__uebungGeprueft > n, n); };
  const hinweise = () => page.evaluate(() => ['#uebung-form', '#uebung-aus'].map(s => { const e = document.querySelector(s); return e ? e.textContent : null; }));
  const idb = () => page.evaluate(() => window.__idb);
  const bild = () => page.evaluate(() => { const b = document.body.cloneNode(true); b.querySelectorAll('script').forEach(x => x.remove()); return b.innerHTML.replace(/1\.5\.[23]/g, 'X'); });
  const eintraege = rel => page.evaluate(async ([A, rel]) => { let d = await (await navigator.storage.getDirectory()).getDirectoryHandle(A); for (const t of rel) d = await d.getDirectoryHandle(t);
    try{ const r = []; for await (const [n] of (await d.getDirectoryHandle('_Rückmeldungen')).entries()) r.push(n); return r.sort(); }catch(e){ return null; } }, [A, rel]);
  const schreiben = async titel => {
    await page.click('input[name="art"][value="frage"]'); await page.fill('#f-titel', titel); await page.fill('#f-was', 'erfunden'); await page.fill('#f-kuerzel', 'Nad');
    await page.click('#b-senden'); await page.waitForSelector('#fertig:not([hidden])');
    return page.locator('#fertig-text').textContent();
  };

  /* ---------- ohne Übung: wie 1.5.2, kein Hinweis ---------- */
  await griffe([], null);
  await oeffnen(); const neuForm = await bild(), neuIdb = await idb();
  assert.deepEqual(await hinweise(), [null, null], 'normales Archiv: kein Hinweis');
  await oeffnen('/rueckmeldung/', '#auswertung'); await page.click('#a-laden'); await page.locator('#a-liste-karte').waitFor();
  const neuAus = await bild(), neuAusIdb = await idb();
  assert.deepEqual(await hinweise(), [null, null]);
  if (altRoot){
    await oeffnen('/alt/'); assert.equal(await bild(), neuForm, 'Formular wie 1.5.2'); assert.deepEqual(await idb(), neuIdb);
    await oeffnen('/alt/', '#auswertung'); await page.click('#a-laden'); await page.locator('#a-liste-karte').waitFor();
    assert.equal(await bild(), neuAus, 'Auswertung wie 1.5.2'); assert.deepEqual(await idb(), neuAusIdb);
    ok('ohne Übung: Formular und Auswertung wie Rückmeldung 1.5.2 (gleiche Seite, gleiche Schreibzugriffe), kein Hinweis');
  } else ok('ohne Übung: kein Hinweis');

  /* ---------- Übung (Griffe wie die Projektzentrale sie setzt) ---------- */
  await griffe(UEB, []);
  await oeffnen();
  assert.deepEqual(await hinweise(), [TEXT, TEXT]);
  assert.equal(await page.locator('#uebung-form').isVisible(), true);
  assert.deepEqual(await page.evaluate(() => [document.querySelector('#seite-form').firstElementChild.id, document.querySelector('#seite-aus').firstElementChild.id,
    document.querySelector('#uebung-form').getAttribute('role'), document.querySelectorAll('.uebung').length]), ['uebung-form', 'uebung-aus', 'status', 2], 'oben über dem Formular und in der Auswertung');
  const farbe = await page.locator('#uebung-form').evaluate(e => getComputedStyle(e).backgroundColor);
  assert.equal(farbe, 'rgb(255, 243, 196)', 'gelb');
  assert.deepEqual(await idb(), [], 'nichts in die Browser-Datenbank geschrieben');
  if (altRoot){ await oeffnen('/alt/'); assert.deepEqual(await hinweise(), [null, null], '1.5.2 ohne Hinweis'); assert.deepEqual(await idb(), []); await oeffnen(); }
  // Abschicken: landet wie bisher im Übungsordner – nichts wird ins echte Archiv umgeleitet; danach ist der Hinweis noch da
  const t1 = await schreiben('In der Übung geschrieben');
  assert.match(t1, /Gespeichert in: Archivordner › _Rückmeldungen\./);
  assert.equal((await eintraege(UEB)).length, 1, 'im Übungsordner'); assert.deepEqual((await eintraege([])) || [], [], 'echtes Archiv: keine Rückmeldung (den leeren Ordner legte das Laden der Auswertung oben an)');
  await page.click('#b-neu'); assert.deepEqual(await hinweise(), [TEXT, TEXT]);
  // Auswertung zeigt ihn auch (über die Adresse #auswertung)
  await oeffnen('/rueckmeldung/', '#auswertung'); assert.equal(await page.locator('#uebung-aus').isVisible(), true);
  await page.click('#a-laden'); await page.locator('#a-tbody tr[data-id]').waitFor();
  assert.deepEqual(await hinweise(), [TEXT, TEXT]); assert.equal(await page.locator('.uebung').count(), 2, 'genau ein Hinweis je Reiter');
  for (let i = 0; i < 3; i++) await fokus();
  assert.equal(await page.locator('.uebung').count(), 2, 'auch nach mehrfachem Zurückkommen nicht doppelt');
  assert.deepEqual((await idb()).filter(e => e[0] !== 'kv' || ['archiv', 'archiv-echt', 'ordner'].includes(e[2])), [], 'keine Griffe geschrieben');
  assert.deepEqual(downloads.length, 0);
  ok('Übung: gelber Hinweis oben im Formular und in der Auswertung, Wortlaut; Rückmeldung landet wie bisher im Übungsordner, nicht im echten Archiv; nichts in die Browser-Datenbank geschrieben');

  /* ---------- kein Hinweis trotz ähnlicher Lage ---------- */
  for (const [beschreibung, archiv, echt, ordner] of [
    ['echtes Archiv, „archiv-echt“ liegt noch da', [], []],
    ['Übungsordner ohne „archiv-echt“', UEB, null],
    ['_Spektron-Uebung selbst', ['_Spektron-Uebung'], []],
    ['zu tief', [...UEB, 'Unterordner'], []],
    ['„archiv-echt“ ist ein anderer Ordner', UEB, ['_Spektron-Uebung']],
    ['Übung, aber eigener Ordner gewählt (dorthin geht die Rückmeldung)', UEB, [], ['Eigener Ordner']],
  ]){
    await griffe(archiv, echt, ordner); await oeffnen();
    assert.deepEqual(await hinweise(), [null, null], beschreibung);
  }
  // „archiv-echt“ ist eine Datei (kein Ordner) → kein Hinweis
  await griffe(UEB, null); await page.evaluate(async A => { const f = await (await (await navigator.storage.getDirectory()).getDirectoryHandle(A)).getFileHandle('datei');
    await new Promise(ok => { const q = indexedDB.open('mosaik-suite', 1); q.onsuccess = () => { const t = q.result.transaction('kv', 'readwrite'); t.objectStore('kv').put(f, 'archiv-echt'); t.oncomplete = () => { q.result.close(); ok(); }; }; }); }, A);
  await oeffnen(); assert.deepEqual(await hinweise(), [null, null], '„archiv-echt“ ist eine Datei');
  // resolve() scheitert → kein Hinweis, kein Fehler
  await griffe(UEB, []); await oeffnen(); assert.deepEqual(await hinweise(), [TEXT, TEXT]);
  await page.evaluate(() => { FileSystemDirectoryHandle.prototype.resolve = async () => { throw new DOMException('kaputt', 'NotAllowedError'); }; });
  await fokus(); assert.deepEqual(await hinweise(), [null, null], 'resolve() scheitert');
  // Übungsordner mit Namen in NFD → erkannt
  await griffe(['_Spektron-Uebung', 'U\u0308bung Ben'], []); await oeffnen(); assert.deepEqual(await hinweise(), [TEXT, TEXT], 'Name in NFD');
  ok('kein Hinweis: echtes Archiv mit „archiv-echt“, ohne „archiv-echt“, _Spektron-Uebung selbst, zu tief, fremdes „archiv-echt“, eigener Ordner, „archiv-echt“ als Datei, resolve() scheitert; Übungsordner in NFD erkannt');

  /* ---------- von Hand gewählt / Übung woanders beendet ---------- */
  // a) „Speicherort wählen …“ in der Auswertung (eigener Ordner) → Hinweis weg; Speichern geht dorthin
  await griffe(UEB, []); await oeffnen('/rueckmeldung/', '#auswertung'); assert.deepEqual(await hinweise(), [TEXT, TEXT]);
  await page.evaluate(async () => { const d = await (await navigator.storage.getDirectory()).getDirectoryHandle('Eigener Ordner'); window.showDirectoryPicker = async () => d; window.__idb.length = 0; });
  await page.click('#a-wahl'); await page.waitForFunction(() => /Eigener Ordner/.test(document.querySelector('#a-info').textContent));
  await page.waitForFunction(() => !document.querySelector('.uebung'));
  assert.deepEqual(await idb(), [['kv', 'put', 'ordner']], 'nur der eigene Ordner (wie bisher beim Wählen)');
  // a2) Wettlauf (Review): Beim Schließen des Ordnerdialogs kommt das Fenster zurück („focus“) – diese Prüfung liest „ordner“ noch leer
  //     und ist hier künstlich langsam (resolve + 400 ms). Sie darf den Hinweis nicht nach der neueren Prüfung (aus dem Laden) zurückbringen.
  await griffe(UEB, []); await oeffnen('/rueckmeldung/', '#auswertung'); assert.deepEqual(await hinweise(), [TEXT, TEXT]);
  await page.evaluate(async () => {
    const d = await (await navigator.storage.getDirectory()).getDirectoryHandle('Eigener Ordner'), res = FileSystemDirectoryHandle.prototype.resolve;
    FileSystemDirectoryHandle.prototype.resolve = async function(...a){ await new Promise(r => setTimeout(r, 400)); return res.apply(this, a); };
    window.showDirectoryPicker = async () => { window.dispatchEvent(new Event('focus')); return d; };
  });
  await page.click('#a-wahl'); await page.waitForFunction(() => /Eigener Ordner/.test(document.querySelector('#a-info').textContent));
  await page.waitForTimeout(900);   // die langsame Prüfung ist jetzt sicher fertig
  assert.deepEqual(await hinweise(), [null, null], 'langsame ältere Prüfung bringt den Hinweis nicht zurück');
  // b) „Ordner wählen …“ im Formular (ohne Speicherort) während der Übung ist nicht möglich – der Knopf kommt nur ohne Archiv; dort:
  await griffe(null, [], null); await oeffnen(); assert.deepEqual(await hinweise(), [null, null]);
  await page.evaluate(async A => { const d = await (await (await (await navigator.storage.getDirectory()).getDirectoryHandle(A)).getDirectoryHandle('_Spektron-Uebung')).getDirectoryHandle('Übung Nad'); window.showDirectoryPicker = async () => d; }, A);
  await page.click('#s-wahl'); await page.waitForFunction(() => /Übung Nad/.test(document.querySelector('#speicherort').textContent));
  assert.deepEqual(await hinweise(), [null, null], 'eigener Ordner (auch wenn er Übungsordner heißt): kein Hinweis – das ist ein bewusst gewählter Ort');
  // c) Übung in einem anderen Fenster beendet (archiv = echtes Archiv, archiv-echt gelöscht) → beim Zurückkommen ins Fenster weg, und umgekehrt
  await griffe(UEB, []); await oeffnen(); assert.deepEqual(await hinweise(), [TEXT, TEXT]);
  await griffe([], null); await fokus();
  assert.equal(await page.locator('.uebung').count(), 0);
  const t2 = await schreiben('Nach Übung beenden geschrieben');
  assert.match(t2, /Archivordner › _Rückmeldungen/); assert.equal((await eintraege([])).length, 1, 'jetzt im echten Archiv');
  await griffe(UEB, []); await fokus(); assert.deepEqual(await hinweise(), [TEXT, TEXT]);
  ok('eigener Ordner gewählt → Hinweis weg (nur „ordner“ geschrieben, wie bisher); Übung woanders beendet/begonnen → beim Zurückkommen ins Fenster richtig');
  assert.deepEqual(errors, []);

  /* ---------- echte Übung der Projektzentrale ---------- */
  if (PZ){
    const c2 = await browser.newContext({ viewport: { width: 1366, height: 860 }, serviceWorkers: 'block', timezoneId: 'Europe/Berlin', locale: 'de-DE' });
    await c2.addInitScript(() => { try{ localStorage.setItem('willkommen-gelesen', '1'); }catch(e){} });
    await c2.addInitScript(zaehlen);
    const pz = await c2.newPage(), e2 = []; pz.on('pageerror', e => e2.push(e.message)); pz.on('dialog', d => d.accept());
    await pz.goto(url('/Projektzentrale/manifest.webmanifest'));
    await pz.evaluate(async A => {
      const r = await navigator.storage.getDirectory(); for await (const [k] of r.entries()) await r.removeEntry(k, { recursive: true });
      const a = await r.getDirectoryHandle(A, { create: true });
      const put = async (d, n, t) => { const w = await (await d.getFileHandle(n, { create: true })).createWritable(); await w.write(t); await w.close(); };
      await put(a, '_Spektron-Mitarbeiter.json', JSON.stringify({ format: 'spektron-mitarbeiter', version: 1, personen: [{ ordnerKuerzel: 'Ric', appKuerzel: 'RIC', name: 'Rita Beispiel', aktiv: true }] }));
      const p = await a.getDirectoryHandle('26.0612 Teststraße Köln Ric', { create: true });
      await put(await p.getDirectoryHandle('_Spektron', { create: true }), '_Projekt.json', JSON.stringify({ format: 'mosaik-projekt', version: 1, projektnummer: '26.0612', objekt: 'Erfunden' }));
      await new Promise((ok, no) => { const q = indexedDB.open('mosaik-suite', 1); q.onupgradeneeded = () => q.result.createObjectStore('kv'); q.onerror = () => no(q.error);
        q.onsuccess = () => { const t = q.result.transaction('kv', 'readwrite'); t.objectStore('kv').put(a, 'archiv'); t.oncomplete = () => { q.result.close(); ok(); }; }; });
    }, A);
    await pz.goto(url('/Projektzentrale/index.html'));
    await pz.locator('#btnMehr').click(); await pz.locator('#btnUebung').click();
    await pz.locator('#dYes', { hasText: 'Anlegen und wechseln' }).click();
    await pz.locator('#uebIch').selectOption('Ric'); await pz.locator('#dYes', { hasText: 'Weiter' }).click();
    await pz.locator('#uebungBand').waitFor({ timeout: 20000 });
    const rm = await c2.newPage(); rm.on('pageerror', e => e2.push(e.message));
    await rm.goto(url('/rueckmeldung/index.html?app=belegkit&version=1.18.1&projekt=26.9901'));
    await rm.locator('#uebung-form').waitFor({ timeout: 10000 });
    assert.equal(await rm.locator('#uebung-form').textContent(), TEXT);
    await rm.click('input[name="art"][value="frage"]'); await rm.fill('#f-titel', 'Frage aus der Übung'); await rm.fill('#f-was', 'erfunden'); await rm.fill('#f-kuerzel', 'Ric');
    await rm.click('#b-senden'); await rm.waitForSelector('#fertig:not([hidden])');
    const wo = () => rm.evaluate(async A => { const a = await (await navigator.storage.getDirectory()).getDirectoryHandle(A);
      const z = async d => { try{ const r = []; for await (const [n] of (await d.getDirectoryHandle('_Rückmeldungen')).entries()) r.push(n); return r.length; }catch(e){ return 0; } };
      return [await z(a), await z(await (await a.getDirectoryHandle('_Spektron-Uebung')).getDirectoryHandle('Übung Ric'))]; }, A);
    assert.deepEqual(await wo(), [0, 1], 'in der Übung: im Übungsordner, nicht im echten Archiv (wie bisher)');
    assert.deepEqual(await rm.evaluate(() => window.__idb), [], 'Rückmeldung schreibt nichts in die Browser-Datenbank');
    // „Übung beenden“ in der Projektzentrale → beim Zurückkommen ins Rückmeldungs-Fenster ist der Hinweis weg
    await pz.bringToFront(); await pz.locator('#uebEnde').click(); await pz.waitForFunction(() => !document.getElementById('uebungBand'));
    await rm.bringToFront(); await rm.evaluate(() => window.dispatchEvent(new Event('focus')));
    await rm.waitForFunction(() => !document.querySelector('.uebung'));
    await rm.reload(); await rm.locator('#speicherort.ok').waitFor(); await rm.waitForTimeout(300);
    assert.equal(await rm.locator('.uebung').count(), 0, 'nach „Übung beenden“ kein Hinweis');
    await rm.click('input[name="art"][value="frage"]'); await rm.fill('#f-titel', 'Frage danach'); await rm.fill('#f-was', 'erfunden'); await rm.fill('#f-kuerzel', 'Ric');
    await rm.click('#b-senden'); await rm.waitForSelector('#fertig:not([hidden])');
    assert.deepEqual(await wo(), [1, 1], 'nach „Übung beenden“ im echten Archiv');
    assert.deepEqual(e2, []);
    await c2.close();
    ok('echte Übung der Projektzentrale: Hinweis, Rückmeldung im Übungsordner; nach „Übung beenden“ weg, Rückmeldung im echten Archiv');
  }
  assert.deepEqual(errors, []);
  console.log('uebung-browser: alle Fälle bestanden');
})().catch(e => { console.error(e); process.exitCode = 1; }).finally(async () => { if (browser) await browser.close(); if (server) server.close(); if (altRoot) fs.rmSync(altRoot, { recursive: true, force: true }); });
