# LSH Medsum & Demand Track (5-Day)

**🖥 One screen fits all, no scrolling.** The window never scrolls: the top bar and the footer line keep their place, the page's body takes the height left between them, and a page with more in it than fits scrolls inside that body. A lesson is capped to the room the page has left, so the slide and its Previous / Next bar stay on the screen. Phones and tiny windows (under 1001 x 480) keep the ordinary page scroll. It's `js/lsh-one-screen.js`, loaded last after `js/lsh-topbar.js`, the same file in every LSH course repo; change it in all of them.

**Everyone lands on the dashboard.** A trainee and a trainer both open the program on the dashboard, whether they arrive from the Portal or sign in here. Admin is one click away on the top bar (🛡 Admin). It's `js/portal-gate.js`, the same file in every LSH course repo.

## 🔐 Sign in on the Main Portal only

Trainees sign in once, on the LSH Training Portal, and open this program from there. An administrator signed in on the Portal opens it as a trainer with no second password; one who comes in any other way types the admin password here (`MASTER_ADMIN_PASSWORD`). The Portal sends them here with a signed, short-lived ticket (`?ticket=…`); `js/portal-gate.js` posts it to `/api/auth/portal`, and the Worker signs a trainee in (same `trainee:<id>` records, so every current registration, progress and approval is kept) (an administrator's ticket `{r: "a", n, exp}` signs them in as a trainer, once per ticket: `worker.js` `/api/auth/portal`, checked by `.github/scripts/sso.cjs`). Someone who opens this site's link directly sees a note with a **Go to the LSH Training Portal** button instead of the form, and the Worker refuses a name + batch typed here (403 `portal-required`), except to renew the session of a trainee already signed in on that device. Someone who opens the link directly gets the *Admin Portal* tab, where an admin types the admin password.

- **🔓 A trainee is never signed out for being idle; a trainer stays signed in until 8 hours with no activity** (the Training Portal's rule): closing the tab or the browser doesn't sign anyone out, a trainer or a trainee. A trainee's session token lasts 30 days (`TRAINEE_SESSION_HOURS` in `worker.js`), a trainer's 8 hours (`SESSION_IDLE_HOURS`), and a page of the course that is open and in view renews it every 10 minutes (`/api/auth/refresh`, `js/lsh-session.js`, loaded in `<head>`; it asks nothing while the tab is in the background). **Log out** or access revoked on the Portal ends it at once, and so do 8 hours with no page of the course open for a trainer; a token that has run out is never renewed (the trainee comes back in from the Portal, a trainer signs in again), and a page opens signed out instead of failing. A trainer's token is kept like a trainee's (localStorage), not for the tab only, and a trainee's ticket on that device drops it. `js/lsh-session.js` is the same file in every LSH course repo; change it in all of them. The Portal's ticket itself is still good for a few minutes, once. `.github/scripts/sso.cjs` checks 7 hours idle signed in and 9 hours idle signed out.
- **Turning it on:** set `PORTAL_SSO_SECRET` (same value as the Portal) as a Worker secret. The admin password (`MASTER_ADMIN_PASSWORD`, the Portal's master admin password) must be set too. Until both are set, `/api/auth/status` reports `portalOnly: false` and the old name + batch form stays. A space or line break around the secret is ignored.
- **Which tickets are taken (`p`, `SSO_REQUIRE_AUDIENCE`):** a Portal ticket names the program it is for (`p`, the topic key `MEDSUM AND DEMAND`). A ticket whose `p` is another program, a tool, or a course's tool link (`p: "tool"`) is refused (`code: audience`), and every ticket, a trainee's, a trainer's or the Sign-in check's, works once. A ticket with no `p` is still taken while the rollout is under way. **Set `SSO_REQUIRE_AUDIENCE` to `1` on every program once the Portal and all programs are deployed**: from then on a ticket with no `p` is refused too. **Single use is best-effort here.** The Worker marks a used ticket in KV (a read, then a write); KV is eventually consistent, so two uses of one ticket within a few seconds of each other, from different places, could both get in. Case Management uses a Durable Object for this and Standard Training its RECORD_GUARD; this course has neither binding.
- **If a Portal launch fails:** the message says why: `bad-signature` means the Portal's and this Worker's `PORTAL_SSO_SECRET` differ; "expired" means the link is old (open the program again from the Portal).
- **Ticket format and engine hooks:** see EA-PA-TRAINING's README (*Sign in on the Main Portal only*). `js/portal-gate.js` is the same file in every LSH course repo; the page is built from the EA-PA-TRAINING engine, which carries the hooks.

The Medsum & Demand version of the LSH training portal, for **Demand Specialists** at personal-injury law firms. A Demand Specialist builds the medical chronology and medical summary ("medsum"), itemizes the bills, drafts the demand letter, assembles and sends the demand packet, and handles the insurer's responses.

It runs on the same engine as the EA/PA, Case Management and Property Damage portals: sign-in and approvals, lessons as slides, Knowledge Checks, the random Task simulator, AI-graded practice, Live Roleplay, Presenter view, SOP run of show, feedback, rankings, certificates and admin tools. All the content is medsum and demand work, built around one running case.

It is a separate training module with its own repository and its own Cloudflare Worker, like the Case Management and Property Damage courses.

## The running case: Dana Whitfield

On Saturday 03/14/2026, Dana was stopped at a red light when Grant Mercer, looking at his phone, rear-ended her. Keystone Mutual (the at-fault carrier) accepted liability, and its limits are $100,000 / $300,000.

Her treatment:

- the ER the same day;
- 24 chiropractic visits;
- an MRI showing a C5-6 disc protrusion;
- an orthopedic consult, with a causation opinion;
- a 43-day gap in treatment;
- pain management and a C5-6 epidural injection;
- maximum medical improvement on 08/21/2026, with two future injections recommended.

Over five days the trainee takes the file from the handoff to the settlement:

1. Audit the file.
2. Build the chronology and summary.
3. Itemize the bills. The related total is $19,516.40; three lines are left out.
4. Audit and finish the $85,000 demand.
5. Send the packet and work Keystone's responses. Keystone offers $18,500, the firm counters at $72,500, Keystone offers $31,000, and the case settles at $47,500.

The facts are in `build/md_casefile.js` (the Case File page). The AI grader reads the same file.

### Each trainee works their own case

Dana Whitfield stays the class example in the lessons and Skill Builders (her LSH CaseWorks file is MC-77). The **Practice Lab** and the Practice hub's LSH CaseWorks activities use the trainee's **own assigned case**, one of six: Whitfield, Nora Castellanos, Leah Brennan, Tamika Rhodes, Erin Valdez and Grace Holloway (CaseWorks MC-77 … MC-82).

- **Assignment:** `window.mdLabCase()` in `js/md-practice.js` picks a case from the trainee's ID (the same ID always gets the same case). Trainers and anyone not signed in get Whitfield.
- **The cases** are the Whitfield Practice Lab with different people, places, payers and providers, dates shifted by whole weeks (so every weekday stays a weekday) and amounts scaled so every total still ties out. `.github/scripts/md-cases.mjs` writes them to `practice-lab/c/<slug>/` and the list to `practice-lab/data/case-list.js`. Each keeps its progress apart: on the training site each trainee's work for a case is saved through the Worker as `md:lab:<slug>:<trainee id>` (theirs alone to read and write; a trainer reads them all in the lab's 🛡 Admin › 🏅 Scorecards and writes the Trainer Review, `md:labrev:<slug>:<trainee id>`, which the trainee reads), and the browser keeps a copy per person signed in (`lsh-md-practice-v1[-<slug>]:<t|a>:<id>`). Work saved in a browser before this (the one unkeyed copy, `lsh-md-practice-v1[-<slug>]`) goes once to the first trainee who opens that case's lab there with nothing saved yet, and is then put aside. On the LSH Training Portal or a local copy (no course sign-in) progress stays in the browser as before. `.github/scripts/lab-sync.cjs` tests it. **Change the Whitfield Practice Lab, then run `node .github/scripts/md-cases.mjs`**: CI runs it with `--check` and fails if a copy is out of date or a Whitfield fact is left in one.
- **Routing:** the course links to `/practice-lab/?case=<slug>#next`. The Practice Lab remembers the case (`md.labCase`) and moves to `practice-lab/c/<slug>/`, keeping the page (`#day-…`).
- **LSH CaseWorks:** each case is already filed there (casemanagementtraining `mock-cases.js`, Pending Demand, records and bills on file). On Day 1 the trainee searches for their client; afterwards the activities open the file (`?mock=MC-xx`). Nothing is uploaded.

## What's in it

| Area | Where |
|---|---|
| **Days 1–5 lessons** (13 topics a day, 3 Quick Checks and 15 Knowledge Check questions per day) | `build/day1.js` – `build/day5.js` |
| **Skill Builders** (one per day, 4 parts each) | registry in `build/md_practice_tools.js`; the exercises are in `js/md-skillbuilders.js` |
| **📁 Documents** (32 case documents with records Bates-numbered WHITFIELD 0001–0066, 5 templates, 5 handouts) | generated into `documents/` by `build/make_documents.py`; metadata and trainer audit keys in `js/md-documents.js` |
| **🎨 Canva decks** | one deck per day, linked on the Handouts page and named in each day's SOP (`MD_DECKS` in `js/md-skillbuilders.js`) |
| **🧪 Practice** | `js/md-practice.js`: every day has three columns — 🧠 Skill Builder, 🗣 Communication (live roleplay), 🗂 Systems (LSH CaseWorks) |
| **🔥 Live Roleplay** | `build/md_roleplay.js`: 12 situations with the client, records and billing offices and the adjuster, plus a live call inside each Skill Builder |
| **🎙 Presenter view scripts** (the trainer's spoken script for every slide, in the EA/PA format) | `js/slide-scripts/day1.js` – `day5.js`; see below |
| **🗂 Case Workspace** (each trainee works the file in their own Google Drive folder) | `js/md-workspace.js`, `/api/workspace/*` in `worker.js`, `build/workspace/`; see below |
| Portal features (Presenter view, SOP, top bar) | `js/md-updates.js`, a copy of the PD course's `js/pd-updates.js` |
| 🧭 The top bar, organized | `js/lsh-topbar.js`, the same file in every LSH course repo: buttons that do the same kind of thing share one menu. **📁 Case File** is one tab for the Case File (or Claim File), 📁 Documents and 🗂 Workspace, which share a row of tabs at the top of their pages; **📚 Guides ▾** holds Notes, Handouts, 🧭 Orientation, Facilitator Guide and the Platform Blueprint; **⛶ View ▾** holds ⧉ Open in a new tab and ⛶ Full screen. A menu is made only when two or more of its buttons are on the bar. Change it in all the course repos. |

### The days

| Day | Topic | Canva deck | Skill Builder |
|---|---|---|---|
| 1 | Medsum & Demand foundations: the file, the records and the bills | Medsum and Demand Training | **File Intake & Records Audit** (4 parts): audit the handed-off file against the documents (wrong date of incident, a prior injury the intake missed, Bayside's balance-only bill); choose today's actions; write the itemized-bill request; make a live call; set up the work in LSH CaseWorks |
| 2 | Medical chronology & medical summary | Medical Chronology // Medical Summary | **Chronology & Summary Builder** (4 parts): put the records in date order; flag each entry (prior injury, the gap, causation, imaging, the injection, MMI and future care); pull the key facts; write the medical summary |
| 3 | Bills itemization & medical specials | Bills Itemization | **Bills Itemization Workbench** (4 parts): decide which lines are related (a pre-accident charge, a duplicate MRI and an unrelated exam are not); total billed, adjusted, paid and owed; list the balances and liens; build the specials summary |
| 4 | The demand letter | Demand Overview | **Demand Draft Audit** (4 parts): decide what must be true before sending; audit the draft line by line (claim number, date, "herniated" vs protrusion, a false "no prior problems", a missing cite, a wrong total, an unrelated charge, the unaddressed gap); sort sentences into sections; write the non-economic damages section |
| 5 | The demand packet & responses | Demand Packet and Responses | **Packet & Response Desk** (4 parts): order the packet (LSH standard order, Exhibits A–G); choose the next step for each of Keystone's responses; draft the rebuttal; take the adjuster's call and log it in LSH CaseWorks |

**Grading:**

- **Auto-graded parts** check against keys taken from the case file and the documents. Every key scores 100% when answered correctly; this was tested with `window.__mdUI`.
- **Written parts** use the portal's 100-point AI rubric with criteria specific to this course.

**🧾 Why this score (trainers):** in Admin → Trainee Audit → View Detail → Day-by-Day Feedback, each day's *Their work this day* is a table, the standard grading explanation of every LSH course (the same as EA/PA's scorecard): one row per scored activity (Knowledge Check, Quick Checks, each Skill Builder, each AI-reviewed answer, the random task, any roleplay) with the columns **Activity · Score · 🧾 Why this score · ⭐ What you did great · ❌ What was wrong · 💡 What could have been done better**. The scores come from what is already saved (`day-progress`, `practice-progress`, `quick-check-answers`, `work-log`); the last three columns are the grader's own notes (`strengths`, `gaps` from the rubric's blindspots, `growth` from its growth suggestions). A score saved without notes (auto-checked parts, older runs, random tasks) is explained from what was saved and says the details weren't recorded. Scores are tinted against the 70% pass mark. It's `scoreTableHTML()` in `index.html`, an edit made directly to the page: carry it over on a rebuild. The AI's evidence text for drafting feedback (`evidenceText()`) is unchanged. Test: `.github/scripts/score-table.cjs`.

### The Canva decks are the day's slides

Each day opens with the trainer's own Canva deck, page by page, exactly as designed. The day then continues with **"Apply it to Dana Whitfield's file"**: the day's 13 topics take the same skills through the running case, followed by the Skill Builders and the Knowledge Check.

| Day | Deck | Pages |
|---|---|---|
| 1 | Medical Summary / Chronology Overview | 61 |
| 2 | Medical Summary | 23 |
| 3 | Bills Itemization | 33 |
| 4 | Demand Overview | 33 |
| 5 | Demand Packet and Responses | 16 |

- **Images:** `slides/dayN/NN.webp`, 1600×900, one per page.
- **Titles and text:** `js/md-canva-decks.js` (`window.MD_CANVA`). The text is used for alt text, the slide list and the Speaker Notes fallback.
- **Scripts:** `js/slide-scripts/canva-dayN.js` (`window.CANVA_SCRIPTS["day:page"] = {say, ask}`). They're in the same speaker-notes format as the topics.
- **Code:** `js/md-canva.js` puts the pages into the day's slides, Presenter view, Trainer Cues and the Speaker Notes PDF.

**When a deck changes in Canva:**

```
python3 build/canva/extract.py                                  # page titles + text → js/md-canva-decks.js
node build/canva/capture.cjs "<the deck's view link>" /tmp/dayN  # every page as a 1920×1080 PNG
node build/canva/to-webp.cjs /tmp/dayN slides/dayN 0.82 N        # → slides/dayN/NN.webp (N: apply redact.json)
```

`to-webp.cjs` blurs the areas listed in `build/canva/redact.json` for that day. The day is the 4th argument, or the N in `slides/dayN` when it's left out, so the blur is never skipped.

**Privacy blur:** the Day 1 sample-template pages (13–15) show real demand letters, so their document areas are blurred and marked "Client details blurred for privacy".

**Deck notes:** `build/canva/DECK-NOTES.md` lists what to fix in the Canva decks, such as wrong definitions, typos and text clipped in Canva. The speaker notes already teach the corrected version.

The view links are `MD_DECKS` in `js/md-skillbuilders.js`. `capture.cjs` needs Playwright with Chromium. If you add or remove a page, add or remove its script in `canva-dayN.js`: `check-data.mjs` fails when a page has no image or no script.

### Presenter view scripts

Every lesson slide has a spoken script in the same format as the EA/PA course. The trainer sees it in **🖥 Presenter view** under "🎙 Script — read aloud", on the admin **Trainer Cues** page, and in the day's **Speaker Notes PDF**.

It reads like speaker notes: **one flowing paragraph to say out loud, then the closing question on its own line**. Below that is the lesson's trainer note, marked "not read aloud". Each script is written in four parts, which the paragraph runs together in order:

| Part | What it is |
|---|---|
| `why` | the punchline: why this slide matters, in one sentence |
| `talk` | the idea explained in plain words, with Dana's file as the example (never "the table on this slide…") |
| `walk` | the points in order ("First… Next… Then… Finally…"): one line per Step-by-Step How-To on slide 1, and one per Best Practice on slide 2, with the pitfall last |
| `ask` | a question for the room on slide 1; on slide 2, a task on Dana's file (the day's last topic sends trainees into its Skill Builder) |

They're written in a teacher's voice, like the course's own Canva speaker notes. They say "you" and "we", use short sentences, and explain jargon on the way ("MMI — maximum medical improvement — means…"). Every figure, date and page cite matches `build/md_casefile.js`.

- **Where:** `js/slide-scripts/dayN.js` sets `window.SLIDE_SCRIPTS["<day>::<exact lesson title>"] = {p1:{why, talk, walk:[…], ask}, p2:{…}}`. If you rename a lesson, rename its key too.
- **Engine:** `build/slide_script_engine.js` is the EA/PA engine, swapped in by `build.py`. When a long slide is split over pages, the script follows the page: page 1 has the opening, the points are shared across the pages that show them, and the last page ends with the question.
- **Fallback:** a topic with no script, such as one added later in the Content Studio, gets a script built from what's on the slide.
- **Check:** `check-data.mjs` fails if a lesson (or a Canva page) has no script, a key doesn't match a lesson title, the number of walk lines doesn't match the How-To steps or the Best Practices, or a line points at the slide instead of explaining it.

**Content source:** the lessons were written for this build from standard personal-injury medsum and demand practice. The Canva decks the course follows couldn't be opened from the build environment. Before the first live batch, compare `build/day1.js`–`day5.js` with the decks and adjust.

### 🗂 Case Workspace (Google Drive)

Trainees work Dana Whitfield's file the way they will on the job, so trainers can see how they arrange the
file and how they build the demand, not only their quiz scores.

- **The case folder.** Each trainee gets their own copy of the master case folder in the firm's Google Drive
  (team-litigation@legalsupporthelp.com), shared with their @legalsupporthelp.com account only. They can't
  share it onward. It holds:
  - `01 Incoming — unsorted`: 26 PDFs as they reach the firm (fax headers, unhelpful names, out of order, one
    duplicate fax). The records are unstamped and add up to WHITFIELD 0001–0066.
  - `02 Case File`: nine empty subfolders to sort into.
  - `03 Work Product`: Google Docs for the Day 1 File Audit, the medical summary, the demand letter, the exhibit
    index and the reply to Keystone, and Google Sheets for the chronology and the itemization.
  - `04 Received Wednesday — open on Day 3`: Bayside's itemized bill, which trainees find they need to request
    on Day 1.
  - `05 Received after the demand — open on Day 5`: Keystone's two letters.
- **In the portal** (🗂 Workspace in the top bar):
  - A trainee creates their folder there, opens it, and submits each day's work.
  - Submitting reads their Docs and Sheets, plus the folder tree on Days 1, 3 and 5, and returns an AI pre-review
    scored against the answer key. The review says what to check and where, without giving the answers. A trainee
    can submit again after two minutes, with up to 10 AI reviews per day; after that, the trainer reviews.
  - The workspace only runs in secure mode (with an admin password on the Worker). A trainee can't change the
    Google account their folder is shared with; a trainer can.
  - Trainers see every trainee's folder as it is now. Each file shows the name it arrived with and a ✓ or ✗
    against where it belongs, and any received file that's missing. Trainers can also re-run a review, change
    a trainee's Google account, **Start over** (the folder goes to the Drive trash and the trainee makes a fresh
    one), and read the answer key.
- **How it fits together:**
  - `js/md-workspace.js` is the page.
  - `worker.js` (`/api/workspace/*`) checks who is asking, keeps the record (`workspace:<id>`,
    `wsreview:<id>`; trainees can read but not write them) and runs the review.
  - A Google Apps Script web app (`build/workspace/apps-script/`) does the Drive work.
  - The answer key (`build/workspace/answer_key.json`) is bundled into the Worker. It never goes into Drive or
    the public site.
- **Setup (once, about 5 minutes):** follow
  [`build/workspace/apps-script/SETUP.md`](build/workspace/apps-script/SETUP.md). Until the Worker has
  `WORKSPACE_URL` and `WORKSPACE_SECRET`, the page says the workspace isn't switched on yet.
- **Rebuilding the files:**
  - `python3 build/workspace/make_received.py` writes the record pages, `workspace/manifest.json` and the
    answer key.
  - `node build/workspace/render-pdfs.cjs` renders `workspace/files/fNN.pdf`. It needs Playwright.
  - `python3 build/workspace/make_templates.py` writes the Docs templates that were uploaded to the master
    folder. It needs openpyxl for the reference .xlsx copies; the Sheets themselves are built by the script's
    `setup()`.

## 🧭 Orientation and the Blueprints

Admins have **🧭 Orientation** in the top bar, with two tabs:
- **No blueprint opens inside this portal.** Every blueprint is read on the **Main Portal's 🧭 Blueprint page**; the old `#/blueprint` and `#/orientation` addresses forward there, and the top bar carries neither. `/blueprint.pdf` (in trainees' Handouts) is still built here, from this course's trainee slides (`trainee` in `js/blueprint-content.js`) through `LSHBlueprint.doc('trainee')` — the standard navy cover, numbered contents and points / where / tip layout, as real text — for the Portal's Blueprint page to link to.
  - **It republishes itself after every deploy.** The published copy is matched against `APP_BUILD` and the Worker's deployment id (`/version`, from `version_metadata` in `wrangler.json`). The first admin page open after a deploy rebuilds it.
  - Its slides are written for this course — five days, this case — so the runtime rewrite of the shared engine's EA/PA wording no longer applies to them. `js/blueprint-content.js` still rewrites it for the Handouts card.
- **🛠 Trainer blueprint** (admins only, never at a public address): a cover and 11 slides on running the course. It covers signing in, the Trainee Audit, day feedback, surprise tasks and roleplays, the Case File and the documents' 🔑 audit keys, the Case Workspace in Google Drive, Practice and the Skill Builders, Presenter view and the decks, SOP Reference and Trainer Cues, Batch Folders, Rankings and Content Studio, Activities, the feedback style and Trainee view.
  - **⬇ Download PDF:** a landscape PDF, one page per slide, stamped with the build and the deployment.
  - **Numbering:** the cover is the Cover (★), then the slides are 1 to N everywhere: the contents buttons, the counter under the slide (`Cover · 11 slides`, then `1 / 11` to `11 / 11`), each slide's header and footer, and the PDF's page footers. The cover isn't counted, so nothing says 12.
  - **Files:** the slides are in `js/blueprint-content.js`. `js/lsh-blueprint.js` is the same file on every LSH platform, and `js/lsh-blueprint-course.js` is the same on every LSH course: copy them from EA-PA-TRAINING when they change there.
  - **Test:** `.github/scripts/blueprint.cjs`.

## Building

`index.html` is generated from the **Case Management course's** `index.html` (Case-Management-Training, built from its `main` at `6993a3a`). That page is itself generated from the EA/PA portal, so the chain is EA/PA → CM → Medsum & Demand, the same as the Property Damage course.

To pick up engine changes:

```
python3 build/make_documents.py                                     # only if the case documents changed
python3 build/build.py ../Case-Management-Training/index.html      # path to the CM course's index.html
```

`build.py` rewords the CM page for this course, then inserts the content from `build/`. Every edit checks that its anchor exists, so the script stops with an error if the CM page changed that part. When that happens, update the anchor in `build.py` and run it again.

`index.html` has also been edited directly since it was last generated (shared scripts and engine changes from other
LSH courses). A rebuild keeps every script tag the committed page has, and prints how many other lines differ: check
those with `git diff` and carry them over before committing.

Carry new features by hand:

- from the PD course's `js/pd-updates.js` and `js/pd-skillbuilders.js` (or the CM originals) into `js/md-updates.js` and `js/md-skillbuilders.js`;
- `js/daily-activities.js` is the same file as in the CM course.

## Staying under Cloudflare's monthly request limit

Every request to this course's Worker (everything under `/api/`, and `/version`) counts toward Cloudflare's request limit for the whole account. The account is on Workers Paid: **10 million requests a month**, shared by every LSH site (the courses, LSH CaseWorks, the Training Portal and the rest). Past the limit, Cloudflare charges for every extra million, so one page that asks too often costs money for every site. Static files (the page, `js/`) don't count. `slides/`, `documents/` and `workspace/files/` now come from R2 through the Worker, so each of those files a browser loads (or re-checks) counts too: see *Documents in R2*.

So an open page asks the server sparingly (`POLL` in `index.html`), and not at all while its tab is in the background. When the tab is back, whatever came due runs then; a quick look at another tab (Google Meet) asks nothing:

| What | How often | Before |
|---|---|---|
| A trainee's access and today's task (`startApprovalPolling`) | every minute: their record (and today's task, on the dashboard) | every 45 s, the record read twice, also in the background |
| A Skill Builders attempt reset (`liveTick`) | every minute (the minute check above counts) | every 10 s |
| Trainer feedback and Focus items | every 2 minutes | every 45 s |
| Waiting for approval | every 15 s | every 8 s |
| Admin: Trainee Audit, Rankings, Trainee Feedback | every minute, every trainee in one request | every 30 s, one request per trainee |
| A new version (`/version`) | every 3 minutes | every 45 s, also in the background |
| The facilitator voice for AI feedback | every 10 minutes, not in the background | every 10 minutes |

That takes an open trainee page from about 10 requests a minute (4–5 in the background) to about 3 (none in the background), and an Admin on the Trainee Audit with 30 trainees from about 60 a minute to about 2.

Lists of records are read with `/api/storage/get-many` (up to 100 keys; for each key, the same rules and the same `md:` prefix as `/api/storage/get`), not one request per record: the Trainee Audit, Trainee Feedback, Daily Activities (each day's activities, the submissions to review, the feedback import) and, when the page opens, every day's published extra lessons and quiz questions. A trainee is signed out as revoked only when the server answers that their record is gone or not approved. A server that doesn't answer (offline, or switched off at the limit) no longer signs anyone out.

These changes are made in `index.html` and `js/daily-activities.js` here. If `index.html` is rebuilt from a CM page that doesn't have them yet, carry them over again: `requests.cjs` fails until you do.


## 🗄 Documents in R2

The document-heavy folders (`slides/`, `documents/`, `workspace/files/`) are kept in **Cloudflare R2**, the `DOCUMENTS` binding (bucket `lshtraining`, the same bucket the EA/PA course and LSH CaseWorks use), under `courses/md/` (e.g. `courses/md/slides/...`). `wrangler.json`'s `assets.run_worker_first` sends those paths to `worker.js`, and `docFromR2` answers from R2, with byte ranges (PDF viewers) and 304s for a file the browser already has.

- **Uploading:** `.github/workflows/r2-docs.yml` runs on every push to `main` that changes those folders: it uploads the files that changed and removes deleted ones (`.github/scripts/r2-sync.mjs`). **Actions → R2 documents → Run workflow** uploads every file (do this once, after setting the secret). It needs the repository secret `CLOUDFLARE_API_TOKEN` (a Cloudflare API token with *Workers R2 Storage: Edit*); until it's set, the run only prints a notice.
- **Fallback:** a file that isn't in R2 yet (the upload still running, or the token not set) comes from the Worker's static assets as before, and so does everything if the binding is missing or R2 fails. The files stay in the repository and in the deploy, so nothing breaks while R2 fills; once R2 has them all, the folders can be added to `.assetsignore` to leave them out of the deploy.
- **Requests:** these files now go through the Worker, so each one a browser loads or re-checks counts toward the account's 10 million Worker requests a month (and is one R2 read; 10 million a month are free). A class of 30 opening a few hundred slide images a day is roughly 100–200 thousand a month.
- **Checks:** `.github/scripts/r2-docs.mjs` (in *Checks*) serves a document from an in-memory R2: from R2 when it's there, byte ranges, 304s, HEAD, the static assets when it's missing or R2 fails, nothing else read from R2, and the `run_worker_first` list matching the folders.

## 🏅 Scorecards

Every approved trainee is on **Admin → 🏅 Scorecards** (also **🏅 Scorecards** on an admin's top bar) by themselves, with their scores: a new trainee, a new batch and a new score show with nothing done by hand (the page reads every `trainee:<id>` again once a minute while it's open; ↻ Refresh reads at once). A trainee sees their own on **🏅 My Scorecard** in the top bar (`#/scorecard`). It's the standard LSH Scorecard, `js/lsh-scorecard.js`, the same file in every linear LSH course: never edit it here, change it in all of them. What this course grades is `js/md-scorecard-setup.js`: each day's graded pieces are the rows of Day-by-Day Feedback's *Their work this day* (`dayEvidence`), from the trainee's record and `progress:<id>`. A day's score is the average of the pieces that count (the Knowledge Check, each Skill Builder, other AI-graded work, the random task); the Quick Checks, Live Roleplays and each AI-reviewed answer are shown under the day but not averaged, as the day's table says; a day is Passed at 70% (the Knowledge Check's pass mark) once every piece is scored, Needs work below it, In progress while one is still to do. The Overall is the average of the days with a score. Test: `.github/scripts/scorecard.cjs`.

## Checks

`.github/workflows/checks.yml` runs on every pull request and every push to `main`:

- JavaScript syntax, local files and JSON (`check-site.mjs`)
- every case document and handout exists, every document packet points at a real document, every lesson has its Presenter view script, and the Case Workspace files match their answer key (`check-data.mjs`)
- `wrangler deploy --dry-run`
- a browser smoke test that signs in and renders every slide (and its Presenter view script), Knowledge Check, page and Skill Builder part at desktop and phone width, and checks that the top bar fits on one row from 1181px to 2560px wide (`smoke.cjs`)
- a browser test of the 🧾 score table in View Detail → Day-by-Day Feedback: its six column headings and each row's score, reasons and grader's notes from seeded work (`score-table.cjs`)
- 🏅 Scorecards (`scorecard.cjs`): trainees registered in an existing batch and in a new one typed oddly (`b 11-28-26`, day-first `B281126`) are each listed once under B112826, and the picker lists it once; unapproved, rejected and archived trainees aren't; a trainee who registers while the page is open is taken in on the next read, with the score they then earn; a key the store lists with no record behind it doesn't stop the others; a trainee sees their own on 🏅 My Scorecard.
- a browser test of how often the page asks the server (`requests.cjs`): `get-many` gives a trainee only their own and public records and an Admin every one, reads this course's `md:` keys and refuses more than 100 keys. With the checks sped up, a trainee's page reads their record and today's task about once per check, checks for a new version rarely, and asks nothing while the tab is in the background (catching up when it's back) or on a quick switch to another tab and back. A server that doesn't answer doesn't sign the trainee out; a revoke does. The Trainee Audit reads every trainee in two requests.

To run them locally:

```
node .github/scripts/check-site.mjs
node .github/scripts/check-data.mjs
node .github/scripts/server.mjs 8787 &
node .github/scripts/smoke.cjs http://localhost:8787/
node .github/scripts/blueprint.cjs http://localhost:8787/
node .github/scripts/requests.cjs http://localhost:8787/
node .github/scripts/compliance-monitor.cjs http://localhost:8787/
node .github/scripts/score-table.cjs http://localhost:8787/
node .github/scripts/scorecard.cjs http://localhost:8787/
```

The smoke and requests tests need Playwright.

## Deploy (Cloudflare Workers)

1. **Worker:** the Worker is `medsumanddemandtraining` (the `name` in `wrangler.json` must match the Worker's name in Cloudflare). It deploys from `main` with `npx wrangler deploy`.
2. **KV:** the Worker binds the same `LSH_KV` namespace as EA/PA, CM and PD. **All keys for this course are stored under an `md:` prefix**, so its trainees, progress and settings never mix with EA/PA (no prefix), CM (`cm:`) or PD (`pd:`). To use a separate namespace, change the `id` in `wrangler.json`.
3. **Secrets** (the same as the other courses):
   - `MASTER_ADMIN_PASSWORD`: admin sign-in (the LSH Training Portal's master admin password: one password on every platform); setting it switches on secure mode. Set it as a Secret.
  - `AI_GATEWAY_SECRET`: optional (a Secret; the same value as on the Portal). When set, every AI call goes to the Main Portal's shared AI gateway (`/api/ai-gateway`): one master key pool and one shared budget for every call flow, counted per program. Without it this Worker uses its own `GEMINI_API_KEY` pool.
   - `GEMINI_API_KEY`: AI grading and roleplays. The name must be exactly this. Not needed when `AI_GATEWAY_SECRET` is set. `/version` names the provider that answers ("AI provider: …"); `none` there means every AI feature is answering an error.
   - `SESSION_SECRET`: optional.
   - `WORKSPACE_URL` and `WORKSPACE_SECRET`: the 🗂 Case Workspace (see `build/workspace/apps-script/SETUP.md`). The trainees' Google domain is `WS_DOMAIN` in `worker.js` and `CONFIG.DOMAIN` in `Code.gs`; change both together.
4. **Training Portal (optional):**
   - To have the Training Portal's **Progress & Feedback** page list this course's trainees, add the program to `PROGRAMS` in the portal's `functions/api/program-progress.js` with key prefix `md:`, 5 days and the course address.
   - The shared Call Sim is ☎ **LSH Voice's** (the training phone, opened through the Portal) and has no Medsum & Demand calls yet, so it shows as "coming soon" in 🧰 Tools. Admins can switch it to Live there once they exist (a trainer writes them in LSH Voice's 📚 Scenarios).

## 🎨 The standard page style

This program's look is the LSH standard, shared with the Training Portal and
the other four programs. The block that carries it sits at the end of the
`<style>` in `index.html`, marked **"The LSH standard page style"**, and is
byte-identical in all five programs.

**It is a vendored copy, not a link.** The Portal's `theme.css` — and the
"The standard page style" section of the Portal's README — is the source of
truth. Change it there first, then copy the block down into each program. The
copy is deliberate: every program deploys on its own, and no other site's
deploy can restyle this one.

What it does:

- The page sits on a photo behind a wash. Each program keeps **its own image**,
  pointed at by its own `body::before`; only the strength is shared (`.40`).
- The panels on top of it are translucent (`--surface-glass`, `--surface-blur`),
  so the backdrop carries on underneath instead of stopping at every card.
- The colour rules in the block are what the backdrop costs, not decoration.
  Text must clear WCAG AA (4.5:1, or 3:1 at 24px / 18.7px bold) against the
  **photo**, not against a white card that is no longer white. That is why
  `--ink-soft` is `#2B2F3E` rather than the `#5B6178` tuned for white, why
  orange is never used as lettering on the photo, and why a label on an orange
  fill is dark rather than white.

**The lesson deck** wears the Portal's look too (LSH Academy Index, LSH Elev8): `js/md-deck-style.js`, loaded after
`js/md-canva.js`, restyles only the deck a trainee steps through — the stage in the LSH frame (navy at the top fading to
gold at the bottom), a white slide card, IBM Plex Sans headings, mono pill tags, dark-navy Next with an orange underline,
gold progress dots. It changes no slide content and keeps every font size, padding and gap, so slides split into the
same pages and fit the same screens. Small orange lettering on white is `#9A5414` (AA).

Changing any surface here means re-checking contrast against the photo. The
audit that produced these numbers screenshots each view twice — normally and
with every glyph transparent — and scores each text run against the pixels
actually behind its own lettering.

## 🧑‍💼 Staff edition (self-paced)

LSH staff take this same course from its Staff card on the LSH Training Portal: same site, nothing a trainer runs. The Portal's ticket names the topic `STAFF MEDSUM AND DEMAND`; `worker.js` (`editionEnv`) then keeps their records under `mdstaff:`, apart from the trainees', and `js/lsh-staff.js` opens every video, hides rankings, Batch Sheet, Presenter view and trainer feedback, and says staff / admin instead of trainee / trainer. Nothing changes for trainees and trainers. Checked by `.github/scripts/staff-records.mjs` and `staff-walk.cjs`.
