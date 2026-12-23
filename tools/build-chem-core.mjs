// Builds /chem-core.js: the chemistry parts of app.js (SMILES and name parsing, structure naming, spectra
// prediction and structure drawing) plus the small public API in tools/chem-core-api.js, as one file that
// standalone pages (the NMR lab, the chemistry toolkit) can load without the 2 MB notebook.
//
// It follows every top-level function and constant in app.js that those entry points use (scope-aware, so a
// local variable never pulls in an unrelated top-level one) and copies them in their original order.
//
// Run after changing app.js:   npm i --no-save acorn eslint-scope@7 && node tools/build-chem-core.mjs
import * as acorn from 'acorn';
import * as escope from 'eslint-scope';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ENTRY = ['nameToSmiles', 'parseSmiles', 'smilesToScheme', 'smilesSVG', 'analyseDrawing', 'specGraph', 'predictSpectra', 'drawScheme', 'bbox', 'textW', 'normScheme'];

const src = fs.readFileSync(path.join(ROOT, 'app.js'), 'utf8');
const ast = acorn.parse(src, { ecmaVersion: 2022, ranges: true });
const sm = escope.analyze(ast, { ecmaVersion: 2022 });
const fn = ast.body[0].expression.callee, body = fn.body.body, scope = sm.acquire(fn);
const stmtOf = pos => { let lo = 0, hi = body.length - 1; while (lo <= hi) { const m = (lo + hi) >> 1; if (body[m].end < pos) lo = m + 1; else if (body[m].start > pos) hi = m - 1; else return m; } return -1; };
const defIdx = new Map();
for (const v of scope.variables) { const d = v.defs[0]; if (d) defIdx.set(v.name, stmtOf(d.name.range[0])); }
const uses = body.map(() => new Set());
for (const v of scope.variables) for (const r of v.references) { const i = stmtOf(r.identifier.range[0]); if (i >= 0) uses[i].add(v.name); }
const need = new Set(), stmts = new Set(), todo = ENTRY.map(n => { if (!defIdx.has(n)) throw new Error('app.js has no top-level ' + n); return defIdx.get(n); });
while (todo.length) { const i = todo.pop(); if (i == null || i < 0 || stmts.has(i)) continue; stmts.add(i); for (const n of uses[i]) if (!need.has(n)) { need.add(n); todo.push(defIdx.get(n)); } }
// methods added to needed constructors (X.prototype.y = …)
body.forEach((n, i) => {
  if (stmts.has(i) || n.type !== 'ExpressionStatement' || n.expression.type !== 'AssignmentExpression' || n.expression.left.type !== 'MemberExpression') return;
  let o = n.expression.left.object; while (o.type === 'MemberExpression') o = o.object;
  if (o.type === 'Identifier' && need.has(o.name)) stmts.add(i);
});
const code = [...stmts].sort((a, b) => a - b).map(i => src.slice(body[i].start, body[i].end)).join('\n');
const api = fs.readFileSync(path.join(ROOT, 'tools', 'chem-core-api.js'), 'utf8');
const out = '/* Bondline chemistry core: SMILES and name parsing, structure naming, spectra prediction and structure drawing,\n' +
  '   copied from app.js by tools/build-chem-core.mjs. Do not edit by hand: change app.js or tools/chem-core-api.js and rebuild. */\n' +
  "(function(){'use strict';\n" + code + '\n' + api + '})();\n';
fs.writeFileSync(path.join(ROOT, 'chem-core.js'), out);
console.log('chem-core.js: ' + stmts.size + ' statements, ' + Math.round(out.length / 1024) + ' KB');
