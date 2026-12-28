// The AI providers after Claude (worker.js /api/ai and the Case Workspace pre-review; their calls here run without
// ANTHROPIC_API_KEY, so Claude never answers first): with AI_GATEWAY_SECRET set, every AI call goes to the Main Portal's
// shared AI gateway (/api/ai-gateway, module "medsum"), with or without a Gemini key of this Worker's own; without it, the
// course's own GEMINI_API_KEY; with neither, the answer says no AI key is configured. /version names the provider that
// answers, Claude first when its key is set. The gateway, Gemini and the Case Workspace script are faked: no AI service is called.
// Usage: node .github/scripts/ai-gateway.mjs   (from the repository root)
import path from 'path';
import { pathToFileURL } from 'url';

const ROOT = process.cwd();
const WORKER = pathToFileURL(path.join(ROOT, 'worker.js')).href;
let load = 0;
const freshWorker = () => import(`${WORKER}?n=${++load}`);

const failures = [];
const check = (ok, msg) => { if (!ok) failures.push(msg); };

// A fake Portal gateway, a fake Gemini and a fake Case Workspace script; every AI call is recorded.
let calls = [], gatewayText = 'from the gateway';
globalThis.fetch = async (url, init) => {
    const u = String(url);
    if (u.endsWith('/api/ai-gateway')) {
        let body = {}; try { body = JSON.parse(init.body); } catch (e) {}
        calls.push({ to: 'gateway', url: u, key: init.headers['X-Gateway-Key'], module: body.module });
        return new Response(JSON.stringify({ success: true, text: gatewayText, model: 'gateway-model' }), { status: 200, headers: { 'Content-Type': 'application/json' } });
    }
    if (u.startsWith('https://generativelanguage.googleapis.com/')) {
        calls.push({ to: 'gemini', key: init.headers['x-goog-api-key'] });
        return new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: 'from gemini' }] }, finishReason: 'STOP' }] }), { status: 200, headers: { 'Content-Type': 'application/json' } });
    }
    if (u === 'https://workspace.test/exec') {
        return new Response(JSON.stringify({ docs: { audit: { name: 'File Audit', text: 'the trainee\'s work', updated: 'today' } }, items: [] }), { status: 200 });
    }
    throw new Error('unexpected fetch ' + u);
};
// Open mode (no MASTER_ADMIN_PASSWORD), so the AI proxy answers without a session token.
const ASSETS = { fetch: async () => new Response('<script>const APP_BUILD = "test-build";</script>', { headers: { 'Content-Type': 'text/html' } }) };
const ask = (worker, env) => worker.default.fetch(
    new Request('https://md.test/api/ai', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: [{ role: 'user', content: 'hello' }], max_tokens: 200 }) }),
    Object.assign({ ASSETS }, env), { waitUntil() {}, passThroughOnException() {} });
const version = async (worker, env) => (await worker.default.fetch(new Request('https://md.test/version'), Object.assign({ ASSETS }, env), { waitUntil() {} })).text();
const provider = (v) => (v.match(/AI provider:.*/) || [v])[0];
const GATEWAY = { AI_GATEWAY_SECRET: 'gw-test', PORTAL_URL: 'https://portal.test/' };

/* 1. the gateway alone: every AI call goes there (no Gemini key of the course's own is needed) */
{
    const worker = await freshWorker();
    calls = [];
    const res = await ask(worker, GATEWAY);
    const body = await res.json().catch(() => ({}));
    check(res.status === 200, `with only AI_GATEWAY_SECRET set the AI proxy should answer 200 from the gateway, got ${res.status} ${JSON.stringify(body.error || body)}`);
    check(body.content && body.content[0] && body.content[0].text === 'from the gateway', `the answer should be the gateway's text: ${JSON.stringify(body)}`);
    const gw = calls.filter((c) => c.to === 'gateway');
    check(gw.length === 1 && gw[0].url === 'https://portal.test/api/ai-gateway' && gw[0].key === 'gw-test' && gw[0].module === 'medsum', `one call to the Portal's /api/ai-gateway with the gateway key and module "medsum": ${JSON.stringify(calls)}`);
    check(!calls.some((c) => c.to === 'gemini'), `no Gemini call when the gateway is set: ${JSON.stringify(calls)}`);
    const v = provider(await version(worker, GATEWAY));
    check(/gateway/i.test(v) && !/none/i.test(v), `/version should name the shared AI gateway as the provider: ${v}`);
    const vc = provider(await version(worker, Object.assign({ ANTHROPIC_API_KEY: 'sk-test' }, GATEWAY)));
    check(/AI provider: Claude \(.*\), then the Main Portal's shared AI gateway/.test(vc), `with Claude's key too, /version should name Claude first, then the gateway: ${vc}`);
}

/* 2. the gateway and a Gemini key of the course's own: the gateway still answers (one budget for every program) */
{
    const worker = await freshWorker();
    calls = [];
    const res = await ask(worker, Object.assign({ GEMINI_API_KEY: 'k0' }, GATEWAY));
    check(res.status === 200 && calls.length === 1 && calls[0].to === 'gateway', `with the gateway set, the course's own key is not used: ${res.status} ${JSON.stringify(calls)}`);
}

/* 3. no gateway: the course's own GEMINI_API_KEY */
{
    const worker = await freshWorker();
    calls = [];
    const res = await ask(worker, { GEMINI_API_KEY: 'k0' });
    check(res.status === 200 && calls.length >= 1 && calls.every((c) => c.to === 'gemini' && c.key === 'k0'), `GEMINI_API_KEY answers: ${res.status} ${JSON.stringify(calls)}`);
    check(/Google Gemini/.test(provider(await version(worker, { GEMINI_API_KEY: 'k0' }))), '/version names Google Gemini');
}

/* 4. neither: the answer says no AI key is configured, and nothing is called */
{
    const worker = await freshWorker();
    calls = [];
    const res = await ask(worker, {});
    const body = await res.json().catch(() => ({}));
    check(res.status === 500 && /No AI key is configured/i.test(String(body.error || '')) && calls.length === 0, `with no key and no gateway the answer says so: ${res.status} ${JSON.stringify(body)} ${JSON.stringify(calls)}`);
    check(/AI provider: none/.test(await version(worker, {})), '/version says no AI provider');
}

/* 5. the Case Workspace pre-review (/api/workspace/submit, secure mode): the gateway alone runs it; with no AI at all the
      submission is kept and the note says the trainer will review it */
{
    const id = 'ws-trainee--b010126';
    const submit = async (aiEnv) => {
        const worker = await freshWorker();
        const store = new Map([[`md:trainee:${id}`, JSON.stringify({ approved: true, name: 'Ws Trainee', batch: 'B010126' })], [`md:workspace:${id}`, JSON.stringify({ traineeId: id })]]);
        const kv = {
            get: async (k) => (store.has(k) ? store.get(k) : null), put: async (k, v) => { store.set(k, v); }, delete: async (k) => { store.delete(k); },
            list: async (o = {}) => ({ keys: [...store.keys()].filter((k) => k.startsWith(o.prefix || '')).map((name) => ({ name })), list_complete: true })
        };
        const env = Object.assign({ ASSETS, LSH_KV: kv, MASTER_ADMIN_PASSWORD: 'ci-pass', SESSION_SECRET: 'ci-secret', WORKSPACE_URL: 'https://workspace.test/exec', WORKSPACE_SECRET: 'ws-secret' }, aiEnv);
        const post = (p, body, tok) => worker.default.fetch(new Request('https://md.test' + p, { method: 'POST', headers: Object.assign({ 'Content-Type': 'application/json' }, tok ? { Authorization: 'Bearer ' + tok } : {}), body: JSON.stringify(body) }), env, { waitUntil() {}, passThroughOnException() {} });
        const tok = ((await (await post('/api/auth/admin', { passphrase: 'ci-pass' })).json()) || {}).token;
        check(!!tok, 'the trainer signs in for the Case Workspace test');
        const res = await post('/api/workspace/submit', { traineeId: id, day: 1 }, tok);
        return { status: res.status, body: await res.json().catch(() => ({})) };
    };
    calls = []; gatewayText = '{"score": 80, "verdict": "Most files are in place.", "strengths": [], "fixes": [], "checks": []}';
    let r = await submit(GATEWAY);
    check(r.status === 200 && r.body.review && r.body.review.score === 80 && !r.body.note, `with only AI_GATEWAY_SECRET set the Case Workspace pre-review should run: ${r.status} ${JSON.stringify(r.body).slice(0, 300)}`);
    check(calls.length === 1 && calls[0].to === 'gateway' && calls[0].module === 'medsum', `the pre-review goes to the gateway: ${JSON.stringify(calls)}`);
    calls = [];
    r = await submit({});
    check(r.status === 200 && !r.body.review && /No AI key/i.test(String(r.body.note || '')) && calls.length === 0, `with no AI at all the submission is kept and the note says so: ${r.status} ${JSON.stringify(r.body).slice(0, 300)}`);
}

if (failures.length) { console.log('AI provider test FAILED:\n- ' + failures.join('\n- ')); process.exit(1); }
console.log('AI provider test passed (the shared AI gateway alone answers every AI call and the Case Workspace pre-review, the course\'s own GEMINI_API_KEY without it, and /version names the provider).');
