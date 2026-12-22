// 🔢 The Practice Lab's "enter the amount" answers (practice-lab/grading.js num / near, and each case copy's) read the
// number a trainee types the way they'd write it: "$1,250.00", "1250 dollars", "43 days", "45%" are their number, so a
// right number typed with its unit is right; a wrong number, or two numbers ("40 to 43 days"), stays wrong.
// Every num task of every case file is checked with its answer typed several ways, and one cent/day off.
// Usage: node .github/scripts/lab-numbers.cjs
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = process.cwd(), LAB = path.join(ROOT, 'practice-lab');
const failures = [];
const fail = (m) => failures.push(m);
const load = (dir) => {
  const ctx = vm.createContext({});
  for (const f of ['data/case.js', 'data/lab.js', 'grading.js']) vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), ctx, { filename: path.join(dir, f) });
  return { GR: ctx.MD_GRADING, LABD: ctx.MDLAB };
};
const dirs = [LAB, ...fs.readdirSync(path.join(LAB, 'c')).map((c) => path.join(LAB, 'c', c)).filter((d) => fs.existsSync(path.join(d, 'grading.js')))];

// the parser itself
{ const { GR } = load(LAB);
  const same = (typed, want) => { if (typeof GR.num !== 'function') return fail('grading.js no longer gives num()'); const got = GR.num(typed); if (!(got === want || (Number.isNaN(want) && Number.isNaN(got)))) fail(`num(${JSON.stringify(typed)}): expected ${want}, got ${got}`); };
  same('1250', 1250); same('$1,250.00', 1250); same('$ 1,250.00', 1250); same('1,250.00 dollars', 1250); same('1250 USD', 1250); same('USD 1,250', 1250);
  same('12 days', 12); same('45%', 45); same('45 %', 45); same('.5', 0.5); same('-$50', -50); same('$-50', -50); same('3 work days', 3);
  same('12 to 15 days', NaN); same('about 12', NaN); same('12/15', NaN); same('twelve', NaN); same('', NaN); same('1.2.3', NaN);
  if (GR.near('', 0) !== true) fail('a blank amount where the answer is $0.00 (an empty payer column) is no longer right');
  if (GR.money('$1,250.50') !== 125050) fail('money("$1,250.50") is not 125050 cents'); }

let tasks = 0;
for (const dir of dirs) {
  const { GR, LABD } = load(dir);
  const where = path.relative(ROOT, dir) || '.';
  for (const d of LABD.DAYS) for (const a of d.activities || []) for (const t of a.tasks || []) {
    if (t.type !== 'num') continue;
    tasks++;
    const n = t.answer, unit = t.unit || '';
    const fixed = Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const right = unit === '$' ? [String(n), `$${fixed}`, `${fixed} dollars`, `$ ${fixed}`, `${String(n)} USD`]
      : [String(n), `${n} ${unit}`, `${n}${unit === '%' ? '%' : ' ' + unit}`];
    for (const typed of right) if (!GR.near(typed, n)) fail(`${where} ${a.id}: the right answer typed as ${JSON.stringify(typed)} is marked wrong (answer ${n} ${unit})`);
    const off = unit === '$' ? n + 1 : n + 1;
    const wrong = unit === '$' ? [`$${Number(off).toLocaleString('en-US', { minimumFractionDigits: 2 })}`, `${off} dollars`] : [`${off} ${unit}`, `${off}`, `${n - 3} to ${n} ${unit}`];
    for (const typed of wrong) if (GR.near(typed, n)) fail(`${where} ${a.id}: a wrong answer typed as ${JSON.stringify(typed)} is marked right (answer ${n} ${unit})`);
  }
}
if (!tasks) fail('no "enter the amount" tasks found in practice-lab/data/lab.js (did the task shape change?)');

if (failures.length) { console.error('lab-numbers: FAILED\n  ' + failures.slice(0, 40).join('\n  ') + (failures.length > 40 ? `\n  … and ${failures.length - 40} more` : '')); process.exit(1); }
console.log(`lab-numbers: OK — ${tasks} "enter the amount" answers in ${dirs.length} case files are right typed with their unit and wrong one off`);
