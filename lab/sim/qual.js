/* Bondline virtual lab (v41): qualitative inorganic analysis (south-west island).
   Four unknown salt solutions, drawn from twelve common salts. Test for the cation with NaOH(aq) and NH₃(aq)
   (a few drops, then excess), and for the anion with acidified AgNO₃, acidified BaCl₂, dilute acid + limewater,
   and NaOH + aluminium foil. Warming with NaOH and holding damp red litmus at the mouth detects ammonia. */
(function () {
  'use strict';
  var LAB = window.LAB; if (!LAB || !LAB.R) return;
  var T = LAB.T, PR = LAB.props, H = LAB.BENCH_H;
  var X = -3.3, Z = 3.35;
  var g = new T.Group(); g.position.set(X, H, Z); LAB.scene.add(g);

  // ---------- chemistry ----------
  var CAT = {
    Cu: { ion: 'Cu²⁺', sol: 0x5fa8e8 }, Fe2: { ion: 'Fe²⁺', sol: 0xcfe8c8 }, Fe3: { ion: 'Fe³⁺', sol: 0xe8b04a }, Al: { ion: 'Al³⁺', sol: 0xf2f6fb }, Zn: { ion: 'Zn²⁺', sol: 0xf2f6fb },
    Ca: { ion: 'Ca²⁺', sol: 0xf2f6fb }, Mg: { ion: 'Mg²⁺', sol: 0xf2f6fb }, NH4: { ion: 'NH₄⁺', sol: 0xf2f6fb }, Na: { ion: 'Na⁺', sol: 0xf2f6fb }, K: { ion: 'K⁺', sol: 0xf2f6fb }
  };
  var AN = { Cl: 'Cl⁻', Br: 'Br⁻', I: 'I⁻', SO4: 'SO₄²⁻', CO3: 'CO₃²⁻', NO3: 'NO₃⁻' };
  var SALTS = [['CuSO₄', 'Cu', 'SO4'], ['FeSO₄', 'Fe2', 'SO4'], ['FeCl₃', 'Fe3', 'Cl'], ['Al₂(SO₄)₃', 'Al', 'SO4'], ['ZnCl₂', 'Zn', 'Cl'], ['CaCl₂', 'Ca', 'Cl'],
    ['MgSO₄', 'Mg', 'SO4'], ['NH₄Cl', 'NH4', 'Cl'], ['KBr', 'K', 'Br'], ['NaI', 'Na', 'I'], ['Na₂CO₃', 'Na', 'CO3'], ['KNO₃', 'K', 'NO3']];
  // [solution colour, precipitate colour or null, words]
  function react(rk, s, excess) {
    var c = s[1], a = s[2], sol = CAT[c].sol;
    if (rk === 'naoh') {
      var P = { Cu: [0xd8ecff, 0x3d8fe0, 'pale blue precipitate'], Fe2: [0xe4efe0, 0x4f7a3a, 'green precipitate (turns orange-brown on the surface as air oxidises it)'], Fe3: [0xf3e3c8, 0xb5541f, 'orange-brown precipitate'],
        Al: [0xf2f6fb, 0xf4f4f0, 'white precipitate'], Zn: [0xf2f6fb, 0xf4f4f0, 'white precipitate'], Ca: [0xf2f6fb, 0xf4f4f0, 'white precipitate (faint)'], Mg: [0xf2f6fb, 0xf4f4f0, 'white precipitate'] }[c];
      if (!P) return [sol, null, 'no precipitate'];
      if (excess && (c === 'Al' || c === 'Zn')) return [0xf2f6fb, null, 'precipitate dissolves in excess: colourless solution'];
      return [P[0], P[1], P[2] + (excess ? ', insoluble in excess' : '')];
    }
    if (rk === 'nh3') {
      var Q = { Cu: [0xd8ecff, 0x6fb0f0, 'pale blue precipitate'], Fe2: [0xe4efe0, 0x4f7a3a, 'green precipitate'], Fe3: [0xf3e3c8, 0xb5541f, 'orange-brown precipitate'], Al: [0xf2f6fb, 0xf4f4f0, 'white precipitate'],
        Zn: [0xf2f6fb, 0xf4f4f0, 'white precipitate'], Mg: [0xf2f6fb, 0xf4f4f0, 'white precipitate (slight)'] }[c];
      if (!Q) return [sol, null, 'no precipitate'];
      if (excess && c === 'Cu') return [0x1238a8, null, 'precipitate dissolves in excess: deep blue solution'];
      if (excess && c === 'Zn') return [0xf2f6fb, null, 'precipitate dissolves in excess: colourless solution'];
      return [Q[0], Q[1], Q[2] + (excess ? ', insoluble in excess' : '')];
    }
    if (rk === 'ag') { var R = { Cl: [0xf7f7f4, 'white precipitate'], Br: [0xf2e7c4, 'cream precipitate'], I: [0xf5df63, 'yellow precipitate'] }[a]; return R ? [sol, R[0], R[1]] : [sol, null, 'no precipitate']; }
    if (rk === 'ba') return a === 'SO4' ? [sol, 0xf7f7f4, 'white precipitate'] : [sol, null, 'no precipitate'];
    if (rk === 'acid') return a === 'CO3' ? [sol, null, 'fizzing; the gas turns limewater milky (CO₂)', 'fizz'] : [sol, null, 'no fizzing'];
    if (rk === 'amm') return c === 'NH4' ? [sol, null, 'gas turns damp red litmus blue (ammonia)', 'litmus'] : [sol, null, 'no ammonia: litmus stays red'];
    if (rk === 'al') return a === 'NO3' || c === 'NH4' ? [sol, null, 'gas turns damp red litmus blue (ammonia)', 'litmus'] : [sol, null, 'no ammonia: litmus stays red'];
    return [sol, null, ''];
  }
  var RG = {
    naoh: { name: 'NaOH(aq)', sub: 'a few drops, then excess', c0: 0xf2f6fb, ex: true },
    nh3: { name: 'NH₃(aq)', sub: 'a few drops, then excess', c0: 0xf2f6fb, ex: true },
    amm: { name: 'NaOH + warm', sub: 'damp red litmus at the mouth', c0: 0xf2f6fb },
    ag: { name: 'HNO₃ then AgNO₃(aq)', sub: 'halides', c0: 0xf2f6fb },
    ba: { name: 'HCl then BaCl₂(aq)', sub: 'sulfate', c0: 0xf2f6fb },
    acid: { name: 'Dilute HCl', sub: 'bubble any gas into limewater', c0: 0xf2f6fb },
    al: { name: 'NaOH + Al foil, warm', sub: 'nitrate; litmus at the mouth', c0: 0xf2f6fb }
  };
  var RK = Object.keys(RG);
  var pool = SALTS.slice().sort(function () { return Math.random() - 0.5; });
  var UNK = { A: pool[0], B: pool[1], C: pool[2], D: pool[3] };
  // v42 daily challenge: the same mystery salt for everyone on a given day
  var now = new Date(), dayNum = Math.floor((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - Date.UTC(2026, 11, 6)) / 864e5);
  UNK.T = SALTS[((dayNum * 7919 + 13) % SALTS.length + SALTS.length) % SALTS.length];
  var DAILY_NO = dayNum + 1;
  function units() { return ['A', 'B', 'C', 'D'].concat(E.dOn ? ['T'] : []); }
  function dstore() { try { return JSON.parse(localStorage.getItem('bondline.labDaily') || '{}'); } catch (e) { return {}; } }

  // ---------- 3D ----------
  var rack = PR.rack(6); rack.position.set(0.02, 0, 0.1); g.add(rack);
  var reag = [];
  RK.forEach(function (k, i) { var b = PR.bottle(RG[k].name.replace(/ \(.*\)/, ''), RG[k].sub.split(';')[0], { r: 0.019, h: 0.07, brown: k === 'ag', color: 0xf3f8ff, hz: k === 'naoh' || k === 'ag' || k === 'nh3' }); b.position.set(-0.42 + i * 0.07, 0, -0.16); g.add(b); reag.push(b); });
  ['A', 'B', 'C', 'D'].forEach(function (k, i) { var b = PR.bottle('Unknown ' + k, 'salt solution', { r: 0.018, h: 0.065, color: CAT[UNK[k][1]].sol }); b.position.set(-0.55 + i * 0.065, 0, 0.12); g.add(b); });
  var lime = PR.testTube(0xf4f7fb); lime.position.set(0.32, 0.008, 0.08); lime.setFill(0.5); lime.setColor(0xf4f7fb, 0.35); g.add(lime);
  var limeLbl = LAB.plane(0.06, 0.02, LAB.label([['limewater', 30, '#121a24']], { w: 256, h: 80 }), 0.32, 0.17, 0.09, 0, g);
  var litmus = LAB.box(0.008, 0.05, 0.0015, LAB.mat(0xe05050, { roughness: 0.9 }), 0, 0, 0, g, false); litmus.visible = false;
  var hp = PR.hotplate(); hp.position.set(0.45, 0, -0.08); g.add(hp);
  var bubbles = PR.particles(60, 0xffffff, 0.004); g.add(bubbles);
  LAB.benchZone('qual', X, H + 0.3, 3.15, 2.2, 0.7, 0.9, 'the inorganic analysis bench');
  LAB.mapMarks.push({ x: X, z: 3.6, c: '#7fd1ff' });

  var E = { sel: 'A', obs: {}, ids: {}, next: 0, last: null, lit: 0, limeT: 0, dOn: false, dTests: 0, dDone: false };
  var slots = [null, null, null, null, null, null];
  var root = null; function q(s) { return root && root.querySelector(s); }
  LAB.station({ id: 'qual', name: 'Inorganic analysis', ppe: ['coat', 'goggles', 'gloves'], view: { pos: [X + 0.05, H + 0.42, Z + 0.58], at: [X - 0.02, H + 0.08, Z - 0.02] }, mview: { pos: [X - 0.05, H + 0.55, Z + 0.78], at: [X - 0.05, H - 0.1, Z + 0.05] }, build: build });
  function fb(t, k) { var f = q('#qfb'); if (f) { f.innerHTML = t; f.className = 'fb ' + (k || ''); } }
  function build(el) {
    root = el;
    var dd = dstore()[DAILY_NO];
    el.innerHTML = '<div class="daily"><b>Daily challenge #' + DAILY_NO + '</b> <span class="mut">One mystery salt, the same for everyone today. Fewest tests wins.</span>' + (dd ? '<p class="mut">You solved today’s in <b>' + dd + '</b> test' + (dd === 1 ? '' : 's') + '. Come back tomorrow!</p>' : '<div class="row"><button class="b" id="qdaily">' + (E.dOn ? 'Today’s unknown is “T” below' : 'Start today’s challenge') + '</button></div>') + '</div>' +
      '<p class="mut">Four unknown salt solutions. Find the <b>cation</b> and the <b>anion</b> in each. Pick an unknown, then a test.</p>' +
      '<h3>Unknown</h3><div class="row" id="qu">' + units().map(function (k) { return '<button class="b" data-u="' + k + '">' + (k === 'T' ? 'T (today)' : k) + '</button>'; }).join('') + '</div>' +
      '<h3>Cation tests</h3><div class="row">' + ['naoh', 'nh3', 'amm'].map(btn).join('') + '</div><div class="row"><button class="b" id="qex" disabled>Add excess to the last tube</button></div>' +
      '<h3>Anion tests</h3><div class="row">' + ['ag', 'ba', 'acid', 'al'].map(btn).join('') + '</div>' +
      '<p class="fb" id="qfb"></p><h3>Results</h3><div style="overflow-x:auto"><table id="qtab"></table></div><h3>Identify</h3><div id="qid"></div>' +
      '<details style="margin-top:10px;font-size:13.5px;color:#aeb9d3"><summary>Tips</summary><p>Na⁺ and K⁺ give no precipitate with either alkali: use the flame test bench for those. Ammonium gives no precipitate, but warming with NaOH releases ammonia. Test for NH₄⁺ before you try the nitrate test, because ammonium would give ammonia there too.</p></details>';
    q('#qu').querySelectorAll('[data-u]').forEach(function (b) { b.onclick = function () { E.sel = b.dataset.u; sel(); }; });
    el.querySelectorAll('[data-r]').forEach(function (b) { b.onclick = function () { test(b.dataset.r); }; });
    q('#qex').onclick = excess;
    var dq = q('#qdaily'); if (dq) dq.onclick = function () { if (E.dOn) return; E.dOn = true; E.sel = 'T'; build(root); fb('Today’s mystery salt is unknown <b>T</b>. Every test you run on it counts.'); };
    sel(); table();
  }
  function btn(k) { return '<button class="b" data-r="' + k + '" title="' + RG[k].sub + '">' + RG[k].name + '</button>'; }
  function sel() { q('#qu').querySelectorAll('[data-u]').forEach(function (b) { b.classList.toggle('on', b.dataset.u === E.sel); }); }
  function test(rk) {
    var u = E.sel, s = UNK[u], slot = E.next % 6; E.next++;
    if (u === 'T' && !E.dDone) E.dTests++;
    if (slots[slot]) g.remove(slots[slot]);
    var t = PR.testTube(CAT[s[1]].sol); t.position.set(-0.08 + slot * 0.04, 0.008, 0.1); g.add(t); slots[slot] = t;
    t.setFill(0.4); t.setColor(CAT[s[1]].sol, 0.55);
    t.userData.test = { rk: rk, u: u, s: s, ex: false };
    E.last = t; LAB.sfx('pour', 0.6);
    var ex = q('#qex'); if (ex) ex.disabled = !RG[rk].ex;
    setTimeout(function () { show(t, false); }, 600);
  }
  function excess() {
    var t = E.last; if (!t || !RG[t.userData.test.rk].ex || t.userData.test.ex) { fb('Do an NaOH or NH₃ test first.', 'bad'); return; }
    t.userData.test.ex = true; t.setFill(0.75); LAB.sfx('pour', 0.5); q('#qex').disabled = true;
    setTimeout(function () { show(t, true); }, 600);
  }
  function show(t, ex) {
    var d = t.userData.test, r = react(d.rk, d.s, ex);
    var c0 = new T.Color(t.userData.liqMat.color.getHex()), c1 = new T.Color(r[0]), k = 0;
    (function step() { k += 0.08; t.setColor(c0.clone().lerp(c1, Math.min(1, k)).getHex(), r[0] === 0x1238a8 ? 0.85 : 0.6); if (k < 1) setTimeout(step, 40); })();
    var p = t.userData.ppt;
    if (r[1] != null) { p.material.color.set(r[1]); p.visible = true; p.scale.set(1, ex ? 2.2 : 1.6, 1); LAB.sfx('pop', 0.5); }
    else p.visible = false;
    if (r[3] === 'fizz') { t.userData.fizz = 3; E.limeT = 3; LAB.sfx('fizz'); }
    if (r[3] === 'litmus' || d.rk === 'amm' || d.rk === 'al') { litmus.visible = true; litmus.position.set(t.position.x, 0.18, t.position.z); litmus.material.color.set(0xe05050); E.lit = r[3] === 'litmus' ? 2.5 : -2.5; }
    var key = d.rk + (ex ? '+' : '');
    E.obs[d.u] = E.obs[d.u] || {}; E.obs[d.u][d.rk] = (ex && E.obs[d.u][d.rk] ? E.obs[d.u][d.rk].split(';')[0] + '; excess: ' : '') + r[2];
    fb('Unknown ' + d.u + ' + ' + RG[d.rk].name + (ex ? ' (excess)' : '') + ': <b>' + r[2] + '</b>.', r[1] != null || r[3] ? 'good' : '');
    table(); void key;
  }
  function table() {
    var tb = q('#qtab'); if (!tb) return;
    var short = { naoh: 'NaOH', nh3: 'NH₃', amm: 'NH₄⁺?', ag: 'AgNO₃', ba: 'BaCl₂', acid: 'H⁺', al: 'Al/OH⁻' };
    tb.innerHTML = '<thead><tr><th></th>' + RK.map(function (k) { return '<th title="' + RG[k].name + '">' + short[k] + '</th>'; }).join('') + '</tr></thead><tbody>' +
      units().map(function (u) { return '<tr><td><b>' + u + '</b></td>' + RK.map(function (k) { var o = E.obs[u] && E.obs[u][k]; return '<td title="' + (o || '') + '" style="font-size:11.5px;line-height:1.25">' + (o ? abbrev(o) : '') + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody>';
    var idd = q('#qid');
    idd.innerHTML = units().map(function (u) {
      var cur = E.ids[u] || {};
      return '<div class="row" style="align-items:center"><b style="width:22px">' + u + '</b><select data-c="' + u + '" aria-label="Cation in ' + u + '"><option value="">cation?</option>' + Object.keys(CAT).map(function (k) { return '<option value="' + k + '"' + (cur.c === k ? ' selected' : '') + '>' + CAT[k].ion + '</option>'; }).join('') + '</select>' +
        '<select data-a="' + u + '" aria-label="Anion in ' + u + '"><option value="">anion?</option>' + Object.keys(AN).map(function (k) { return '<option value="' + k + '"' + (cur.a === k ? ' selected' : '') + '>' + AN[k] + '</option>'; }).join('') + '</select></div>';
    }).join('') + '<button class="b pri" id="qcheck">Check A–D</button>' + (E.dOn && !E.dDone ? ' <button class="b pri" id="qdchk">Check today’s (T)</button>' : '') + '<p class="mut">Hover a result to read it in full.</p>';
    var dc = q('#qdchk'); if (dc) dc.onclick = checkDaily;
    idd.querySelectorAll('select').forEach(function (s) { s.onchange = function () { var u = s.dataset.c || s.dataset.a; E.ids[u] = E.ids[u] || {}; E.ids[u][s.dataset.c ? 'c' : 'a'] = s.value; }; });
    q('#qcheck').onclick = check;
  }
  function abbrev(o) {
    return o.replace('precipitate', 'ppt').replace(/ \(.*?\)/g, '').replace('dissolves in excess: ', 'dissolves → ').replace('insoluble in excess', 'stays').replace('gas turns damp red litmus blue', 'litmus → blue').replace('no ammonia: litmus stays red', '✗')
      .replace('no precipitate', '✗').replace('no fizzing', '✗').replace('fizzing; the gas turns limewater milky', 'fizz, limewater milky');
  }
  // Na⁺ and K⁺ can't be told apart here (flame test), so either counts when the anion is right
  function okCat(u) { var c = (E.ids[u] || {}).c, real = UNK[u][1]; return c === real || ((real === 'Na' || real === 'K') && (c === 'Na' || c === 'K')); }
  function checkDaily() {
    var id = E.ids.T || {}, s = UNK.T;
    if (!E.dTests) { fb('Run at least one test on T first.', 'bad'); return; }
    var okC = id.c === s[1] || ((s[1] === 'Na' || s[1] === 'K') && (id.c === 'Na' || id.c === 'K'));
    if (okC && id.a === s[2]) {
      E.dDone = true; var st = dstore(); st[DAILY_NO] = E.dTests; try { localStorage.setItem('bondline.labDaily', JSON.stringify(st)); } catch (e) {}
      var txt = 'Bondline Lab Daily #' + DAILY_NO + ': I identified today’s mystery salt in ' + E.dTests + ' test' + (E.dTests === 1 ? '' : 's') + ' 🧪\nbondline.site/lab';
      fb('✓ It’s <b>' + s[0] + '</b>, found in ' + E.dTests + ' test' + (E.dTests === 1 ? '' : 's') + '. <button class="b" id="qshare">Share</button>', 'good');
      LAB.note('Daily challenge', 'Lab Daily #' + DAILY_NO + ': <b>' + s[0] + '</b> in ' + E.dTests + ' tests.');
      var sh = q('#qshare'); if (sh) sh.onclick = function () { if (navigator.share && /Mobi|Android|iPhone/.test(navigator.userAgent)) navigator.share({ text: txt }).catch(function () {}); else if (navigator.clipboard) navigator.clipboard.writeText(txt).then(function () { LAB.toast('Copied! Paste it anywhere.', 'sup'); }); };
      table();
    } else fb('Not quite. Keep testing T (each test counts).', 'bad');
  }
  function check() {
    var tested = ['A', 'B', 'C', 'D'].filter(function (u) { return E.obs[u] && Object.keys(E.obs[u]).length >= 2; }).length;
    if (tested < 4) { fb('Run at least two tests on every unknown first.', 'bad'); return; }
    var wrong = ['A', 'B', 'C', 'D'].filter(function (u) { return !okCat(u) || (E.ids[u] || {}).a !== UNK[u][2]; });
    if (!wrong.length) {
      fb('✓ All four identified!', 'good');
      LAB.note('Inorganic analysis', ['A', 'B', 'C', 'D'].map(function (u) { return u + ' = <b>' + UNK[u][0] + '</b>'; }).join('; ') + '.');
      LAB.complete('qual', 'All four unknown salts identified.');
    } else fb((4 - wrong.length) + ' of 4 fully right. Look again at ' + wrong.join(', ') + '. Remember that Na⁺ and K⁺ both give no precipitate with NaOH or NH₃ (either counts here).', 'bad');
  }
  LAB.tick(function (dt) {
    slots.forEach(function (t) { if (t && t.userData.fizz > 0) { t.userData.fizz -= dt; for (var i = 0; i < 2; i++) bubbles.userData.emit(new T.Vector3(t.position.x + (Math.random() - 0.5) * 0.01, 0.03, t.position.z), new T.Vector3(0, 0.12, 0), 0.01, 0.6); } });
    bubbles.userData.step(dt, -0.05);
    if (E.limeT > 0) { E.limeT -= dt; var k = Math.min(1, (3 - E.limeT) / 2.5); lime.setColor(new T.Color(0xf4f7fb).lerp(new T.Color(0xf2f2ee), k).getHex(), 0.35 + 0.55 * k); }
    if (E.lit > 0) { E.lit -= dt; litmus.material.color.lerp(new T.Color(0x3b5bd6), dt * 1.2); if (E.lit <= 0) setTimeout(function () { litmus.visible = false; }, 2500); }
    else if (E.lit < 0) { E.lit += dt; if (E.lit >= 0) litmus.visible = false; }
  });
  LAB.qual = E; if (/[?&]test\b/.test(location.search)) E._unk = UNK;
})();
