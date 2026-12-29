// 🛡 A trainee can't copy, print or screenshot the course (js/lsh-no-copy.js, wired by js/lsh-no-copy-wire.js); a trainer can.
// Checks:
//   1. The course: signed out there is no watermark; a signed-in trainee gets one carrying their name; copying,
//      right-clicking, selecting and dragging the course text are prevented and a printed page shows none of it; an
//      answer field still takes typing and pasting (and copying inside it); the course's drag-and-drop cards still drag.
//      An admin has no watermark and can copy; signing out takes it away.
//   2. The Practice Lab (a case copy, c/brennan/) with a trainee's course token: watermark with their name, copying the
//      lab text prevented, a work-tool field still takes typing; with a trainer's token: no watermark, copying allowed.
//   3. A case document (documents/) opened by a trainee carries the watermark.
// Usage: node .github/scripts/no-copy.cjs http://localhost:8787/   (the course server: .github/scripts/server.mjs)
const { chromium } = require('playwright');
const signIn = require('./sign-in.cjs');
const BASE = process.argv[2] || 'http://localhost:8787/';
const SECRET = 'ci-only-secret';   // .github/scripts/server.mjs
const uniq = () => Array.from({ length: 6 }, () => 'abcdefghijklmnopqrstuvwxyz'[Math.floor(Math.random() * 26)]).join('');
// a course token made the way the Worker makes one (role, record id, expiry)
const sign = async (body) => {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(SECRET), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = new Uint8Array(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(body)));
  return `${body}.${btoa(String.fromCharCode(...sig)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')}`;
};
// what a trainee can do to a piece of text on the page
const tryText = (el) => {
  const c = new ClipboardEvent('copy', { bubbles: true, cancelable: true }); el.dispatchEvent(c);
  const m = new MouseEvent('contextmenu', { bubbles: true, cancelable: true }); el.dispatchEvent(m);
  return { copyBlocked: c.defaultPrevented, menuBlocked: m.defaultPrevented, unselectable: getComputedStyle(el).userSelect === 'none' };
};

(async () => {
  const failures = []; const fail = (m) => failures.push(m);
  const browser = await chromium.launch();

  // ---------- 1. the course ----------
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  page.on('pageerror', (e) => fail(`course page error: ${e.message}`));
  await page.goto(BASE, { waitUntil: 'load' }); await page.waitForTimeout(800);
  if (await page.evaluate(() => !!document.getElementById('lsh-no-copy-mark'))) fail('the sign-in page (nobody signed in) has the watermark');
  const last = 'Nocopy' + uniq();
  await signIn(page, 'Wren', last, 'B100926');
  await page.waitForTimeout(600);
  const t = await page.evaluate(async (tryTextSrc) => {
    const tryText = eval(tryTextSrc), sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    const res = { isTrainee: !state.isAdmin && !!state.traineeId, view: state.view };
    render(); await sleep(150);
    const mark = document.getElementById('lsh-no-copy-mark');
    res.mark = !!mark && getComputedStyle(mark).pointerEvents === 'none';
    res.markText = mark ? decodeURIComponent(mark.style.backgroundImage) : '';
    const text = [...document.querySelectorAll('#app h1, #app h2, #app h3, #app p')].find((el) => el.offsetParent && el.textContent.trim());
    res.text = !!text; if (text) Object.assign(res, tryText(text));
    const card = document.createElement('div'); card.className = 'match-card'; card.draggable = true; card.textContent = 'card';
    let started = false; card.ondragstart = () => { started = true; };
    document.getElementById('app').appendChild(card);
    const d = new DragEvent('dragstart', { bubbles: true, cancelable: true }); card.dispatchEvent(d);
    res.cardDrags = started && !d.defaultPrevented; card.remove();
    const p = document.createElement('p'); p.textContent = 'lesson'; document.getElementById('app').appendChild(p);
    const d2 = new DragEvent('dragstart', { bubbles: true, cancelable: true }); p.dispatchEvent(d2); res.textDragBlocked = d2.defaultPrevented; p.remove();
    return res;
  }, tryText.toString());
  if (!t.isTrainee) fail(`the test did not end up signed in as a trainee (view ${t.view})`);
  if (!t.mark) fail('a trainee has no watermark over the course');
  else if (!t.markText.includes(last)) fail("the course's watermark doesn't carry the trainee's name");
  if (!t.text) fail('no course text on the page to try copying');
  else {
    if (!t.copyBlocked) fail('a trainee can copy the course text');
    if (!t.menuBlocked) fail('a trainee can right-click the course text');
    if (!t.unselectable) fail('a trainee can select the course text');
  }
  if (!t.cardDrags) fail("the course's own drag-and-drop cards no longer drag for a trainee");
  if (!t.textDragBlocked) fail('a trainee can drag the course text out of the page');
  await page.emulateMedia({ media: 'print' });
  if (await page.evaluate(() => getComputedStyle(document.getElementById('app')).display) !== 'none') fail('a trainee printing the course gets it on paper');
  await page.emulateMedia({ media: 'screen' });
  // 🖨 a trainee's own scorecard (🏅 My Scorecard) prints: its Print button calls lshNoCopy.printOwn (watermark and all);
  // printing anything else stays blank, and is blank again once that print is over
  await page.waitForFunction(() => window.LSHScorecard && /🖨 Print/.test(LSHScorecard.mineHtml()), null, { timeout: 15000 }).catch(() => {});
  await page.emulateMedia({ media: 'print' });
  const own = await page.evaluate(() => {
    const host = document.getElementById('app'), box = document.createElement('div');
    box.innerHTML = window.LSHScorecard ? LSHScorecard.mineHtml() : ''; host.appendChild(box);
    const btn = [...box.querySelectorAll('button')].find((b) => /Print/.test(b.textContent));
    const out = { btn: !!btn }, print0 = window.print;
    window.print = () => { const m = document.getElementById('lsh-no-copy-mark'); out.shown = getComputedStyle(host).display; out.mark = m ? getComputedStyle(m).display : 'none'; };
    if (btn) btn.click();
    window.print = print0; window.dispatchEvent(new Event('afterprint'));
    out.after = getComputedStyle(host).display; box.remove();
    return out;
  });
  await page.emulateMedia({ media: 'screen' });
  if (!own.btn) fail("a trainee's My Scorecard has no 🖨 Print button");
  else {
    if (!own.shown || own.shown === 'none') fail('a trainee printing their own scorecard gets a blank page');
    if (own.mark === 'none') fail("a trainee's printed scorecard has no watermark");
    if (own.after !== 'none') fail('after printing their scorecard, printing the course is no longer blank for a trainee');
  }
  await page.evaluate(() => { const ta = document.createElement('textarea'); ta.id = 'ncAnswer'; ta.style.cssText = 'position:fixed;left:20px;top:120px;width:300px;height:80px;z-index:100000'; document.body.appendChild(ta); });
  await page.focus('#ncAnswer'); await page.keyboard.type('My answer');
  const field = await page.evaluate(() => {
    const ta = document.getElementById('ncAnswer');
    const pe = new ClipboardEvent('paste', { bubbles: true, cancelable: true }); ta.dispatchEvent(pe);
    ta.select(); const ce = new ClipboardEvent('copy', { bubbles: true, cancelable: true }); ta.dispatchEvent(ce);
    const out = { value: ta.value, pasteOk: !pe.defaultPrevented, copyOk: !ce.defaultPrevented, selectable: getComputedStyle(ta).userSelect !== 'none' };
    ta.remove(); return out;
  });
  if (field.value !== 'My answer') fail(`an answer field doesn't take typing (it holds "${field.value}")`);
  if (!field.pasteOk) fail('pasting into an answer field is blocked');
  if (!field.copyOk) fail('copying inside an answer field is blocked');
  if (!field.selectable) fail("an answer field's text can't be selected");
  const a = await page.evaluate(async (tryTextSrc) => {
    const tryText = eval(tryTextSrc), sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    state.isAdmin = true; render(); await sleep(150);
    const text = [...document.querySelectorAll('#app h1, #app h2, #app h3, #app p')].find((el) => el.offsetParent && el.textContent.trim()) || document.body;
    const out = Object.assign({ mark: !!document.getElementById('lsh-no-copy-mark') }, tryText(text));
    state.isAdmin = false; render(); await sleep(150);
    out.back = !!document.getElementById('lsh-no-copy-mark');
    return out;
  }, tryText.toString());
  if (a.mark) fail('an admin has the trainee watermark');
  if (a.copyBlocked) fail("an admin can't copy the course text");
  if (a.menuBlocked) fail("an admin can't right-click the course text");
  if (!a.back) fail('the watermark did not come back for the trainee after the admin left');
  await page.evaluate(async () => { await logout(); }); await page.waitForTimeout(600);
  const out = await page.evaluate(() => ({ view: state.view, mark: !!document.getElementById('lsh-no-copy-mark') }));
  if (out.mark) fail(`the watermark stayed after the trainee signed out (view ${out.view})`);
  await page.close();

  // ---------- 2. the Practice Lab and 3. a case document ----------
  const exp = Date.now() + 3600e3;
  const traineeTok = await sign(`t.${encodeURIComponent('ana-cruz--b100926')}.${exp}`), adminTok = await sign(`a.${encodeURIComponent('trainer')}.${exp}`);
  for (const [who, key, tok] of [['trainee', 'lsh_auth_token', traineeTok], ['trainer', 'lsh_admin_token', adminTok]]) {
    const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 } });
    await ctx.addInitScript(([key, tok, who]) => { try { localStorage.setItem(key, tok); if (who === 'trainee') localStorage.setItem('lsh_trainee-name', JSON.stringify('Ana Cruz')); } catch (e) {} }, [key, tok, who]);
    const lab = await ctx.newPage();
    lab.on('pageerror', (e) => fail(`Practice Lab page error (${who}): ${e.message}`));
    await lab.goto(new URL('/practice-lab/c/brennan/#overview', BASE).href, { waitUntil: 'load' }); await lab.waitForTimeout(1200);
    const r = await lab.evaluate((tryTextSrc) => {
      const tryText = eval(tryTextSrc), mark = document.getElementById('lsh-no-copy-mark');
      const text = [...document.querySelectorAll('#app h1, #app h2, #app h3, #app p')].find((el) => el.offsetParent && el.textContent.trim());
      return Object.assign({ loaded: !!window.MDLAB, mark: mark ? decodeURIComponent(mark.style.backgroundImage) : '', text: !!text }, text ? tryText(text) : {});
    }, tryText.toString());
    if (!r.loaded) fail(`Practice Lab (${who}): the lab did not load`);
    if (!r.text) fail(`Practice Lab (${who}): no lab text to try copying`);
    if (who === 'trainee') {
      if (!r.mark.includes('Ana Cruz')) fail("Practice Lab: a trainee's lab has no watermark with their name");
      if (r.text && !r.copyBlocked) fail('Practice Lab: a trainee can copy the lab text');
      if (r.text && !r.menuBlocked) fail('Practice Lab: a trainee can right-click the lab text');
      // a work-tool field still takes typing
      await lab.evaluate(() => { const i = document.createElement('input'); i.id = 'ncLab'; i.style.cssText = 'position:fixed;left:20px;top:120px;z-index:100000'; document.body.appendChild(i); });
      await lab.focus('#ncLab'); await lab.keyboard.type('$1,250.00');
      if (await lab.evaluate(() => document.getElementById('ncLab').value) !== '$1,250.00') fail("Practice Lab: a field doesn't take typing for a trainee");
      const doc = await ctx.newPage();
      doc.on('pageerror', (e) => fail(`case document page error: ${e.message}`));
      await doc.goto(new URL('/documents/records/DW_10_Riverside_ED_Record_0001-0009.html', BASE).href, { waitUntil: 'load' }); await doc.waitForTimeout(400);
      const dm = await doc.evaluate((tryTextSrc) => { const tryText = eval(tryTextSrc), m = document.getElementById('lsh-no-copy-mark'); return Object.assign({ mark: m ? decodeURIComponent(m.style.backgroundImage) : '' }, tryText(document.querySelector('h1') || document.body)); }, tryText.toString());
      if (!dm.mark.includes('Ana Cruz')) fail("a case document opened by a trainee has no watermark with their name");
      if (!dm.copyBlocked) fail('a trainee can copy a case document');
    } else {
      if (r.mark) fail('Practice Lab: a trainer has the trainee watermark');
      if (r.text && r.copyBlocked) fail("Practice Lab: a trainer can't copy the lab text");
    }
    await ctx.close();
  }

  await browser.close();
  if (failures.length) { console.log(`\n${failures.length} failure(s):`); failures.forEach((f, i) => console.log(`${i + 1}. ${f}`)); process.exit(1); }
  console.log("No copying for trainees: the course, the Practice Lab and the case documents carry the trainee's name as a watermark, their text can't be copied, right-clicked, selected, dragged or printed, answer fields still take typing and pasting, the drag-and-drop cards still drag — and a trainer, or nobody signed in, is unrestricted.");
})().catch((e) => { console.error(e); process.exit(1); });
