/* ============================================================
   LSH Medsum & Demand Track: wide pages, a floating Back button, BIG AND BOLD Practice.
   Presentation only: no route, storage key, event handler or API is touched. Loaded last, after js/lsh-nexus-design.js.
   - The Dashboard and the Practice page use the full width of the window (a side gutter only).
   - "← Back to …" floats in the empty middle of the sticky top bar (just right of the brand), so it takes no
     room in the page and never covers page content. If the bar is too tight it shrinks to a round ← button.
   - Practice: bigger, bolder type and darker text for contrast.
   - Lesson slides: the slide card uses the stage's full width, and small slide text is raised a step and made bolder.
   ============================================================ */
(function(){
"use strict";
const css = `
/* full width: Dashboard and Practice */
html body main.main-dash,html body main:has(.px-cats){max-width:none !important;padding-left:max(24px,2.2vw) !important;padding-right:max(24px,2.2vw) !important}

/* lesson slides (a day's slide stage): full width like the Dashboard, and the slide card uses the window's height */
html body main:has(.lesson-stage){max-width:none !important;padding-left:max(24px,2.2vw) !important;padding-right:max(24px,2.2vw) !important}
@media(min-width:1001px){html body main .lesson-stage #lessonSlideWrap > *{max-width:min(100%,1500px) !important}}
html body main .lesson-stage .task-panel > ul{list-style-position:inside;padding-left:0}
/* the slide card takes the stage's full width: the presenter figure stays in full screen and in the presenter (audience) view */
@media(min-width:1001px){
  html body:not(:has(#audienceRoot)) main .lesson-stage:not(:fullscreen) .stage-body{grid-template-columns:minmax(0,1fr) !important}
  html body:not(:has(#audienceRoot)) main .lesson-stage:not(:fullscreen) .stage-presenter{display:none !important}
  html body main .lesson-stage:not(:fullscreen) #lessonSlideWrap > *{max-width:100% !important}
}
/* BIG AND BOLD lesson text: the task tabs and the sample box (the rest is raised by bigType() below) */
html body main .lesson-stage #taskTabs .tab-btn{font-size:clamp(15px,1vw,17px) !important;font-weight:800 !important;padding:10px 18px !important}
@media(min-width:1300px){html body main .lesson-stage .task-panel > ul{columns:2;column-gap:48px;text-align:left;list-style-position:outside;padding-left:24px;margin:6px 0 14px}
  html body main .lesson-stage .task-panel > ul > li{break-inside:avoid;margin:0 0 10px}}
html body main .lesson-stage:not(:fullscreen) #lessonSlideWrap{padding-top:22px !important;padding-bottom:20px !important}
html body main .lesson-stage #lessonSlideWrap > .section-title{margin:0 0 10px !important}
html body main .lesson-stage #lessonSlideWrap > .card{padding:14px 20px !important}
html body main .lesson-stage #taskTabs{margin-bottom:12px !important}
html body main .lesson-stage .example-block{padding:10px 14px !important;margin-top:4px !important}
html body main .lesson-stage .example-block .ex-label{font-size:14px !important;font-weight:800 !important;letter-spacing:.08em}
html body main .lesson-stage .example-block .ex-line{font-size:clamp(17px,1.05vw,19px) !important;font-weight:800 !important;line-height:1.5 !important;color:#1A2238 !important}
@media(max-width:700px){html body main:has(.lesson-stage){padding-left:12px !important;padding-right:12px !important}}

/* floating Back button (every page): out of the page flow, docked in the top bar's free space (placed by dock() below) */
html body main > #navBackSlot{position:fixed !important;left:var(--mdb-left,16px);top:var(--mdb-top,28px);transform:translateY(-50%);z-index:60;margin:0 !important;height:auto;width:auto;pointer-events:none}
/* main's entrance animation (pageIn) leaves a transform on main, which would pin a fixed child to main instead of the window: fade only */
@keyframes mdPageFade{from{opacity:0}to{opacity:1}}
html body main{animation-name:mdPageFade !important;animation-fill-mode:backwards !important}
html.mdb-tight body .topbar .brand-text{display:none !important}
html body main > #navBackSlot.mdb-hide{visibility:hidden}
html body main > #navBackSlot > *{pointer-events:auto;margin:0 !important}
html body main > #navBackSlot .nav-back{background:rgba(255,255,255,.06) !important;color:#fff !important;border:1.5px solid #E8B84B !important;border-radius:9999px !important;padding:7px 16px !important;font-weight:800 !important;font-size:14px !important;line-height:1.2 !important;white-space:nowrap;box-shadow:none !important}
html body main > #navBackSlot .nav-back:hover{background:#E8B84B !important;color:#1A2238 !important}
html body main > #navBackSlot.mdb-compact .nav-back{font-size:0 !important;width:38px;height:38px;padding:0 !important;display:flex;align-items:center;justify-content:center}
html body main > #navBackSlot.mdb-compact .nav-back::before{content:"←";font-size:19px;font-weight:900}

/* Dashboard day cards: the day's topics under the icon, BIG AND BOLD with dark text */
html body .dash-main .module-card.mc-clean .module-theme{font-size:clamp(15px,1.05vw,17px) !important;font-weight:700 !important;line-height:1.4 !important;color:#1E293B !important;-webkit-line-clamp:4 !important;max-width:100% !important}
@container (min-height:260px){html body .dash-main .module-card.mc-clean .module-theme{font-size:clamp(16px,1.15vw,18.5px) !important;-webkit-line-clamp:6 !important;max-width:340px !important}}
@container (max-height:150px){html body .dash-main .module-card.mc-clean .module-theme{-webkit-line-clamp:2 !important}}

html body .dash-main .module-card.mc-clean .module-theme.mc-deck{font-size:clamp(18px,1.35vw,23px) !important;font-weight:800 !important;line-height:1.3 !important;color:#1A2238 !important;-webkit-line-clamp:3 !important}

/* Practice: BIG AND BOLD, higher contrast */
html body main:has(.px-cats) .page-hero h1,html body main:has(.px-cats) h1{font-size:clamp(34px,2.6vw,44px) !important;font-weight:900 !important}
html body main:has(.px-cats) .page-hero p{font-size:clamp(17px,1.15vw,19px) !important;font-weight:600 !important;color:#F1F5F9 !important;max-width:none !important}
html body .px-lab b{font-size:21px !important;font-weight:900 !important}
html body .px-lab .tx span{font-size:15.5px !important;font-weight:600 !important;color:#E2E8F0 !important}
html body .px-lab .go{font-size:15px !important;padding:11px 22px !important}
html body .px-cat{padding:18px 20px !important;border-width:2px !important}
html body .px-cat b{font-size:21px !important;font-weight:900 !important;color:#1A2238 !important}
html body .px-cat p{font-size:16px !important;font-weight:600 !important;color:#1E293B !important;line-height:1.5 !important}
html body .px-cat .ic{font-size:28px !important}
html body .px-bar .btn{font-size:15px !important;font-weight:800 !important;padding:9px 16px !important;min-height:40px}
html body .px-bar .btn-ghost{color:#1A2238 !important;background:#fff !important;border:1.5px solid #CBD5E1 !important}
html body .px-bar .btn-navy{color:#fff !important;background:#1A2238 !important;border:1.5px solid #1A2238 !important}
html body .px-day-h h2{font-size:24px !important;font-weight:900 !important;color:#1A2238 !important}
html body .px-day-h .sub{font-size:16px !important;font-weight:700 !important;color:#334155 !important}
html body .px-prog{font-size:14px !important;font-weight:800 !important;background:#1A2238 !important;color:#fff !important}
html body .px-col > h3{font-size:15px !important;font-weight:900 !important;letter-spacing:.06em}
html body .px-col.think > h3{color:#1E3A8A !important}html body .px-col.talk > h3{color:#9A3412 !important}html body .px-col.do > h3{color:#14532D !important}
html body .px-item b,html body .px-item h4,html body .px-item .t{font-size:17.5px !important;font-weight:800 !important;color:#1A2238 !important}
html body .px-item p,html body .px-item .d{font-size:15px !important;font-weight:600 !important;color:#1E293B !important;line-height:1.45 !important}
html body .px-tag{font-size:13px !important;font-weight:800 !important;color:#1A2238 !important}
html body .px-item{border:1.5px solid #CBD5E1 !important}
html body .px-day{border:1.5px solid #CBD5E1 !important}
@media(max-width:700px){html body .px-cats{grid-template-columns:minmax(0,1fr) !important}html body .px-cat b{font-size:19px !important}html body .px-day-h h2{font-size:21px !important}html body main.main-dash,html body main:has(.px-cats){padding-left:16px !important;padding-right:16px !important}}
`;
const st = document.createElement("style"); st.id = "md-layout-css"; st.textContent = css;
(document.head || document.documentElement).appendChild(st);

/* Dashboard day cards: the middle shows the day's Canva deck title (js/md-canva-decks.js), not the long topic list.
   The full topic list stays on the card as a tooltip and under Topics. */
const deckTitle = id => { const x = window.MD_CANVA && window.MD_CANVA[String(id)]; return x && x.deck ? String(x.deck).replace(/^Day\s*\d+\s*:\s*/i, "").trim() : ""; };
function wrapCards(){
  if(typeof moduleCard !== "function" || moduleCard.__deck) return;
  const inner = moduleCard;
  moduleCard = function(d){
    const html = inner.apply(this, arguments), t = deckTitle(d && d.id); if(!t || html.indexOf("module-theme") < 0) return html;
    const tp = document.createElement("template"); tp.innerHTML = html.trim();
    const el = tp.content.querySelector(".module-theme"); if(!el) return html;
    el.title = el.textContent; el.textContent = t; el.classList.add("mc-deck");
    return tp.innerHTML;
  };
  for(const k of Object.keys(inner)) moduleCard[k] = inner[k];
  moduleCard.__deck = true;
  if(typeof render === "function" && document.querySelector(".module-card .module-theme:not(.mc-deck)")) try { render(); } catch(e) {}
}
wrapCards(); addEventListener("DOMContentLoaded", wrapCards);

/* Place the Back button in the top bar, between the brand and the menu, every time the page renders or resizes. */
let queued = false;
function dock(){
  queued = false;
  const slot = document.querySelector("main > #navBackSlot"); if(!slot) return;
  const btn = slot.querySelector(".nav-back");
  const bar = document.querySelector(".topbar"), brand = bar && bar.querySelector(".brand");
  const root = document.documentElement;
  if(ro && brand && brand !== seen){ seen = brand; ro.disconnect(); ro.observe(brand); ro.observe(bar); }
  if(!btn || !bar || !brand){ root.classList.remove("mdb-tight"); slot.classList.remove("mdb-compact","mdb-hide"); return; }
  const place = () => {
    const tb = bar.getBoundingClientRect(), br = brand.getBoundingClientRect();
    let right = tb.right - 12;   // only what sits on the brand's own row limits the room (the menu can wrap to a second row)
    for(const el of bar.querySelectorAll(".nav, .mobile-menu-btn")){ const r = el.getBoundingClientRect();
      if(r.width > 0 && r.left > br.left && r.top < br.bottom && r.bottom > br.top) right = Math.min(right, r.left); }
    const left = br.right + 14;
    slot.style.setProperty("--mdb-left", Math.round(left) + "px");
    slot.style.setProperty("--mdb-top", Math.round(br.top + br.height / 2) + "px");
    return right - 14 - left;
  };
  root.classList.remove("mdb-tight"); slot.classList.remove("mdb-compact","mdb-hide");
  let room = place();
  if(btn.offsetWidth > room) slot.classList.add("mdb-compact");
  if(38 > room){ root.classList.add("mdb-tight"); room = place(); }   // phones: hide the brand words, keep the logo
  if(btn.offsetWidth > room) slot.classList.add("mdb-compact");
  slot.classList.toggle("mdb-hide", bar.classList.contains("nav-open") || 38 > room);
}
/* BIG AND BOLD lesson slides: text the slides set at 9–16px is raised a step (12→16, 13→17, 14→18, 16→20) and made bold, in dark ink, so every slide reads from across a room; headings and the Canva deck images are left as they are. Display only. */
const BIG = {9:15, 10:15, 11:15, 12:16, 13:17, 14:18, 15:19, 16:20};
const raised = new Map();   // element → its own size before (only the current slide's elements stay in it)
function setSize(el, px, orig){
  el.style.setProperty("font-size", Math.max(orig, px) + "px", "important");
}
function bigType(){
  bigQueued = false;
  const w = document.getElementById("lessonSlideWrap"); if(!w) return;
  for(const el of [...raised.keys()]) if(!w.contains(el)) raised.delete(el);
  for(const el of w.querySelectorAll("*:not([data-mdbt])")){
    el.setAttribute("data-mdbt", "");
    if(el.closest("svg, .ex-label") || /^(IMG|BR|HR|INPUT|TEXTAREA|SELECT|OPTION|CANVAS|VIDEO|IFRAME)$/.test(el.tagName)) continue;
    if(![...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) continue;   // only elements with text of their own
    const cs = getComputedStyle(el), fs = Math.round(parseFloat(cs.fontSize));
    if(!(fs <= 16) || !BIG[fs]) continue;
    raised.set(el, fs);
    if((parseInt(cs.fontWeight, 10) || 400) < 700) el.style.setProperty("font-weight", "700", "important");
    { const m = getComputedStyle(el).color.match(/\d+/g) || [], [r, g, b] = m.map(Number);   // mid-grey text (soft ink) → dark ink; white and coloured text stay
      if(m.length >= 3 && Math.max(r, g, b) - Math.min(r, g, b) < 28 && r > 70 && r < 190) el.style.setProperty("color", "#1A2238", "important"); }
    if(el.tagName === "P" || el.tagName === "LI") el.style.setProperty("line-height", "1.5", "important");
  }
  fitType(w);
}
// every raised size is kept: a long slide scrolls inside its card rather than shrinking its text
function fitType(){ for(const [el, fs] of raised) setSize(el, BIG[fs], fs); }
let bigQueued = false;
new MutationObserver(() => { if(!bigQueued){ bigQueued = true; requestAnimationFrame(bigType); } }).observe(document.documentElement, {childList:true, subtree:true});
function queue(){ if(!queued){ queued = true; requestAnimationFrame(dock); } }
const ro = typeof ResizeObserver === "function" ? new ResizeObserver(queue) : null; let seen = null;
addEventListener("load", queue, true);   // the logo image can widen the brand after the page renders
addEventListener("resize", queue); addEventListener("scroll", queue, {passive:true});
new MutationObserver(queue).observe(document.documentElement, {childList:true, subtree:true});
queue();
})();
