/* Bondline analytical lab: the instrument wing (v1.50). The room, the shared sample shelf, the panel toolkit and the plot.
   Every instrument reads the same shelf, so anything made on the free bench can go into any machine. */
(function () {
  'use strict';
  var LAB = window.LAB, A = window.ANA; if (!LAB || !LAB.R || !A) return;
  var T = LAB.T, PR = LAB.props, H = LAB.BENCH_H, M = LAB.mat;
  LAB.wing = true;
  LAB.areas.push([-5.72, 5.3, -5.08, 6.9], [-7.75, 6.4, -1.25, 17.85]);

  // ---------- the room: x −8…−1, z 6.12…18.12 ----------
  var G = new T.Group(); LAB.scene.add(G);
  function slab(w, d, mat, x, y, z, up) { var m = new T.Mesh(new T.PlaneGeometry(w, d), mat); m.rotation.x = up ? -Math.PI / 2 : Math.PI / 2; m.position.set(x, y, z); m.receiveShadow = true; G.add(m); }
  slab(7, 12.1, LAB.floorMat, -4.5, 0.001, 12.12, true);
  slab(7, 12.1, M(0xf7f8fa, { roughness: 1, emissive: 0x55585c }), -4.5, 3, 12.12);
  [[7, 0.12, -4.5, 18.2], [0.12, 12.2, -8.06, 12.1], [0.12, 12.2, -0.94, 12.1]].forEach(function (w) { var m = LAB.box(w[0], 3, w[1], LAB.wallMat, w[2], 1.5, w[3], G, false); LAB.blockers.push(m); });
  LAB.box(1.8, 3, 0.02, LAB.wallMat, -7.1, 1.5, 6.13, G, false); LAB.box(3.8, 3, 0.02, LAB.wallMat, -2.85, 1.5, 6.13, G, false); LAB.box(1.3, 0.8, 0.02, LAB.wallMat, -5.4, 2.6, 6.13, G, false);
  var lampM = new T.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
  for (var i = 0; i < 4; i++) for (var j = 0; j < 2; j++) LAB.box(1.2, 0.03, 0.5, lampM, -6.2 + j * 3.4, 2.985, 7.9 + i * 2.9, G, false);
  LAB.plane(1.1, 0.2, LAB.label([['INSTRUMENT WING', 74, '#fff', 800, 16]], { w: 760, h: 130, bg: '#1f5fd1' }), -5.4, 2.42, 5.985, Math.PI);
  LAB.plane(1.1, 0.2, LAB.label([['MAIN LAB', 74, '#fff', 800, 16]], { w: 760, h: 130, bg: '#1f5fd1' }), -5.4, 2.42, 6.15, 0, G);
  LAB.bench(-8, 7.0, -7.25, 16.6, { faces: ['e'], tag: 'wingw' }); LAB.bench(-1.75, 7.0, -1, 16.6, { faces: ['w'], tag: 'winge' });
  LAB.bench(-5.15, 8.1, -3.85, 11.9, { faces: ['w', 'e'], tag: 'wi1' }); LAB.bench(-5.15, 13.0, -3.85, 16.8, { faces: ['w', 'e'], tag: 'wi2' });
  LAB.bench(-7.1, 17.45, -1.9, 18.12, { faces: ['n'], tag: 'desk' });
  [[-6.6, 9.4], [-2.4, 9.4], [-6.6, 14.2], [-2.4, 14.6], [-4.5, 17.05]].forEach(function (p) { var s = PR.stool(); s.position.set(p[0], 0, p[1]); G.add(s); });
  // the wing's meshes are skipped while you are far away in the main lab
  LAB.tick(function () { G.visible = LAB.player.pos.z > 1.5 || !!(LAB.current() && LAB.current().wing); });
  LAB.wingGroup = G;

  // ---------- slots: where each instrument stands and which way it faces ----------
  function slot(wall, n) {
    if (wall === 'W') return { x: -7.6, z: 7.7 + n * 1.62, r: Math.PI / 2, dx: 1, dz: 0 };
    if (wall === 'E') return { x: -1.4, z: 7.7 + n * 1.62, r: -Math.PI / 2, dx: -1, dz: 0 };
    if (wall === 'S') return { x: -6.4 + n * 1.9, z: 17.78, r: Math.PI, dx: 0, dz: -1 };
    var i2 = wall[0] === '2', west = wall[1] === 'w'; return { x: west ? -4.83 : -4.17, z: (i2 ? 13.65 : 8.75) + n * 1.25, r: west ? -Math.PI / 2 : Math.PI / 2, dx: west ? -1 : 1, dz: 0 };
  }

  // ---------- shelf ----------
  var KEY = 'bondline.lab.shelf', SH = LAB.shelf = { list: [], cur: null };
  try { var sv = JSON.parse(localStorage.getItem(KEY) || 'null'); if (sv && Array.isArray(sv.list)) { (sv.custom || []).forEach(function (c) { try { if (!A.O[c.id]) { A.O[c.id] = c; A.COMP['o:' + c.id] = { z: c.z || 0, pk: c.pk, el: {}, n: c.name, L: 30, org: c.id }; var t = {}; t['o:' + c.id] = 1; A.CH['o:' + c.id] = { id: 'o:' + c.id, name: c.name, f: c.f, t: t, org: c.id, M: c.M, user: 1 }; A.LIST.push(A.CH['o:' + c.id]); } } catch (e) {} }); SH.list = sv.list.slice(0, 24).filter(function (b) { return b && b.t && b.dry && Object.keys(b.t).every(known) && Object.keys(b.dry).every(function (k) { return A.CH[k]; }); }); } } catch (e) {}
  function known(k) { return !!(A.COMP[k] || (k.slice(0, 2) === 'm:' && A.W[k.slice(2)]) || (k.slice(0, 2) === 'x:' && A.CH[k])); }
  if (!SH.list.length) { var b0 = A.box('Beaker 1'); b0.w = 50; SH.list.push(b0); }
  SH.cur = SH.list[0].id;
  var subs = [];
  SH.save = function () { try { localStorage.setItem(KEY, JSON.stringify({ list: SH.list, custom: Object.keys(A.O).filter(function (k) { return A.O[k].user; }).slice(-30).map(function (k) { return A.O[k]; }) }, function (k, v) { return k[0] === '_' ? undefined : v; })); } catch (e) {} subs.forEach(function (f) { f(); }); };
  SH.on = function (f) { subs.push(f); };
  SH.get = function (id) { return SH.list.filter(function (b) { return b.id === id; })[0]; };
  SH.active = function () { return SH.get(SH.cur) || SH.list[0]; };
  SH.add = function (b) { SH.list.push(b); if (SH.list.length > 24) SH.list.shift(); SH.cur = b.id; SH.save(); return b; };
  SH.drop = function (id) { SH.list = SH.list.filter(function (b) { return b.id !== id; }); if (!SH.list.length) SH.list.push(A.box('Beaker 1')); if (!SH.get(SH.cur)) SH.cur = SH.list[0].id; SH.save(); };

  // ---------- small helpers ----------
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function sig(x, n) { if (!isFinite(x)) return '–'; if (x === 0) return '0'; n = n || 3; var a = Math.abs(x); if (a >= 1e5 || a < 1e-3) { var e = Math.floor(Math.log10(a)), m = x / Math.pow(10, e); return m.toFixed(n - 1) + ' × 10' + String(e).replace(/[-\d]/g, function (c) { return c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]; }); } return a >= Math.pow(10, n) ? String(Math.round(x)) : x.toPrecision(n); }
  function sub(f) { return esc(f).replace(/([A-Za-z)])(\d+)/g, function (m, a, d) { return a + d.replace(/\d/g, function (c) { return '₀₁₂₃₄₅₆₇₈₉'[+c]; }); }).replace(/\./g, '·'); }
  function gauss() { return Math.sqrt(-2 * Math.log(Math.random() || 1e-9)) * Math.cos(6.2832 * Math.random()); }
  var jobs = []; LAB.tick(function (dt) { for (var i = jobs.length - 1; i >= 0; i--) { var j = jobs[i]; j.t += dt / j.d; if (j.t >= 1) { jobs.splice(i, 1); j.f(1); if (j.end) j.end(); } else j.f(j.t); } });
  function run(owner, secs, f, end) { for (var i = jobs.length - 1; i >= 0; i--) if (jobs[i].o === owner) jobs.splice(i, 1); jobs.push({ o: owner, d: secs, t: 0, f: f, end: end }); }

  // ---------- plot ----------
  function ticks(a, b, n) { var s = (b - a) / n, p = Math.pow(10, Math.floor(Math.log10(s))), q = s / p, st = p * (q < 1.5 ? 1 : q < 3.5 ? 2 : q < 7.5 ? 5 : 10), r = []; for (var v = Math.ceil(a / st - 1e-9) * st; v <= b + st * 1e-6; v += st) r.push(Math.abs(v) < st * 1e-6 ? 0 : v); return { v: r, d: Math.max(0, -Math.floor(Math.log10(st) + 1e-9)) }; }
  function Plot(c) {
    var P = { c: c, o: null, click: null, sel: null, zoom: null };
    P.draw = function (o) {
      if (o) P.o = o; o = P.o; if (!o) return; var w = c.clientWidth, h = c.clientHeight; if (!w) return; c.width = w * 2; c.height = h * 2; var x = c.getContext('2d'); x.setTransform(2, 0, 0, 2, 0, 0); x.fillStyle = '#f7f8fb'; x.fillRect(0, 0, w, h);
      var X = P.zoom || o.x, Y = o.y; if (!Y) { var lo = 0, hi = 0; o.s.forEach(function (s) { (s.p || []).forEach(function (q) { if (q[0] >= X[0] && q[0] <= X[1]) { if (q[1] > hi) hi = q[1]; if (q[1] < lo) lo = q[1]; } }); }); if (hi - lo < (o.ymin || 1e-6)) hi = lo + (o.ymin || 1); Y = [lo * 1.05, hi * 1.12]; }
      var L = 44, R = w - 8, Tp = 8, B = h - 30, f = function (v) { return Math.abs(v) >= 1e4 || (v && Math.abs(v) < 1e-3) ? v.toExponential(0).replace('e+', 'e') : null; };
      P.X = function (v) { var t = (v - X[0]) / (X[1] - X[0]); return L + (o.rev ? 1 - t : t) * (R - L); }; P.Y = function (v) { return B - (v - Y[0]) / (Y[1] - Y[0]) * (B - Tp); }; P.iX = function (px) { var t = (px - L) / (R - L); return X[0] + (o.rev ? 1 - t : t) * (X[1] - X[0]); }; P.iY = function (py) { return Y[0] + (B - py) / (B - Tp) * (Y[1] - Y[0]); };
      x.font = '10.5px "JetBrains Mono",monospace'; x.lineWidth = 1; var tx = ticks(X[0], X[1], Math.max(3, w / 80)), ty = ticks(Y[0], Y[1], 4);
      tx.v.forEach(function (v) { x.strokeStyle = '#e2e6ee'; x.beginPath(); x.moveTo(P.X(v), Tp); x.lineTo(P.X(v), B); x.stroke(); x.fillStyle = '#5a6878'; x.textAlign = 'center'; x.fillText(f(v) || v.toFixed(tx.d), P.X(v), B + 12); });
      ty.v.forEach(function (v) { x.strokeStyle = '#e2e6ee'; x.beginPath(); x.moveTo(L, P.Y(v)); x.lineTo(R, P.Y(v)); x.stroke(); if (!o.noY) { x.fillStyle = '#5a6878'; x.textAlign = 'right'; x.fillText(f(v) || v.toFixed(ty.d), L - 4, P.Y(v) + 3); } });
      x.fillStyle = '#333f50'; x.font = '600 11px "Bricolage Grotesque",sans-serif'; x.textAlign = 'center'; x.fillText(o.xl || '', (L + R) / 2, h - 5); x.textAlign = 'left'; x.fillText(o.yl || '', L + 4, Tp + 10);
      x.save(); x.beginPath(); x.rect(L, Tp, R - L, B - Tp); x.clip();
      o.s.forEach(function (s) {
        x.strokeStyle = x.fillStyle = s.c || '#1f5fd1'; x.lineWidth = s.w || 1.6; x.setLineDash(s.dash || []);
        if (s.k === 'bar') s.p.forEach(function (q) { x.beginPath(); x.moveTo(P.X(q[0]), P.Y(Math.max(0, Y[0]))); x.lineTo(P.X(q[0]), P.Y(q[1])); x.stroke(); });
        else if (s.k === 'dot') s.p.forEach(function (q) { x.beginPath(); x.arc(P.X(q[0]), P.Y(q[1]), s.r || 4, 0, 6.3); x.fill(); });
        else { x.beginPath(); s.p.forEach(function (q, i) { if (i) x.lineTo(P.X(q[0]), P.Y(q[1])); else x.moveTo(P.X(q[0]), P.Y(q[1])); }); if (s.fill) { x.lineTo(P.X(s.p[s.p.length - 1][0]), P.Y(0)); x.lineTo(P.X(s.p[0][0]), P.Y(0)); x.globalAlpha = .2; x.fill(); x.globalAlpha = 1; } x.stroke(); }
      }); x.setLineDash([]);
      (o.m || []).forEach(function (m) { var px = P.X(m[0]), py = P.Y(m[1]); x.fillStyle = '#121a24'; x.font = '600 11px "Bricolage Grotesque",sans-serif'; x.textAlign = px > R - 50 ? 'right' : px < L + 30 ? 'left' : 'center'; x.fillText(m[2], px, Math.max(Tp + 22, py - 6)); });
      if (P.sel != null) { x.strokeStyle = '#d33f49'; x.lineWidth = 1; x.beginPath(); x.moveTo(P.X(P.sel), Tp); x.lineTo(P.X(P.sel), B); x.stroke(); }
      x.restore();
    };
    c.addEventListener('click', function (e) { if (!P.o || !P.iX) return; var r = c.getBoundingClientRect(), v = P.iX(e.clientX - r.left); P.sel = v; if (P.click) { var n = P.click(v, P.iY(e.clientY - r.top)); if (typeof n === 'number') P.sel = n; } P.draw(); });
    return P;
  }
  addEventListener('resize', function () { plots.forEach(function (p) { if (document.contains(p.c)) p.draw(); }); }); var plots = [];

  // ---------- panel toolkit ----------
  function UI(root) {
    var u = { root: root };
    var at = root; u.to = function (n) { at = n || root; return u; };
    function put(n) { at.appendChild(n); return n; }
    u.p = function (h, c) { return put(el('p', c || 'mut', h)); }; u.h = function (t) { return put(el('h3', '', t)); };
    u.sec = function (t, open) { var d = put(el('details', 'sec')); d.open = !!open; d.appendChild(el('summary', '', t)); var b = el('div'); d.appendChild(b); at = b; return { d: d, end: function () { at = root; } }; };
    u.btns = function (list) { var r = put(el('div', 'row')); return list.map(function (b) { var n = el('button', 'b' + (b[2] ? ' pri' : ''), b[0]); n.type = 'button'; n.onclick = function () { LAB.sfx('click', .5); b[1](n); }; r.appendChild(n); return n; }); };
    u.seg = function (list, cur, cb) { var r = put(el('div', 'row')), bs = list.map(function (b) { var n = el('button', 'b' + (b[0] === cur ? ' on' : ''), b[1]); n.type = 'button'; n.onclick = function () { bs.forEach(function (q) { q.classList.toggle('on', q === n); }); cb(b[0]); }; r.appendChild(n); return n; }); return bs; };
    u.sld = function (label, a, b, st, v, fmt, cb) { var w = put(el('label', 'sld')), t = el('span', '', ''), i = el('input'); i.type = 'range'; i.min = a; i.max = b; i.step = st; i.value = v; i.setAttribute('aria-label', label); var s = function () { t.innerHTML = label + ': <b>' + fmt(+i.value) + '</b>'; }; i.oninput = function () { s(); cb(+i.value); }; s(); w.appendChild(t); w.appendChild(i); return { i: i, set: function (x) { i.value = x; s(); }, label: s }; };
    u.num = function (label, v, unit, cb, w) { var f = put(el('div', 'f')); f.appendChild(el('span', '', label)); var i = el('input'); i.type = 'number'; i.step = 'any'; i.value = v; i.setAttribute('aria-label', label); if (w) i.style.width = w + 'px'; f.appendChild(i); if (unit) f.appendChild(el('span', '', unit)); i.oninput = function () { if (cb) cb(+i.value); }; i._f = f; return i; };
    u.sel = function (list, v, cb, label) { var s = put(el('select', 'w')); if (label) s.setAttribute('aria-label', label); s.innerHTML = list.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (o[0] === v ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join(''); s.onchange = function () { cb(s.value); }; return s; };
    u.plot = function (h) { var c = put(el('canvas', 'plot')); c.style.height = (h || 210) + 'px'; c.style.cursor = 'crosshair'; var P = Plot(c); plots = plots.filter(function (p) { return document.contains(p.c); }); plots.push(P); return P; };
    u.fb = function () { var p = put(el('p', 'fb')); return function (t, k) { p.innerHTML = t || ''; p.className = 'fb ' + (k || ''); }; };
    u.table = function () { var t = put(el('table')); return function (head, rows) { t.innerHTML = rows.length ? '<thead><tr>' + head.map(function (x) { return '<th>' + x + '</th>'; }).join('') + '</tr></thead><tbody>' + rows.map(function (r) { return '<tr>' + r.map(function (x) { return '<td>' + x + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody>' : ''; }; };
    // choose any container on the shelf, or open a ready-made sample
    u.sample = function (label, val, cb, extra) {
      var s = put(el('select', 'w')); s.setAttribute('aria-label', label || 'Sample');
      function fill() { var v = s.value || val || SH.cur; s.innerHTML = (extra || []).map(function (e) { return '<option value="' + e[0] + '">' + esc(e[1]) + '</option>'; }).join('') + '<optgroup label="Your shelf">' + SH.list.map(function (b) { return '<option value="' + b.id + '">' + esc(b.name) + '</option>'; }).join('') + '</optgroup><optgroup label="Sample store">' + LAB.store.map(function (q) { return '<option value="store:' + q.id + '">' + esc(q.name) + '</option>'; }).join('') + '</optgroup>'; s.value = v; if (!s.value) s.selectedIndex = 0; }
      fill(); s.onchange = function () { if (s.value.slice(0, 6) === 'store:') { var b = LAB.take(s.value.slice(6)); val = b.id; s.value = ''; fill(); s.value = b.id; } cb && cb(s.value); };
      return { get: function () { return SH.get(s.value); }, val: function () { return s.value; }, fill: fill, set: function (v) { s.value = v; }, node: s };
    };
    // search box over every chemical; also accepts any molecule name or SMILES
    u.chem = function (cb) {
      var w = put(el('div', 'f sg')), i = el('input'), box = el('div', 'sug'); i.type = 'text'; i.placeholder = 'Type any chemical, name or SMILES'; i.autocomplete = 'off'; i.setAttribute('aria-label', 'Chemical'); box.hidden = true; w.appendChild(i); w.appendChild(box); var pick = null;
      function norm(t) { return t.toLowerCase().replace(/[₀-₉]/g, function (c) { return c.charCodeAt(0) - 8320; }).replace(/sulph/g, 'sulf').replace(/aluminum/g, 'aluminium').replace(/acetic/g, 'ethanoic').replace(/\((i|v)+\)/g, '').replace(/[·,()-]/g, ' ').replace(/\s+/g, ' ').trim(); }
      function choose(c) { pick = c; i.value = c.name; box.hidden = true; cb(c); }
      i.oninput = function () {
        pick = null; var q = norm(i.value); if (!q) { box.hidden = true; return; }
        var W = q.split(' '), r = A.LIST.map(function (c) { var n = norm(c.name), f = norm(c.f).replace(/ /g, ''), fb0 = f.split('.')[0], s = f === q || fb0 === q ? 0 : n.indexOf(q) === 0 ? 1 : f.indexOf(q) === 0 ? 2 : W.every(function (w) { return n.indexOf(w) >= 0; }) ? 3 : 9; return [s + n.length / 1000, c]; }).filter(function (x) { return x[0] < 9; }).sort(function (a, b) { return a[0] - b[0]; }).slice(0, 8);
        box.innerHTML = ''; r.forEach(function (x) { var b = el('button', '', esc(x[1].name) + ' <small>' + sub(x[1].f) + '</small>'); b.type = 'button'; b.onclick = function () { choose(x[1]); }; box.appendChild(b); });
        var wb = q.length > 2 && ('water distilled water h2o').indexOf(q) >= 0 && Array.prototype.find.call(u.root.querySelectorAll('button'), function (b) { return b.textContent === 'Add water'; });
        if (wb) { var b3 = el('button', '', 'Distilled water <small>H₂O</small>'); b3.type = 'button'; b3.onclick = function () { i.value = ''; box.hidden = true; var d = wb.closest('details'); if (d) d.open = true; wb.scrollIntoView({ block: 'center' }); wb.focus(); }; box.insertBefore(b3, box.firstChild); }
        if (q.length > 2) { var b2 = el('button', '', 'Use “' + esc(i.value) + '” as a molecule <small>name or SMILES</small>'); b2.type = 'button'; b2.onclick = function () { molecule(i.value, function (e, c) { if (e) { LAB.toast(esc(e), 'sup'); return; } choose(c); }); }; box.appendChild(b2); }
        box.hidden = false;
      };
      var db = el('button', 'b', 'Draw it'); db.type = 'button'; db.onclick = function () { sketch(function (r) { i.value = r.smiles; molecule(r.smiles, function (e, c) { if (e) { LAB.toast(esc(e), 'sup'); return; } choose(c); }); }); }; w.appendChild(db);
      return { get: function () { return pick; }, input: i, set: choose };
    };
    return u;
  }
  // typed or drawn molecules that are already in the library use the library's measured data
  var KN = null, KS = { ethanol: 'CCO', methanol: 'CO', propan2ol: 'CC(C)O', butan1ol: 'CCCCO', propanone: 'CC(C)=O', ethylethanoate: 'CCOC(C)=O', hexane: 'CCCCCC', octane: 'CCCCCCCC', benzene: 'c1ccccc1', toluene: 'Cc1ccccc1', pxylene: 'Cc1ccc(C)cc1', oxylene: 'Cc1ccccc1C', naphthalene: 'c1ccc2ccccc2c1', caffeine: 'CN1C=NC2=C1C(=O)N(C(=O)N2C)C', paracetamol: 'CC(=O)Nc1ccc(O)cc1', aspirin: 'CC(=O)Oc1ccccc1C(=O)O', ibuprofen: 'CC(C)Cc1ccc(cc1)C(C)C(=O)O', benzoic: 'O=C(O)c1ccccc1', vanillin: 'COc1cc(C=O)ccc1O', urea: 'NC(N)=O', gly: 'NCC(=O)O', ala: 'CC(N)C(=O)O', phe: 'NC(Cc1ccccc1)C(=O)O', dcm: 'ClCCl', chloroform: 'ClC(Cl)Cl' };
  function inv(g) { var c = g.atoms.map(function (a) { return a.el + a.h; }); for (var k = 0; k < 7; k++) c = g.atoms.map(function (a, i) { var t = c[i] + '(' + g.adj[i].map(function (e) { return (g.arom && g.arom[i] && g.arom[e.to] ? 'a' : e.o) + c[e.to]; }).sort().join() + ')', h = 0; for (var q = 0; q < t.length; q++) h = (h * 31 + t.charCodeAt(q)) | 0; return a.el + h; }); return c.sort().join('|'); }
  function known2(g) { if (!KN) { KN = {}; for (var k in KS) { var x = window.BondlineChem.graph(KS[k]); if (!x.err) KN[inv(x)] = 'o:' + k; } } return A.CH[KN[inv(g)]]; }
  function sketch(cb) { var go = function () { window.BLDraw.open({ title: 'Draw a molecule', use: [['Use this molecule', cb, 'mol']] }); }; if (window.BLDraw) return go(); var e = document.createElement('script'); e.src = '/assets/draw.js?v=150'; e.onload = go; e.onerror = function () { LAB.toast('The drawing pad didn’t load. Check your connection.', 'sup'); }; document.head.appendChild(e); }
  // /lab/?mol=SMILES puts that molecule on the shelf
  (function () { var m = new URLSearchParams(location.search).get('mol'); if (!m || m.length > 300) return; molecule(m, function (e, c) { if (e) { LAB.toast(esc(e), 'sup'); return; } var b = A.box(c.name); A.addChem(b, c.id, .01); LAB.shelf.add(b); LAB.toast('<b>' + esc(c.name) + '</b> is on your shelf. Press Tab, or Notebook, to jump to any instrument.', 'win', 9000); }); })();
  var coreP;
  function molecule(text, cb) {
    (coreP = coreP || new Promise(function (ok, bad) { if (window.BondlineChem) return ok(); var s = document.createElement('script'); s.src = '/chem-core.js?v=150'; s.onload = ok; s.onerror = function () { coreP = null; bad(); }; document.head.appendChild(s); })).then(function () {
      var r = window.BondlineChem.input(text); if (r.err) return cb(r.err); var g = window.BondlineChem.graph(r.smiles); if (g.err) return cb(g.err); if (g.charge) return cb('Type a neutral molecule. For salts, search for the salt instead.');
      if (Object.keys(g.counts).some(function (e) { return !A.W[e]; })) return cb('That contains an element this lab does not stock.');
      var kn = known2(g); if (kn) return cb(null, kn); var an = window.BondlineChem.analyse(r.smiles), id = A.custom(g, an.err ? [] : an.ir, g.common || g.name || text.slice(0, 40)); cb(null, A.CH['o:' + id]);
    }, function () { cb('Couldn’t load the molecule reader. Check your connection.'); });
  }

  // ---------- instrument station ----------
  function inst(d) { // {id, name, group, at:[wall,n], sub, col, make(g), ui(u, st)}
    var s = slot(d.at[0], d.at[1]), g = new T.Group(); g.position.set(s.x, H, s.z); g.rotation.y = s.r; G.add(g); if (d.make) d.make(g);
    var E = {}, isl = d.at[0].length > 1, wide = s.dz ? [1.1, .7, .8] : [.75, .7, isl ? .86 : 1.05], go = s.dz ? .72 : isl ? .57 : .73;
    if (LAB.guideStand) LAB.guideStand(d.id, s.x - s.dz * go + s.dx * .12, H, s.z + s.dx * go + s.dz * .12, s.r, d.col, G);
    LAB.benchZone(d.id, s.x + s.dx * .03, H + .33, s.z + s.dz * .03, wide[0], wide[1], wide[2], d.name.charAt(0).toLowerCase() === d.name.charAt(0) ? d.name : 'the ' + (/^[A-Z]{2}|^(Free|Raman|Karl)/.test(d.name) ? d.name : d.name.charAt(0).toLowerCase() + d.name.slice(1)));
    LAB.mapMarks.push({ x: s.x + s.dx * .3, z: s.z + s.dz * .3, c: d.col });
    LAB.sign(d.short || d.name, d.sub, d.col, s.x + s.dx * .3, d.at[0].length > 1 ? 1.85 : 1.95, s.z + s.dz * .3, 5.5);
    var v = function (o, y, yy) { return { pos: [s.x + s.dx * o, H + y, s.z + s.dz * o], at: [s.x, H + yy, s.z] }; };
    var on = false, st = LAB.station({ id: d.id, name: d.name, group: d.group, wing: 1, ppe: ['coat', 'goggles'], view: v(.95, .42, .12), mview: v(1.05, .6, -.12), build: function (root) { on = LAB.pro.open(); if (on) d.ui(UI(root), E, g); else LAB.pro.gate(root, d.name, function () { if (LAB.current() === st) { root.innerHTML = ''; st.build(root); } }); }, update: d.update && function () { if (on) return d.update.apply(this, arguments); }, leave: function () { LAB.pro.left(); if (on && d.leave) d.leave.apply(this, arguments); } });
    return st;
  }
  // a simple instrument body with a name plate and a small screen
  function unit(g, o) {
    var b = new T.Group(); b.position.set(o.x || 0, 0, o.z || 0); g.add(b); var c = o.c || 0xe4e8ee; LAB.box(o.w, o.h, o.d, M(c, { roughness: .45 }), 0, o.h / 2 + .012, 0, b); LAB.box(o.w * .94, .012, o.d * .9, M(0x30384a), 0, .006, 0, b, false); LAB.box(o.w, .018, o.d, M(o.a || 0x1f5fd1, { roughness: .4 }), 0, o.h + .02, 0, b, false);
    if (o.t) LAB.plane(o.w * .62, o.w * .62 * .16, LAB.label([[o.t, 60, '#1f2a44', 800, 16]], { w: 640, h: 104, bg: '#' + ('000000' + c.toString(16)).slice(-6) }), -o.w * .15, o.h * .82, o.d / 2 + .002, 0, b);
    var can = document.createElement('canvas'); can.width = 256; can.height = 128; var x = can.getContext('2d'), tx = new T.CanvasTexture(can); tx.encoding = T.sRGBEncoding; var sw = Math.min(.15, o.w * .4), m = new T.Mesh(new T.PlaneGeometry(sw, sw / 2), new T.MeshBasicMaterial({ map: tx })); m.position.set(o.w * .27, o.h * .55, o.d / 2 + .003); b.add(m);
    b.show = function (t, p) { x.fillStyle = '#0d1a2b'; x.fillRect(0, 0, 256, 128); if (p && p.length) { var mn = Infinity, mx = -Infinity; p.forEach(function (q) { mn = Math.min(mn, q[1]); mx = Math.max(mx, q[1]); }); x.strokeStyle = '#6fd3ff'; x.lineWidth = 3; x.beginPath(); p.forEach(function (q, i) { var X = 8 + 240 * i / (p.length - 1), Y = 112 - 78 * (q[1] - mn) / (mx - mn || 1); if (i) x.lineTo(X, Y); else x.moveTo(X, Y); }); x.stroke(); } x.fillStyle = '#e8f1ff'; x.font = '700 ' + (p ? 20 : 34) + 'px monospace'; x.fillText(t || '', 10, p ? 22 : 76); tx.needsUpdate = true; };
    b.show('READY'); return b;
  }
  LAB.kit = { G: G, UI: UI, el: el, esc: esc, sig: sig, sub: sub, gauss: gauss, run: run, inst: inst, unit: unit, molecule: molecule, Plot: Plot };
  LAB.used = {}; // which instrument has seen which stored sample (for hints)
})();
