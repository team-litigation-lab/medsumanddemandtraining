// Skill Builder attempts (index.html useLabAttempt / runRubricEvaluation): an AI review that never happened costs no attempt.
// A trainee has 3 repeat attempts for the whole course. When the AI doesn't answer (a rate limit on the free tier, no
// connection), the attempt the submission spent is given back; when it does answer, the attempt counts as before.
// Usage: node .github/scripts/lab-attempts.cjs [baseUrl]   (needs playwright and the local server, like smoke.cjs)
const { chromium } = require('playwright');
const signIn = require('./sign-in.cjs');
const BASE = process.argv[2] || 'http://localhost:8787/';
const TEXT = 'Hello Harbor Spine records team, please send the complete itemized billing ledger for Dana Whitfield for all dates of service from March through May, with CPT codes and the payments received, under the attached HIPAA authorization.';
(async () => {
    const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
    const page = await browser.newPage({ viewport: { width: 1366, height: 900 } });
    const failures = [];
    page.on('pageerror', e => failures.push(`page error: ${e.message}`));
    let ai = 'down';
    const answer = route => ai === 'down'
        ? route.fulfill({ status: 429, contentType: 'application/json', body: JSON.stringify({ error: { message: 'rate limit (Gemini free tier): busy' } }) })
        : route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ content: [{ type: 'text', text: JSON.stringify({ accuracyScore: 30, presenceScore: 25, riskScore: 15, efficiencyScore: 12, strengths: ['Clear'], blindspots: [], growthSuggestions: [] }) }] }) });
    await page.route('**/api/ai', answer);
    await page.route('**/api/claude', answer);
    await page.goto(BASE, { waitUntil: 'load' });
    await signIn(page, 'Attempt', 'Check' + Math.random().toString(36).replace(/[^a-z]/g, '').slice(0, 6), 'B100926');   // a new trainee each run
    const grade = () => page.evaluate(async (text) => {
        state.isAdmin = false;
        if (state.view !== 'tool') { goto('tool', 'mdIntake1'); await new Promise(r => setTimeout(r, 300)); }
        const ta = document.getElementById('ta_mdIntake1_request');
        if (!ta) return { err: 'the Day 1 records request box is missing' };
        ta.value = text; await mdGrade('mdIntake1:request');
        return { used: labAttemptsUsed(), done: !!(state.completedLabActions || {})['mdIntake1:request'], out: (document.getElementById('ai_mdIntake1_request') || {}).innerText || '' };
    }, TEXT);
    // 1. the AI is down: twice, and neither try costs anything
    for (let i = 1; i <= 2; i++) {
        const r = await grade();
        if (r.err) { failures.push(r.err); break; }
        if (r.used !== 0 || r.done) failures.push(`a review the AI never gave (try ${i}) cost an attempt: ${r.used} repeat attempt(s) used, first try spent: ${r.done}`);
        if (!/limit/i.test(r.out)) failures.push(`the trainee wasn't told why the review didn't run: ${JSON.stringify(r.out.slice(0, 120))}`);
    }
    // 2. the AI answers: the first review is free, the second uses a repeat attempt
    ai = 'up';
    const first = await grade(), second = await grade();
    if (!first.done || first.used !== 0) failures.push(`the first real review should be free and recorded: ${JSON.stringify(first)}`);
    if (second.used !== 1) failures.push(`a second real review should use one repeat attempt: ${second.used} used`);
    await browser.close();
    if (failures.length) { console.log(`Skill Builder attempts test FAILED:\n - ${failures.join('\n - ')}`); process.exit(1); }
    console.log('Skill Builder attempts: an AI review that never happened costs no attempt; a real one counts as before.');
})().catch(e => { console.error(e); process.exit(1); });
