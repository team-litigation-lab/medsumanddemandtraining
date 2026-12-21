// @check browser — Every link and button resolves (as in Case Management Training): every day's slides, every top-bar page and practice tool, and the Practice Lab with each case copy; in-app routes exist, same-site files answer 200, onclick functions exist, no "#" is a dead end
// Every link and button resolves, as in Case Management Training's links.cjs: on every day's slides, every top-bar page
// and the 🧪 Practice Lab (and each trainee's case copy of it):
//   • <a href>: "#/view/id" must be a route the course opens (index.html parseRouteHash: a day, a practice tool or a
//     route view); "#id" an element on the page; a same-site address (/documents/, /js/, /practice-lab/ …) is fetched and
//     must answer 200; an external one must be a well-formed http(s) URL (CI cannot reach Canva, Google or the Portal, so
//     it is not fetched); "#", "" or "javascript:" with nothing to do is a dead end;
//   • a button's or link's onclick: every function it calls (goto, openTool, mdPractice… ) must exist, and a same-site
//     address it opens (window.open('/documents/…')) must be served;
//   • in the Practice Lab, a "#…" link must be one of the lab's own routes (practice-lab/index.html route()).
// Usage: node .github/scripts/links.cjs [baseUrl]   (with .github/scripts/server.mjs running; needs Playwright)
const { chromium } = require('playwright');
const signIn = require('./sign-in.cjs');
const BASE = process.argv[2] || 'http://localhost:8787/';
const failures = []; const fail = (m) => failures.push(m);

// What the page reads off each link and button, then judges. Runs in the page.
function judge(items) {
  const evalG = (0, eval);
  const fnOk = path => { try { return evalG(`typeof ${path}`) === 'function'; } catch (e) { return false; } };
  const defined = root => { try { return evalG(`typeof ${root}`) !== 'undefined'; } catch (e) { return false; } };
  const SKIP = new Set(['if', 'for', 'while', 'switch', 'return', 'function', 'typeof', 'new', 'catch', 'this', 'event', 'Math', 'JSON', 'String', 'Number', 'Object', 'Array', 'Boolean', 'Date', 'parseInt', 'parseFloat', 'isNaN', 'encodeURIComponent', 'decodeURIComponent', 'setTimeout', 'clearTimeout', 'requestAnimationFrame', 'alert', 'confirm', 'prompt', 'await', 'async']);
  const LAB = typeof window.__labRoute === 'function';
  const routeOk = h => {
    if (LAB) return window.__labRoute(h.slice(1));
    const m = String(h).match(/^#\/([a-z]+)(?:\/([^/?#]+))?/i); if (!m) return false; const v = m[1], id = m[2] ? decodeURIComponent(m[2]) : null;
    if (v === 'day') return DAYS.some(d => d.id === parseInt(id, 10)); if (v === 'tool') return PRACTICE_TOOLS.some(t => t.id === id); return routeViews().includes(v);
  };
  const out = { bad: [], fetch: [], ext: 0, routes: 0, calls: 0, items: items.length };
  for (const it of items) {
    const at = `${it.where}: ${it.tag} "${it.label}"`;
    if (it.tag === 'a' && it.href != null) {
      const h = it.href.trim();
      if (h === '' || h === '#' || /^javascript:/i.test(h)) { if (!it.oc && !it.js) out.bad.push(`${at}: href="${h}" is a dead end`); else if (h === '#' && it.oc && !/preventDefault|return false/.test(it.oc)) out.bad.push(`${at}: href="#" jumps to the top of the page (its onclick does not stop it)`); }
      else if (/^#\//.test(h) || (LAB && /^#[a-z]/i.test(h))) { out.routes++; if (!routeOk(h)) out.bad.push(`${at}: the route ${h} does not exist`); }
      else if (/^#/.test(h)) { if (!document.getElementById(h.slice(1))) out.bad.push(`${at}: ${h} is not on the page`); }
      else if (/^(mailto|tel):/i.test(h)) {}
      else { let u = null; try { u = new URL(h, location.href); } catch (e) {}
        if (!u || !/^https?:$/.test(u.protocol)) out.bad.push(`${at}: "${h}" is not a well-formed address`);
        else if (u.origin === location.origin) out.fetch.push({ at, url: u.pathname + u.search });
        else { out.ext++; if (!/\./.test(u.hostname)) out.bad.push(`${at}: "${h}" is not a well-formed address`); } }
    } else if (it.tag === 'a' && !it.oc && !it.js) out.bad.push(`${at}: a link with no href and nothing to do`);
    if (it.oc) {
      const calls = [...it.oc.matchAll(/(^|[^\w$.'"`])([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)\s*\(/g)].map(m => m[2]);
      for (const c of calls) { const root = c.split('.')[0]; if (SKIP.has(root) || /^(this|event|document|window\.event)\b/.test(c)) continue;
        if (c.split('.').length > 1 && ['document', 'window', 'location', 'history', 'navigator', 'console', 'localStorage', 'sessionStorage', 'state'].includes(root)) continue;
        out.calls++;
        if (!defined(root)) out.bad.push(`${at}: its onclick calls ${c}(), and ${root} does not exist`);
        else if (!fnOk(c)) out.bad.push(`${at}: its onclick calls ${c}(), which is not a function`); }
      [...it.oc.matchAll(/['"`]((?:https?:\/\/|\/)[^'"`\s]+)['"`]/g)].forEach(m => { let u = null; try { u = new URL(m[1], location.href); } catch (e) {}
        if (!u) out.bad.push(`${at}: its onclick opens "${m[1]}", not a well-formed address`); else if (u.origin === location.origin) out.fetch.push({ at, url: u.pathname + u.search }); else out.ext++; });
    }
  }
  return out;
}
function collector() {
  window.__items = []; window.__seen = new Set();
  window.__collect = (root, where) => {
    if (!root) return;
    root.querySelectorAll('a, button, [onclick]').forEach(el => {
      const href = el.tagName === 'A' ? el.getAttribute('href') : null, oc = el.getAttribute('onclick') || '';
      const label = (el.textContent || el.getAttribute('aria-label') || el.title || '').trim().replace(/\s+/g, ' ').slice(0, 50);
      const key = `${href}|${oc}|${label}`; if (window.__seen.has(key)) return; window.__seen.add(key);
      // a link wired up in script (el.onclick = …, addEventListener) has something to do even with href="#"
      window.__items.push({ where, tag: el.tagName.toLowerCase(), href, oc, label, js: typeof el.onclick === 'function' && !oc });
    });
  };
}
async function served(page, out) {
  const urls = [...new Set(out.fetch.map(f => f.url))];
  const status = await page.evaluate(async urls => { const s = {}; await Promise.all(urls.map(async u => { try { const r = await fetch(u, { headers: { Range: 'bytes=0-0' } }); s[u] = r.status; } catch (e) { s[u] = 0; } })); return s; }, urls);
  out.fetch.forEach(f => { const s = status[f.url]; if (![200, 206, 304].includes(s)) out.bad.push(`${f.at}: ${f.url} answers ${s}`); });
  return urls.length;
}

(async () => {
  const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 } });
  const page = await ctx.newPage();
  page.on('pageerror', e => fail(`course page error: ${e.message}`));
  await page.goto(BASE, { waitUntil: 'load' }); await page.waitForTimeout(800);
  await signIn(page, 'Link', 'Walker' + String(Date.now()).slice(-5).replace(/\d/g, d => 'abcdefghij'[d]), 'B100926');
  await page.evaluate(() => { window.open = () => null; });
  await page.evaluate(collector);
  // the course: every day's slides (as a trainer sees them: every day open), then every top-bar page
  const c = await page.evaluate(async () => {
    const sleep = ms => new Promise(f => setTimeout(f, ms));
    state.isAdmin = true; state.adminView = 'trainee';
    let slides = 0;
    for (const d of DAYS) {
      goto('day', d.id); state.dayViewMode = 'slides'; state.maxSlideReached = 9999;
      const ss = buildDaySlides(d);
      for (let i = 0; i < ss.length; i++) {
        state.lessonSlide = i; state.slidePage = 0; render(); await sleep(10); slides++;
        __collect(document.getElementById('lessonSlideWrap'), `Day ${d.id} slide ${i + 1} (${ss[i].type})`);
      }
    }
    const views = routeViews();
    for (const v of views) { try { goto(v); } catch (e) {} await sleep(60); __collect(document.querySelector('main') || document.getElementById('app'), `${v} page`); }
    for (const t of PRACTICE_TOOLS) { try { goto('tool', t.id); } catch (e) {} await sleep(40); __collect(document.querySelector('main'), `tool ${t.id}`); }
    goto('dashboard'); await sleep(60); __collect(document.querySelector('.topbar'), 'top bar');
    return { slides, views: views.length, tools: PRACTICE_TOOLS.length };
  });
  const out = await page.evaluate(judge, await page.evaluate(() => window.__items));
  const files = await served(page, out);
  [...new Set(out.bad)].forEach(fail);

  // the Practice Lab and each trainee's case copy: its own routes
  const labs = ['/practice-lab/'].concat(await page.evaluate(() => (window.MD_CASES || []).filter(c => c.path && c.slug !== 'whitfield').map(c => c.path)).catch(() => []));
  let labItems = 0, labFiles = 0;
  for (const L of labs) {
    const lp = await ctx.newPage(); lp.on('pageerror', e => fail(`${L} page error: ${e.message}`));
    await lp.goto(new URL(L.replace(/\/?$/, '/') + '#overview', BASE).href, { waitUntil: 'load' }); await lp.waitForTimeout(500);
    const ok = await lp.evaluate(() => !!(window.MDLAB && window.MDLAB.DAYS) && typeof route === 'function').catch(() => false);
    if (!ok) { fail(`${L}: the Practice Lab did not load`); await lp.close(); continue; }
    // every day open, as a trainee who has finished the week sees it (each activity done, so no day is locked)
    await lp.evaluate(() => { const P = { rev: 0, days: {}, work: {} };
      MDLAB.DAYS.forEach(d => { P.days[d.day] = { act: {}, aig: {} }; d.activities.forEach(a => { P.days[d.day].act[a.id] = { score: 90, attempts: 1, at: new Date().toISOString() }; }); });
      localStorage.setItem('lsh-md-practice-v1', JSON.stringify(P)); });
    await lp.reload({ waitUntil: 'load' }); await lp.waitForTimeout(500);
    await lp.evaluate(() => { window.open = () => null; const D = MDLAB.DAYS;
      window.__labRoute = h => h === 'next' || /^(overview|practice|file|scorecards|admin|admin-control|admin-rank|admin-rubric)$/.test(h) || /^admin-t-.+/.test(h) ||
        (() => { const m = h.match(/^day-(\d)(?:-lab(?:-(\d))?)?$/); if (!m) return false; const d = D.find(x => x.day === +m[1]); return !!d && (!m[2] || +m[2] <= d.activities.length); })(); });
    await lp.evaluate(collector);
    const hashes = await lp.evaluate(() => { const D = MDLAB.DAYS; return ['overview', 'practice', 'file', 'scorecards'].concat(...D.map(d => [`day-${d.day}-lab`].concat(d.activities.map((_, i) => `day-${d.day}-lab-${i + 1}`)))); });
    for (const h of hashes) { await lp.evaluate(h => { location.hash = h; }, h); await lp.waitForTimeout(60); await lp.evaluate(h => __collect(document.body, `${location.pathname}#${h}`), h); }
    const o = await lp.evaluate(judge, await lp.evaluate(() => window.__items));
    labFiles += await served(lp, o); labItems += o.items;
    [...new Set(o.bad)].forEach(fail);
    await lp.close();
  }
  await browser.close();
  if (failures.length) { console.log(`✗ Links and buttons (${failures.length}):\n  ` + [...new Set(failures)].slice(0, 120).join('\n  ')); process.exit(1); }
  console.log(`Links and buttons: ${out.items} on ${c.slides} slides, ${c.views} pages and ${c.tools} practice tools; ${out.routes} in-app routes exist, ${files} same-site files answer 200, ${out.calls} onclick calls name a function that exists, ${out.ext} external links are well-formed, and no "#" is a dead end. Practice Lab: ${labItems} links and buttons on ${labs.length} case cop${labs.length > 1 ? 'ies' : 'y'}, ${labFiles} files served.`);
})().catch(e => { console.log('✗ ' + (e && e.stack || e)); process.exit(1); });
