/* Bondline chemistry toolkit (v41): an interactive periodic table and calculators for physical and inorganic
   chemistry. Everything runs in the browser; nothing is sent anywhere. Element data: toolkit/elements.js. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var E = window.BL_ELEMENTS || [], BY = {};
  E.forEach(function (e) { BY[e.s] = e; });
  var R_GAS = 8.314, F = 96485, KW = 1e-14;

  // ---------- number formatting ----------
  function sig(x, n) {
    if (x == null || !isFinite(x)) return '—';
    if (x === 0) return '0';
    n = n || 4; var a = Math.abs(x);
    if (a >= 1e5 || a < 1e-3) { var s = x.toExponential(n - 1).split('e'); return s[0].replace(/\.?0+$/, '') + ' × 10' + sup(+s[1]); }
    return String(+x.toPrecision(n));
  }
  function sup(n) { return String(n).split('').map(function (c) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'['0123456789'.indexOf(c)] || (c === '-' ? '⁻' : c === '+' ? '⁺' : c); }).join(''); }
  function subs(t) { return String(t).replace(/(\d+)/g, function (d) { return d.split('').map(function (c) { return '₀₁₂₃₄₅₆₇₈₉'[+c]; }).join(''); }); }
  function fmlHTML(f) { // H2SO4 → H<sub>2</sub>SO<sub>4</sub>, charges as superscripts
    var ch = '', m = /\^?\{?([0-9]*[+\-])\}?$/.exec(f), body = f;
    if (m && (f.indexOf('^') >= 0 || f.indexOf('{') >= 0 || /[A-Za-z)\]][+\-]$/.test(f) || /^[A-Z][a-z]?\d[+\-]$/.test(f))) {
      if (/^[A-Z][a-z]?\d[+\-]$/.test(f)) { ch = f.slice(-2); body = f.slice(0, -2); }
      else { ch = m[1]; body = f.slice(0, m.index); }
    }
    return esc(body).replace(/([A-Za-z)\]])(\d+)/g, '$1<sub>$2</sub>').replace(/·/g, '·') + (ch ? '<sup>' + esc(ch.replace('-', '−')) + '</sup>' : '');
  }


  // v45: formula → HTML with a smarter charge rule. Cu2+ → Cu²⁺, MnO4- → MnO₄⁻, SO42- → SO₄²⁻, [Co(H2O)6]2+ → [Co(H₂O)₆]²⁺, Fe(OH)3 → Fe(OH)₃
  function chem(f) {
    f = String(f || '').trim(); var body = f, ch = '', m;
    if ((m = /^(.*\])(\d*)([+\-])$/.exec(f))) { body = m[1]; ch = (m[2] || '') + m[3]; }
    else if ((m = /^([A-Z][a-z]?)(\d)([+\-])$/.exec(f))) { body = m[1]; ch = m[2] + m[3]; }
    else if ((m = /^(.*?)(\d*)([+\-])$/.exec(f)) && /[A-Za-z)\d]/.test(m[1].slice(-1) || m[2])) {
      var d = m[2]; body = m[1];
      if (d.length >= 2) { body += d.slice(0, -1); ch = d.slice(-1) + m[3]; } else { body += d; ch = m[3]; }
    }
    return esc(body).replace(/([A-Za-z)\]])(\d+)/g, '$1<sub>$2</sub>') + (ch ? '<sup>' + esc(ch.replace('-', '−')) + '</sup>' : '');
  }
  // plain-text version of chem() for <option> labels and canvas
  function uni(f) { var h = chem(f); return h.replace(/<sub>(.*?)<\/sub>/g, function (m, d) { return subs(d); }).replace(/<sup>(.*?)<\/sup>/g, function (m, d) { return d.replace('−', '-').split('').map(function (c) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'['0123456789'.indexOf(c)] || (c === '-' ? '⁻' : c === '+' ? '⁺' : c); }).join(''); }).replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>'); }
  // ---------- formula parser ----------
  var SUBMAP = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9' };
  var SUPMAP = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁺': '+', '⁻': '-' };
  function normF(s) {
    s = String(s || '').trim().replace(/[₀-₉]/g, function (c) { return SUBMAP[c]; }).replace(/−/g, '-');
    s = s.replace(/([⁰-⁹¹²³]*[⁺⁻])$/, function (m) { return '^' + m.split('').map(function (c) { return SUPMAP[c] || c; }).join(''); });
    return s.replace(/\s+/g, '');
  }
  // returns {counts:{El:n}, charge}
  function parseFormula(raw) {
    var s = normF(raw), charge = 0, m;
    if (!s) throw new Error('Type a formula.');
    // charge: ^2-, {2-}, or a trailing + / − (Fe3+ means Fe with charge 3+; NH4+ means NH4 with charge 1+)
    if ((m = /\^\{?(\d*)([+\-])\}?$/.exec(s)) || (m = /\{(\d*)([+\-])\}$/.exec(s))) { charge = (m[1] ? +m[1] : 1) * (m[2] === '+' ? 1 : -1); s = s.slice(0, m.index); }
    else if ((m = /^([A-Z][a-z]?)(\d)([+\-])$/.exec(s))) { charge = +m[2] * (m[3] === '+' ? 1 : -1); s = m[1]; }
    else if ((m = /([+\-]+)$/.exec(s))) { charge = m[1].length * (m[1][0] === '+' ? 1 : -1); s = s.slice(0, m.index); }
    if (s.toLowerCase() === 'e' && charge === -1) return { counts: {}, charge: -1 };
    var parts = s.split(/[·.*•]/), total = {};
    parts.forEach(function (p, k) {
      var mult = 1, mm = /^(\d+)(.*)$/.exec(p); if (mm && (k > 0 || parts.length > 1)) { mult = +mm[1]; p = mm[2]; }
      var c = parseGroup(p); for (var el in c) total[el] = (total[el] || 0) + c[el] * mult;
    });
    if (!Object.keys(total).length) throw new Error('No elements found in “' + raw + '”.');
    return { counts: total, charge: charge };
  }
  function parseGroup(s) {
    var i = 0, stack = [{}];
    function add(o, el, n) { o[el] = (o[el] || 0) + n; }
    function num() { var m = /^\d+/.exec(s.slice(i)); if (m) { i += m[0].length; return +m[0]; } return 1; }
    while (i < s.length) {
      var ch = s[i];
      if (ch === '(' || ch === '[') { stack.push({}); i++; continue; }
      if (ch === ')' || ch === ']') { i++; var n = num(), top = stack.pop(); if (!stack.length) throw new Error('Unbalanced brackets.'); for (var el in top) add(stack[stack.length - 1], el, top[el] * n); continue; }
      var m = /^[A-Z][a-z]?/.exec(s.slice(i));
      if (!m) throw new Error('I can’t read “' + s.slice(i, i + 3) + '”. Use element symbols with capital letters, like NaCl or Ca(OH)2.');
      var sym = m[0]; if (!BY[sym] && sym.length === 2 && BY[sym[0]]) sym = sym[0];
      if (!BY[sym]) throw new Error('“' + m[0] + '” isn’t an element symbol.');
      i += sym.length; add(stack[stack.length - 1], sym, num());
    }
    if (stack.length !== 1) throw new Error('Unbalanced brackets.');
    return stack[0];
  }
  function molarMass(c) { var M = 0; for (var el in c) M += BY[el].m * c[el]; return M; }

  // ---------- rational arithmetic for the balancer ----------
  function gcd(a, b) { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) { var t = a % b; a = b; b = t; } return a; }
  function Q(n, d) { d = d == null ? 1n : d; if (d < 0n) { n = -n; d = -d; } var g = gcd(n, d) || 1n; return [n / g, d / g]; }
  function qsub(a, b) { return Q(a[0] * b[1] - b[0] * a[1], a[1] * b[1]); }
  function qmul(a, b) { return Q(a[0] * b[0], a[1] * b[1]); }
  function qdiv(a, b) { return Q(a[0] * b[1], a[1] * b[0]); }
  function balance(eq) {
    var sides = String(eq).split(/\s*(?:->|→|⟶|=|⇌|<=>|<->)\s*/);
    if (sides.length !== 2) throw new Error('Write reactants and products separated by →, -> or =.');
    var sp = sides.map(function (sd) { return (/\s\+\s/.test(sd) ? sd.split(/\s+\+\s+/) : sd.split(/\+(?=[A-Z(\[]|\d+[A-Z(\[]|e-)/)).map(function (x) { return x.trim().replace(/^\d+\s*(?=[A-Z(\[])/, ''); }).filter(Boolean); });
    if (!sp[0].length || !sp[1].length) throw new Error('Each side needs at least one substance.');
    var all = sp[0].concat(sp[1]), parsed = all.map(parseFormula), els = [];
    parsed.forEach(function (p) { Object.keys(p.counts).forEach(function (e) { if (els.indexOf(e) < 0) els.push(e); }); });
    var hasQ = parsed.some(function (p) { return p.charge; });
    var rows = els.map(function (e) { return parsed.map(function (p, j) { var v = p.counts[e] || 0; return BigInt(j < sp[0].length ? v : -v); }); });
    if (hasQ) rows.push(parsed.map(function (p, j) { return BigInt(j < sp[0].length ? p.charge : -p.charge); }));
    var n = all.length, M = rows.map(function (r) { return r.map(function (v) { return Q(v); }); }), piv = [], r = 0;
    for (var c = 0; c < n && r < M.length; c++) {
      var k = r; while (k < M.length && M[k][c][0] === 0n) k++;
      if (k === M.length) continue;
      var t = M[k]; M[k] = M[r]; M[r] = t;
      var pv = M[r][c]; M[r] = M[r].map(function (x) { return qdiv(x, pv); });
      for (var i = 0; i < M.length; i++) if (i !== r && M[i][c][0] !== 0n) { var f = M[i][c]; M[i] = M[i].map(function (x, j) { return qsub(x, qmul(f, M[r][j])); }); }
      piv.push(c); r++;
    }
    var free = []; for (var c2 = 0; c2 < n; c2++) if (piv.indexOf(c2) < 0) free.push(c2);
    if (free.length === 0) throw new Error('This equation can’t be balanced: check the formulas.');
    if (free.length > 1) throw new Error('There’s more than one way to balance this (it’s really two reactions added together). Split it up, or add more information.');
    var fc = free[0], x = new Array(n); x[fc] = Q(1n);
    piv.forEach(function (pc, i) { x[pc] = Q(-M[i][fc][0], M[i][fc][1]); });
    var lcm = x.reduce(function (L, v) { return L / gcd(L, v[1]) * v[1]; }, 1n);
    var ints = x.map(function (v) { return v[0] * (lcm / v[1]); });
    if (ints.every(function (v) { return v < 0n; })) ints = ints.map(function (v) { return -v; });
    if (ints.some(function (v) { return v <= 0n; })) throw new Error('No balanced equation has every coefficient positive. Check that each substance is on the right side.');
    var g = ints.reduce(function (a, b) { return gcd(a, b); }); ints = ints.map(function (v) { return v / g; });
    return { reac: sp[0], prod: sp[1], coef: ints.map(Number), els: els, parsed: parsed, charged: hasQ };
  }

  // ---------- small plotting helper ----------
  function plotXY(canvas, series, o) {
    var w = canvas.clientWidth, h = canvas.clientHeight, dpr = Math.min(2, window.devicePixelRatio || 1); canvas.width = w * dpr; canvas.height = h * dpr;
    var x = canvas.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, w, h);
    var L = 46, B = h - 30, Rr = w - 12, T = 12;
    var X0 = o.x0, X1 = o.x1, Y0 = o.y0, Y1 = o.y1;
    var px = function (v) { return L + (v - X0) / (X1 - X0) * (Rr - L); }, py = function (v) { return B - (v - Y0) / (Y1 - Y0) * (B - T); };
    (o.bands || []).forEach(function (b) { x.fillStyle = b.col; x.fillRect(L, py(b.hi), Rr - L, py(b.lo) - py(b.hi)); x.fillStyle = b.text || '#5a6878'; x.font = '11px "Bricolage Grotesque",sans-serif'; x.fillText(b.label, L + 6, py(b.hi) + 12); });
    x.strokeStyle = '#d8dfe8'; x.lineWidth = 1; x.fillStyle = '#5a6878'; x.font = '11px "JetBrains Mono",monospace';
    var ys = o.ystep || niceStep(Y1 - Y0), xs = o.xstep || niceStep(X1 - X0);
    for (var v = Math.ceil(Y0 / ys) * ys; v <= Y1 + 1e-9; v += ys) { x.beginPath(); x.moveTo(L, py(v)); x.lineTo(Rr, py(v)); x.stroke(); x.textAlign = 'right'; x.fillText(+v.toPrecision(4), L - 6, py(v) + 4); }
    for (var u = Math.ceil(X0 / xs) * xs; u <= X1 + 1e-9; u += xs) { x.textAlign = 'center'; x.fillText(+u.toPrecision(4), px(u), B + 16); }
    x.textAlign = 'left'; x.fillStyle = '#121a24'; x.font = '600 12px "Bricolage Grotesque",sans-serif';
    if (o.ylab) { x.save(); x.translate(12, (T + B) / 2); x.rotate(-Math.PI / 2); x.textAlign = 'center'; x.fillText(o.ylab, 0, 0); x.restore(); }
    if (o.xlab) { x.textAlign = 'right'; x.fillText(o.xlab, Rr, B + 28); x.textAlign = 'left'; }
    (o.vlines || []).forEach(function (vl) { x.strokeStyle = vl.col || '#1f5fd1'; x.setLineDash([4, 4]); x.beginPath(); x.moveTo(px(vl.x), T); x.lineTo(px(vl.x), B); x.stroke(); x.setLineDash([]); x.fillStyle = vl.col || '#1f5fd1'; x.font = '11px "Bricolage Grotesque",sans-serif'; x.fillText(vl.label, Math.min(px(vl.x) + 4, Rr - 90), T + 12 + (vl.row || 0) * 14); });
    series.forEach(function (s) {
      x.strokeStyle = s.col; x.lineWidth = s.w || 2.2; x.beginPath(); var started = false;
      s.pts.forEach(function (p) { if (!isFinite(p[1])) return; var X = px(p[0]), Y = Math.max(T - 2, Math.min(B + 2, py(p[1]))); started ? x.lineTo(X, Y) : x.moveTo(X, Y); started = true; });
      x.stroke();
    });
    (o.dots || []).forEach(function (d) { x.fillStyle = d.col || '#d33f49'; x.beginPath(); x.arc(px(d.x), py(d.y), 4.5, 0, 6.3); x.fill(); if (d.label) { x.font = '600 11.5px "Bricolage Grotesque",sans-serif'; x.fillText(d.label, px(d.x) + 7, py(d.y) - 6); } });
    if (o.legend) { var lx = L + 8, ly = T + 8; o.legend.forEach(function (g) { x.fillStyle = g.col; x.fillRect(lx, ly - 7, 14, 4); x.fillStyle = '#121a24'; x.font = '12px "Bricolage Grotesque",sans-serif'; x.fillText(g.label, lx + 20, ly - 2); ly += 16; }); }
  }
  function niceStep(span) { var r = span / 6, p = Math.pow(10, Math.floor(Math.log10(r))), m = r / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; }

  // ---------- UI helpers ----------
  function field(id, label, val, o) {
    o = o || {};
    return '<label class="tk-f"><span>' + label + '</span><input id="' + id + '" type="' + (o.type || 'number') + '" value="' + esc(val) + '"' + (o.step ? ' step="' + o.step + '"' : ' step="any"') + (o.min != null ? ' min="' + o.min + '"' : '') + (o.ph ? ' placeholder="' + esc(o.ph) + '"' : '') + ' inputmode="' + (o.type === 'text' ? 'text' : 'decimal') + '" autocomplete="off" spellcheck="false">' + (o.unit ? '<em>' + o.unit + '</em>' : '') + '</label>';
  }
  function sel(id, label, opts, val) { return '<label class="tk-f"><span>' + label + '</span><select id="' + id + '">' + opts.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (String(o[0]) === String(val) ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></label>'; }
  function v(id) { var el = document.getElementById(id); return el ? +el.value : NaN; }
  function out(id, html) { var el = document.getElementById(id); if (el) el.innerHTML = html; }
  function err(msg) { return '<p class="tk-err">' + esc(msg) + '</p>'; }
  function live(root, fn) { $$('input,select', root).forEach(function (el) { el.addEventListener('input', fn); el.addEventListener('change', fn); }); fn(); }

  // ======================= 1. periodic table =======================
  var CAT = { alkali: ['Alkali metals', '#ffb4a2'], alkaline: ['Alkaline earth metals', '#ffd6a5'], transition: ['Transition metals', '#bde0fe'], post: ['Post-transition metals', '#cdeac0'],
    metalloid: ['Metalloids', '#c9f2e6'], nonmetal: ['Reactive non-metals', '#fff3b0'], halogen: ['Halogens', '#fde2e4'], noble: ['Noble gases', '#e2d6ff'], lanthanide: ['Lanthanides', '#ffc8dd'], actinide: ['Actinides', '#f1c0e8'] };
  var PROPS = {
    cat: { name: 'Element type' }, block: { name: 'Block (s, p, d, f)' },
    en: { name: 'Electronegativity (Pauling)', get: function (e) { return e.en; }, unit: '' },
    r: { name: 'Atomic radius', get: function (e) { return e.r; }, unit: 'pm' },
    ie: { name: 'First ionisation energy', get: function (e) { return e.ie != null ? e.ie * 96.485 : null; }, unit: 'kJ mol⁻¹' },
    ea: { name: 'Electron affinity', get: function (e) { return e.ea != null ? e.ea * 96.485 : null; }, unit: 'kJ mol⁻¹' },
    mp: { name: 'Melting point', get: function (e) { return e.mp; }, unit: 'K' },
    bp: { name: 'Boiling point', get: function (e) { return e.bp; }, unit: 'K' },
    d: { name: 'Density', get: function (e) { return e.d; }, unit: 'g cm⁻³', log: true },
    m: { name: 'Relative atomic mass', get: function (e) { return e.m; }, unit: '' },
    state: { name: 'State at a temperature you choose' }, year: { name: 'Discovered by a year you choose' }
  };
  function pos(e) { // [row, col] in an 18-column table, with Ce–Lu and Th–Lr in two rows underneath
    if (e.z >= 58 && e.z <= 71) return [9, e.z - 54];
    if (e.z >= 90 && e.z <= 103) return [10, e.z - 86];
    if (e.z === 57 || e.z === 89) return [e.p, 3];
    return [e.p, e.g || 3];
  }
  function heat(t) { // 0..1 → colour (pale yellow → orange → deep red-purple)
    var st = [[255, 247, 200], [255, 196, 120], [244, 120, 90], [196, 58, 100], [110, 40, 120]];
    t = Math.max(0, Math.min(1, t)) * (st.length - 1); var i = Math.floor(t), f = t - i, a = st[i], b = st[Math.min(st.length - 1, i + 1)];
    return 'rgb(' + a.map(function (v, k) { return Math.round(v + (b[k] - v) * f); }).join(',') + ')';
  }
  function stateAt(e, T) { if (e.mp == null && e.bp == null) return null; if (e.mp != null && T < e.mp) return 's'; if (e.bp != null && T >= e.bp) return 'g'; if (e.mp == null) return T < e.bp ? 's' : 'g'; return 'l'; }
  var PT = { prop: 'cat', T: 298, year: 1869, sel: 'C', q: '' };
  function ptBuild(root) {
    root.innerHTML = '<div class="tk-row"><label class="tk-f"><span>Colour by</span><select id="ptp">' + Object.keys(PROPS).map(function (k) { return '<option value="' + k + '">' + PROPS[k].name + '</option>'; }).join('') + '</select></label>' +
      '<label class="tk-f" id="ptTw" hidden><span>Temperature <b id="ptTv">298 K</b></span><input type="range" id="ptT" min="0" max="6000" step="1" value="298"></label>' +
      '<label class="tk-f" id="ptYw" hidden><span>Year <b id="ptYv">1869</b></span><input type="range" id="ptY" min="1650" max="2026" step="1" value="1869"></label>' +
      '<label class="tk-f"><span>Find</span><input id="ptq" type="text" placeholder="Name, symbol or number" autocomplete="off" spellcheck="false"></label></div>' +
      '<div class="pt-wrap"><div class="pt" id="pt" role="grid" aria-label="Periodic table"></div></div><div class="pt-key" id="ptKey"></div>' +
      '<div class="tk-split"><div class="pt-card" id="ptCard"></div><div><canvas class="tk-plot" id="ptPlot" style="height:240px"></canvas><p class="tk-note" id="ptPlotNote"></p></div></div>';
    var grid = $('#pt');
    E.forEach(function (e) { var p = pos(e), b = document.createElement('button'); b.className = 'pt-el'; b.style.gridRow = p[0] + (p[0] >= 9 ? 1 : 0); b.style.gridColumn = p[1]; b.dataset.s = e.s; b.innerHTML = '<i>' + e.z + '</i><b>' + e.s + '</b><small></small>'; b.title = e.n; grid.appendChild(b); });
    ['Ce–Lu', 'Th–Lr'].forEach(function (t, k) { var d = document.createElement('div'); d.className = 'pt-gap'; d.style.gridRow = 10 + k; d.style.gridColumn = '1 / span 3'; d.textContent = t; grid.appendChild(d); });
    grid.addEventListener('click', function (ev) { var b = ev.target.closest('.pt-el'); if (b) { PT.sel = b.dataset.s; ptDraw(); } });
    $('#ptp').value = PT.prop; $('#ptT').value = PT.T; $('#ptY').value = PT.year;
    $('#ptp').addEventListener('change', function () { PT.prop = this.value; ptDraw(); });
    $('#ptT').addEventListener('input', function () { PT.T = +this.value; ptDraw(); });
    $('#ptY').addEventListener('input', function () { PT.year = +this.value; ptDraw(); });
    $('#ptq').addEventListener('input', function () {
      var q = this.value.trim().toLowerCase(); PT.q = q; if (!q) { ptDraw(); return; }
      var hit = E.filter(function (e) { return e.s.toLowerCase() === q || String(e.z) === q || e.n.toLowerCase() === q; })[0] || E.filter(function (e) { return e.n.toLowerCase().indexOf(q) === 0; })[0];
      if (hit) PT.sel = hit.s; ptDraw();
    });
    ptDraw();
  }
  function ptDraw() {
    var P = PROPS[PT.prop], vals = P.get ? E.map(P.get).filter(function (x) { return x != null; }) : [], lo = Math.min.apply(null, vals), hi = Math.max.apply(null, vals);
    $('#ptTw').hidden = PT.prop !== 'state'; $('#ptYw').hidden = PT.prop !== 'year';
    $('#ptTv').textContent = PT.T + ' K (' + Math.round(PT.T - 273.15) + ' °C)'; $('#ptYv').textContent = PT.year;
    $$('.pt-el').forEach(function (b) {
      var e = BY[b.dataset.s], bg = '#eef1f5', small = '', dim = false;
      if (PT.prop === 'cat') { bg = (CAT[e.c] || ['', '#eef1f5'])[1]; small = ''; }
      else if (PT.prop === 'block') { bg = { s: '#ffd6a5', p: '#fff3b0', d: '#bde0fe', f: '#ffc8dd' }[e.b]; small = e.b; }
      else if (PT.prop === 'state') { var st = stateAt(e, PT.T); bg = st === 's' ? '#cfd8e3' : st === 'l' ? '#7ec8f0' : st === 'g' ? '#ffe7a3' : '#f3f4f7'; small = st ? { s: 'solid', l: 'liquid', g: 'gas' }[st] : '?'; dim = !st; }
      else if (PT.prop === 'year') { var known = !e.y || e.y <= PT.year; bg = known ? (e.y ? '#bde0fe' : '#cdeac0') : '#f3f4f7'; dim = !known; small = e.y ? e.y : 'ancient'; }
      else { var x = P.get(e); if (x == null) { bg = '#f3f4f7'; dim = true; small = '—'; } else { var t = P.log ? (Math.log(x) - Math.log(lo)) / (Math.log(hi) - Math.log(lo)) : (x - lo) / (hi - lo); bg = heat(t); small = sig(x, 3).replace(/ × 10/, 'e'); } }
      b.style.background = bg; b.classList.toggle('dim', dim); b.classList.toggle('on', e.s === PT.sel);
      b.classList.toggle('hit', !!PT.q && (e.n.toLowerCase().indexOf(PT.q) >= 0 || e.s.toLowerCase() === PT.q));
      b.querySelector('small').textContent = small;
    });
    var key = $('#ptKey');
    if (PT.prop === 'cat') key.innerHTML = Object.keys(CAT).map(function (k) { return '<span><i style="background:' + CAT[k][1] + '"></i>' + CAT[k][0] + '</span>'; }).join('');
    else if (PT.prop === 'state') key.innerHTML = '<span><i style="background:#cfd8e3"></i>Solid</span><span><i style="background:#7ec8f0"></i>Liquid</span><span><i style="background:#ffe7a3"></i>Gas</span><span><i style="background:#f3f4f7"></i>Unknown</span> <span class="tk-note">At ' + PT.T + ' K, ' + E.filter(function (e) { return stateAt(e, PT.T) === 'l'; }).map(function (e) { return e.s; }).join(', ') + (E.some(function (e) { return stateAt(e, PT.T) === 'l'; }) ? ' are liquid.' : ' nothing is liquid.') + '</span>';
    else if (PT.prop === 'year') key.innerHTML = '<span class="tk-note">' + E.filter(function (e) { return !e.y || e.y <= PT.year; }).length + ' elements known by ' + PT.year + '. Drag the slider to watch the table fill up.</span>';
    else if (P.get) key.innerHTML = '<span class="pt-grad"><i style="background:linear-gradient(90deg,' + [0, .25, .5, .75, 1].map(heat).join(',') + ')"></i>' + sig(lo, 3) + ' → ' + sig(hi, 3) + ' ' + P.unit + '</span>';
    else key.innerHTML = '';
    ptCard(); ptPlot();
  }
  function ptCard() {
    var e = BY[PT.sel]; if (!e) return;
    var rows = [['Atomic number', e.z], ['Relative atomic mass', e.rad && !e.d && e.z > 92 ? '[' + Math.round(e.m) + ']' : sig(e.m, 6)], ['Group · period · block', (e.g || '—') + ' · ' + e.p + ' · ' + e.b], ['Electron configuration', esc(e.cfg).replace(/([spdf])(\d+)/g, '$1<sup>$2</sup>')],
      ['Electronegativity', e.en != null ? e.en : '—'], ['Atomic radius', e.r != null ? e.r + ' pm' : '—'], ['First ionisation energy', e.ie != null ? Math.round(e.ie * 96.485) + ' kJ mol⁻¹' : '—'],
      ['Melting point', e.mp != null ? Math.round(e.mp) + ' K (' + Math.round(e.mp - 273.15) + ' °C)' : e.s === 'C' ? 'sublimes at about 3900 K' : '—'], ['Boiling point', e.bp != null ? Math.round(e.bp) + ' K (' + Math.round(e.bp - 273.15) + ' °C)' : '—'],
      ['Density', e.d != null ? (e.d < 0.01 ? sig(e.d * 1000, 3) + ' g dm⁻³ (gas)' : sig(e.d, 3) + ' g cm⁻³') : '—'], ['Discovered', e.y ? e.y : e.z <= 92 ? 'known since ancient times' : '—']];
    $('#ptCard').innerHTML = '<div class="pc-head" style="background:' + (CAT[e.c] || ['', '#eef1f5'])[1] + '"><i>' + e.z + '</i><b>' + e.s + '</b><span>' + e.n + '<small>' + ((CAT[e.c] || [''])[0] || '') + (e.rad ? ' · radioactive' : '') + '</small></span></div><table>' + rows.map(function (r) { return '<tr><th>' + r[0] + '</th><td>' + r[1] + '</td></tr>'; }).join('') + '</table>' + (e.pred ? '<p class="tk-note">Superheavy element: only a few atoms have ever been made, so most properties are unknown.</p>' : '');
  }
  function ptPlot() {
    var key = PROPS[PT.prop].get ? PT.prop : 'ie', P = PROPS[key], e0 = BY[PT.sel];
    var pts = E.filter(function (e) { return e.z <= 86; }).map(function (e) { return [e.z, P.get(e)]; });
    var good = pts.filter(function (p) { return p[1] != null; }), ys = good.map(function (p) { return p[1]; });
    var segs = [], cur = []; pts.forEach(function (p) { if (p[1] == null) { if (cur.length) segs.push(cur); cur = []; } else cur.push(p); }); if (cur.length) segs.push(cur);
    var y1 = Math.max.apply(null, ys), y0 = Math.min(0, Math.min.apply(null, ys));
    plotXY($('#ptPlot'), segs.map(function (s) { return { pts: s, col: '#1f5fd1', w: 1.8 }; }), { x0: 1, x1: 86, y0: y0, y1: y1 * 1.05, xlab: 'atomic number', ylab: P.name.split(' (')[0] + (P.unit ? ' / ' + P.unit : ''), dots: e0 && e0.z <= 86 && P.get(e0) != null ? [{ x: e0.z, y: P.get(e0), label: e0.s }] : [],
      vlines: [2, 10, 18, 36, 54].map(function (z, i) { return { x: z + 0.5, label: i ? '' : 'noble gases', col: 'rgba(31,95,209,.35)' }; }) });
    $('#ptPlotNote').textContent = 'Periodicity: ' + P.name.toLowerCase() + ' for elements 1–86. ' + ({ ie: 'Peaks at the noble gases, dips at the alkali metals; small dips at groups 13 and 16.', en: 'Rises across a period, falls down a group. Fluorine is the most electronegative.', r: 'Falls across a period (more protons pull the same shell in), jumps at each new shell.', mp: 'Highest in the middle of each period (giant covalent or strongly metallic), lowest for the noble gases.' }[key] || '');
  }

  // ======================= 2. formula & moles =======================
  function molesBuild(root) {
    root.innerHTML = '<div class="tk-row">' + field('mf', 'Formula', 'CuSO4·5H2O', { type: 'text', ph: 'e.g. Ca(OH)2, C6H12O6, CuSO4.5H2O' }) + '</div><div id="mo"></div>' +
      '<h3>Convert</h3><div class="tk-row">' + field('mm', 'Mass', '10', { unit: 'g' }) + field('mn', 'Amount', '', { unit: 'mol' }) + field('mN', 'Particles', '', { unit: '' }) + '</div>' +
      '<div class="tk-row">' + field('mc', 'Concentration', '', { unit: 'mol dm⁻³' }) + field('mv', 'Volume of solution', '250', { unit: 'cm³' }) + '</div><div id="mconv"></div>';
    var last = 'mm';
    ['mm', 'mn', 'mN'].forEach(function (id) { $('#' + id).addEventListener('input', function () { last = id; calc(); }); });
    $('#mf').addEventListener('input', calc); $('#mv').addEventListener('input', calc); $('#mc').addEventListener('input', function () { last = 'mc'; calc(); });
    function calc() {
      var f = $('#mf').value, p;
      try { p = parseFormula(f); } catch (x) { out('mo', err(x.message)); out('mconv', ''); return; }
      var M = molarMass(p.counts), els = Object.keys(p.counts);
      out('mo', '<div class="tk-big">' + fmlHTML(normF(f).replace(/[.*•]/g, '·')) + ' <span>M = <b>' + M.toFixed(2) + '</b> g mol⁻¹</span></div><table class="tk-t"><thead><tr><th>Element</th><th>Atoms</th><th>Mass</th><th>% by mass</th></tr></thead><tbody>' +
        els.map(function (el) { var mass = BY[el].m * p.counts[el]; return '<tr><td>' + BY[el].n + ' (' + el + ')</td><td>' + p.counts[el] + '</td><td>' + mass.toFixed(2) + '</td><td><span class="tk-bar" style="--w:' + (100 * mass / M).toFixed(1) + '%"></span>' + (100 * mass / M).toFixed(2) + '%</td></tr>'; }).join('') + '</tbody></table>');
      var n, V = v('mv') / 1000;
      if (last === 'mm') n = v('mm') / M; else if (last === 'mn') n = v('mn'); else if (last === 'mN') n = v('mN') / 6.02214076e23; else n = v('mc') * V;
      if (!isFinite(n)) { out('mconv', ''); return; }
      if (last !== 'mm') $('#mm').value = +(n * M).toPrecision(5);
      if (last !== 'mn') $('#mn').value = +n.toPrecision(5);
      if (last !== 'mN') $('#mN').value = (n * 6.02214076e23).toExponential(4);
      if (last !== 'mc' && V > 0) $('#mc').value = +(n / V).toPrecision(5);
      out('mconv', '<p class="tk-note">n = m ÷ M = ' + sig(n * M) + ' g ÷ ' + M.toFixed(2) + ' g mol⁻¹ = <b>' + sig(n) + ' mol</b>. Particles = n × Nₐ (6.022 × 10²³ mol⁻¹)' + (V > 0 ? '. Dissolved to ' + sig(V * 1000) + ' cm³: c = n ÷ V = <b>' + sig(n / V) + ' mol dm⁻³</b> (' + sig(n * M / V) + ' g dm⁻³).' : '.') + '</p>');
    }
    calc();
  }

  // ======================= 3. equation balancer =======================
  function balBuild(root) {
    root.innerHTML = '<div class="tk-row">' + field('beq', 'Equation', 'C3H8 + O2 -> CO2 + H2O', { type: 'text', ph: 'Fe + O2 -> Fe2O3' }) + '</div>' +
      '<p class="tk-note">Use → or ->. For ions, write charges like MnO4- , Fe2+ or Cr2O7^2- . Electrons are e-.</p><div class="tk-chips" id="bex"></div><div id="bo"></div>';
    var EX = ['Fe + O2 -> Fe2O3', 'C6H12O6 + O2 -> CO2 + H2O', 'Al + HCl -> AlCl3 + H2', 'KMnO4 + HCl -> KCl + MnCl2 + Cl2 + H2O', 'MnO4- + Fe2+ + H+ -> Mn2+ + Fe3+ + H2O', 'Cu + HNO3 -> Cu(NO3)2 + NO + H2O', 'Ca3(PO4)2 + SiO2 + C -> CaSiO3 + P4 + CO', 'Cr2O7^2- + H+ + e- -> Cr3+ + H2O'];
    $('#bex').innerHTML = EX.map(function (x) { return '<button type="button" data-ex="' + esc(x) + '">' + esc(x) + '</button>'; }).join('');
    $('#bex').addEventListener('click', function (ev) { var b = ev.target.closest('button'); if (b) { $('#beq').value = b.dataset.ex; calc(); } });
    $('#beq').addEventListener('input', calc);
    function calc() {
      var r; try { r = balance($('#beq').value); } catch (x) { out('bo', err(x.message)); return; }
      var side = function (L, off) { return L.map(function (s, i) { var c = r.coef[off + i]; return '<span class="tk-sp">' + (c > 1 ? '<b>' + c + '</b>' : '') + fmlHTML(normF(s)) + '</span>'; }).join(' + '); };
      var chk = r.els.map(function (el) { var a = 0, b = 0; r.parsed.forEach(function (p, j) { var n = (p.counts[el] || 0) * r.coef[j]; if (j < r.reac.length) a += n; else b += n; }); return '<span>' + el + ': ' + a + ' = ' + b + '</span>'; });
      if (r.charged) { var qa = 0, qb = 0; r.parsed.forEach(function (p, j) { if (j < r.reac.length) qa += p.charge * r.coef[j]; else qb += p.charge * r.coef[j]; }); chk.push('<span>charge: ' + qa + ' = ' + qb + '</span>'); }
      out('bo', '<div class="tk-eq">' + side(r.reac, 0) + ' <span class="ar">→</span> ' + side(r.prod, r.reac.length) + '</div><p class="tk-check">✓ Balanced. ' + chk.join(' · ') + '</p>');
    }
    calc();
  }

  // ======================= 4. pH and titrations =======================
  function solvePH(fn) { // fn(h) = positive charge − negative charge; decreasing in pH. Bisection on pH −2..16
    var lo = -2, hi = 16;
    for (var i = 0; i < 100; i++) { var mid = (lo + hi) / 2, h = Math.pow(10, -mid); if (fn(h) > 0) lo = mid; else hi = mid; }
    return (lo + hi) / 2;
  }
  function phOf(kind, c, K, c2) {
    return solvePH(function (h) {
      var oh = KW / h;
      if (kind === 'sa') return h - oh - c;
      if (kind === 'sb') return h + c - oh;
      if (kind === 'wa') return h - oh - c * K / (K + h);
      if (kind === 'wb') { var Ka = KW / K; return h + c * h / (Ka + h) - oh; }
      if (kind === 'buf') return h + c2 - oh - (c + c2) * K / (K + h);
      return 0;
    });
  }
  var IND = [['Methyl orange', 3.1, 4.4, '#f08a24'], ['Methyl red', 4.4, 6.2, '#e05050'], ['Bromothymol blue', 6.0, 7.6, '#3b82f6'], ['Phenolphthalein', 8.3, 10.0, '#d946ef']];
  function phBuild(root) {
    root.innerHTML = '<div class="tk-tabs"><button class="on" data-pt="sol">pH of a solution</button><button data-pt="tit">Titration curve</button></div><div id="phA"></div>';
    $$('[data-pt]', root).forEach(function (b) { b.addEventListener('click', function () { $$('[data-pt]', root).forEach(function (x) { x.classList.toggle('on', x === b); }); b.dataset.pt === 'sol' ? sol() : tit(); }); });
    sol();
    function sol() {
      var A = $('#phA');
      A.innerHTML = '<div class="tk-row">' + sel('pk', 'Solution', [['sa', 'Strong acid (e.g. HCl)'], ['sb', 'Strong base (e.g. NaOH)'], ['wa', 'Weak acid (e.g. ethanoic acid)'], ['wb', 'Weak base (e.g. ammonia)'], ['buf', 'Buffer: weak acid + its salt']], 'wa') +
        field('pc', 'Concentration', '0.10', { unit: 'mol dm⁻³' }) + '<span id="pK">' + field('ppk', 'pKₐ', '4.76') + '</span><span id="pS">' + field('pc2', 'Salt concentration', '0.10', { unit: 'mol dm⁻³' }) + '</span></div><div id="po"></div>';
      live(A, function () {
        var k = $('#pk').value, c = v('pc'), pk = v('ppk'), c2 = v('pc2');
        $('#pK').hidden = k === 'sa' || k === 'sb'; $('#pS').hidden = k !== 'buf';
        var lab = $('#pK span'); lab.textContent = k === 'wb' ? 'pK_b' : 'pKₐ'; lab.innerHTML = k === 'wb' ? 'pK<sub>b</sub>' : 'pK<sub>a</sub>';
        if (!(c > 0) || (k === 'buf' && !(c2 >= 0))) { out('po', err('Enter a positive concentration.')); return; }
        var K = Math.pow(10, -pk), pH = phOf(k, c, K, c2), h = Math.pow(10, -pH);
        var how = { sa: 'Strong acids ionise completely, so [H⁺] ≈ c' + (c < 1e-6 ? ' (at this dilution water’s own H⁺ matters, so it’s solved exactly)' : '') + '.', sb: 'Strong bases dissociate completely: [OH⁻] ≈ c, then pH = 14 − pOH.', wa: 'Weak acid: Kₐ = [H⁺]² ÷ (c − [H⁺]). The usual shortcut [H⁺] ≈ √(Kₐc) gives pH ' + (-Math.log10(Math.sqrt(K * c))).toFixed(2) + '; the exact answer is shown.', wb: 'Weak base: K_b = [OH⁻]² ÷ (c − [OH⁻]). Shortcut [OH⁻] ≈ √(K_b c) gives pH ' + (14 + Math.log10(Math.sqrt(K * c))).toFixed(2) + '.', buf: 'Buffer: pH ≈ pKₐ + log([salt] ÷ [acid]) = ' + (pk + Math.log10(c2 / c)).toFixed(2) + ' (Henderson–Hasselbalch).' }[k];
        var ion = k === 'wa' ? '<p class="tk-note">Degree of ionisation: ' + (100 * K / (K + h)).toFixed(2) + '% of the acid molecules are ionised.</p>' : k === 'wb' ? '<p class="tk-note">' + (100 * (h / (KW / K + h))).toFixed(2) + '% of the base is protonated.</p>' : '';
        out('po', '<div class="tk-ph"><div class="tk-big"><span>pH</span> <b>' + pH.toFixed(2) + '</b></div><div class="tk-phbar"><i style="left:' + (Math.max(0, Math.min(14, pH)) / 14 * 100) + '%"></i></div></div><p>[H⁺] = ' + sig(h, 3) + ' mol dm⁻³ · [OH⁻] = ' + sig(KW / h, 3) + ' mol dm⁻³ · pOH = ' + (14 - pH).toFixed(2) + '</p><p class="tk-note">' + how + '</p>' + ion);
      });
    }
    function tit() {
      var A = $('#phA');
      A.innerHTML = '<div class="tk-row">' + sel('tk', 'In the flask', [['sa', 'Strong acid'], ['wa', 'Weak acid'], ['sb', 'Strong base'], ['wb', 'Weak base']], 'wa') + field('tpk', 'pKₐ of the weak acid', '4.76') +
        field('tca', 'Its concentration', '0.100', { unit: 'mol dm⁻³' }) + field('tva', 'Volume in the flask', '25.0', { unit: 'cm³' }) + field('tcb', 'Titrant concentration', '0.100', { unit: 'mol dm⁻³' }) + '</div><canvas class="tk-plot" id="tplot" style="height:330px"></canvas><div id="to"></div>';
      live(A, function () {
        var k = $('#tk').value, pk = v('tpk'), ca = v('tca'), va = v('tva') / 1000, cb = v('tcb');
        var lab = $('#tpk').previousElementSibling; lab.innerHTML = k === 'wb' ? 'pK<sub>b</sub> of the weak base' : 'pK<sub>a</sub> of the weak acid'; $('#tpk').parentNode.hidden = k === 'sa' || k === 'sb';
        if (!(ca > 0 && va > 0 && cb > 0)) { out('to', err('Enter positive concentrations and volume.')); return; }
        var K = Math.pow(10, -pk), acid = k === 'sa' || k === 'wa', veq = ca * va / cb * 1000, vmax = Math.max(veq * 2, 5), pts = [];
        function pHat(vb) {
          var V = va + vb / 1000, nA = ca * va, nT = cb * vb / 1000;
          return solvePH(function (h) {
            var oh = KW / h, CA = nA / V, CT = nT / V;
            if (k === 'sa') return h + CT - oh - CA;
            if (k === 'wa') return h + CT - oh - CA * K / (K + h);
            if (k === 'sb') return h + CA - oh - CT;
            var Ka = KW / K; return h + CA * h / (Ka + h) - oh - CT;
          });
        }
        for (var i = 0; i <= 400; i++) { var vb = vmax * i / 400; pts.push([vb, pHat(vb)]); }
        var peq = pHat(veq), p1 = pHat(Math.max(0, veq - 0.05)), p2 = pHat(veq + 0.05), lo = Math.min(p1, p2), hi = Math.max(p1, p2);
        var good = IND.filter(function (d) { return d[1] >= lo - 0.05 && d[2] <= hi + 0.05; });
        plotXY($('#tplot'), [{ pts: pts, col: '#121a24' }], { x0: 0, x1: vmax, y0: 0, y1: 14, ystep: 2, xlab: 'volume of ' + (acid ? 'NaOH' : 'HCl') + ' added / cm³', ylab: 'pH',
          bands: IND.map(function (d) { return { lo: d[1], hi: d[2], col: d[3] + (good.indexOf(d) >= 0 ? '33' : '14'), label: d[0], text: d[3] }; }),
          vlines: [{ x: veq, label: 'equivalence: ' + veq.toFixed(2) + ' cm³', col: '#d33f49' }],
          dots: [{ x: veq, y: peq, label: 'pH ' + peq.toFixed(2) }].concat(k === 'wa' || k === 'wb' ? [{ x: veq / 2, y: pHat(veq / 2), col: '#1f5fd1', label: 'half-way: pH ' + pHat(veq / 2).toFixed(2) }] : []) });
        out('to', '<p>Equivalence point at <b>' + veq.toFixed(2) + ' cm³</b>, pH <b>' + peq.toFixed(2) + '</b>. Starting pH ' + pts[0][1].toFixed(2) + '.</p><p class="tk-note">' +
          (k === 'wa' ? 'At half-way to equivalence, [HA] = [A⁻], so pH = pKₐ (' + pk.toFixed(2) + '). The equivalence pH is above 7 because the ethanoate-type ion left behind is a weak base.' : k === 'wb' ? 'At half-way, pOH = pK_b, so pH = 14 − pK_b. The equivalence pH is below 7: the ammonium-type ion left behind is a weak acid.' : 'Strong acid and strong base: the equivalence pH is 7 and the vertical section is long.') +
          '</p><p><b>Suitable indicator' + (good.length === 1 ? '' : 's') + ':</b> ' + (good.length ? good.map(function (d) { return d[0] + ' (' + d[1] + '–' + d[2] + ')'; }).join(', ') : 'none: the jump in pH is too small for a sharp colour change. Use a pH meter.') + '</p>');
      });
    }
  }

  // ======================= 5. equilibrium (ICE) =======================
  function eqBuild(root) {
    root.innerHTML = '<p class="tk-note">aA + bB ⇌ cC + dD. Set b or d to 0 if there is no B or D.</p><div class="tk-ice">' +
      ['a', 'b', 'c', 'd'].map(function (s, i) { return '<div class="tk-sp2"><span>' + 'ABCD'[i] + '</span>' + field('q' + s, 'coefficient', [1, 1, 2, 0][i], { min: 0, step: 1 }) + field('i' + s, 'start / mol dm⁻³', [1, 1, 0, 0][i], { min: 0 }) + '</div>'; }).join('') +
      '</div><div class="tk-row">' + field('kc', 'K<sub>c</sub>', '4.0') + '</div><div class="tk-chips" id="qex"></div><div id="eo"></div>';
    var EX = [['H₂ + I₂ ⇌ 2HI (K = 54 at 700 K)', [1, 1, 2, 0], [1, 1, 0, 0], 54], ['N₂O₄ ⇌ 2NO₂ (K = 4.6×10⁻³)', [1, 0, 2, 0], [0.1, 0, 0, 0], 0.0046], ['Esterification (K = 4)', [1, 1, 1, 1], [1, 1, 0, 0], 4], ['N₂ + 3H₂ ⇌ 2NH₃ (K = 0.5)', [1, 3, 2, 0], [1, 3, 0, 0], 0.5]];
    $('#qex').innerHTML = EX.map(function (x, i) { return '<button type="button" data-q="' + i + '">' + x[0] + '</button>'; }).join('');
    $('#qex').addEventListener('click', function (ev) { var b = ev.target.closest('button'); if (!b) return; var x = EX[+b.dataset.q]; ['a', 'b', 'c', 'd'].forEach(function (s, i) { $('#q' + s).value = x[1][i]; $('#i' + s).value = x[2][i]; }); $('#kc').value = x[3]; calc(); });
    live(root, calc);
    function calc() {
      var co = ['a', 'b', 'c', 'd'].map(function (s) { return Math.max(0, Math.round(v('q' + s))); }), c0 = ['a', 'b', 'c', 'd'].map(function (s) { return Math.max(0, v('i' + s)); }), K = v('kc');
      if (!(K > 0)) { out('eo', err('K must be positive.')); return; }
      if (!co[0] || !co[2]) { out('eo', err('You need at least one reactant (A) and one product (C).')); return; }
      var sgn = [-1, -1, 1, 1];
      function conc(x) { return c0.map(function (c, i) { return c + sgn[i] * co[i] * x; }); }
      function lnQ(x) { var cc = conc(x), s = 0; for (var i = 0; i < 4; i++) { if (!co[i]) continue; s += (i < 2 ? -1 : 1) * co[i] * Math.log(Math.max(cc[i], 1e-300)); } return s; }
      var xmax = Math.min.apply(null, [0, 1].filter(function (i) { return co[i]; }).map(function (i) { return c0[i] / co[i]; })), xmin = -Math.min.apply(null, [2, 3].filter(function (i) { return co[i]; }).map(function (i) { return c0[i] / co[i]; }));
      if (xmax - xmin <= 0) { out('eo', err('Put something in: some reactants or some products at the start.')); return; }
      var lnK = Math.log(K), lo = xmin, hi = xmax;
      for (var it = 0; it < 200; it++) { var mid = (lo + hi) / 2; if (lnQ(mid) < lnK) lo = mid; else hi = mid; }
      var x = (lo + hi) / 2, eq = conc(x), q0 = Math.exp(lnQ(0)), dir = !isFinite(q0) || q0 > K ? 'left (towards reactants)' : q0 < K ? 'right (towards products)' : 'nowhere: it is already at equilibrium';
      var names = ['A', 'B', 'C', 'D'], use = [0, 1, 2, 3].filter(function (i) { return co[i]; });
      out('eo', '<table class="tk-t"><thead><tr><th></th>' + use.map(function (i) { return '<th>' + (co[i] > 1 ? co[i] : '') + names[i] + '</th>'; }).join('') + '</tr></thead><tbody>' +
        '<tr><th>Initial</th>' + use.map(function (i) { return '<td>' + sig(c0[i]) + '</td>'; }).join('') + '</tr>' +
        '<tr><th>Change</th>' + use.map(function (i) { var d = sgn[i] * co[i] * x; return '<td>' + (d >= 0 ? '+' : '−') + sig(Math.abs(d)) + '</td>'; }).join('') + '</tr>' +
        '<tr><th>Equilibrium</th>' + use.map(function (i) { return '<td><b>' + sig(Math.max(0, eq[i])) + '</b></td>'; }).join('') + '</tr></tbody></table>' +
        '<p class="tk-note">Q at the start = ' + (isFinite(q0) ? sig(q0, 3) : '∞') + ', K = ' + sig(K, 3) + ', so the reaction moves ' + dir + '. Conversion of A: ' + (100 * co[0] * x / (c0[0] || 1)).toFixed(1) + '%.</p>');
    }
  }

  // ======================= 6. gas laws =======================
  function gasBuild(root) {
    root.innerHTML = '<div class="tk-row">' + sel('gu', 'Solve for', [['P', 'Pressure, p'], ['V', 'Volume, V'], ['n', 'Amount, n'], ['T', 'Temperature, T']], 'V') + '</div>' +
      '<div class="tk-row"><span id="gP">' + field('gp', 'p', '101.325') + sel('gpu', 'unit', [['1000', 'kPa'], ['1', 'Pa'], ['101325', 'atm'], ['133.322', 'mmHg'], ['100000', 'bar']], '1000') + '</span>' +
      '<span id="gV">' + field('gv', 'V', '24.0') + sel('gvu', 'unit', [['0.001', 'dm³'], ['1e-6', 'cm³'], ['1', 'm³']], '0.001') + '</span>' +
      '<span id="gN">' + field('gn', 'n', '1.00', { unit: 'mol' }) + '</span><span id="gT">' + field('gt', 'T', '25') + sel('gtu', 'unit', [['C', '°C'], ['K', 'K']], 'C') + '</span></div><div id="go"></div>' +
      '<p class="tk-note">pV = nRT with R = 8.314 J K⁻¹ mol⁻¹. Work in pascals, cubic metres and kelvin, which is what the calculator does for you.</p>';
    live(root, function () {
      var u = $('#gu').value; ['P', 'V', 'N', 'T'].forEach(function (k) { $('#g' + k).classList.toggle('tk-ans', u === (k === 'N' ? 'n' : k)); $('#g' + k.toLowerCase()).disabled = u === (k === 'N' ? 'n' : k); });
      var P = v('gp') * v('gpu'), V = v('gv') * v('gvu'), n = v('gn'), T = $('#gtu').value === 'C' ? v('gt') + 273.15 : v('gt'), ans, txt;
      if (u === 'P') { ans = n * R_GAS * T / V; $('#gp').value = +(ans / v('gpu')).toPrecision(5); txt = 'p = nRT ÷ V'; }
      if (u === 'V') { ans = n * R_GAS * T / P; $('#gv').value = +(ans / v('gvu')).toPrecision(5); txt = 'V = nRT ÷ p'; }
      if (u === 'n') { ans = P * V / (R_GAS * T); $('#gn').value = +ans.toPrecision(5); txt = 'n = pV ÷ RT'; }
      if (u === 'T') { ans = P * V / (n * R_GAS); $('#gt').value = +($('#gtu').value === 'C' ? ans - 273.15 : ans).toPrecision(5); txt = 'T = pV ÷ nR'; }
      if (!isFinite(ans) || ans <= 0) { out('go', err('Check the values: they must all be positive (and T above absolute zero).')); return; }
      out('go', '<p>' + txt + ' → <b>' + { P: sig(ans) + ' Pa', V: sig(ans) + ' m³ = ' + sig(ans * 1000) + ' dm³', n: sig(ans) + ' mol', T: sig(ans) + ' K = ' + sig(ans - 273.15) + ' °C' }[u] + '</b></p>' + (u !== 'n' ? '<p class="tk-note">Molar volume here: ' + sig(R_GAS * T / P * 1000) + ' dm³ mol⁻¹ (24.0 at room temperature and pressure, 22.4 at 0 °C and 1 atm).</p>' : ''));
    });
  }

  // ======================= 7. electrochemical cells =======================
  var EDATA = [['Li⁺ + e⁻ ⇌ Li', -3.04, 1], ['K⁺ + e⁻ ⇌ K', -2.93, 1], ['Ca²⁺ + 2e⁻ ⇌ Ca', -2.87, 2], ['Na⁺ + e⁻ ⇌ Na', -2.71, 1], ['Mg²⁺ + 2e⁻ ⇌ Mg', -2.37, 2], ['Al³⁺ + 3e⁻ ⇌ Al', -1.66, 3],
    ['Zn²⁺ + 2e⁻ ⇌ Zn', -0.76, 2], ['Cr³⁺ + 3e⁻ ⇌ Cr', -0.74, 3], ['Fe²⁺ + 2e⁻ ⇌ Fe', -0.44, 2], ['Cd²⁺ + 2e⁻ ⇌ Cd', -0.40, 2], ['Ni²⁺ + 2e⁻ ⇌ Ni', -0.25, 2], ['Sn²⁺ + 2e⁻ ⇌ Sn', -0.14, 2], ['Pb²⁺ + 2e⁻ ⇌ Pb', -0.13, 2],
    ['2H⁺ + 2e⁻ ⇌ H₂', 0.00, 2], ['Sn⁴⁺ + 2e⁻ ⇌ Sn²⁺', 0.15, 2], ['Cu²⁺ + e⁻ ⇌ Cu⁺', 0.15, 1], ['Cu²⁺ + 2e⁻ ⇌ Cu', 0.34, 2], ['O₂ + 2H₂O + 4e⁻ ⇌ 4OH⁻', 0.40, 4], ['Cu⁺ + e⁻ ⇌ Cu', 0.52, 1], ['I₂ + 2e⁻ ⇌ 2I⁻', 0.54, 2],
    ['Fe³⁺ + e⁻ ⇌ Fe²⁺', 0.77, 1], ['Ag⁺ + e⁻ ⇌ Ag', 0.80, 1], ['NO₃⁻ + 4H⁺ + 3e⁻ ⇌ NO + 2H₂O', 0.96, 3], ['Br₂ + 2e⁻ ⇌ 2Br⁻', 1.09, 2], ['O₂ + 4H⁺ + 4e⁻ ⇌ 2H₂O', 1.23, 4], ['Cr₂O₇²⁻ + 14H⁺ + 6e⁻ ⇌ 2Cr³⁺ + 7H₂O', 1.33, 6],
    ['Cl₂ + 2e⁻ ⇌ 2Cl⁻', 1.36, 2], ['MnO₄⁻ + 8H⁺ + 5e⁻ ⇌ Mn²⁺ + 4H₂O', 1.51, 5], ['H₂O₂ + 2H⁺ + 2e⁻ ⇌ 2H₂O', 1.78, 2], ['F₂ + 2e⁻ ⇌ 2F⁻', 2.87, 2]];
  function cellBuild(root) {
    var opts = EDATA.map(function (d, i) { return [i, d[0] + '  (' + (d[1] >= 0 ? '+' : '−') + Math.abs(d[1]).toFixed(2) + ' V)']; });
    root.innerHTML = '<div class="tk-row">' + sel('ea', 'Half-cell 1', opts, 6) + sel('eb', 'Half-cell 2', opts, 16) + field('et', 'Temperature', '298', { unit: 'K' }) + '</div><div id="eo"></div>';
    live(root, function () {
      var a = EDATA[v('ea')], b = EDATA[v('eb')], T = v('et');
      if (a === b) { out('eo', err('Pick two different half-cells.')); return; }
      var cat = a[1] >= b[1] ? a : b, an = cat === a ? b : a, E0 = cat[1] - an[1], n = lcm(cat[2], an[2]), dG = -n * F * E0 / 1000, lnK = n * F * E0 / (R_GAS * T);
      var rev = an[0].split('⇌').map(function (s) { return s.trim(); });
      out('eo', '<div class="tk-big"><span>E°<sub>cell</sub></span> <b>' + (E0 >= 0 ? '+' : '−') + Math.abs(E0).toFixed(2) + ' V</b></div>' +
        '<table class="tk-t"><tbody><tr><th>Positive electrode (cathode, reduction)</th><td>' + cat[0].replace('⇌', '→') + '</td></tr><tr><th>Negative electrode (anode, oxidation)</th><td>' + rev[1] + ' → ' + rev[0] + '</td></tr>' +
        '<tr><th>E°cell = E°(positive) − E°(negative)</th><td>' + cat[1].toFixed(2) + ' − (' + an[1].toFixed(2) + ') = ' + E0.toFixed(2) + ' V</td></tr><tr><th>Electrons transferred, n</th><td>' + n + '</td></tr>' +
        '<tr><th>ΔG° = −nFE°</th><td>' + sig(dG, 4) + ' kJ mol⁻¹</td></tr><tr><th>K = e^(nFE°/RT)</th><td>' + (lnK > 700 ? 'more than 10³⁰⁰' : sig(Math.exp(lnK), 3)) + '</td></tr></tbody></table>' +
        '<p class="tk-note">' + (E0 > 0.3 ? 'A large positive E°cell: the reaction is feasible and goes essentially to completion (if it isn’t too slow).' : E0 > 0 ? 'Positive E°cell, so feasible under standard conditions, but small enough that concentration changes could reverse it.' : 'Zero: no overall reaction.') + ' Electrons flow through the wire from the negative electrode to the positive one.</p>');
    });
  }
  function lcm(a, b) { var g = function (x, y) { return y ? g(y, x % y) : x; }; return a * b / g(a, b); }

  // ======================= 8. kinetics =======================
  function kinBuild(root) {
    root.innerHTML = '<div class="tk-tabs"><button class="on" data-kt="arr">Arrhenius</button><button data-kt="ord">Rate laws and half-life</button></div><div id="kA"></div>';
    $$('[data-kt]', root).forEach(function (b) { b.addEventListener('click', function () { $$('[data-kt]', root).forEach(function (x) { x.classList.toggle('on', x === b); }); b.dataset.kt === 'arr' ? arr() : ord(); }); });
    arr();
    function arr() {
      $('#kA').innerHTML = '<div class="tk-row">' + field('ka', 'Activation energy, Eₐ', '50', { unit: 'kJ mol⁻¹' }) + field('kt1', 'T₁', '298', { unit: 'K' }) + field('kt2', 'T₂', '308', { unit: 'K' }) + field('kk1', 'k at T₁', '1.0', { unit: '(any units)' }) + '</div><div id="ko"></div><canvas class="tk-plot" id="kplot" style="height:240px"></canvas>';
      live($('#kA'), function () {
        var Ea = v('ka') * 1000, T1 = v('kt1'), T2 = v('kt2'), k1 = v('kk1');
        if (!(T1 > 0 && T2 > 0 && Ea >= 0 && k1 > 0)) { out('ko', err('Temperatures must be in kelvin and positive.')); return; }
        var k2 = k1 * Math.exp(-Ea / R_GAS * (1 / T2 - 1 / T1));
        out('ko', '<p>k at ' + T2 + ' K = <b>' + sig(k2) + '</b>, which is <b>' + sig(k2 / k1, 3) + '×</b> k at ' + T1 + ' K.</p><p class="tk-note">ln(k₂/k₁) = −(Eₐ/R)(1/T₂ − 1/T₁). The rule of thumb “rate doubles every 10 K” holds for Eₐ near 50 kJ mol⁻¹ at room temperature.</p>');
        var ta = Math.max(1, Math.min(T1, T2) - 30), tb = Math.max(T1, T2) + 30, pts = []; for (var i = 0; i <= 120; i++) { var T = ta + (tb - ta) * i / 120; pts.push([T, k1 * Math.exp(-Ea / R_GAS * (1 / T - 1 / T1))]); }
        var y1 = Math.max.apply(null, pts.map(function (p) { return p[1]; }));
        plotXY($('#kplot'), [{ pts: pts, col: '#d33f49' }], { x0: ta, x1: tb, y0: 0, y1: y1 * 1.05, xlab: 'T / K', ylab: 'k', dots: [{ x: T1, y: k1, label: 'T₁' }, { x: T2, y: k2, label: 'T₂', col: '#1f5fd1' }] });
      });
    }
    function ord() {
      $('#kA').innerHTML = '<div class="tk-row">' + sel('ko2', 'Order', [['0', 'Zero order'], ['1', 'First order'], ['2', 'Second order']], 1) + field('kc0', '[A]₀', '1.00', { unit: 'mol dm⁻³' }) + field('kk', 'Rate constant, k', '0.05') + '</div><div id="ko"></div><canvas class="tk-plot" id="kplot" style="height:260px"></canvas>';
      live($('#kA'), function () {
        var o = +$('#ko2').value, a0 = v('kc0'), k = v('kk');
        if (!(a0 > 0 && k > 0)) { out('ko', err('[A]₀ and k must be positive.')); return; }
        var half = o === 0 ? a0 / (2 * k) : o === 1 ? Math.LN2 / k : 1 / (k * a0), tmax = half * 4, pts = [];
        for (var i = 0; i <= 200; i++) { var t = tmax * i / 200, a = o === 0 ? Math.max(0, a0 - k * t) : o === 1 ? a0 * Math.exp(-k * t) : a0 / (1 + k * a0 * t); pts.push([t, a]); }
        var unit = ['mol dm⁻³ s⁻¹', 's⁻¹', 'dm³ mol⁻¹ s⁻¹'][o];
        out('ko', '<p>Rate = k[A]' + (o === 1 ? '' : o === 0 ? '⁰ = k' : '²') + ' with k in ' + unit + '. First half-life: <b>' + sig(half) + ' s</b>.</p><p class="tk-note">' + ['Zero order: [A] falls in a straight line, and each half-life is half as long as the one before.', 'First order: every half-life is the same length, ln 2 ÷ k, whatever the concentration. Radioactive decay works this way.', 'Second order: each half-life is twice as long as the one before, because t½ = 1 ÷ (k[A]).'][o] + '</p>');
        plotXY($('#kplot'), [{ pts: pts, col: '#1f5fd1' }], { x0: 0, x1: tmax, y0: 0, y1: a0 * 1.05, xlab: 'time / s', ylab: '[A] / mol dm⁻³', vlines: [1, 2, 3].map(function (m) { var tt = o === 0 ? (1 - Math.pow(0.5, m)) * a0 / k : o === 1 ? m * half : (Math.pow(2, m) - 1) / (k * a0); return { x: tt, label: m === 1 ? 't½' : '', col: 'rgba(211,63,73,.6)' }; }).filter(function (l) { return l.x <= tmax; }) });
      });
    }
  }

  // ======================= 9. calorimetry =======================
  function calBuild(root) {
    root.innerHTML = '<div class="tk-row">' + field('cm', 'Mass of water (or solution)', '50.0', { unit: 'g' }) + field('cc', 'Specific heat capacity', '4.18', { unit: 'J g⁻¹ K⁻¹' }) + field('ct1', 'Start temperature', '21.0', { unit: '°C' }) + field('ct2', 'Final temperature', '27.5', { unit: '°C' }) + field('cn', 'Amount reacting (limiting)', '0.0250', { unit: 'mol' }) + '</div><div id="co"></div>';
    live(root, function () {
      var m = v('cm'), c = v('cc'), dT = v('ct2') - v('ct1'), n = v('cn');
      if (!(m > 0 && c > 0 && n > 0)) { out('co', err('Mass, heat capacity and amount must be positive.')); return; }
      var q = m * c * dT, dH = -q / n / 1000;
      out('co', '<p>q = mcΔT = ' + sig(m) + ' × ' + sig(c) + ' × ' + sig(dT) + ' = <b>' + sig(q) + ' J</b></p><div class="tk-big"><span>ΔH</span> <b>' + (dH > 0 ? '+' : '−') + sig(Math.abs(dH), 3) + ' kJ mol⁻¹</b></div><p class="tk-note">' + (dT > 0 ? 'The temperature rose, so the reaction gave out heat: exothermic, ΔH negative.' : dT < 0 ? 'The temperature fell, so the reaction took in heat: endothermic, ΔH positive.' : 'No temperature change.') + ' Real values are usually more exothermic than this, because some heat escapes to the surroundings.</p>');
    });
  }

  // ======================= router =======================
  // v45: tools are grouped into branches. Tools with a src live in /toolkit/m/*.js and load the first time they are opened;
  // each file calls BLTK.def(id, build) for every tool it holds.
  var BRANCHES = [
    ['phys', 'Physical'], ['inorg', 'Inorganic'], ['anal', 'Analytical'], ['bio', 'Biochemistry'],
    ['more', 'Nuclear, environment, industry, materials'], ['prac', 'Practical skills'], ['drill', 'Practice']
  ];
  var TOOLS = [
    ['periodic', 'Periodic table', 'Trends, states, discovery dates', ptBuild, 'inorg'],
    ['moles', 'Formula and moles', 'Molar mass, % composition, conversions', molesBuild, 'phys'],
    ['balance', 'Equation balancer', 'Including ionic and redox equations', balBuild, 'phys'],
    ['ph', 'pH and titrations', 'Strong, weak and buffer pH; titration curves', phBuild, 'phys'],
    ['equilibrium', 'Equilibrium solver', 'ICE tables from K', eqBuild, 'phys'],
    ['lechatelier', 'Equilibrium sandbox', 'Push an equilibrium and watch it shift', null, 'phys', 'physical'],
    ['gas', 'Ideal gas', 'pV = nRT in any units', gasBuild, 'phys'],
    ['cells', 'Electrochemical cells', 'E°cell, ΔG° and K', cellBuild, 'phys'],
    ['cellbuilder', 'Cell builder', 'Pick two half-cells and see electrons flow', null, 'phys', 'physical'],
    ['kinetics', 'Kinetics', 'Arrhenius, rate laws, half-lives', kinBuild, 'phys'],
    ['ratelab', 'Initial rates lab', 'Run experiments, find the rate law', null, 'phys', 'physical'],
    ['calorimetry', 'Calorimetry', 'q = mcΔT and ΔH', calBuild, 'phys'],
    ['cycles', 'Energy cycles', 'Born–Haber and Hess’s law builders', null, 'phys', 'physical'],
    ['bhdrill', 'Fill the gap: energy cycles', 'Born–Haber and Hess drills with a new missing value each time', null, 'phys', 'physical2'],
    ['buffer', 'Buffer designer', 'Pick a pH; get the acid, the salt and the amounts', null, 'phys', 'physical2'],
    ['electrolysis', 'Electrolysis predictor', 'Products at each electrode, half-equations and Faraday', null, 'phys', 'physical2'],
    ['gibbs', 'Entropy and ΔG explorer', 'ΔG = ΔH − TΔS against temperature, and when reactions become feasible', null, 'phys', 'physical2'],
    ['salt', 'Identify the unknown salt', 'Flame tests, precipitates and gas tests', null, 'inorg', 'inorganic'],
    ['complexes', 'Transition metal complexes', 'd-orbital splitting, colour and shape', null, 'inorg', 'inorganic'],
    ['inorgarrows', 'Inorganic mechanisms', 'Ligand substitution and electron transfer, step by step', null, 'inorg', 'inorganic'],
    ['period3', 'Period 3 explorer', 'Na to Ar: elements, oxides and chlorides', null, 'inorg', 'inorganic2'],
    ['groups', 'Group 2 and Group 17 lab', 'Solubility, thermal stability, displacement and halide tests', null, 'inorg', 'inorganic2'],
    ['redox', 'Redox titration simulator', 'KMnO₄ and K₂Cr₂O₇ titrations, then the calculation', null, 'inorg', 'inorganic2'],
    ['isomers', 'Isomerism in complexes', 'Cis/trans and optical isomers in 3D', null, 'inorg', 'inorganic2'],
    ['shapes', 'Molecular shapes in 3D', 'VSEPR shapes, bond angles and polarity', null, 'inorg', 'shapes'],
    ['spectra', 'Identify the compound', 'Mass spec, IR, NMR and UV-vis together', null, 'anal', 'analytical'],
    ['uvvis', 'UV-vis and colour', 'Conjugation, λmax and Beer–Lambert', null, 'anal', 'analytical'],
    ['mselem', 'Mass spectra of elements', 'Isotope peaks, relative atomic mass, Cl₂ and Br₂ patterns', null, 'anal', 'analytical2'],
    ['chrom', 'Chromatography game', 'Rf values, standards and gas chromatography', null, 'anal', 'analytical2'],
    ['peptide', 'Peptide builder', 'Join amino acids and see the chain', null, 'bio', 'bio'],
    ['enzyme', 'Enzyme kinetics', 'Michaelis–Menten, pH, temperature and inhibitors', null, 'bio', 'bio'],
    ['dna', 'DNA builder', 'Base pairing, antiparallel strands, transcription and a 3D helix', null, 'bio', 'bio2'],
    ['lipids', 'Lipids and carbohydrates', 'Triglycerides, glycosidic links and hydrolysis', null, 'bio', 'bio2'],
    ['polymers', 'Polymers', 'Addition and condensation, repeat units', null, 'more', 'polymers'],
    ['nuclear', 'Nuclear chemistry', 'Decay equations, half-life and decay chains', null, 'more', 'nuclear'],
    ['environment', 'Environmental chemistry', 'Ozone, acid rain and greenhouse gases', null, 'more', 'environment'],
    ['plant', 'Run the plant', 'Haber, Contact and chlor-alkali: yield, rate and cost', null, 'more', 'industrial'],
    ['solids', 'Crystal structures in 3D', 'Unit cells, coordination number and density', null, 'more', 'shapes'],
    ['uncertainty', 'Uncertainties and sig figs', 'Glassware, percentage error, significant figures', null, 'prac', 'practical'],
    ['hazards', 'Lab safety and hazard symbols', 'GHS pictograms and risk assessments', null, 'prac', 'practical'],
    ['planner', 'Experiment planner', 'Design an experiment and get feedback', null, 'prac', 'practical'],
    ['data', 'Data analysis', 'Paste results, plot, fit a line, find the gradient', null, 'prac', 'practical'],
    ['daily', 'Daily calculation', 'One calculation a day, the same for everyone', null, 'drill', 'daily'],
    ['drills', 'Calculation drills', 'Endless exam-style calculations with worked steps', null, 'drill', 'drills'],
    ['balancegame', 'Balancing game', 'Timed levels up to redox half-equations', null, 'drill', 'drills'],
    ['booklet', 'Data booklet trainer', 'Find values fast in your exam’s data booklet', null, 'drill', 'drills'],
    ['flashcards', 'Flashcards', 'Ion colours, tests, named reactions, definitions', null, 'drill', 'flashcards']
  ];
  var MODS = {}, LOADING = {}, VER = '46';
  function loadMod(src, cb) {
    if (LOADING[src] === true) return cb();
    if (LOADING[src]) { LOADING[src].push(cb); return; }
    LOADING[src] = [cb];
    var s = document.createElement('script'); s.src = '/toolkit/m/' + src + '.js?v=' + VER;
    s.onload = function () { var q = LOADING[src]; LOADING[src] = true; q.forEach(function (f) { f(); }); };
    s.onerror = function () { var q = LOADING[src]; LOADING[src] = null; q.forEach(function (f) { f(new Error('load')); }); };
    document.head.appendChild(s);
  }
  function branchOf(t) { return t[4]; }
  var CUR = { branch: '' };
  function navHTML() {
    var b = CUR.branch;
    var chips = '<div class="tk-br" role="tablist" aria-label="Branches"><button role="tab" data-br=""' + (b ? '' : ' class="on"') + '>All</button>' + BRANCHES.map(function (x) { return '<button role="tab" data-br="' + x[0] + '"' + (b === x[0] ? ' class="on"' : '') + '>' + x[1].split(',')[0] + '</button>'; }).join('') + '<a href="/chemistry/#organic" class="tk-org">Organic ↗</a></div>';
    var groups = BRANCHES.filter(function (x) { return !b || x[0] === b; }).map(function (x) {
      return '<div class="tk-gh">' + x[1] + '</div>' + TOOLS.filter(function (t) { return branchOf(t) === x[0]; }).map(function (t) { return '<a href="#' + t[0] + '"><b>' + t[1] + '</b><small>' + t[2] + '</small></a>'; }).join('');
    }).join('');
    return chips + '<div class="tk-list">' + groups + '</div>';
  }
  function drawNav(id) {
    $('#tkNav').innerHTML = navHTML();
    $$('.tk-nav a[href^="#"]').forEach(function (a) { var on = a.getAttribute('href') === '#' + id; a.classList.toggle('on', on); a.setAttribute('aria-current', on ? 'page' : 'false'); });
    var nav = $('#tkNav'), act = $('.tk-nav a.on');
    if (act && innerWidth >= 900) nav.scrollTop = Math.max(0, act.offsetTop - nav.offsetTop - 160);
    else if (act) { var l = act.parentNode; l.scrollLeft = act.offsetLeft - l.offsetLeft - 20; }
  }
  function go() {
    var raw = (location.hash || '#periodic').slice(1), id = raw.split('/')[0], arg = raw.slice(id.length + 1);
    var t = TOOLS.filter(function (x) { return x[0] === id; })[0] || TOOLS[0];
    if (CUR.branch && CUR.branch !== branchOf(t)) CUR.branch = branchOf(t);
    drawNav(t[0]);
    $('#tkTitle').textContent = t[1]; $('#tkSub').textContent = t[2];
    var B = window.BLTK; if (B.cleanup) { try { B.cleanup(); } catch (x) {} } B.cleanup = null; B.onResize = null; B.asg = null;
    var root = $('#tkBody'); root.innerHTML = '';
    document.title = t[1] + ' · Bondline chemistry toolkit';
    if (t[3]) { t[3](root, arg); return; }
    root.innerHTML = '<p class="tk-note">Loading…</p>';
    loadMod(t[5], function (e) {
      if ((location.hash || '#periodic').slice(1).split('/')[0] !== t[0]) return;
      if (e || !MODS[t[0]]) { root.innerHTML = err('This tool didn’t load. Check your connection and refresh the page.'); return; }
      root.innerHTML = ''; try { MODS[t[0]](root, arg); } catch (x) { console.error(x); root.innerHTML = err('Something went wrong in this tool. Refresh the page to try again.'); }
    });
  }
  function boot() {
    addEventListener('hashchange', function () { go(); var b = $('#tkMain'); if (b && innerWidth < 900) b.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
    $('#tkNav').addEventListener('click', function (e) { var c = e.target.closest('[data-br]'); if (!c) return; CUR.branch = c.dataset.br; var id = (location.hash || '#periodic').slice(1).split('/')[0]; drawNav(id); });
    addEventListener('resize', function () { clearTimeout(boot.t); boot.t = setTimeout(function () { if (window.BLTK.onResize) { window.BLTK.onResize(); return; } var c = $('#tkBody input,#tkBody select'); if (c) c.dispatchEvent(new Event('input')); else if (location.hash === '' || location.hash === '#periodic') ptPlot(); }, 200); });
    if (window.BLTkSync) { window.BLTkSync.auto(); var t0 = Date.now(); window.BLTkSync.onChange(function () { if (Date.now() - t0 > 15000) return; var id = (location.hash || '#periodic').slice(1).split('/')[0]; if (['drills', 'balancegame', 'salt', 'spectra', 'flashcards', 'daily', 'bhdrill', 'chrom'].indexOf(id) >= 0 && !document.querySelector('#tkBody input:focus')) go(); }); }
    var q = new URLSearchParams(location.search).get('branch'); if (q && BRANCHES.some(function (x) { return x[0] === q; })) CUR.branch = q;
    go();
  }
  // v46: typed-answer mistakes. slip(prompt, right, given, o) returns a "Likely slip" box (or '') and keeps a record of the
  // wrong answer in bondline.slips, which the notebook's "My mistakes" page groups by slip type. Uses mistakes.js when loaded.
  function slip(prompt, right, given, o) {
    o = o || {}; var M = window.BLMistake, info = M && M.classify ? M.classify(prompt, right, given) : { type: 'other', msg: '' };
    if (o.msg && !info.msg) info = { type: o.type || 'other', msg: o.msg };
    if (o.type && info.type === 'other') info.type = o.type;
    if (info.type === 'other' && o.msg) { var t = String(o.msg); info.type = /upside|wrong way round|reciprocal|inverted/i.test(t) ? 'reciprocal' : /kelvin|273|°C/i.test(t) ? 'temp' : /pOH/.test(t) ? 'phpoh' : /square/i.test(t) ? 'sqrt' : /ratio|coefficient|diprotic|×2|× 2/i.test(t) ? 'ratio' : /sign|negative|positive/i.test(t) ? 'sign' : /cm³|dm³|1000|unit|kJ|kPa/i.test(t) ? 'units' : 'other'; }
    try {
      var L = JSON.parse(localStorage.getItem('bondline.slips') || '[]');
      L.push({ t: Date.now(), src: 'toolkit', tool: o.tool || (location.hash || '#').slice(1).split('/')[0], q: String(prompt).replace(/<[^>]+>/g, '').slice(0, 160), a: String(right).replace(/<[^>]+>/g, '').slice(0, 40), g: String(given).slice(0, 40), type: info.type, m: String(info.msg || '').replace(/<[^>]+>/g, '').slice(0, 240) });
      localStorage.setItem('bondline.slips', JSON.stringify(L.slice(-200)));
    } catch (e) {}
    return info.msg ? '<div class="tk-mis"><b>Likely slip:</b> ' + info.msg + '</div>' : '';
  }
  // v46: run one tool inside another page (the notebook uses this for class work). asg = {tool, cfg, done(score, total, extra)}.
  function mount(root, id, arg, asg) {
    var t = TOOLS.filter(function (x) { return x[0] === id; })[0]; if (!t) return false;
    var B = window.BLTK; B.asg = asg || null; if (B.cleanup) { try { B.cleanup(); } catch (x) {} } B.cleanup = null; B.onResize = null;
    if (t[3]) { t[3](root, arg); return true; }
    root.innerHTML = '<p class="tk-note">Loading…</p>';
    loadMod(t[5], function (e) { if (e || !MODS[id]) { root.innerHTML = err('This tool didn’t load. Check your connection and try again.'); return; } root.innerHTML = ''; try { MODS[id](root, arg); } catch (x) { console.error(x); root.innerHTML = err('Something went wrong in this tool.'); } });
    return true;
  }
  window.BondlineToolkit = { parseFormula: parseFormula, molarMass: molarMass, balance: balance, phOf: phOf };
  window.BLTK = {
    $: $, $$: $$, esc: esc, sig: sig, sup: sup, subs: subs, fmlHTML: fmlHTML, parseFormula: parseFormula, molarMass: molarMass, balance: balance, phOf: phOf,
    chem: chem, uni: uni, plotXY: plotXY, niceStep: niceStep, field: field, sel: sel, v: v, out: out, err: err, live: live, E: E, BY: BY, R: R_GAS, F: F,
    tools: TOOLS, branches: BRANCHES, onResize: null, asg: null, slip: slip, mount: mount, embedded: !document.getElementById('tkNav'),
    def: function (id, fn) { MODS[id] = fn; },
    load: loadMod,
    share: function (o) { if (window.BLShare) return window.BLShare.card(o); var s = document.createElement('script'); s.src = '/assets/share.js?v=' + VER; s.onload = function () { window.BLShare.card(o); }; document.head.appendChild(s); },
    store: function (k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem('bondline.' + k) || 'null'); localStorage.setItem('bondline.' + k, JSON.stringify(v)); } catch (e) { return null; } }
  };
  // Embedded in the notebook (no toolkit page around it): don't take over the page.
  function bootIfPage() { if (document.getElementById('tkNav')) boot(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootIfPage); else bootIfPage();
})();
