// 🗂 Several case files for the Med Sum & Demand Practice Lab, so each trainee works their own.
//
// The Whitfield file (practice-lab/index.html, data/case.js, data/lab.js, grading.js) is the template. Each other case is
// written out from it with its own client, people, places, providers, insurer and payers, its dates moved by whole weeks
// (so every weekday, gap and day count still holds) and every dollar amount scaled by one factor (so every total,
// itemization, lien and answer still ties out to the cent). The structure of the file stays the same (the same
// records, the same catches); only the facts change. Output: practice-lab/c/<slug>/ (a full copy of the Practice Lab
// for that case) and practice-lab/data/case-list.js (the list the course reads to assign a case to a trainee).
//
// Usage: node .github/scripts/md-cases.mjs           write the cases
//        node .github/scripts/md-cases.mjs --check   fail if the written cases are out of date, or a case still
//                                                    carries a Whitfield fact (CI)
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd(), LAB = path.join(ROOT, 'practice-lab');
const CHECK = process.argv.includes('--check');

// The Whitfield file's facts, and each case's own. Firm staff (Attorney Bennett, Marcus Webb, the Team Lead) are the
// same on every file. Clinicians keep the template's gender, so every pronoun still fits.
const BASE = {
  slug: 'whitfield', caseworx: 'MC-77', shift: 0, factor: 1,
  first: 'Dana', last: 'Whitfield', phone: '(555) 284-0193', street: '418 Larkspur Lane', streetName: 'Larkspur Lane',
  city: 'Lakeside', policeNo: 'LPD-26-031477', policeAbbr: 'LPD',
  insured: 'Grant Mercer', carClient: '2019 Honda CR-V', carClientShort: 'Honda CR-V', carInsured: '2021 Ford F-150',
  insurer: 'Keystone Mutual Insurance Co.', insurerShort: 'Keystone Mutual', insurerWord: 'Keystone', claim: 'KM-26-0418823',
  adjFirst: 'Tom', adjLast: 'Reyes', adjPhone: '(555) 410-7720',
  pip: 'Summit Ridge', pipClaim: 'PIP-7781-26',
  health: 'BlueHarbor Health', healthWord: 'BlueHarbor',
  hospital: 'Riverside Medical Center', hospitalWord: 'Riverside', hospitalAbbr: 'RMC', edDocs: 'Riverside Emergency Physicians', edAbbr: 'REP',
  chiro: 'Harbor Spine & Chiropractic', chiroShort: 'Harbor Spine', chiroAbbr: 'HSC', chiroDoc: 'Lena Ortiz', chiroDocLast: 'Ortiz',
  imaging: 'Clearview Imaging', imagingWord: 'Clearview',
  ortho: 'Summit Orthopedic Associates', orthoShort: 'Summit Orthopedic', orthoAbbr: 'SOA', orthoDoc: 'Anil Patel', orthoDocLast: 'Patel',
  pain: 'Bayside Pain Management', painWord: 'Bayside', painBilling: 'Kim', painPhone: '(555) 309-4412', painAcct: '44-1907',
  pcp: 'Northgate Family Practice', pcpWord: 'Northgate', pharmacy: 'Corner Pharmacy',
  streetA: 'Oak St', streetB: '5th Ave'
};
const CASES = [
  BASE,
  { slug: 'castellanos', caseworx: 'MC-78', shift: 14, factor: 1.1,
    first: 'Nora', last: 'Castellanos', phone: '(555) 731-0448', street: '2207 Willowbrook Drive', streetName: 'Willowbrook Drive',
    city: 'Fairhaven', policeNo: 'FPD-26-044812', policeAbbr: 'FPD',
    insured: 'Derek Hollis', carClient: '2018 Toyota RAV4', carClientShort: 'Toyota RAV4', carInsured: '2020 Chevrolet Silverado',
    insurer: 'Pinecrest Mutual Insurance Co.', insurerShort: 'Pinecrest Mutual', insurerWord: 'Pinecrest', claim: 'PM-26-0527741',
    adjFirst: 'Paul', adjLast: 'Kemper', adjPhone: '(555) 410-8834',
    pip: 'Granite Ridge', pipClaim: 'PIP-6624-26',
    health: 'Northwind Health', healthWord: 'Northwind',
    hospital: 'Fairhaven General Hospital', hospitalWord: 'Fairhaven General', hospitalAbbr: 'FGH', edDocs: 'Fairhaven Emergency Physicians', edAbbr: 'FEP',
    chiro: 'Cornerstone Spine & Chiropractic', chiroShort: 'Cornerstone Spine', chiroAbbr: 'CSC', chiroDoc: 'Maya Brandt', chiroDocLast: 'Brandt',
    imaging: 'Brightline Imaging', imagingWord: 'Brightline',
    ortho: 'Westridge Orthopedic Associates', orthoShort: 'Westridge Orthopedic', orthoAbbr: 'WOA', orthoDoc: 'Samuel Okafor', orthoDocLast: 'Okafor',
    pain: 'Seacliff Pain Management', painWord: 'Seacliff', painBilling: 'Rosa', painPhone: '(555) 309-5521', painAcct: '38-2264',
    pcp: 'Elmwood Family Practice', pcpWord: 'Elmwood', pharmacy: 'Main Street Pharmacy',
    streetA: 'Cedar St', streetB: '3rd Ave' },
  { slug: 'brennan', caseworx: 'MC-79', shift: 28, factor: 0.9,
    first: 'Leah', last: 'Brennan', phone: '(555) 642-1180', street: '77 Thistle Court', streetName: 'Thistle Court',
    city: 'Millbrook', policeNo: 'MPD-26-052230', policeAbbr: 'MPD',
    insured: 'Kevin Strand', carClient: '2017 Subaru Outback', carClientShort: 'Subaru Outback', carInsured: '2022 Ram 1500',
    insurer: 'Ironwood Casualty Insurance Co.', insurerShort: 'Ironwood Casualty', insurerWord: 'Ironwood', claim: 'IC-26-0391156',
    adjFirst: 'Paul', adjLast: 'Danvers', adjPhone: '(555) 410-6612',
    pip: 'Fairway Mutual', pipClaim: 'PIP-5530-26',
    health: 'Crestline Health', healthWord: 'Crestline',
    hospital: 'Millbrook Regional Medical Center', hospitalWord: 'Millbrook Regional', hospitalAbbr: 'MRMC', edDocs: 'Millbrook Emergency Physicians', edAbbr: 'MEP',
    chiro: 'Alder Spine & Chiropractic', chiroShort: 'Alder Spine', chiroAbbr: 'ASC', chiroDoc: 'Priya Raman', chiroDocLast: 'Raman',
    imaging: 'Northstar Imaging', imagingWord: 'Northstar',
    ortho: 'Ridgeview Orthopedic Associates', orthoShort: 'Ridgeview Orthopedic', orthoAbbr: 'ROA', orthoDoc: 'Daniel Marsh', orthoDocLast: 'Marsh',
    pain: 'Tidewater Pain Management', painWord: 'Tidewater', painBilling: 'Joy', painPhone: '(555) 309-7730', painAcct: '51-0386',
    pcp: 'Oakridge Family Practice', pcpWord: 'Oakridge', pharmacy: 'Village Pharmacy',
    streetA: 'Maple Ave', streetB: '9th St' },
  { slug: 'rhodes', caseworx: 'MC-80', shift: -14, factor: 1.2,
    first: 'Tamika', last: 'Rhodes', phone: '(555) 518-2276', street: '15 Juniper Way', streetName: 'Juniper Way',
    city: 'Glenwood', policeNo: 'GPD-26-029915', policeAbbr: 'GPD',
    insured: 'Brian Lindqvist', carClient: '2020 Hyundai Tucson', carClientShort: 'Hyundai Tucson', carInsured: '2019 GMC Sierra',
    insurer: 'Meridian Shield Insurance Co.', insurerShort: 'Meridian Shield', insurerWord: 'Meridian', claim: 'MS-26-0288409',
    adjFirst: 'Gary', adjLast: 'Holt', adjPhone: '(555) 410-5097',
    pip: 'Bluestem', pipClaim: 'PIP-4417-26',
    health: 'Cedarpoint Health', healthWord: 'Cedarpoint',
    hospital: 'Glenwood Memorial Hospital', hospitalWord: 'Glenwood Memorial', hospitalAbbr: 'GMH', edDocs: 'Glenwood Emergency Physicians', edAbbr: 'GEP',
    chiro: 'Pathway Spine & Chiropractic', chiroShort: 'Pathway Spine', chiroAbbr: 'PSC', chiroDoc: 'Hannah Cole', chiroDocLast: 'Cole',
    imaging: 'Vista Imaging', imagingWord: 'Vista',
    ortho: 'Crescent Orthopedic Associates', orthoShort: 'Crescent Orthopedic', orthoAbbr: 'COA', orthoDoc: 'Rajiv Menon', orthoDocLast: 'Menon',
    pain: 'Stonebridge Pain Management', painWord: 'Stonebridge', painBilling: 'Ana', painPhone: '(555) 309-2648', painAcct: '27-5513',
    pcp: 'Birchwood Family Practice', pcpWord: 'Birchwood', pharmacy: 'Hilltop Pharmacy',
    streetA: 'Pine St', streetB: '2nd Ave' },
  { slug: 'valdez', caseworx: 'MC-81', shift: 42, factor: 1.3,
    first: 'Erin', last: 'Valdez', phone: '(555) 863-4402', street: '903 Heron Bay Road', streetName: 'Heron Bay Road',
    city: 'Brookfield', policeNo: 'BPD-26-061905', policeAbbr: 'BPD',
    insured: 'Travis Penn', carClient: '2021 Mazda CX-5', carClientShort: 'Mazda CX-5', carInsured: '2018 Toyota Tundra',
    insurer: 'Copperline Mutual Insurance Co.', insurerShort: 'Copperline Mutual', insurerWord: 'Copperline', claim: 'CL-26-0610374',
    adjFirst: 'Victor', adjLast: 'Lam', adjPhone: '(555) 410-3381',
    pip: 'Hartwell', pipClaim: 'PIP-8206-26',
    health: 'Sunpath Health', healthWord: 'Sunpath',
    hospital: 'Brookfield Community Hospital', hospitalWord: 'Brookfield Community', hospitalAbbr: 'BCH', edDocs: 'Brookfield Emergency Physicians', edAbbr: 'BEP',
    chiro: 'Willow Creek Spine & Chiropractic', chiroShort: 'Willow Creek Spine', chiroAbbr: 'WCS', chiroDoc: 'Julia Fenwick', chiroDocLast: 'Fenwick',
    imaging: 'Horizon Imaging', imagingWord: 'Horizon',
    ortho: 'Granite Peak Orthopedic Associates', orthoShort: 'Granite Peak Orthopedic', orthoAbbr: 'GPO', orthoDoc: 'David Chen', orthoDocLast: 'Chen',
    pain: 'Meadowlark Pain Management', painWord: 'Meadowlark', painBilling: 'Lynn', painPhone: '(555) 309-8814', painAcct: '62-7048',
    pcp: 'Ashford Family Practice', pcpWord: 'Ashford', pharmacy: 'Neighborhood Pharmacy',
    streetA: 'Elm St', streetB: '7th Ave' },
  { slug: 'holloway', caseworx: 'MC-82', shift: -7, factor: 0.8,
    first: 'Grace', last: 'Holloway', phone: '(555) 207-9915', street: '48 Aspen Hollow', streetName: 'Aspen Hollow',
    city: 'Ridgefield', policeNo: 'RPD-26-038821', policeAbbr: 'RPD',
    insured: 'Martin Kessler', carClient: '2016 Honda Civic', carClientShort: 'Honda Civic', carInsured: '2020 Jeep Grand Cherokee',
    insurer: 'Silverlake General Insurance Co.', insurerShort: 'Silverlake General', insurerWord: 'Silverlake', claim: 'SG-26-0472290',
    adjFirst: 'Neil', adjLast: 'Barrow', adjPhone: '(555) 410-2256',
    pip: 'Redwood Valley', pipClaim: 'PIP-3398-26',
    health: 'Bridgeway Health', healthWord: 'Bridgeway',
    hospital: 'Ridgefield Medical Center', hospitalWord: 'Ridgefield Medical', hospitalAbbr: 'RFMC', edDocs: 'Ridgefield Emergency Physicians', edAbbr: 'RFEP',
    chiro: 'Foothill Spine & Chiropractic', chiroShort: 'Foothill Spine', chiroAbbr: 'FSC', chiroDoc: 'Carla Mendes', chiroDocLast: 'Mendes',
    imaging: 'Westlake Imaging', imagingWord: 'Westlake',
    ortho: 'Valley Orthopedic Associates', orthoShort: 'Valley Orthopedic', orthoAbbr: 'VOA', orthoDoc: 'Arjun Shah', orthoDocLast: 'Shah',
    pain: 'Harmony Pain Management', painWord: 'Harmony', painBilling: 'Beth', painPhone: '(555) 309-1172', painAcct: '19-6620',
    pcp: 'Parkside Family Practice', pcpWord: 'Parkside', pharmacy: 'Plaza Pharmacy',
    streetA: 'Walnut St', streetB: '4th Ave' }
];

/* ---------- names: every spelling of every fact, longest first, swapped through placeholders so nothing is swapped twice ---------- */
const up = (s) => s.toUpperCase(), low = (s) => s.toLowerCase();
function pairs(v){
  const b = BASE, P = [];
  const add = (from, to, forms = 'cul') => {
    if(forms.includes('c')) P.push([from, to]);
    if(forms.includes('u')) P.push([up(from), up(to)]);
    if(forms.includes('l')) P.push([low(from), low(to)]);
  };
  add(`${b.first} ${b.last}`, `${v.first} ${v.last}`);
  add(`${b.last} v. ${b.insured.split(' ')[1]}`, `${v.last} v. ${v.insured.split(' ')[1]}`);
  add(`Ms. ${b.last}`, `Ms. ${v.last}`);
  add(b.last, v.last); add(b.first, v.first);
  add(b.insured, v.insured); add(b.insured.split(' ')[1], v.insured.split(' ')[1]); add(b.insured.split(' ')[0], v.insured.split(' ')[0], 'c');
  add(b.street, v.street); add(b.streetName, v.streetName);
  add(`${b.city} Unified School District`, `${v.city} Unified School District`); add(`${b.city} USD`, `${v.city} USD`, 'c');
  add(`${b.city} Unified`, `${v.city} Unified`, 'c');
  add(`${b.city} Police`, `${v.city} Police`); add(`${b.city} PD`, `${v.city} PD`, 'c');
  add(b.policeNo, v.policeNo, 'cl');
  add(b.carClient, v.carClient, 'c'); add(b.carClientShort, v.carClientShort, 'c'); add(b.carInsured, v.carInsured, 'c');
  add(b.carInsured.replace(/^\d+ /, ''), v.carInsured.replace(/^\d+ /, ''), 'c');
  add(b.insurer, v.insurer); add(b.insurerShort, v.insurerShort); add(b.insurerWord, v.insurerWord);
  add(b.claim, v.claim, 'cl');
  add(`${b.adjFirst} ${b.adjLast}`, `${v.adjFirst} ${v.adjLast}`); add(b.adjLast, v.adjLast);
  add(b.pipClaim, v.pipClaim, 'c');
  add(`${b.pip} PIP`, `${v.pip} PIP`); add(`${b.pip} Insurance`, `${v.pip} Insurance`); add(b.pip, v.pip); add(b.pip.replace(/ /g, ''), v.pip.replace(/ /g, ''), 'c');
  add(b.health, v.health); add(b.healthWord, v.healthWord);
  add(`${b.hospital} ED`, `${v.hospital} ED`); add(b.hospital, v.hospital); add(b.edDocs, v.edDocs);
  add(b.chiro, v.chiro); add(b.chiroShort, v.chiroShort);
  add(`Dr. ${b.chiroDoc}`, `Dr. ${v.chiroDoc}`); add(b.chiroDoc, v.chiroDoc); add(`Dr. ${b.chiroDocLast}`, `Dr. ${v.chiroDocLast}`);
  add(b.imaging, v.imaging); add(b.imagingWord, v.imagingWord);
  add(b.ortho, v.ortho); add(b.orthoShort, v.orthoShort);
  add(`Dr. ${b.orthoDoc}`, `Dr. ${v.orthoDoc}`); add(b.orthoDoc, v.orthoDoc); add(`Dr. ${b.orthoDocLast}`, `Dr. ${v.orthoDocLast}`); add(b.orthoDocLast, v.orthoDocLast);
  add(b.pain, v.pain); add(b.painWord, v.painWord);
  add(`${b.painBilling}, Billing`, `${v.painBilling}, Billing`, 'c');
  add(b.pcp, v.pcp); add(b.pcpWord, v.pcpWord);
  add(b.pharmacy, v.pharmacy);
  add(`${b.streetA} & ${b.streetB}`, `${v.streetA} & ${v.streetB}`, 'c'); add(b.streetA, v.streetA, 'c'); add(b.streetB, v.streetB, 'c');
  // last, the single words that stand for a whole name: Riverside (the hospital), Summit (the orthopedic group), the city
  add(b.hospitalWord, v.hospitalWord, 'cu'); add('Summit', v.orthoShort.replace(/ Orthopedic$/, ''), 'c'); add(b.city, v.city, 'cu');
  add(b.phone, v.phone, 'c'); add(b.adjPhone, v.adjPhone, 'c'); add(b.painPhone, v.painPhone, 'c'); add(b.painAcct, v.painAcct, 'c');
  // short forms on the ledgers and file names
  [[b.hospitalAbbr, v.hospitalAbbr], [b.edAbbr, v.edAbbr], [b.chiroAbbr, v.chiroAbbr], [b.orthoAbbr, v.orthoAbbr], [b.policeAbbr, v.policeAbbr], [b.claim.slice(0, 2), v.claim.slice(0, 2)]]
    .forEach(([f, t]) => P.push([f, t]));
  // the health plan's e-mail domain, and the case-file keys the page uses (people and folders keep the same keys)
  return P.filter(([f, t]) => f !== t).sort((a, z) => z[0].length - a[0].length);
}
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function swapNames(text, v){
  const P = pairs(v), slots = [];
  let out = text;
  P.forEach(([f, t], i) => {
    const re = new RegExp(`(?<!(?<!\\\\)[A-Za-z0-9])${esc(f)}(?![A-Za-z])`, 'g');
    out = out.replace(re, () => { slots.push(t); return `\u0000${slots.length - 1}\u0000`; });
  });
  return out.replace(/\u0000(\d+)\u0000/g, (_, i) => slots[+i]);
}

/* ---------- dates: everything from 2026 on moves by whole weeks (the 2025 prior injury and the DOB stay put) ---------- */
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const two = (n) => String(n).padStart(2, '0');
function moved(y, m, d, days){ const t = new Date(Date.UTC(y, m - 1, d + days)); return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() }; }
function shiftDates(text, days){
  if(!days) return text;
  const M = MONTHS.join('|'), slots = [], put = (s) => { slots.push(s); return `\u0001${slots.length - 1}\u0001`; };
  let out = text;
  // ISO 2026-10-05
  out = out.replace(/\b(20(2[6-9]|3\d))-(\d{2})-(\d{2})\b/g, (all, y, _y, m, d) => { const r = moved(+y, +m, +d, days); return put(`${r.y}-${two(r.m)}-${two(r.d)}`); });
  // 10/05/2026 (and a range's start 03/17–05/14/2026: the start is year-less, below)
  out = out.replace(/\b(0[1-9]|1[0-2])\/([0-3]\d)\/(20(2[6-9]|3\d))\b/g, (all, m, d, y) => { const r = moved(+y, +m, +d, days); return put(`${two(r.m)}/${two(r.d)}/${r.y}`); });
  // year-less 05/14: this file's January and February dates are the 2025 prior injury, so they stay
  out = out.replace(/(?<![\d/])(0[1-9]|1[0-2])\/([0-3]\d)(?![\d/])/g, (all, m, d) => { if(+m <= 2) return all; const r = moved(2026, +m, +d, days); return put(`${two(r.m)}/${two(r.d)}`); });
  // March 14, 2026 · march 15 · April 2 (the grader's patterns are lower case)
  out = out.replace(new RegExp(`\\b(${M})( )(\\d{1,2})\\b(, (20(2[6-9])))?`, 'gi'), (all, mon, sp, d, _c, y) => {
    const mi = MONTHS.findIndex((x) => x.toLowerCase() === mon.toLowerCase()); if(mi < 2 && !y) return all;
    const r = moved(y ? +y : 2026, mi + 1, +d, days), name = mon === mon.toLowerCase() ? MONTHS[r.m - 1].toLowerCase() : MONTHS[r.m - 1];
    return put(`${name} ${r.d}${y ? `, ${r.y}` : ''}`);
  });
  return out.replace(/\u0001(\d+)\u0001/g, (_, i) => slots[+i]);
}
// the month names written out from this file's own dates: the injury month and the months of the treatment gap
function monthWords(text, days){
  if(!days) return text;
  const mon = (m, d) => MONTHS[moved(2026, m, d, days).m - 1];
  const g1 = mon(5, 14), g2 = mon(6, 26), gap = g1 === g2 ? g1 : `${g1}–${g2}`;
  return text.replace(/May–June gap/g, `${gap} gap`).replace(/haven't run since March/g, `haven't run since ${mon(3, 14)}`);
}

/* ---------- money: every amount times the case's factor (one decimal place, so every cent stays exact and every sum still ties out) ---------- */
const cents = (s) => Math.round(parseFloat(String(s).replace(/,/g, '')) * 100);
const fmt = (c, withCents) => { const n = (c / 100).toFixed(2), [i, f] = n.split('.'); const g = i.replace(/\B(?=(\d{3})+(?!\d))/g, ','); return withCents ? `${g}.${f}` : g; };
function scaleMoney(text, f, file){
  if(f === 1) return text;
  const sc = (c) => Math.round(c * f);
  let out = text;
  // $1,234.56 · $85,000 · -$2,300.00 · $240
  out = out.replace(/\$(\d{1,3}(?:,\d{3})+|\d+)(\.\d{2})?(?!\d|,\d)/g, (all, n, dec) => '$' + fmt(sc(cents(n + (dec || ''))), !!dec));
  if(file === 'case.js'){
    // the itemization, its totals and the liens, as numbers
    out = out.replace(/\b(billed|adj|bh|pip|client|bal|all): (\d+(?:\.\d+)?)/g, (all, k, n) => `${k}: ${+(sc(cents(n)) / 100).toFixed(2)}`);
    out = out.replace(/(\["\w+", "[^"]+", )(\d+(?:\.\d+)?)\]/g, (all, h, n) => `${h}${+(sc(cents(n)) / 100).toFixed(2)}]`);
  }
  if(file === 'lab.js') out = out.replace(/answer: (\d+(?:\.\d+)?), unit: "\$"/g, (all, n) => `answer: ${+(sc(cents(n)) / 100).toFixed(2)}, unit: "$"`);
  if(file === 'index.html') out = out.replace(/usd\((\d+(?:\.\d+)?)\)/g, (all, n) => `usd(${(sc(cents(n)) / 100).toFixed(2)})`);
  if(file === 'grading.js'){
    // the demand's auto-checks look for the amounts by pattern: 19,?516\\.40 · 7,?800 · "85,000"
    out = out.replace(/(\d{1,3}),\?(\d{3})(\\\\\.(\d{2}))?/g, (all, a, b, _d, dec) => { const s = fmt(sc(cents(`${a}${b}${dec ? '.' + dec : ''}`)), !!dec), [i, fr] = s.split('.'), m = i.match(/^(\d{1,3}),(\d{3})$/);
      return (m ? `${m[1]},?${m[2]}` : i) + (dec ? `\\\\.${fr}` : ''); });
    out = out.replace(/has\(t, "(\d{1,3}),(\d{3})"\)/g, (all, a, b) => `has(t, "${fmt(sc(cents(a + b)), false)}")`);
  }
  return out;
}

/* ---------- one case ---------- */
function build(v, file, text){
  let out = swapNames(text, v);
  out = monthWords(out, v.shift);
  out = shiftDates(out, v.shift);
  out = scaleMoney(out, v.factor, file);
  if(file === 'index.html'){
    out = out.replace(/(href|src)="(favicon\.png|apple-touch-icon\.png|lsh\.css)"/g, '$1="../../$2"')
      .replace(/(["'(`])assets\//g, '$1../../assets/')
      .replace(/'lsh-md-practice-v1'/, `'lsh-md-practice-v1-${v.slug}'`);
  }
  return out;
}
const FILES = [['index.html', 'index.html'], ['data/case.js', 'case.js'], ['data/lab.js', 'lab.js'], ['grading.js', 'grading.js']];
const src = Object.fromEntries(FILES.map(([p, k]) => [k, fs.readFileSync(path.join(LAB, p), 'utf8')]));

// what must never be left in another case: the Whitfield file's people, places, payers and numbers
const LEFTOVER = ['Whitfield', 'WHITFIELD', 'Dana', 'Mercer', 'Keystone', 'KEYSTONE', 'Reyes', 'Larkspur', 'Lakeside', 'LAKESIDE', 'Riverside', 'RIVERSIDE',
  'Harbor Spine', 'HARBOR SPINE', 'Clearview', 'CLEARVIEW', 'Summit', 'SUMMIT', 'Bayside', 'BAYSIDE', 'BlueHarbor', 'blueharbor', 'Northgate', 'Patel', 'Ortiz',
  'Corner Pharmacy', 'KM-26', 'LPD-26', '0418823', 'Oak St', '19,516', '19516', '30,452', '30452', '85,000', '22,476', '3,136', '03/14/2026', '2026-03-14', '10/05/2026'];
const want = new Map();
// the list the course assigns from, with each file's facts (the CaseWorX file for it is written from these too)
const list = CASES.map((v) => Object.assign({ slug: v.slug, client: `${v.first} ${v.last}`, matter: `${v.last} v. ${v.insured.split(' ')[1]}`, caseworx: v.caseworx,
  doi: shiftDates('03/14/2026', v.shift), path: v.slug === 'whitfield' ? '/practice-lab/' : `/practice-lab/c/${v.slug}/` }, { facts: v }));
want.set(path.join(LAB, 'data', 'case-list.js'), `/* 🗂 The Med Sum & Demand Practice Lab's case files: one is assigned to each trainee (js/md-practice.js). Written by
   .github/scripts/md-cases.mjs from the Whitfield file; edit that script, not this file. Sets window.MD_CASES. */
window.MD_CASES = ${JSON.stringify(list, null, 2)};
`);
const problems = [];
CASES.filter((v) => v.slug !== 'whitfield').forEach((v) => {
  FILES.forEach(([p, k]) => {
    const out = build(v, k, src[k]);
    const dest = path.join(LAB, 'c', v.slug, p === 'index.html' ? 'index.html' : p);
    want.set(dest, out);
    // the template's own facts must all be gone (the firm's staff stay)
    LEFTOVER.forEach((w) => { const n = out.split(w).length - 1; if(n){ const i = out.indexOf(w); problems.push(`${v.slug}/${p}: still says "${w}" (${n}×): …${out.slice(Math.max(0, i - 50), i + 40).replace(/\s+/g, ' ')}…`); } });
  });
});
if(problems.length){ console.error(problems.join('\n')); process.exit(1); }
let stale = 0;
for(const [f, body] of want){
  const cur = fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : null;
  if(cur === body) continue;
  if(CHECK){ console.error(`out of date: ${path.relative(ROOT, f)} (run node .github/scripts/md-cases.mjs)`); stale++; continue; }
  fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, body);
}
if(stale) process.exit(1);
console.log(`${CHECK ? 'Checked' : 'Wrote'} ${CASES.length} Practice Lab case files (${CASES.map((v) => v.slug).join(', ')}): each with its own people, places, payers, dates and amounts.`);
