// 🧪 The Practice Lab's work is each trainee's own and is saved through the Worker (practice-lab/index.html, worker.js).
//   1. Worker: a trainee reads and writes only their own lab record (lab:<case>:<their id>); never another trainee's, never
//      a trainer's review (labrev:<case>:<id>, which they may read); a trainer lists and reads them all and writes the
//      reviews; a trainee whose access the Portal closed is left out of the list.
//   2. Page (with a port: its own course server in secure mode, as on the live site): two trainees on one browser don't
//      see each other's work; a trainee's work follows them to a fresh browser; work saved in this browser before the
//      lab saved per trainee goes once to the first trainee who opens it; a trainer sees both trainees in 🏅 Scorecards,
//      every day open, a CSV that downloads and a Trainer Review that the trainee then sees; a trainee can't write
//      another trainee's record from the page.
// Usage: node .github/scripts/lab-sync.cjs [port]   (part 2 runs only with a port: it serves the site itself there)
const fs = require('fs');
const http = require('http');
const path = require('path');
const { pathToFileURL } = require('url');

const failures = [];
const fail = (m) => failures.push(m);
const ROOT = process.cwd();
const SECRET = 'ci-lab-sync-secret';

const sign = async (body) => {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(SECRET), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = new Uint8Array(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(body)));
  return `${body}.${btoa(String.fromCharCode(...sig)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')}`;
};
const traineeToken = (id) => sign(`t.${encodeURIComponent(id)}.${Date.now() + 3600e3}`);

(async () => {
  const worker = (await import(pathToFileURL(path.join(ROOT, 'worker.js')).href)).default;
  const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml', '.pdf': 'application/pdf' };
  const ASSETS = { fetch: async (req) => {
    let p = decodeURIComponent(new URL(req.url).pathname); if (p.endsWith('/')) p += 'index.html';
    const f = path.join(ROOT, p);
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) return new Response('Not found', { status: 404 });
    return new Response(fs.readFileSync(f), { headers: { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' } });
  } };
  const store = new Map();
  const env = { ASSETS, SESSION_SECRET: SECRET, MASTER_ADMIN_PASSWORD: 'ci-pass', LSH_KV: {
    get: async (k) => store.has(k) ? store.get(k) : null, put: async (k, v) => { store.set(k, String(v)); }, delete: async (k) => { store.delete(k); },
    list: async ({ prefix = '' } = {}) => ({ keys: [...store.keys()].filter((k) => k.startsWith(prefix)).sort().map((name) => ({ name })), list_complete: true }) } };
  const api = async (op, tok, body) => {
    const r = await worker.fetch(new Request('http://x/api/storage/' + op, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok }, body: JSON.stringify(body) }), env);
    return { status: r.status, body: await r.json().catch(() => ({})) };
  };
  const adminTok = (await (await worker.fetch(new Request('http://x/api/auth/admin', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ passphrase: 'ci-pass' }) }), env)).json()).token;
  if (!adminTok) { console.error('lab-sync: could not sign a trainer in'); process.exit(1); }
  const A = 'ana-cruz--b100926', B = 'ben-ortiz--b100926', Z = 'zoe-closed--b100926';
  const [tA, tB, tZ] = await Promise.all([A, B, Z].map(traineeToken));
  const rec = (score) => JSON.stringify({ rev: 1, state: { rev: 1, days: { 1: { act: { x: { score } } } }, work: {} }, summary: { act: score }, updatedAt: new Date().toISOString() });

  // ---------- 1. the Worker's rules ----------
  const expect = (what, got, want) => { if (got !== want) fail(`${what}: expected ${want}, got ${got}`); };
  expect('a trainee writes their own lab record', (await api('set', tA, { key: `lab:whitfield:${A}`, value: rec(70) })).status, 200);
  expect('a trainee writes their own record for another case file', (await api('set', tA, { key: `lab:brennan:${A}`, value: rec(60) })).status, 200);
  expect('a trainee reads their own lab record', (await api('get', tA, { key: `lab:whitfield:${A}` })).status, 200);
  expect('a trainee writes ANOTHER trainee\'s lab record', (await api('set', tA, { key: `lab:whitfield:${B}`, value: rec(100) })).status, 403);
  expect('a trainee reads another trainee\'s lab record', (await api('get', tA, { key: `lab:whitfield:${B}` })).status, 403);
  expect('a trainee writes a key that only ends like their own', (await api('set', tA, { key: `lab:whitfield:x:${A}`, value: rec(100) })).status, 403);
  expect('a trainee writes their own Trainer Review', (await api('set', tA, { key: `labrev:whitfield:${A}`, value: JSON.stringify({ days: { 1: { score: 100 } } }) })).status, 403);
  expect('a trainee writes a lab record that is not a record', (await api('set', tA, { key: `lab:whitfield:${A}`, value: '"x"' })).status, 403);
  expect('a trainee writes an oversized lab record', (await api('set', tA, { key: `lab:whitfield:${A}`, value: JSON.stringify({ rev: 2, pad: 'x'.repeat(1000001) }) })).status, 403);
  expect('a trainer writes a Trainer Review', (await api('set', adminTok, { key: `labrev:whitfield:${A}`, value: JSON.stringify({ days: { 1: { score: 90, note: 'ok' } } }) })).status, 200);
  expect('a trainee reads their own Trainer Review', (await api('get', tA, { key: `labrev:whitfield:${A}` })).status, 200);
  expect('a trainee reads another trainee\'s Trainer Review', (await api('get', tB, { key: `labrev:whitfield:${A}` })).status, 403);
  { const g = await api('get-many', tB, { keys: [`lab:whitfield:${A}`, `lab:whitfield:${B}`] }); if (`lab:whitfield:${A}` in (g.body.values || {})) fail('get-many gave a trainee another trainee\'s lab record'); }
  expect('a trainee writes their own lab record (B)', (await api('set', tB, { key: `lab:whitfield:${B}`, value: rec(80) })).status, 200);
  expect('a closed trainee writes their lab record before being closed', (await api('set', tZ, { key: `lab:whitfield:${Z}`, value: rec(50) })).status, 200);
  await env.LSH_KV.put('md:access:blocked', JSON.stringify({ ids: { [Z]: { at: Date.now() } } }));
  { const w2 = (await import(pathToFileURL(path.join(ROOT, 'worker.js')).href + '?blocked')).default;   // a fresh Worker: the block list read anew
    const r = await w2.fetch(new Request('http://x/api/storage/list', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + adminTok }, body: JSON.stringify({ prefix: 'lab:whitfield:' }) }), env);
    const keys = (await r.json()).keys || [];
    if (keys.join() !== [`lab:whitfield:${A}`, `lab:whitfield:${B}`].join()) fail(`a trainer's list of this case's lab records: expected Ana's and Ben's only, got ${JSON.stringify(keys)}`);
    const z = await w2.fetch(new Request('http://x/api/storage/set', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tZ }, body: JSON.stringify({ key: `lab:whitfield:${Z}`, value: rec(99) }) }), env);
    if (z.status !== 403) fail(`a closed trainee writes their lab record: expected 403, got ${z.status}`); }

  // ---------- 2. the page, signed in as on the live site ----------
  const port = Number(process.argv[2] || 0);
  let pageChecks = 0;
  if (port) {
    store.clear();
    store.set(`md:trainee:${A}`, JSON.stringify({ id: A, name: 'Ana Cruz', batch: 'B100926', approved: true }));
    store.set(`md:trainee:${B}`, JSON.stringify({ id: B, name: 'Ben Ortiz', batch: 'B100926', approved: true }));
    const server = http.createServer(async (req, res) => {
      const chunks = []; for await (const c of req) chunks.push(c);
      const r = new Request(`http://localhost:${port}${req.url}`, { method: req.method, headers: req.headers, body: ['GET', 'HEAD'].includes(req.method) ? undefined : Buffer.concat(chunks) });
      try { const out = await worker.fetch(r, env, { waitUntil() {} }); res.writeHead(out.status, Object.fromEntries(out.headers)); res.end(Buffer.from(await out.arrayBuffer())); }
      catch (e) { res.writeHead(500); res.end(String(e && e.stack || e)); }
    });
    await new Promise((ok) => server.listen(port, ok));
    const BASE = `http://localhost:${port}`, LAB = BASE + '/practice-lab/';
    const { chromium } = require('playwright');
    const browser = await chromium.launch();
    const errors = [];
    const newCtx = async () => {
      const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 }, acceptDownloads: true });
      // nothing leaves the machine: fonts, CDNs; no AI key here, so the grader answers at once with the Worker's own reply
      await ctx.route(/^https?:\/\/(?!localhost)/, (r) => r.abort());
      return ctx;
    };
    const open = async (ctx, tokens, hash) => {
      const page = await ctx.newPage(); page.on('pageerror', (e) => errors.push(e.message));
      await page.goto(BASE + '/practice-lab/data/case-list.js');
      await page.evaluate((t) => { localStorage.removeItem('lsh_auth_token'); localStorage.removeItem('lsh_admin_token'); Object.entries(t).forEach(([k, v]) => localStorage.setItem(k, v)); }, tokens);
      await page.goto(LAB + '#' + hash); await page.waitForTimeout(1500);
      return page;
    };
    const scoreSoFar = async (page) => ((await page.locator('#app').innerText()).match(/Score so far:\s*([^\n]+)/) || [])[1]?.trim() || '';
    const submitFirst = async (page, leave) => {
      await page.goto(LAB + '#day-1-lab-1'); await page.waitForTimeout(800);
      for (const name of await page.$$eval('#app input[type=checkbox], #app input[type=radio]', (els) => [...new Set(els.map((e) => e.name))])) await page.check(`#app input[name="${name}"] >> nth=0`).catch(() => {});
      await page.evaluate(() => { const t = document.getElementById('aigta'); if (t) { t.value = 'Work note: I read the handoff memo and both emails, planned the day, organized and Bates numbered the file by noon, sent the audit memo by three, flagged the wrong date of loss and the missing itemized bill, and logged the adjuster email for a reply today.'; t.dispatchEvent(new Event('input', { bubbles: true })); } });
      await page.click('#sub');
      await page.waitForFunction(() => /Score so far:\s*\d/.test(document.querySelector('#app').innerText), null, { timeout: 30000 }).catch(() => {});
      const sc = await scoreSoFar(page);
      // the save reaches the Worker 5 s after the last change, or at once when the trainee leaves the page
      if (leave) { await page.goto(BASE + '/practice-lab/data/case-list.js'); await page.waitForTimeout(1000); await page.goto(LAB + '#day-1-lab-1'); await page.waitForTimeout(1500); }
      else await page.waitForTimeout(6000);
      return sc;
    };
    const labRec = (id) => { try { return JSON.parse(store.get(`md:lab:whitfield:${id}`) || 'null'); } catch (e) { return null; } };
    const act2 = await (async () => { const c = await newCtx(); const p = await open(c, { lsh_auth_token: tA }, 'overview'); const id = await p.evaluate(() => MDLAB.DAYS[0].activities[1].id); await c.close(); return id; })();

    // one computer: work saved here before the lab saved per trainee; Ana signs in first, then Ben on the same browser
    const shared = await newCtx();
    let page = await open(shared, {}, 'overview');
    await page.evaluate((id) => localStorage.setItem('lsh-md-practice-v1', JSON.stringify({ rev: 3, days: { 1: { act: { [id]: { score: 77, attempts: 1 } }, aig: {} } }, work: {} })), act2);
    await page.close();
    page = await open(shared, { lsh_auth_token: tA }, 'day-1-lab-2');
    if (await scoreSoFar(page) !== '77%') fail(`work saved in this browser before the update should go to the first trainee who opens the lab (Ana): activity 2 shows "${await scoreSoFar(page)}"`);
    const anaScore = await submitFirst(page);
    if (!/^\d+%$/.test(anaScore)) fail(`Ana submitted Day 1 activity 1 but it shows "${anaScore}"`);
    const ra = labRec(A);
    if (!ra || ra.state?.days?.[1]?.act?.[act2]?.score !== 77 || !Object.keys(ra.state?.days?.[1]?.act || {}).length) fail(`Ana's lab record did not reach the Worker with her work: ${JSON.stringify(ra && ra.summary)}`);
    if (await page.evaluate(() => localStorage.getItem('lsh-md-practice-v1'))) fail('the unkeyed copy of the old work is still in the browser, where the next trainee would inherit it');
    // a trainee can't write another trainee's record from the page
    const forged = await page.evaluate(async (B) => (await fetch('/api/storage/set', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + localStorage.getItem('lsh_auth_token') }, body: JSON.stringify({ key: 'lab:whitfield:' + B, value: '{"rev":99,"summary":{}}' }) })).status, B);
    if (forged !== 403) fail(`Ana wrote Ben's lab record from the page: ${forged}`);
    await page.close();

    page = await open(shared, { lsh_auth_token: tB }, 'day-1-lab-1');
    if (await scoreSoFar(page) !== '—') fail(`Ben, on the computer Ana used, sees her Day 1 activity 1 score: "${await scoreSoFar(page)}"`);
    await page.goto(LAB + '#day-1-lab-2'); await page.waitForTimeout(500);
    if (await scoreSoFar(page) !== '—') fail(`Ben, on the computer Ana used, sees her old activity 2 score: "${await scoreSoFar(page)}"`);
    const benScore = await submitFirst(page, true);
    if (!/^\d+%$/.test(benScore) || !labRec(B)) fail(`Ben submitted an activity and left the page at once: it did not reach the Worker (${benScore})`);
    if (labRec(A)?.state?.days?.[1]?.act?.[act2]?.score !== 77) fail('Ben\'s work changed Ana\'s record');
    await page.close(); await shared.close();

    // Ana on a fresh browser: her work is there
    const fresh = await newCtx();
    page = await open(fresh, { lsh_auth_token: tA }, 'day-1-lab-1');
    if (await scoreSoFar(page) !== anaScore) fail(`Ana on a fresh browser: Day 1 activity 1 shows "${await scoreSoFar(page)}", expected ${anaScore}`);
    await page.goto(LAB + '#day-1-lab-2'); await page.waitForTimeout(500);
    if (await scoreSoFar(page) !== '77%') fail(`Ana on a fresh browser: activity 2 shows "${await scoreSoFar(page)}", expected 77%`);
    await page.close();

    // the trainer: both trainees, every day open, the CSV, a Trainer Review
    const tr = await newCtx();
    page = await open(tr, { lsh_admin_token: adminTok }, 'admin');
    const sheet = await page.locator('#app').innerText();
    if (!/Ana Cruz/.test(sheet) || !/Ben Ortiz/.test(sheet)) fail(`the trainer's 🏅 Scorecards should list Ana Cruz and Ben Ortiz: ${sheet.replace(/\s+/g, ' ').slice(0, 200)}`);
    if (/Trainers see every trainee here/.test(sheet)) fail('a trainer signed in to the course is still told to open the lab "with Editor access"');
    const dl = await Promise.all([page.waitForEvent('download', { timeout: 5000 }).catch(() => null), page.click('#csv', { timeout: 3000 }).catch(() => {})]).then((x) => x[0]);
    if (!dl) fail('⬇ Download .csv gave no file');
    else { const csv = fs.readFileSync(await dl.path(), 'utf8'); if (dl.suggestedFilename() !== 'medsum-demand-scorecards.csv' || !/Ana Cruz/.test(csv) || !/Ben Ortiz/.test(csv)) fail(`the CSV (${dl.suggestedFilename()}) should list both trainees: ${csv.slice(0, 200)}`); }
    await page.goto(LAB + '#day-3-lab'); await page.waitForTimeout(500);
    if (/Locked/.test(await page.locator('#app').innerText())) fail('a trainer is locked out of Day 3');
    await page.goto(LAB + '#admin-t-' + A); await page.waitForTimeout(800);
    try { await page.fill('.trv[data-day="1"] input', '88', { timeout: 3000 }); await page.fill('.trv[data-day="1"] textarea', 'Good chronology.'); await page.click('[data-save="1"]'); await page.waitForTimeout(800); }
    catch (e) { fail(`the trainer can't open Ana's Trainer Review: ${e.message.split('\n')[0]}`); }
    if (!/"score":88/.test(store.get(`md:labrev:whitfield:${A}`) || '')) fail('the trainer\'s Trainer Review was not saved to the Worker');
    await page.close(); await tr.close();
    page = await open(fresh, { lsh_auth_token: tA }, 'scorecards');
    if (!/Trainer review: 88%/.test(await page.locator('#app').innerText())) fail('Ana does not see her trainer\'s review on 🏅 My Scorecard');
    await page.close(); await fresh.close();

    await browser.close(); server.close();
    if (errors.length) fail('page errors: ' + [...new Set(errors)].join(' | '));
    pageChecks = 1;
  }

  if (failures.length) { console.error('Practice Lab per-trainee saving FAILED:\n- ' + failures.join('\n- ')); process.exit(1); }
  console.log('Practice Lab per-trainee saving: a trainee reads and writes only their own lab record and only reads their Trainer Review; a trainer lists them all (a closed trainee left out)' +
    (pageChecks ? '; on one browser two trainees never see each other\'s work, the old unkeyed work goes once to the first trainee, work follows a trainee to a fresh browser, and the trainer sees both, downloads the CSV and saves a review the trainee sees.' : '.'));
})().catch((e) => { console.error(e); process.exit(1); });
