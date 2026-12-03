/* ============================================================
   🏅 MD SCORECARD: this course's plug-in to the standard LSH Scorecard (js/lsh-scorecard.js, the same file in every
   linear LSH course: never edit it here, change it in all of them).
   Every approved trainee:<id> is on Admin → 🏅 Scorecards by themselves (a new trainee, a new batch, a new score), and
   a trainee sees their own on 🏅 My Scorecard (top bar). Nothing is graded again here: each day's graded pieces are the
   rows of Day-by-Day Feedback's "Their work this day" table (index.html dayEvidence + mdstRows), from the trainee's
   record and progress:<id> (day-progress, practice-progress, quick-check-answers, work-log).
   A day's score is the average of the pieces that count: the Knowledge Check, each Skill Builder (its best scored run),
   other AI-graded work logged for the day and the random task. Shown under the day but not averaged, as the table
   itself says: the Quick Checks and Live Roleplays ("not counted in the day's score") and each AI-reviewed answer
   (already inside its Skill Builder's score). A day is Passed at the pass mark (70%, the Knowledge Check's) once every
   piece that counts is scored, Needs work below it, In progress while one is still to do, Not started with nothing
   scored. The Overall is the average of the days with a score.
   ============================================================ */
(function(){
"use strict";
if(typeof window === "undefined" || !window.LSHScorecard || typeof mdstRows !== "function" || typeof dayEvidence !== "function") return;
const PASS = typeof MDST_PASS === "number" ? MDST_PASS : 70;
const num = v => typeof v === "number" && isFinite(v);
const avg = xs => xs.length ? Math.round(xs.reduce((a, b) => a + b, 0) / xs.length) : null;
// shown under the day, not averaged into it: what the table says isn't counted, and an AI-reviewed answer (inside its Skill Builder's score)
const counts = p => !(p.why || []).some(w => /not counted in the day's score/i.test(w)) && !/AI-reviewed answer/.test(p.sub || "");

// 📚 the day's slides seen (slide-progress: the furthest slide reached; a day passed counts as seen through)
const slidesLine = (data, d, rec) => { try{
  const tot = typeof buildDaySlides === "function" ? buildDaySlides(d).length : 0; if(!tot) return "";
  const sp = (((data || {})["slide-progress"]) || {})[d.id], done = !!((((rec || {}).dayProgress) || {})[d.id] || {}).done;
  return `📚 Slides ${done ? tot : typeof sp === "number" ? Math.min(tot, sp + 1) : 0} / ${tot}`; }catch(e){ return ""; } };
function compute(rec, extra){
  extra = extra || {};
  const snap = (extra["progress:" + rec.id] || {}).data || {};
  const work = {snap};
  const days = DAYS.map(d => {
    let pieces = [];
    try{ pieces = mdstRows(rec, work, dayEvidence(rec, work, d.id)) || []; }catch(e){ pieces = []; }
    const counted = new Set();
    pieces = pieces.map(p => { const x = {name: p.name, sub: counts(p) ? p.sub : `${p.sub} · not in the day's score`, score: num(p.score) ? p.score : null,
      why: (p.why || []).filter(Boolean), great: (p.great || []).filter(Boolean), wrong: (p.wrong || []).filter(Boolean), better: (p.better || []).filter(Boolean)};
      if(counts(p)) counted.add(x); return x; });
    const scored = pieces.filter(p => counted.has(p) && num(p.score)), open = pieces.filter(p => counted.has(p) && !num(p.score));
    const score = avg(scored.map(p => p.score));
    const result = !scored.length ? "Not started" : open.length ? "In progress" : score >= PASS ? "Passed" : "Needs work";
    const low = scored.filter(p => p.score < PASS).map(p => p.name);
    const remark = !scored.length ? (pieces.some(p => num(p.score)) ? "Nothing that counts toward the day's score is graded yet." : "Nothing graded yet.")
      : `Average of ${scored.length} graded piece${scored.length === 1 ? "" : "s"}.`
        + (open.length ? ` Still to do: ${open.map(p => p.name).join(", ")}.` : "")
        + (low.length ? ` Below ${PASS}%: ${low.join(", ")}.` : open.length ? "" : score >= PASS ? " Every piece done." : "");
    return {n: d.id, score, result, remark, pieces, progress: slidesLine(snap, d, rec)};
  });
  const withScore = days.filter(d => num(d.score));
  const overall = avg(withScore.map(d => d.score));
  const result = !withScore.length ? "Not started" : days.every(d => d.result === "Passed") ? "Passed"
    : days.every(d => d.result === "Passed" || d.result === "Needs work") ? "Needs work" : "In progress";
  return {days, overall, result};
}

// the signed-in trainee's own records: their record and this device's progress (newer than the cloud copy)
async function me(){
  const id = state.traineeId; if(!id || state.isAdmin) return null;
  let rec = null;
  try{ rec = await sharedGet("trainee:" + id); }catch(e){}
  rec = Object.assign({id, name: state.traineeName || id, batch: state.traineeBatch || ""}, rec || {}, {id, dayProgress: state.progress || {}, practiceProgress: state.practiceProgress || {}});
  const data = {};
  if(typeof PERSONAL_KEYS !== "undefined") for(const k of PERSONAL_KEYS){ try{ const v = await storeGet(k); if(v !== null && v !== undefined) data[k] = v; }catch(e){} }
  return {rec, extra: {["progress:" + id]: {data}}};
}

LSHScorecard.setup({
  course: "Medsum & Demand Track",
  pass: PASS,
  days: () => DAYS.map(d => ({n: d.id, title: d.title})),
  keys: id => ["progress:" + id],
  compute,
  list: prefix => sharedList(prefix),
  getMany: keys => sharedGetMany(keys),
  me,
  redraw: () => { if(!(typeof isTyping === "function" && isTyping())) render(); }
});

/* ---------- where it shows: Admin → 🏅 Scorecards, 🏅 My Scorecard, and a top-bar button for each ---------- */
window.EXTRA_ROUTE_VIEWS = (window.EXTRA_ROUTE_VIEWS || []).concat(["scorecard"]);   // #/scorecard
window.openScorecards = function(){
  if(state.isAdmin){ state.adminTab = "scorecards"; goto("admin"); } else goto("scorecard");
};
const __renderAdmin = window.renderAdmin;
window.renderAdmin = function(){
  if(!state.isAdmin) return __renderAdmin.apply(this, arguments);
  const on = state.adminTab === "scorecards";
  let html;
  if(on){
    // the tab bar alone: the admin page with its ledger "loading" (nothing is read, nothing else drawn)
    const keep = state.adminLoading; state.adminLoading = true;
    try{ html = __renderAdmin.apply(this, arguments); }finally{ state.adminLoading = keep; }
    const cut = html.indexOf("</div>", html.indexOf('class="admin-tabs"'));
    html = (cut > 0 ? html.slice(0, cut + 6) : "") + LSHScorecard.adminHtml();
  } else html = __renderAdmin.apply(this, arguments);
  // 🏅 Scorecards, right after Trainee Audit
  return html.replace(/(<button class="admin-tab-btn[^"]*" onclick="setAdminTab\('audit'\)">[^<]*<\/button>)/,
    `$1\n      <button class="admin-tab-btn ${on ? "active" : ""}" onclick="setAdminTab('scorecards')">🏅 Scorecards</button>`);
};
const __renderTopbar = window.renderTopbar;
window.renderTopbar = function(){
  const html = __renderTopbar.apply(this, arguments);
  const mine = state.traineeId && !state.isAdmin && !state.adminPreview;
  if(!state.isAdmin && !mine) return html;
  const active = (state.isAdmin ? state.view === "admin" && state.adminTab === "scorecards" : state.view === "scorecard") ? "active" : "";
  const btn = `<button type="button" class="nav-scorecard ${active}" onclick="openScorecards()" title="${state.isAdmin ? "Every trainee's scores, by batch" : "Your scores, day by day"}">🏅 ${state.isAdmin ? "Scorecards" : "My Scorecard"}</button>`;
  return html.replace(/(<div class="nav">[\s\S]*?)(\s*<\/div>\s*<\/div>\s*<\/div>\s*<\/div>\s*$)/, `$1${btn}$2`);
};
const __render = window.render;
window.render = function(){
  const r = __render.apply(this, arguments);
  if(state.view === "scorecard"){
    const main = document.querySelector("#app > main");
    if(main && !main.querySelector(".lsc-page")) main.insertAdjacentHTML("beforeend", state.isAdmin ? LSHScorecard.adminHtml() : LSHScorecard.mineHtml());
  }
  return r;
};
})();
