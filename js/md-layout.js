/* ============================================================
   LSH Medsum & Demand Track: wide pages, a floating Back button, BIG AND BOLD Practice.
   Presentation only: no route, storage key, event handler or API is touched. Loaded last, after js/lsh-nexus-design.js.
   - The Dashboard and the Practice page use the full width of the window (a side gutter only).
   - "← Back to Dashboard" floats at the bottom-left of the window on every page, so it takes no room at the top
     (the 💬 Feedback button keeps the bottom-right).
   - Practice: bigger, bolder type and darker text for contrast.
   ============================================================ */
(function(){
"use strict";
const css = `
/* full width: Dashboard and Practice */
html body main.main-dash,html body main:has(.px-cats){max-width:none !important;padding-left:max(24px,2.2vw) !important;padding-right:max(24px,2.2vw) !important}

/* floating Back button (every page): out of the page flow, bottom-left */
html body main > #navBackSlot{position:fixed !important;left:max(16px,env(safe-area-inset-left,0px));bottom:calc(52px + env(safe-area-inset-bottom,0px));z-index:60;margin:0 !important;height:auto;width:auto;pointer-events:none}
html body main > #navBackSlot > *{pointer-events:auto;margin:0 !important}
html body main > #navBackSlot .nav-back,html body main > #navBackSlot a,html body main > #navBackSlot button{background:#1A2238 !important;color:#fff !important;border:1.5px solid #E8B84B !important;border-radius:9999px !important;padding:10px 18px !important;font-weight:800 !important;font-size:14px !important;box-shadow:0 8px 24px rgba(26,34,56,.35) !important}
html body main > #navBackSlot .nav-back:hover,html body main > #navBackSlot a:hover,html body main > #navBackSlot button:hover{background:#253052 !important;color:#E8B84B !important}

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
})();
