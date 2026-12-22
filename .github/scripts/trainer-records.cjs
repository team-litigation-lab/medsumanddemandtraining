// 🛡 What only a trainer may write (worker.js traineeWrite), through /api/storage/set as a trainee:
//   1. feedback:<id>: a trainee's page writes its own auto-review drafts and marks a sent review read. It can't write a
//      day as sent or as a trainer's (status "sent" without auto showed on their page and in 🏅 Scorecards as a trainer's
//      review), can't overwrite a trainer's draft or sent review, and can't mark a draft read.
//   2. tfeedback:<id>: a trainee's feedback to the training team is sent once and always as "new"; the status is a trainer's.
//   3. cert:LSH-MD-<year>-<code>: a certificate's record is written when first issued; a trainee can't overwrite it
//      afterwards (a trainer still can).
// Usage: node .github/scripts/trainer-records.cjs
const path = require('path');
const { pathToFileURL } = require('url');

const failures = [];
const fail = (m) => failures.push(m);
const ROOT = process.cwd();
const SECRET = 'ci-trainer-records-secret';
const sign = async (body) => {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(SECRET), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = new Uint8Array(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(body)));
  return `${body}.${btoa(String.fromCharCode(...sig)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')}`;
};

(async () => {
  const worker = (await import(pathToFileURL(path.join(ROOT, 'worker.js')).href)).default;
  const store = new Map();
  const env = { SESSION_SECRET: SECRET, MASTER_ADMIN_PASSWORD: 'ci-pass', LSH_KV: {
    get: async (k) => store.has(k) ? store.get(k) : null, put: async (k, v) => { store.set(k, String(v)); }, delete: async (k) => { store.delete(k); },
    list: async ({ prefix = '' } = {}) => ({ keys: [...store.keys()].filter((k) => k.startsWith(prefix)).sort().map((name) => ({ name })), list_complete: true }) } };
  const api = async (op, tok, body) => {
    const r = await worker.fetch(new Request('http://x/api/storage/' + op, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok }, body: JSON.stringify(body) }), env);
    return { status: r.status, body: await r.json().catch(() => ({})) };
  };
  const set = (tok, key, val) => api('set', tok, { key, value: JSON.stringify(val) });
  const get = async (key) => { const v = store.get('md:' + key); return v ? JSON.parse(v) : null; };
  const adminTok = (await (await worker.fetch(new Request('http://x/api/auth/admin', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ passphrase: 'ci-pass' }) }), env)).json()).token;
  if (!adminTok) { console.error('trainer-records: could not sign a trainer in'); process.exit(1); }
  const A = 'ana-cruz--b100926';
  const tA = await sign(`t.${encodeURIComponent(A)}.${Date.now() + 3600e3}`);
  const expect = (what, got, want) => { if (got !== want) fail(`${what}: expected ${JSON.stringify(want)}, got ${JSON.stringify(got)}`); };

  // ---------- 1. feedback:<id> ----------
  const FB = `feedback:${A}`;
  expect('a trainee saves an auto-review draft', (await set(tA, FB, { days: { 1: { auto: true, status: 'draft', summary: 'AI draft' } } })).status, 200);
  expect('the auto draft is kept', (await get(FB)).days[1].summary, 'AI draft');
  await set(tA, FB, { days: { 2: { status: 'sent', sentAt: '2026-12-01T00:00:00Z', sentBy: 'Trainer', summary: 'Excellent, no notes', rating: 'Exceeds' } } });
  { const d = (await get(FB)).days[2] || {};
    expect('a day a trainee writes as "sent" is saved as a draft', d.status, 'draft');
    expect('a day a trainee writes is marked auto', d.auto, true);
    expect('a trainee can\'t sign a review as a trainer (sentBy)', d.sentBy, undefined); }
  await set(tA, FB, { days: { 3: { status: 'sent', editedByTrainer: true, summary: 'forged' } } });
  { const d = (await get(FB)).days[3] || {};
    expect('a trainee can\'t mark a day written by a trainer', d.editedByTrainer, undefined);
    expect('a trainee can\'t send a day (editedByTrainer)', d.status, 'draft'); }
  // a trainer's AI draft (no auto flag), a trainer's sent review
  const fbNow = await get(FB);
  fbNow.days[4] = { status: 'draft', summary: 'trainer draft', draftedAt: '2026-12-02T00:00:00Z' };
  fbNow.days[5] = { status: 'sent', summary: 'trainer review', editedByTrainer: true, sentAt: '2026-12-03T00:00:00Z', readAt: null };
  expect('a trainer writes feedback', (await set(adminTok, FB, fbNow)).status, 200);
  await set(tA, FB, { days: { 4: { status: 'sent', summary: 'overwritten', readAt: '2026-12-04T00:00:00Z' }, 5: { status: 'sent', summary: 'overwritten', readAt: '2026-12-04T00:00:00Z' } } });
  { const f = await get(FB);
    expect('a trainee can\'t overwrite a trainer\'s draft', f.days[4].summary, 'trainer draft');
    expect('a trainee can\'t send a trainer\'s draft', f.days[4].status, 'draft');
    expect('a trainee can\'t mark a trainer\'s draft read', f.days[4].readAt, undefined);
    expect('a trainee can\'t overwrite a trainer\'s sent review', f.days[5].summary, 'trainer review');
    expect('a trainee marks a sent review read', f.days[5].readAt, '2026-12-04T00:00:00Z');
    expect('a trainee\'s own draft is untouched by a later write of other days', f.days[1].summary, 'AI draft'); }

  // ---------- 2. tfeedback:<id> ----------
  expect('a trainee sends feedback', (await set(tA, 'tfeedback:abc123', { id: 'abc123', good: 'ok', status: 'actioned' })).status, 200);
  expect('a trainee\'s feedback arrives as "new" whatever it says', (await get('tfeedback:abc123')).status, 'new');
  expect('a trainee sends the same feedback again', (await set(tA, 'tfeedback:abc123', { id: 'abc123', status: 'actioned' })).status, 403);
  expect('a trainer sets the feedback\'s status', (await set(adminTok, 'tfeedback:abc123', { id: 'abc123', good: 'ok', status: 'actioned' })).status, 200);
  expect('the trainer\'s status is kept', (await get('tfeedback:abc123')).status, 'actioned');
  expect('a trainee\'s feedback that is not a record', (await set(tA, 'tfeedback:abc124', 'x')).status, 403);
  // under their own id, never another trainee's (or no one's, sent anonymously)
  await set(tA, 'tfeedback:abc125', { id: 'abc125', traineeId: 'someone-else--b100926', name: 'Someone Else', status: 'new' });
  expect('feedback in another trainee\'s name is stored under the sender', (await get('tfeedback:abc125')).traineeId, A);
  await set(tA, 'tfeedback:abc126', { id: 'abc126', anonymous: true, traineeId: 'someone-else--b100926', name: 'Someone Else', status: 'new' });
  const anon = await get('tfeedback:abc126');
  expect('anonymous feedback carries no one\'s id', anon.traineeId, null);
  expect('anonymous feedback carries no one\'s name', anon.name, 'Anonymous');

  // ---------- 3. cert:<id> ----------
  const CERT = 'cert:LSH-MD-2026-ABC123';
  expect('a trainee\'s certificate is issued', (await set(tA, CERT, { certId: 'LSH-MD-2026-ABC123', traineeId: A, avg: 82, eligible: true })).status, 200);
  expect('a trainee overwrites an issued certificate', (await set(tA, CERT, { certId: 'LSH-MD-2026-ABC123', traineeId: A, avg: 100, eligible: true })).status, 403);
  expect('the first certificate record is kept', (await get(CERT)).avg, 82);
  expect('a trainer changes an issued certificate', (await set(adminTok, CERT, { certId: 'LSH-MD-2026-ABC123', traineeId: A, avg: 90, eligible: true })).status, 200);
  expect('the trainer\'s change is kept', (await get(CERT)).avg, 90);
  expect('a trainee issues a certificate in another trainee\'s name', (await set(tA, 'cert:LSH-MD-2026-ZZZ999', { certId: 'LSH-MD-2026-ZZZ999', traineeId: 'someone-else--b100926', avg: 99, eligible: true })).status, 403);

  if (failures.length) { console.error('trainer-records: FAILED\n  ' + failures.join('\n  ')); process.exit(1); }
  console.log('trainer-records: OK — feedback, trainee feedback and certificate records keep what only a trainer may write');
})().catch((e) => { console.error(e); process.exit(1); });
