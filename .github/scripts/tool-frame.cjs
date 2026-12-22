// 🗂 LSH CaseWorks opened from the course (js/md-skillbuilders.js openTool): the trainee's own case (?mock=MC-xx, js/md-practice.js
// mdOpenMyCase) stays open when they move it out of the in-course frame with its "New tab" button (the button the frame offers
// when a sign-in won't stay inside a frame).
// Usage: node .github/scripts/tool-frame.cjs [baseUrl]   (needs playwright and the local server, like smoke.cjs)
const { chromium } = require('playwright');
const signIn = require('./sign-in.cjs');
const BASE = process.argv[2] || 'http://localhost:8787/';
(async () => {
    const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
    const page = await browser.newPage({ viewport: { width: 1366, height: 900 } });
    const failures = [];
    page.on('pageerror', e => failures.push(`page error: ${e.message}`));
    await page.route(/^https:\/\/lshcasemanagementtraining-trainingcrm\.pages\.dev/, r => r.fulfill({ status: 200, contentType: 'text/html', body: '<p>LSH CaseWorks</p>' }));
    await page.goto(BASE, { waitUntil: 'load' });
    await signIn(page, 'Frame', 'Check' + Math.random().toString(36).replace(/[^a-z]/g, '').slice(0, 6), 'B100926');
    const r = await page.evaluate(() => {
        const opened = [];
        window.open = (u) => { opened.push(String(u)); return null; };   // a blocked pop-up: the case opens in the frame
        const c = mdLabCase();
        mdOpenMyCase();
        // the frame on screen: the shell keeps one iframe per tool and hides all but the open one
        const all = [...document.querySelectorAll('#md-toolframe iframe')];
        const frame = all.find(f => f.style.display !== 'none'), tab = document.querySelector('#md-toolframe .md-tf-newtab');
        if (!frame || !tab) return { err: 'LSH CaseWorks did not open in the frame' };
        tab.click();
        return { mock: c && c.caseworx, frame: frame.src, tab: opened[opened.length - 1] || '', frames: all.map(f => f.outerHTML.slice(0, 400)).join(' | '), shell: (document.getElementById('md-toolframe') || {}).hidden, ua: navigator.userAgent };
    });
    if (r.err) failures.push(r.err);
    else {
        // what the trainee sees: the frame has loaded their case (its page, not just its attribute)
        let loaded = '';
        for (let i = 0; i < 50 && !loaded; i++) {
            loaded = (page.frames().find(f => f !== page.mainFrame() && /lshcasemanagementtraining-trainingcrm/.test(f.url())) || { url: () => '' }).url();
            if (!loaded) await page.waitForTimeout(100);
        }
        r.frame = loaded || r.frame;
        if (!r.frame.includes('mock=' + r.mock)) failures.push(`the frame should open the trainee's case ${r.mock}: ${r.frame} (frames: ${r.frames}; shell hidden: ${r.shell}; ${r.ua})`);
        if (!r.tab.includes('mock=' + r.mock)) failures.push(`New tab should open the same case (${r.mock}), opened ${r.tab}`);
    }
    await browser.close();
    if (failures.length) { console.log(`Tool frame test FAILED:\n - ${failures.join('\n - ')}`); process.exit(1); }
    console.log("Tool frame: LSH CaseWorks opens the trainee's own case, and New tab keeps it.");
})().catch(e => { console.error(e); process.exit(1); });
