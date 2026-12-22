// 🔒 The Practice Lab's answers go only to someone signed in to the course.
//   1. Worker (secure mode): practice-lab/data/lab.js and grading.js, and each case copy's, answer 401 without a course
//      token and 200 with a trainer's or a trainee's; a trainee whose access the Portal closed gets 403. The rest of the
//      lab (its page, styles, the case file) stays a plain file, and with no admin password (open mode) nothing is locked.
//   2. Page: on the training site the lab asks for those two files with the course token. Signed out it shows the
//      "Sign in to open the Practice Lab" card with no page error; signed in it opens as before.
// Usage: node .github/scripts/lab-lock.cjs [http://localhost:8787/]   (part 2 needs the course server; it is skipped without one)
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');

const failures = [];
const fail = (m) => failures.push(m);
const ROOT = process.cwd();

(async () => {
  const worker = (await import(pathToFileURL(path.join(ROOT, 'worker.js')).href)).default;
  const ASSETS = { fetch: async (req) => {
    const p = decodeURIComponent(new URL(req.url).pathname), f = path.join(ROOT, p);
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) return new Response('Not found', { status: 404 });
    return new Response(fs.readFileSync(f), { headers: { 'Content-Type': p.endsWith('.js') ? 'text/javascript' : 'text/plain', 'Cache-Control': 'public, max-age=3600' } });
  } };
  const makeEnv = (extra) => {
    const store = new Map();
    return Object.assign({ ASSETS, SESSION_SECRET: 'ci-secret', LSH_KV: { get: async (k) => store.has(k) ? store.get(k) : null, put: async (k, v) => store.set(k, v), delete: async (k) => store.delete(k), list: async () => ({ keys: [], list_complete: true }) }, __store: store }, extra);
  };
  const get = (env, p, tok) => worker.fetch(new Request('http://x' + p, { headers: tok ? { Authorization: 'Bearer ' + tok } : {} }), env);
  const secure = makeEnv({ MASTER_ADMIN_PASSWORD: 'ci-pass' });

  const admin = await worker.fetch(new Request('http://x/api/auth/admin', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ passphrase: 'ci-pass' }) }), secure);
  const adminTok = (await admin.json()).token;
  if (!adminTok) fail('could not sign a trainer in for the test');
  // a trainee's course token, made the way the Worker makes one (role t, their record id)
  const sign = async (body) => {
    const key = await crypto.subtle.importKey('raw', new TextEncoder().encode('ci-secret'), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
    const sig = new Uint8Array(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(body)));
    return `${body}.${btoa(String.fromCharCode(...sig)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')}`;
  };
  const traineeTok = await sign(`t.${encodeURIComponent('ana-cruz-b100926')}.${Date.now() + 3600e3}`);

  const locked = ['/practice-lab/data/lab.js', '/practice-lab/grading.js', '/practice-lab/c/brennan/data/lab.js', '/practice-lab/c/valdez/grading.js'];
  for (const p of locked) {
    const no = await get(secure, p);
    if (no.status !== 401) fail(`${p} without a course token: expected 401, got ${no.status}`);
    if (/MDLAB|answer/.test(await no.text())) fail(`${p} without a course token gave away its content`);
    const junk = await get(secure, p, 't.x.' + (Date.now() + 3600e3) + '.' + 'x'.repeat(40));
    if (junk.status !== 401) fail(`${p} with a forged token: expected 401, got ${junk.status}`);
    for (const [who, tok] of [['a trainer', adminTok], ['a trainee', traineeTok]]) {
      const ok = await get(secure, p, tok);
      if (ok.status !== 200) { fail(`${p} for ${who}: expected 200, got ${ok.status}`); continue; }
      if (!/no-store/.test(ok.headers.get('Cache-Control') || '')) fail(`${p} for ${who}: should not be cached (Cache-Control ${ok.headers.get('Cache-Control')})`);
      if ((await ok.text()).length < 500) fail(`${p} for ${who}: the file came back empty`);
    }
  }
  // a trainee whose access the Portal closed
  { // the Portal closed this trainee's access (a separate Worker so its cached block list is read fresh)
    const env2 = makeEnv({ MASTER_ADMIN_PASSWORD: 'ci-pass' });
    await env2.LSH_KV.put('md:access:blocked', JSON.stringify({ ids: { 'ana-cruz-b100926': { at: Date.now() } } }));
    const w2 = (await import(pathToFileURL(path.join(ROOT, 'worker.js')).href + '?blocked')).default;
    const r = await w2.fetch(new Request('http://x/practice-lab/data/lab.js', { headers: { Authorization: 'Bearer ' + traineeTok } }), env2);
    if (r.status !== 403) fail(`a trainee whose access was closed: expected 403, got ${r.status}`);
  }
  for (const p of ['/practice-lab/index.html', '/practice-lab/lsh.css', '/practice-lab/data/case.js', '/practice-lab/data/case-list.js']) {
    const r = await get(secure, p);
    if (r.status !== 200) fail(`${p} should stay a plain file (200 without sign-in), got ${r.status}`);
  }
  const open = makeEnv({});
  for (const p of locked.slice(0, 2)) { const r = await get(open, p); if (r.status !== 200) fail(`open mode (no admin password): ${p} should load without sign-in, got ${r.status}`); }

  // 2. the page, against the course server, with the Worker's rule played by the browser's router
  const base = process.argv[2];
  if (base) {
    const { chromium } = require('playwright');
    const browser = await chromium.launch();
    for (const signedIn of [false, true]) {
      const page = await browser.newPage({ viewport: { width: 1366, height: 768 } });
      const errors = []; page.on('pageerror', (e) => errors.push(e.message));
      await page.route(/\/practice-lab\/(c\/[a-z0-9-]+\/)?(data\/lab\.js|grading\.js)(\?|$)/, (route) => {
        const auth = route.request().headers().authorization || '';
        return auth.startsWith('Bearer t.') ? route.continue() : route.fulfill({ status: 401, contentType: 'text/plain', body: 'Sign in to the course to open the Practice Lab.' });
      });
      if (signedIn) await page.addInitScript((t) => { try { localStorage.setItem('lsh_auth_token', t); } catch (e) {} }, traineeTok);
      await page.goto(new URL('/practice-lab/#overview', base).href);
      await page.waitForTimeout(1200);
      const text = await page.evaluate(() => document.body.innerText);
      if (signedIn) {
        if (/Sign in to open the Practice Lab/.test(text)) fail('signed in: the lab still showed the sign-in card');
        if (!(await page.evaluate(() => !!(window.MDLAB && window.MD_GRADING)))) fail('signed in: the lab\'s activities and grader did not load');
        if (!/Day 1/.test(text)) fail('signed in: the lab did not render its days');
      } else {
        if (!/Sign in to open the Practice Lab/.test(text)) fail(`signed out: expected the sign-in card, the page shows: ${text.slice(0, 160)}`);
        if (await page.evaluate(() => !!window.MDLAB)) fail('signed out: the activities (and their answers) were loaded anyway');
        if (!(await page.$('a[href="/"]'))) fail('signed out: the card should link back to the course');
      }
      if (errors.length) fail(`${signedIn ? 'signed in' : 'signed out'}: page errors: ${errors.join(' | ')}`);
      await page.close();
    }
    await browser.close();
  }

  if (failures.length) { console.error('Practice Lab lock test FAILED:\n- ' + failures.join('\n- ')); process.exit(1); }
  console.log(`Practice Lab lock: the answers (${locked.length} files checked) need a course sign-in; the rest of the lab stays a plain file${base ? '; the page shows a sign-in card signed out and opens signed in' : ''}.`);
})().catch((e) => { console.error(e); process.exit(1); });
