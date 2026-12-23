/* Bondle: guess the element (v45). Same element for everyone each day (local date); progress in localStorage "bondline.elementle". */
(function () {
  'use strict';
  var E = (window.BL_ELEMENTS || []).filter(function (e) { return e.z <= 92; }), BY = {}, START = '2026-12-06', DAY = 864e5, MAX = 6;
  E.forEach(function (e) { BY[e.s.toLowerCase()] = e; BY[e.n.toLowerCase()] = e; });
  BY.aluminium = BY.aluminum; BY.caesium = BY.cesium; BY.sulphur = BY.sulfur;
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var CAT = { alkali: 'Alkali metal', alkaline: 'Alkaline earth', transition: 'Transition metal', post: 'Post-transition metal', metalloid: 'Metalloid', nonmetal: 'Non-metal', halogen: 'Halogen', noble: 'Noble gas', lanthanide: 'Lanthanide', actinide: 'Actinide' };
  var name = function (e) { return { Aluminum: 'Aluminium', Cesium: 'Caesium' }[e.n] || e.n; };
  function state(e) { if (e.mp != null && 298 < e.mp) return 'solid'; if (e.bp != null && e.bp < 298) return 'gas'; if (e.mp == null && e.bp == null) return 'solid'; return e.mp == null ? 'solid' : 'liquid'; }
  function iso(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function dayIdx() { var a = START.split('-'), s = new Date(+a[0], +a[1] - 1, +a[2]), t = new Date(); t = new Date(t.getFullYear(), t.getMonth(), t.getDate()); return Math.round((t - s) / DAY); }
  function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  // daily order: a fixed shuffle of 1–92 (common elements weighted earlier), so no element repeats for 92 days
  var ORDER = (function () { var r = rng(20261207), a = E.map(function (e) { return e; }); a.sort(function (x, y) { return (x.z > 56 ? 1 : 0) - (y.z > 56 ? 1 : 0) || r() - 0.5; }); var common = a.filter(function (e) { return e.z <= 56; }), rare = a.filter(function (e) { return e.z > 56; }), out = []; while (common.length || rare.length) { for (var i = 0; i < 3 && common.length; i++) out.push(common.splice(Math.floor(r() * common.length), 1)[0]); if (rare.length) out.push(rare.splice(Math.floor(r() * rare.length), 1)[0]); } return out; })();
  function store() { try { return JSON.parse(localStorage.getItem('bondline.elementle') || '{}'); } catch (e) { return {}; } }
  function save(s) { try { localStorage.setItem('bondline.elementle', JSON.stringify(s)); } catch (e) {} }
  var G = null;
  function tabs(m) { Array.prototype.forEach.call(document.querySelectorAll('.el-tabs .btn'), function (b) { b.classList.toggle('on', b.dataset.m === m); }); }
  function begin(mode) {
    var S = store(); S.days = S.days || {};
    if (mode === 'daily') { var d = dayIdx(), k = iso(new Date()), target = ORDER[((d % ORDER.length) + ORDER.length) % ORDER.length]; G = { mode: 'daily', k: k, num: d + 1, t: target, g: (S.days[k] && S.days[k].g || []).map(function (z) { return E[z - 1]; }), done: !!(S.days[k] && S.days[k].done) }; }
    else G = { mode: 'practice', t: E[Math.floor(Math.random() * E.length)], g: [], done: false };
    tabs(mode); render();
  }
  function cmpNum(a, b, near) { return a === b ? ['ok', ''] : [Math.abs(a - b) <= near ? 'near' : 'no', b > a ? '↑' : '↓']; }
  function row(e) {
    var t = G.t, cells = [];
    var grpA = e.g || null, grpT = t.g || null;
    cells.push(grpA && grpT ? (function (c) { return [c[0], (grpA || '—') + ' ' + c[1]]; })(cmpNum(grpA, grpT, 2)) : [grpA === grpT ? 'ok' : 'no', grpA ? String(grpA) : 'f-block']);
    var cp = cmpNum(e.p, t.p, 1); cells.push([cp[0], e.p + ' ' + cp[1]]);
    cells.push([e.b === t.b ? 'ok' : 'no', e.b]);
    cells.push([e.c === t.c ? 'ok' : 'no', '<small>' + CAT[e.c] + '</small>']);
    var cz = cmpNum(e.z, t.z, 5); cells.push([cz[0], e.z + ' ' + cz[1]]);
    cells.push([state(e) === state(t) ? 'ok' : 'no', '<small>' + state(e) + '</small>']);
    return '<div class="el-r" role="row"><div class="el-c name" role="rowheader"><b>' + e.s + '</b><small>' + esc(name(e)) + '</small></div>' + cells.map(function (c) { return '<div class="el-c ' + c[0] + '" role="cell">' + c[1] + '</div>'; }).join('') + '</div>';
  }
  function emoRow(e) { var t = G.t; return [e.g && t.g ? (e.g === t.g ? '🟩' : Math.abs(e.g - t.g) <= 2 ? '🟨' : '⬛') : (e.g === t.g ? '🟩' : '⬛'), e.p === t.p ? '🟩' : Math.abs(e.p - t.p) <= 1 ? '🟨' : '⬛', e.b === t.b ? '🟩' : '⬛', e.c === t.c ? '🟩' : '⬛', e.z === t.z ? '🟩' : Math.abs(e.z - t.z) <= 5 ? '🟨' : '⬛', state(e) === state(t) ? '🟩' : '⬛'].join(''); }
  function hint() {
    var t = G.t, n = G.g.length;
    if (G.done || n < 3) return '';
    var h = n === 3 ? 'Electron configuration ends in …' + t.cfg.split(' ').slice(-1)[0].replace(/(\d)([spdf])(\d+)/, '$1$2<sup>$3</sup>') : n === 4 ? (t.y ? 'It was discovered in ' + t.y + '.' : 'It has been known since ancient times.') : 'Its relative atomic mass is about ' + Math.round(t.m) + '.';
    return '<div class="el-hint">Hint: ' + h + '</div>';
  }
  function render() {
    var won = G.g.length && G.g[G.g.length - 1] === G.t, over = won || G.g.length >= MAX; G.done = over;
    $('elKick').textContent = G.mode === 'daily' ? 'Guess the element · #' + G.num : 'Guess the element · practice';
    var html = '<div class="el-grid" role="table" aria-label="Your guesses"><div class="el-r" role="row"><div class="hd" role="columnheader">Element</div><div class="hd" role="columnheader">Group</div><div class="hd" role="columnheader">Period</div><div class="hd" role="columnheader">Block</div><div class="hd" role="columnheader">Type</div><div class="hd" role="columnheader">Atomic no.</div><div class="hd" role="columnheader">State</div></div>' + G.g.map(row).join('') + '</div>';
    html += '<div class="el-keys"><span><i style="background:#22a06b"></i>right</span><span><i style="background:#e6b400"></i>close (group ±2, period ±1, Z ±5)</span><span><i style="background:#3a4a60"></i>no</span><span>↑ ↓ the answer is higher or lower</span></div>';
    if (!over) html += hint() + '<form class="el-form" id="elF" autocomplete="off"><input id="elI" list="elL" placeholder="Element name or symbol (' + (MAX - G.g.length) + ' left)" aria-label="Your guess" autofocus><button class="btn primary">Guess</button></form><datalist id="elL">' + E.map(function (e) { return '<option value="' + esc(name(e)) + '">'; }).join('') + '</datalist><p id="elM" class="muted" aria-live="polite"></p>';
    else {
      var t = G.t, facts = [CAT[t.c] + ', group ' + (t.g || '— (f-block)') + ', period ' + t.p, 'Electron configuration ' + t.cfg, (t.y ? 'Discovered in ' + t.y : 'Known since ancient times') + (t.rad ? '; radioactive' : '')];
      html += '<div class="el-res"><div class="el-tile"><i>' + t.z + '</i><b>' + t.s + '</b><i>' + esc(name(t)) + '</i></div><h2 style="margin:0">' + (won ? 'Got it in ' + G.g.length + '!' : 'It was ' + esc(name(t)) + '.') + '</h2><ul style="margin:8px 0">' + facts.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul>' +
        '<div class="el-acts">' + (G.mode === 'daily' ? '<button class="btn primary" id="elS">Share</button>' : '') + '<button class="btn" id="elC">Share as image</button><button class="btn" id="elP">' + (G.mode === 'daily' ? 'Practise more' : 'Next element') + '</button><a class="btn" href="/toolkit/#periodic">Explore the periodic table</a></div>' + stats() + '</div>';
    }
    $('elBox').innerHTML = html;
    if (!over) { $('elF').onsubmit = function (e) { e.preventDefault(); guess($('elI').value); }; $('elI').focus(); }
    else { if ($('elS')) $('elS').onclick = share; $('elC').onclick = card; $('elP').onclick = function () { begin('practice'); }; }
  }
  function stats() { var S = store(); if (!S.played) return ''; return '<p class="muted" style="margin-top:12px">Played ' + S.played + ' · won ' + S.won + ' · streak ' + (S.streak || 0) + ' · best streak ' + (S.best || 0) + '</p>'; }
  function guess(v) {
    var e = BY[String(v).trim().toLowerCase()];
    if (!e) { $('elM').textContent = 'That isn’t an element from 1 to 92. Try a name or a symbol.'; return; }
    if (G.g.indexOf(e) >= 0) { $('elM').textContent = 'You already tried ' + name(e) + '.'; return; }
    G.g.push(e); var won = e === G.t, over = won || G.g.length >= MAX;
    if (G.mode === 'daily') {
      var S = store(); S.days = S.days || {}; S.days[G.k] = { g: G.g.map(function (x) { return x.z; }), done: over, win: won };
      if (over) { S.played = (S.played || 0) + 1; if (won) { S.won = (S.won || 0) + 1; var y = iso(new Date(Date.now() - DAY)); S.streak = S.last === y ? (S.streak || 0) + 1 : 1; S.best = Math.max(S.best || 0, S.streak); S.last = G.k; } else S.streak = 0; }
      save(S);
    }
    render();
  }
  function text() { var won = G.g[G.g.length - 1] === G.t; return 'Guess the element #' + (G.num || '') + ' ' + (won ? G.g.length : 'X') + '/' + MAX + '\n' + G.g.map(emoRow).join('\n') + '\nbondline.site/element'; }
  function share() { var t = text(); if (navigator.share && /Mobi|Android/i.test(navigator.userAgent)) { navigator.share({ text: t }).catch(function () {}); return; } (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { $('elS').textContent = 'Copied!'; }, function () { prompt('Copy your result:', t); }); }
  function card() {
    var won = G.g[G.g.length - 1] === G.t, map = { '🟩': '#22a06b', '🟨': '#e6b400', '⬛': '#3a4a60' };
    var go = function () { window.BLShare.card({ kicker: 'Guess the element' + (G.num ? ' · #' + G.num : ''), title: won ? 'Found it in ' + G.g.length + ' guess' + (G.g.length === 1 ? '' : 'es') : 'Stumped today', tiles: G.g.map(function (e) { return Array.from(emoRow(e)).filter(function (c) { return map[c]; }).map(function (c) { return map[c]; }); }), sub: G.mode === 'daily' ? 'A new element every day' : 'Practice round', url: 'bondline.site/element', file: 'guess-the-element', text: text(), accent: '#22a06b' }); };
    if (window.BLShare) go(); else { var s = document.createElement('script'); s.src = '/assets/share.js'; s.onload = go; document.head.appendChild(s); }
  }
  document.querySelector('.el-tabs').addEventListener('click', function (e) { var b = e.target.closest('[data-m]'); if (b) begin(b.dataset.m); });
  begin(new URLSearchParams(location.search).has('practice') ? 'practice' : 'daily');
})();
