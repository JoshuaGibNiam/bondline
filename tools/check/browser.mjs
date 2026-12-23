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
const LATE = /\/(sq-\d+|course-easy-\d|course-deep-[2-7])\.js$/, UNIT = '/?app&course=cie&unit=pu-atom', FIRST = '.co-unit .nm-sec h2';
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
test('the Back button on Bondle goes back', 'desktop', async p => {
  await p.goto(BASE + '/guides/'); await p.evaluate(() => { location.href = '/bondle/'; }); await p.waitForURL('**/bondle/');
  await p.locator('[data-back]').click(); await p.waitForURL('**/guides/');
});

await Promise.all(tests);
await browser.close(); server.close();
if (bad.length) { console.error('\n' + [...new Set(bad)].join('\n') + `\n\n${bad.length} problem(s)`); process.exit(1); }
console.log(only === 'app' ? 'Notebook checks passed.' : `Browser checks passed (${urls.length} addresses, phone and desktop).`);
