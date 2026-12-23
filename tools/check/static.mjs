// Quick checks that need nothing installed:  node tools/check/static.mjs
// Script syntax, broken links, inline scripts the security header would block, the sitemap, and the file lists in loader.js and sw.js.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
const ROOT = path.resolve(import.meta.dirname, '../..'); process.chdir(ROOT);
const files = execFileSync('git', ['ls-files', '-co', '--exclude-standard'], { encoding: 'utf8' }).trim().split('\n').filter(f => fs.existsSync(f));
const bad = [], read = f => fs.readFileSync(f, 'utf8');

for (const f of files.filter(f => /\.m?js$/.test(f) && !f.startsWith('vendor/'))) {
  const r = spawnSync(process.execPath, ['--check', f], { encoding: 'utf8' });
  if (r.status) bad.push(`${f}: syntax error\n${r.stderr.split('\n').slice(0, 5).join('\n')}`);
}

const pages = files.filter(f => f.endsWith('.html') && !f.startsWith('tools/'));
const short = new Set(read('_redirects').split('\n').filter(l => l.startsWith('/')).map(l => l.split(/\s+/)[0]));
const ids = {}, idsOf = f => ids[f] ||= new Set([...read(f).matchAll(/\sid="([^"]+)"/g)].map(m => m[1]));
for (const f of pages) {
  const h = read(f), dir = '/' + (path.dirname(f) === '.' ? '' : path.dirname(f) + '/');
  if (/<script(?![^>]*\ssrc=)(?![^>]*json)[^>]*>/.test(h)) bad.push(`${f}: inline <script> (blocked by the security header)`);
  for (const m of h.matchAll(/<[a-z][^>]*\son[a-z]+="[^"]*"/g)) bad.push(`${f}: inline event handler (blocked by the security header): ${m[0].slice(0, 90)}`);
  for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) try { JSON.parse(m[1]); } catch { bad.push(`${f}: structured data is not valid JSON`); }
  for (const m of h.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const l = m[1].replace(/^https:\/\/bondline\.site\/?/, '/').replace(/&amp;/g, '&');
    if (/^([a-z]+:|\/\/)/i.test(l) || /['$]/.test(l)) continue;
    const [addr, frag] = l.split('#'), p = addr.split('?')[0];
    if (short.has(p.replace(/\/$/, ''))) continue;
    let t = p ? path.join('.', path.posix.resolve(dir, p)) : f;
    if (fs.existsSync(t) && fs.statSync(t).isDirectory()) t = path.join(t, 'index.html');
    if (!fs.existsSync(t)) bad.push(`${f}: broken link ${m[1]}`);
    // The toolkit and the notebook read the part after # themselves.
    else if (frag && !frag.includes('=') && t.endsWith('.html') && !/^(toolkit\/|index)/.test(t) && !idsOf(t).has(frag)) bad.push(`${f}: nothing has the id in ${m[1]}`);
  }
}

const listed = new Set([...read('sitemap.xml').matchAll(/<loc>https:\/\/bondline\.site(\/.*?)<\/loc>/g)].map(m => m[1]));
const own = new Set(pages.filter(f => f.endsWith('index.html') && !/name="robots" content="[^"]*noindex/.test(read(f))).map(f => '/' + f.slice(0, -10)));
for (const u of own) if (!listed.has(u)) bad.push(`sitemap.xml: ${u} is missing`);
for (const u of listed) if (!own.has(u)) bad.push(`sitemap.xml: ${u} doesn't exist or is noindex`);

const cached = [...read('sw.js').matchAll(/"\.\/([^"]*)"/g)].map(m => m[1]);
for (const c of cached) if (c && !fs.existsSync(c)) bad.push(`sw.js: ${c} doesn't exist, so the offline copy would never install`);
for (const [, c] of read('loader.js').matchAll(/'([\w.-]+\.js)'/g)) if (!cached.includes(c)) bad.push(`loader.js: ${c} isn't in the offline list in sw.js`);

if (bad.length) { console.error(bad.join('\n') + `\n\n${bad.length} problem(s)`); process.exit(1); }
console.log(`Static checks passed (${pages.length} pages).`);
