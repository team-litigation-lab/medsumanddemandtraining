// 🤖 With ANTHROPIC_API_KEY set, Claude answers every AI request first (worker-claude.js, the same file as Case Management
// Training's), through the Anthropic SDK; a failure falls back to Gemini when GEMINI_API_KEY is set, and with no other AI it says
// why. Without ANTHROPIC_API_KEY nothing changes (Gemini as before). No network: Claude's and Gemini's APIs are stubbed here.
// Usage: node .github/scripts/ai-claude.cjs   (from the repository root, after npm ci)
const path = require('path');
const { pathToFileURL } = require('url');
const failures = []; const fail = (m) => failures.push(m);
(async () => {
  const worker = (await import(pathToFileURL(path.join(process.cwd(), 'worker.js')).href)).default;
  let claudeCalls = [], geminiCalls = 0, claudeMode = 'ok';
  const realFetch = global.fetch;
  global.fetch = async (url, init) => {
    const u = String(url && url.url || url);
    if (/api\.anthropic\.com\/v1\/messages/.test(u)) {
      const body = JSON.parse(init.body); claudeCalls.push({ body, headers: init.headers });
      if (claudeMode === 'down') return new Response(JSON.stringify({ type: 'error', error: { type: 'overloaded_error', message: 'Overloaded' } }), { status: 529, headers: { 'content-type': 'application/json' } });
      return new Response(JSON.stringify({ id: 'msg_1', type: 'message', role: 'assistant', model: body.model, content: [{ type: 'text', text: 'Claude says hi' }], stop_reason: 'end_turn', usage: { input_tokens: 1, output_tokens: 1 } }), { status: 200, headers: { 'content-type': 'application/json' } });
    }
    if (/generativelanguage\.googleapis\.com/.test(u)) { geminiCalls++; return new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: 'Gemini says hi' }] }, finishReason: 'STOP' }] }), { status: 200 }); }
    return realFetch(url, init);
  };
  const makeEnv = (extra) => { const store = new Map(); return Object.assign({ MASTER_ADMIN_PASSWORD: 'ci-pass', SESSION_SECRET: 'ci-secret',
    LSH_KV: { get: async (k) => store.has(k) ? store.get(k) : null, put: async (k, v) => store.set(k, String(v)), delete: async (k) => store.delete(k), list: async ({ prefix = '' } = {}) => ({ keys: [...store.keys()].filter(k => k.startsWith(prefix)).map(name => ({ name })), list_complete: true }) } }, extra); };
  const call = async (env, p, body, headers) => { const res = await worker.fetch(new Request('http://x' + p, { method: 'POST', headers: Object.assign({ 'Content-Type': 'application/json' }, headers || {}), body: JSON.stringify(body || {}) }), env, { waitUntil() {} }); return { status: res.status, body: await res.json().catch(() => null) }; };
  const ask = async (env, feature) => { const a = await call(env, '/api/auth/admin', { passphrase: 'ci-pass' }); if (!a.body || !a.body.token) { fail('the admin password should sign in: ' + JSON.stringify(a)); return {}; }
    return call(env, '/api/ai', { system: 'You grade.', messages: [{ role: 'user', content: 'Grade this.' }], max_tokens: 600, feature }, { Authorization: 'Bearer ' + a.body.token }); };

  // 1. Claude set up: Claude answers, Gemini is never asked
  let r = await ask(makeEnv({ ANTHROPIC_API_KEY: 'sk-test', GEMINI_API_KEY: 'g' }));
  const text = r.body && r.body.content && r.body.content[0] && r.body.content[0].text;
  if (r.status !== 200 || text !== 'Claude says hi' || r.body.provider !== 'anthropic') fail(`with ANTHROPIC_API_KEY, Claude should answer: ${JSON.stringify(r)}`);
  if (geminiCalls) fail('Gemini should not be asked when Claude answered');
  const c = claudeCalls[0];
  if (!c) fail('Claude was never called');
  else {
    if (c.body.model !== 'claude-opus-5-5') fail(`the default model should be CM's (claude-opus-5-5), got ${c.body.model}`);
    if (!c.body.output_config || c.body.output_config.effort !== 'medium') fail(`a grading should run at effort medium: ${JSON.stringify(c.body.output_config)}`);
    if (c.body.max_tokens !== 16000) fail(`a grading gets 16,000 max_tokens, got ${c.body.max_tokens}`);
    if (c.body.fallbacks !== 'default') fail('server-side fallbacks should be on ("default")');
    if (c.body.thinking || c.body.temperature != null) fail('no thinking or sampling setting may be sent');
    if (c.body.system !== 'You grade.') fail('the system prompt should be passed through');
  }
  // a live roleplay line: effort low, 4,000 tokens
  claudeCalls = []; await ask(makeEnv({ ANTHROPIC_API_KEY: 'sk-test' }), 'chat');
  if (!claudeCalls[0] || claudeCalls[0].body.output_config.effort !== 'low' || claudeCalls[0].body.max_tokens !== 4000) fail(`a roleplay line should be effort low with 4,000 max_tokens: ${JSON.stringify(claudeCalls[0] && claudeCalls[0].body)}`);
  // 2. Claude down: Gemini answers
  claudeMode = 'down'; geminiCalls = 0;
  r = await ask(makeEnv({ ANTHROPIC_API_KEY: 'sk-test', GEMINI_API_KEY: 'g' }));
  if (r.status !== 200 || r.body.provider !== 'gemini' || !geminiCalls) fail(`when Claude fails, Gemini should answer: ${JSON.stringify(r)}`);
  // 2b. the key under the name it has on the Worker in Cloudflare, GEMINI_API_KEY11, is the same fallback
  geminiCalls = 0;
  r = await ask(makeEnv({ ANTHROPIC_API_KEY: 'sk-test', GEMINI_API_KEY11: 'g11' }));
  if (r.status !== 200 || r.body.provider !== 'gemini' || !geminiCalls) fail(`GEMINI_API_KEY11 should be the Gemini fallback too: ${JSON.stringify(r)}`);
  // 3. Claude down and nothing else: an error that says why
  r = await ask(makeEnv({ ANTHROPIC_API_KEY: 'sk-test' }));
  if (r.status === 200 || !/Claude didn't answer/.test(JSON.stringify(r.body))) fail(`with only Claude, a failure should say so: ${JSON.stringify(r)}`);
  // 4. Only ANTHROPIC_API_KEY (no Gemini key): the AI routes are open
  claudeMode = 'ok'; r = await ask(makeEnv({ ANTHROPIC_API_KEY: 'sk-test' }));
  if (r.status !== 200) fail(`ANTHROPIC_API_KEY alone should be enough for the AI features: ${JSON.stringify(r)}`);
  // 5. No Claude key: Gemini exactly as before
  claudeCalls = []; geminiCalls = 0; r = await ask(makeEnv({ GEMINI_API_KEY: 'g' }));
  if (r.status !== 200 || r.body.provider !== 'gemini' || claudeCalls.length) fail(`without ANTHROPIC_API_KEY, Gemini should answer as before: ${JSON.stringify(r)}`);
  // 6. No AI at all: the message names both keys
  r = await ask(makeEnv({}));
  if (r.status !== 500 || !/ANTHROPIC_API_KEY/.test(JSON.stringify(r.body))) fail(`with no AI key, the error should name ANTHROPIC_API_KEY: ${JSON.stringify(r)}`);

  if (failures.length) { console.log(`✗ Claude first (${failures.length}):\n  ` + failures.join('\n  ')); process.exit(1); }
  console.log('Claude answers first: with ANTHROPIC_API_KEY every AI request goes to Claude (claude-opus-5-5, effort medium for gradings and low for roleplay lines, server-side fallbacks on); a failure falls back to Gemini (GEMINI_API_KEY or GEMINI_API_KEY11); ANTHROPIC_API_KEY alone opens the AI features; without it, Gemini as before.');
})().catch(e => { console.log('✗ ' + (e && e.stack || e)); process.exit(1); });
