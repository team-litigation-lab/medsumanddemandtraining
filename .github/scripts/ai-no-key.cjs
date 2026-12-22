// 🤖 No AI key on the Worker: an AI action says so at once (index.html callAIText). The Worker's answer, a 500 "No AI key is
// configured on this Worker…", is not something a retry can fix, so the page asks once and shows the reason; it used to ask
// four times over about 20 seconds first. A busy AI service (a 503) is still retried, as before.
// Usage: node .github/scripts/ai-no-key.cjs [baseUrl]   (needs playwright and the local server, like smoke.cjs)
const path = require('path');
const { pathToFileURL } = require('url');
const { chromium } = require('playwright');
const signIn = require('./sign-in.cjs');
const BASE = process.argv[2] || 'http://localhost:8787/';
(async () => {
    const failures = [];
    // the Worker's own answer when it has no AI key (read from worker.js, so the test follows its wording)
    const worker = (await import(pathToFileURL(path.join(process.cwd(), 'worker.js')).href)).default;
    const noKey = await worker.fetch(new Request('http://x/api/ai', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"messages":[]}' }),
        { LSH_KV: { get: async () => null, put: async () => {}, list: async () => ({ keys: [], list_complete: true }) } });
    const noKeyBody = await noKey.text();
    if (noKey.status !== 500 || !/No AI key/.test(noKeyBody)) failures.push(`the Worker with no AI key should answer 500 "No AI key…": ${noKey.status} ${noKeyBody.slice(0, 120)}`);

    const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
    const page = await browser.newPage({ viewport: { width: 1366, height: 900 } });
    page.on('pageerror', e => failures.push(`page error: ${e.message}`));
    let mode = 'nokey', calls = 0;
    const answer = route => { calls++; return mode === 'nokey' ? route.fulfill({ status: noKey.status, contentType: 'application/json', body: noKeyBody })
        : calls === 1 ? route.fulfill({ status: 503, contentType: 'application/json', body: JSON.stringify({ error: { message: 'busy' } }) })
        : route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ content: [{ type: 'text', text: 'Hello.' }] }) }); };
    await page.route('**/api/ai', answer);
    await page.route('**/api/claude', answer);
    await page.goto(BASE, { waitUntil: 'load' });
    await signIn(page, 'Nokey', 'Check' + Math.random().toString(36).replace(/[^a-z]/g, '').slice(0, 6), 'B100926');
    const ask = () => page.evaluate(async () => { const t0 = Date.now(); try { await callAIText('Say hello.', 50, 20000, 'chat'); return { ok: true }; } catch (e) { return { ms: Date.now() - t0, why: friendlyAiError(e) }; } });

    const r = await ask();
    if (r.ok) failures.push('the AI call succeeded with no AI key');
    else {
        if (calls !== 1) failures.push(`with no AI key the page asked the server ${calls} times (expected once)`);
        if (r.ms > 3000) failures.push(`with no AI key the trainee waited ${(r.ms / 1000).toFixed(1)} s for the answer`);
        if (!/No AI key is set on the server/.test(r.why)) failures.push(`the reason shown: ${JSON.stringify(r.why)}`);
    }
    // a busy service is still worth retrying: busy once, then it answers
    mode = 'busy'; calls = 0;
    const b = await ask();
    if (!b.ok || calls !== 2) failures.push(`a busy AI service (503) should be retried and then answer: ${calls} request(s), ${JSON.stringify(b)}`);

    await browser.close();
    if (failures.length) { console.log(`No-AI-key test FAILED:\n - ${failures.join('\n - ')}`); process.exit(1); }
    console.log(`No AI key: one request and the reason at once (${r.ms} ms); a busy service is still retried.`);
})().catch(e => { console.error(e); process.exit(1); });
