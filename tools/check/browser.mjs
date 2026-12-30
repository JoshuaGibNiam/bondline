// Opens every page on a phone and a desktop with the real security headers, then tries a few things in the notebook.
// Add  pages  or  app  to run only that half.
//   npm i --no-save playwright && npx playwright install chromium && node tools/check/browser.mjs
// Fails on script errors, missing files, anything the security header blocks, and pages that scroll sideways.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const ROOT = path.resolve(import.meta.dirname, '../..');
const csp = fs.readFileSync(ROOT + '/_headers', 'utf8').match(/Content-Security-Policy: (.*)/)[1].replace('; upgrade-insecure-requests', '');
const TYPE = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', css: 'text/css', png: 'image/png', woff2: 'font/woff2', webmanifest: 'application/manifest+json' };
const server = http.createServer((q, r) => {
  let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
  if (f.endsWith('/')) f += 'index.html';
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': TYPE[f.split('.').pop()] || 'application/octet-stream', 'content-security-policy': csp });
  fs.createReadStream(f).pipe(r);
});
await new Promise(y => server.listen(0, '127.0.0.1', y));
const BASE = `http://127.0.0.1:${server.address().port}`, browser = await chromium.launch(), bad = [];
const SIZE = { phone: { viewport: { width: 360, height: 740 }, isMobile: true, hasTouch: true }, desktop: { viewport: { width: 1280, height: 800 } } };

async function open(size, name) {
  const c = await browser.newContext({ ...SIZE[size], serviceWorkers: 'block' });
  // Only this copy of the site: no Firebase, no payments, no visitor statistics.
  await c.route(u => !u.href.startsWith(BASE) || u.pathname.startsWith('/api/'), r => r.abort());
  const p = await c.newPage(), at = m => bad.push(`${name} (${size}): ${m}`);
  p.on('pageerror', e => at('script error: ' + e.message.slice(0, 200)));
  p.on('console', m => { if (m.type() === 'error' && /Content Security Policy/.test(m.text())) at('blocked by the security header: ' + m.text().slice(0, 160)); });
  p.on('response', r => { if (r.status() >= 400) at(`${r.status()} ${r.url().replace(BASE, '')}`); });
  return p;
}

// ---- every page ----
const urls = execFileSync('git', ['ls-files', '-co', '--exclude-standard', '*.html'], { cwd: ROOT, encoding: 'utf8' }).trim().split('\n')
  .filter(f => !f.startsWith('tools/')).map(f => '/' + f.replace(/index\.html$/, '')).concat('/?app', '/?app&whatsnew', '/?app&mistakes', '/?app&sheets');
const only = process.argv[2];
const jobs = only === 'app' ? [] : Object.keys(SIZE).flatMap(s => urls.map(u => [s, u]));
await Promise.all(Array.from({ length: +process.env.WORKERS || 4 }, async () => {
  for (let j; (j = jobs.shift());) {
    const [size, u] = j, p = await open(size, u);
    try {
      await p.goto(BASE + u, { waitUntil: 'load', timeout: 45000 }); await p.waitForTimeout(400);
      const over = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (over > 1) bad.push(`${u} (${size}): scrolls sideways by ${over}px`);
    } catch (e) { bad.push(`${u} (${size}): ${e.message.split('\n')[0]}`); }
    await p.context().close();
  }
}));

// ---- the notebook ----
const tests = [], test = (name, size, fn) => { if (only !== 'pages') tests.push(run(name, size, fn)); };
const run = async (name, size, fn) => {
  const p = await open(size, name);
  try { await fn(p); console.log('ok  ', name); } catch (e) { bad.push(`${name}: ${e.message.split('\n').slice(0, 4).join(' ')}`); }
  await p.context().close();
};
const LATE = /\/(sq-\d+|sq-kw|course-easy-\d|course-deep-[2-7])\.js$/, UNIT = '/?app&course=cie&unit=pu-atom', FIRST = '.co-unit .nm-sec h2';
test('a lesson waits for its late files, then shows all of it', 'phone', async p => {
  let go; const gate = new Promise(y => { go = y; });
  await p.route(LATE, async r => { await gate; await r.continue(); });
  await p.goto(BASE + UNIT, { waitUntil: 'commit' }); await p.locator('#coPage [role=status]').waitFor();
  assert.equal(await p.locator('.co-unit').count(), 0);
  go(); await p.locator('.co-unit').waitFor();
  assert.match(await p.locator(FIRST).first().textContent(), /plain words/);
  assert.ok(await p.locator('.sq-card').count() > 0, 'structured questions are missing');
});
test('leaving before the lesson loads does not pull you back', 'desktop', async p => {
  let go; const gate = new Promise(y => { go = y; });
  await p.route(LATE, async r => { await gate; await r.continue(); });
  await p.goto(BASE + UNIT, { waitUntil: 'commit' }); await p.locator('#coPage [role=status]').waitFor();
  await p.locator('#brandHome').click(); go();
  await p.waitForFunction(() => window.BL_LATE.done); await p.waitForTimeout(200);
  assert.equal(await p.locator('.co-unit').isVisible(), false);
});
test('a lesson still opens if the late files fail', 'desktop', async p => {
  await p.route(LATE, r => r.abort());
  await p.goto(BASE + UNIT, { waitUntil: 'commit' }); await p.locator('.co-unit').waitFor();
});
test('a unit quiz starts and marks an answer', 'phone', async p => {
  await p.goto(BASE + UNIT, { waitUntil: 'commit' }); await p.locator('[data-coquiz]').first().click();
  await p.locator('.qz-opts button, [data-coans]').first().click();
  await p.locator('.qz-verdict').first().waitFor();
});
const pass = p => p.addInitScript(() => { localStorage.setItem('bondline.welcomed', '1'); localStorage.setItem('bondline.ent', JSON.stringify({ passUntil: Date.now() + 864e5 })); });
for (const pro of [false, true]) test(`written answers use the ${pro ? 'Pro' : 'free'} marker`, 'phone', async p => {
  if (pro) await pass(p); await p.goto(BASE + UNIT, { waitUntil: 'commit' }); await p.locator('.co-unit').waitFor();
  const r = await p.evaluate(() => {
    const q = Object.values(window.BL_SQ).flat().find(q => q.parts.some(x => x.kw)), i = q.parts.findIndex(x => x.kw), el = document.body.appendChild(document.createElement('div')), st = window.BLSQ.newState(q);
    st.ans[i] = 'It is insoluble so the reaction is slow'; window.BLSQ.markAll(q, st); window.BLSQ.markView(el, q, st); return { by: st.by[i], note: !!el.querySelector('[data-sqpro]') };
  });
  assert.deepEqual(r, pro ? { by: 'full', note: false } : { by: 'kw', note: true });
  if (!pro) { await p.evaluate(() => document.querySelector('[data-sqpro]').click()); await p.locator('#proBody .pro-why').waitFor(); }
});
for (const pro of [false, true]) test(`the drawing page uses the ${pro ? 'Pro' : 'free'} sketch reader`, 'desktop', async p => {
  if (pro) await pass(p); await p.goto(BASE + '/draw/'); await p.waitForFunction(() => window.BLInkMol && window.BLInkMol.ready());
  await p.evaluate(() => { const run = window.BLInk.run; window.BLInk.run = (s, o) => { window.wasQuick = o.quick; return run(s, o); }; });
  const b = await p.locator('.dw-pad svg').first().boundingBox(), at = [[90, 200], [150, 165], [210, 200]];
  for (let k = 0; k < 2; k++) { await p.mouse.move(b.x + at[k][0], b.y + at[k][1]); await p.mouse.down(); await p.mouse.move(b.x + at[k + 1][0], b.y + at[k + 1][1], { steps: 8 }); await p.mouse.up(); }
  await p.locator('.dw-out h2', { hasText: /propane/i }).waitFor({ timeout: 8000 });
  assert.equal(await p.evaluate(() => window.wasQuick), !pro); assert.equal(await p.locator('.dw-out a[href*=pricing]').count(), pro ? 0 : 1);
});
const day = n => { const d = new Date(Date.now() - n * 864e5); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(x => String(x).padStart(2, '0')).join('-'); };
const learner = (p, o = {}) => p.addInitScript(o => { if (sessionStorage.i) return; sessionStorage.i = 1; localStorage.setItem('bondline.welcomed', '1'); for (const k in o) localStorage.setItem(k, JSON.stringify(o[k])); },
  { 'bondline.updSeen': 53, 'bondline.daylog': { [day(1)]: { n: 9, ok: 5 }, [day(0)]: { n: 9, ok: 5 } }, ...o });
const CARDS = '#piScrim:not([hidden])';
test('the Pro cards open once for someone who uses the app, and lead to the plans', 'phone', async p => {
  await learner(p); await p.goto(BASE + '/?app'); await p.locator(CARDS).waitFor({ timeout: 25000 });
  for (let k = 0; k < 4; k++) await p.locator('#piFoot .primary').click();
  const trial = await p.evaluate(() => `${window.BONDLINE_PRO.trialDays} days free, then ${window.BONDLINE_PRO.price.monthly} a month`);
  assert.match(await p.locator('.pi-price').textContent(), new RegExp(trial.replace('$', '\\$')));
  await p.locator('#piFoot .primary').click(); await p.locator('#proScrim:not([hidden]) .pro-plans').waitFor();
  assert.equal(await p.locator(CARDS).count(), 0);
  await p.reload(); await p.waitForTimeout(8000); assert.equal(await p.locator(CARDS).count(), 0);
});
test('the Pro cards stay away from new people and from lessons', 'phone', async p => {
  await learner(p, { 'bondline.daylog': {} }); await p.goto(BASE + '/?app'); await p.waitForTimeout(8000); assert.equal(await p.locator(CARDS).count(), 0);
  await p.evaluate(d => localStorage.setItem('bondline.daylog', JSON.stringify(d)), { [day(1)]: { n: 20, ok: 9 }, [day(0)]: { n: 9, ok: 5 } });
  await p.goto(BASE + UNIT); await p.waitForTimeout(8000); assert.equal(await p.locator(CARDS).count(), 0);
});
test('with Pro, each card opens its feature', 'desktop', async p => {
  await learner(p, { 'bondline.ent': { passUntil: Date.now() + 864e5 } }); await p.goto(BASE + '/?app&pro=tour');
  await p.locator(CARDS + ' [data-pi=go]').click(); await p.locator('#ppScrim:not([hidden])').waitFor(); assert.equal(await p.locator(CARDS).count(), 0);
});
test('the Back button on Bondle goes back', 'desktop', async p => {
  await p.goto(BASE + '/guides/'); await p.evaluate(() => { location.href = '/bondle/'; }); await p.waitForURL('**/bondle/');
  await p.locator('#help[open] .dlg-x button').click(); // first-time visitors get the rules, which cover the button
  await p.locator('[data-back]').click(); await p.waitForURL('**/guides/');
});
test('colours: black and orange by default, and a choice someone made is kept', 'desktop', async p => {
  const look = async saved => {
    await p.evaluate(v => { localStorage.setItem('bondline.welcomed', '1'); v ? localStorage.setItem('bondline.appearance', JSON.stringify(v)) : localStorage.removeItem('bondline.appearance'); }, saved);
    await p.goto(BASE + '/?app', { waitUntil: 'commit' }); await p.locator('.h7-hero').waitFor();
    return p.evaluate(() => [document.documentElement.dataset.scheme || 'copper', document.documentElement.dataset.mode || 'auto'].join(' '));
  };
  await p.goto(BASE + '/guides/');
  assert.equal(await look(null), 'coral dark');
  assert.equal(await look({ scheme: 'copper', mode: 'auto' }), 'coral dark');       // the old default, saved without being chosen
  assert.equal(await look({ scheme: 'copper', mode: 'light' }), 'coral light');
  assert.equal(await look({ scheme: 'malachite', mode: 'auto' }), 'malachite auto');
  assert.equal(await look({ scheme: 'copper', mode: 'auto', v: 2 }), 'copper auto');
});
test('pricing: the cheapest plan is worked out from the real prices, and course sizes match the app', 'phone', async p => {
  await p.goto(BASE + '/pricing/');
  assert.equal(await p.locator('[name=months]:checked').count(), 0);   // nothing is chosen for the visitor
  const P = await p.evaluate(() => { const c = window.BONDLINE_PRO, n = k => +c.price[k].slice(3); return { m: n('monthly'), x: n('exam'), s: n('semester'), xm: c.examDays / 30, sm: c.passDays / 30 }; });
  for (let n = 1; n <= 5; n++) {
    await p.locator(`.pick-o label:nth-child(${n})`).click();
    const cost = { monthly: P.m * n, exam: n <= P.xm ? P.x : 1e9, semester: n <= P.sm ? P.s : 1e9 };
    const tag = p.locator('.plan:has(.low)'); assert.equal(await tag.count(), 1);
    assert.equal(cost[await tag.getAttribute('data-plan')], Math.min(...Object.values(cost)), `${n} months`);
  }
  const page = await p.evaluate(() => [...document.querySelectorAll('[data-course]')].map(e => `${e.dataset.course} ${e.dataset.units} units · ${e.dataset.questions} questions`).sort());
  await p.evaluate(() => localStorage.setItem('bondline.welcomed', '1'));
  await p.goto(BASE + '/?app&course', { waitUntil: 'commit' }); await p.locator('.co-ccard').first().waitFor();
  await p.waitForFunction(() => window.BL_LATE && window.BL_LATE.done);
  assert.deepEqual(page, await p.evaluate(() => [...document.querySelectorAll('.co-ccard')].map(e => e.dataset.coc + ' ' + e.querySelector('.co-cm').textContent.trim()).sort()));
});
const returning = p => p.addInitScript(() => {
  if (sessionStorage.seeded) return; sessionStorage.seeded = 1; localStorage.setItem('bondline.welcomed', '1');
  localStorage.setItem('bondline.ann', JSON.stringify({ at: Date.now(), d: { on: true, id: 't', text: 'A test announcement' } }));
});
const shown = p => p.evaluate(() => ['#bxAnn', '#toast', '#bxHeard'].filter(s => { const e = document.querySelector(s); return e && e.getClientRects().length; }));
test('Home shows one message at a time, and other pages none', 'phone', async p => {
  await returning(p); await p.goto(BASE + '/?app', { waitUntil: 'commit' });
  for (let i = 0; i < 8; i++) { await p.waitForTimeout(500); const m = await shown(p); assert.ok(m.length < 2, 'together: ' + m); }
  assert.equal((await shown(p)).length, 1);
  await p.locator('[data-mb=notes]').tap(); await p.waitForTimeout(300);
  assert.deepEqual(await shown(p), []);
});
test('an achievement waits until the quiz question is out of the way', 'phone', async p => {
  await returning(p); await p.goto(BASE + UNIT, { waitUntil: 'commit' });
  // The app records what's already earned, silently, before it announces anything new.
  await p.waitForFunction(() => Object.values(localStorage).some(v => v.includes('"seeded"')));
  await p.locator('[data-coquiz]').first().click();
  await p.locator('.qz-opts button, [data-coans]').first().click(); await p.locator('.qz-verdict').first().waitFor();
  await p.waitForTimeout(3000); assert.equal(await p.locator('.ach-pop.on').count(), 0); assert.deepEqual(await shown(p), []);
  await p.locator('[data-mb=home]').tap(); await p.locator('.ach-pop.on').waitFor({ timeout: 6000 });
});
test('a drawing in a phone note is clear to read, scrolls, and can be edited', 'phone', async p => {
  await returning(p); await p.goto(BASE + '/?app', { waitUntil: 'commit' }); await p.locator('[data-mb=notes]').tap();
  await p.locator('#openSide').tap(); await p.getByText('SN2: hydroxide').last().tap();
  const cv = p.locator('#blocks .canvas-wrap').first(), svg = cv.locator('.scheme-svg'), draw = cv.locator('.l-content');
  await cv.evaluate(e => e.scrollIntoView({ block: 'center' })); await p.waitForTimeout(300);
  const o = await cv.evaluate(e => { const r = x => x.getBoundingClientRect(), s = r(e.querySelector('.svg-scroll')), b = e.closest('.block');
    return [e.querySelector('.zoom'), b.querySelector('.block-tools')].map(x => r(x).top >= s.bottom - 1); });
  assert.deepEqual(o, [true, true], 'controls cover the drawing');
  const small = await p.locator('.zoom button:visible, .block-tools button:visible, .nh-b:visible').evaluateAll(a => a.filter(e => e.offsetWidth < 44 || e.offsetHeight < 44).length);
  assert.equal(small, 0, 'small buttons');
  const at = async () => { const b = await cv.boundingBox(); await p.touchscreen.tap(b.x + b.width * .5, b.y + 25); await p.waitForTimeout(250); };
  const was = await draw.innerHTML(); await at(); assert.equal(await draw.innerHTML(), was, 'reading a drawing changed it');
  assert.match(await svg.evaluate(e => getComputedStyle(e).touchAction), /pan-x/);
  await p.locator('#palette [data-tool="el:N"]').evaluate(e => e.click()); await at(); assert.notEqual(await draw.innerHTML(), was, 'picking a tool did not start editing');
});
test('phone navigation: one bar, and everything from the old rail is reachable', 'phone', async p => {
  await returning(p); await p.goto(BASE + '/?app', { waitUntil: 'commit' }); await p.locator('[data-mb=acct]').tap();
  for (const k of ['streak', 'bondle', 'study', 'classes']) await p.locator(`#acctMenu [data-mi=${k}]`).waitFor();
  await p.locator('#acctMenu [data-mi=study]').tap(); assert.equal(await p.locator('#studyPage, #sdPage').first().isVisible(), true);
  await p.locator('[data-mb=practice]').tap(); assert.equal((await p.locator('#openSide').innerText()).trim(), 'Courses');
  await p.locator('#openSide').tap(); await p.locator('#coSide').waitFor(); assert.equal(await p.locator('.rail').isVisible(), false);
});

test('the landing page checks the arrows a visitor draws, then runs the reaction', 'desktop', async p => {
  await p.goto(BASE + '/', { waitUntil: 'load' }); const say = p.locator('.lp-say'); await p.getByText('lone pair on oxygen').waitFor();
  // The moving background is ready, or this browser has no WebGL and shows the plain page.
  await p.locator('.lp-inked, .lp-flat').first().waitFor({ timeout: 20000 }); await p.locator('.lp-sn2').scrollIntoViewIfNeeded(); await p.waitForTimeout(300);
  const at = (x, y) => p.evaluate(([x, y]) => { const q = new DOMPoint(x, y).matrixTransform(document.querySelector('.lp-sn2').getScreenCTM()); return [q.x, q.y]; }, [x, y]);
  const drag = async (a, b) => { await p.mouse.move(...await at(...a)); await p.mouse.down(); await p.mouse.move(...await at(...b), { steps: 4 }); await p.mouse.up(); };
  const O = [-242, -20], C = [0, 0], BOND = [60, 0], BR = [114, 0];
  await drag(C, O); assert.match(await say.innerText(), /start where the electrons are/);
  await drag(O, BR); assert.match(await say.innerText(), /^Not there/);
  await drag(O, C); assert.match(await say.innerText(), /^Yes/);
  await p.mouse.click(...await at(...BOND)); await p.mouse.click(...await at(...BR));   // tapping works too
  await p.getByText('You made methanol').waitFor({ timeout: 8000 });
  await p.locator('.lp-final [data-lp-open]').click(); await p.locator('.lp-off .app').waitFor();
});

await Promise.all(tests);
await browser.close(); server.close();
if (bad.length) { console.error('\n' + [...new Set(bad)].join('\n') + `\n\n${bad.length} problem(s)`); process.exit(1); }
console.log(only === 'app' ? 'Notebook checks passed.' : `Browser checks passed (${urls.length} addresses, phone and desktop).`);
