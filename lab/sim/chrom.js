/* Bondline virtual lab (v42): paper chromatography of food colourings (west wall, south end).
   Five reference dyes and two unknown sweets' colourings (each a mixture of two or three of them).
   Choose the solvent, draw the start line (pencil or pen), set the solvent level, run it, then measure
   Rf = distance moved by the spot ÷ distance moved by the solvent. Rf values here are for this simulation's
   paper and solvents (real values depend on the paper, solvent and temperature). */
(function () {
  'use strict';
  var LAB = window.LAB; if (!LAB || !LAB.R) return;
  var T = LAB.T, PR = LAB.props, H = LAB.BENCH_H;
  var Zc = 2.75;
  var g = new T.Group(); g.position.set(-7.58, H, Zc); g.rotation.y = Math.PI / 2; LAB.scene.add(g);
  var DYES = {
    E102: { name: 'Tartrazine (E102)', col: '#f2c300', rf: { water: 0.88, salt: 0.79, eth: 0.12 } },
    E110: { name: 'Sunset yellow (E110)', col: '#f08a24', rf: { water: 0.74, salt: 0.58, eth: 0.18 } },
    E124: { name: 'Ponceau 4R (E124)', col: '#e0303a', rf: { water: 0.62, salt: 0.41, eth: 0.09 } },
    E129: { name: 'Allura red (E129)', col: '#b81d2e', rf: { water: 0.49, salt: 0.27, eth: 0.06 } },
    E133: { name: 'Brilliant blue (E133)', col: '#1f5fd1', rf: { water: 0.95, salt: 0.92, eth: 0.33 } }
  };
  var DK = Object.keys(DYES);
  function pick(n) { return DK.slice().sort(function () { return Math.random() - 0.5; }).slice(0, n).sort(); }
  var UNK = { X: pick(2), Y: pick(3) };
  var SOLV = { water: 'Water', salt: '1% salt solution', eth: 'Ethanol' };

  // ---------- 3D ----------
  var tank = PR.beaker(0.07, 0.2, 0xeaf4ff, 0.05); tank.position.set(0, 0, 0.02); g.add(tank);
  var lid = LAB.box(0.16, 0.004, 0.16, LAB.glassMat({ opacity: 0.35 }), 0, 0.205, 0.02, g, false);
  var paperCan = document.createElement('canvas'); paperCan.width = 256; paperCan.height = 512; var pctx = paperCan.getContext('2d');
  var paperTex = new T.CanvasTexture(paperCan); paperTex.encoding = T.sRGBEncoding;
  var paper = new T.Mesh(new T.PlaneGeometry(0.09, 0.18), new T.MeshStandardMaterial({ map: paperTex, roughness: 0.95, side: T.DoubleSide })); paper.position.set(0, 0.11, 0.02); g.add(paper);
  var bottles = [];
  DK.concat(['X', 'Y']).forEach(function (k, i) { var b = PR.bottle(k.length === 1 ? 'Sweet ' + k : k, k.length === 1 ? 'unknown colouring' : DYES[k].name.split(' (')[0], { r: 0.014, h: 0.05, color: k.length === 1 ? 0x6b4b8f : parseInt(DYES[k].col.slice(1), 16) }); b.position.set(-0.3 + (i % 4) * 0.045, 0, 0.14 + Math.floor(i / 4) * 0.05); g.add(b); bottles.push(b); });
  ['water', 'salt', 'eth'].forEach(function (k, i) { var b = PR.bottle(SOLV[k], 'solvent', { r: 0.02, h: 0.07, color: 0xf3f8ff, hz: k === 'eth' }); b.position.set(0.22 + i * 0.06, 0, 0.14); g.add(b); });
  LAB.benchZone('chrom', -7.6, H + 0.3, Zc, 0.8, 0.7, 1.4, 'the chromatography bench');
  LAB.mapMarks.push({ x: -7.4, z: Zc, c: '#f2c300' });

  var LANES = ['E102', 'E110', 'E124', 'E129', 'E133', 'X', 'Y'];
  var E = { solv: 'salt', line: 'pencil', level: 'below', spots: LANES.slice(), run: 0, running: false, done: false, ids: {}, measured: {} };
  var root = null; function q(s) { return root && root.querySelector(s); }
  LAB.station({ id: 'chrom', name: 'Chromatography', ppe: ['coat', 'goggles'], view: { pos: [-7.02, H + 0.38, Zc], at: [-7.6, H + 0.1, Zc] }, mview: { pos: [-6.85, H + 0.5, Zc], at: [-7.55, H - 0.05, Zc] }, build: build });
  function fb(t, k) { var f = q('#cfb2'); if (f) { f.innerHTML = t; f.className = 'fb ' + (k || ''); } }
  function seg(attr, opts, cur) { return '<div class="row">' + opts.map(function (o) { return '<button class="b' + (o[0] === cur ? ' on' : '') + '" data-' + attr + '="' + o[0] + '">' + o[1] + '</button>'; }).join('') + '</div>'; }
  function build(el) {
    root = el;
    el.innerHTML = '<p class="mut">Which food colourings are in sweets X and Y? Spot all seven on one sheet and compare.</p>' +
      '<h3>Start line</h3>' + seg('ln', [['pencil', 'Draw it in pencil'], ['pen', 'Draw it in ballpoint pen']], E.line) +
      '<h3>Solvent</h3>' + seg('sv', [['water', 'Water'], ['salt', '1% salt solution'], ['eth', 'Ethanol']], E.solv) +
      '<h3>Solvent depth</h3>' + seg('lv', [['below', 'Below the start line'], ['above', 'Above the start line']], E.level) +
      '<div class="row"><button class="b pri" id="crun">Put the paper in and run it</button><button class="b" id="cnew">Fresh sheet</button></div>' +
      '<canvas class="plot" id="cplot" style="height:260px;cursor:crosshair"></canvas><p class="mut" id="cmeas">Click a spot on the chromatogram to measure its Rf.</p><p class="fb" id="cfb2"></p>' +
      '<h3>Identify</h3><div id="cid"></div>';
    root.querySelectorAll('[data-ln]').forEach(function (b) { b.onclick = function () { if (E.run) return; E.line = b.dataset.ln; root.querySelectorAll('[data-ln]').forEach(function (x) { x.classList.toggle('on', x === b); }); draw(); }; });
    root.querySelectorAll('[data-sv]').forEach(function (b) { b.onclick = function () { if (E.run) return; E.solv = b.dataset.sv; root.querySelectorAll('[data-sv]').forEach(function (x) { x.classList.toggle('on', x === b); }); }; });
    root.querySelectorAll('[data-lv]').forEach(function (b) { b.onclick = function () { if (E.run) return; E.level = b.dataset.lv; root.querySelectorAll('[data-lv]').forEach(function (x) { x.classList.toggle('on', x === b); }); }; });
    q('#crun').onclick = function () {
      if (E.running || E.done) { fb('Start a fresh sheet first.', 'bad'); return; }
      if (E.solv === 'eth') LAB.toast('Ethanol is flammable: no flames nearby, and keep the lid on the tank.', 'sup', 5000);
      E.running = true; E.run = 0; LAB.sfx('pour', 0.5); tank.setFill(E.level === 'above' ? 0.22 : 0.08); tank.setColor(0xeaf4ff, 0.35); fb('The solvent soaks up the paper…');
    };
    q('#cnew').onclick = function () { E.run = 0; E.running = false; E.done = false; E.measured = {}; tank.setFill(0.01); draw(); fb(''); };
    q('#cplot').onclick = measure;
    ids(); draw();
  }
  var SP = null;
  function draw() {
    // paper texture in 3D and the big chromatogram in the panel
    var front = E.run; // 0..1 of the sheet's usable height
    paint(pctx, 256, 512, front, true); paperTex.needsUpdate = true;
    var c = q('#cplot'); if (!c) return; var w = c.clientWidth, h = c.clientHeight; if (!w) return;
    c.width = w * 2; c.height = h * 2; var x = c.getContext('2d'); x.setTransform(2, 0, 0, 2, 0, 0);
    paint(x, w, h, front, false);
  }
  function geom(w, h) { return { base: h * 0.86, top: h * 0.08, lane: function (i) { return w * (0.1 + i * 0.8 / (LANES.length - 1)); } }; }
  function paint(x, w, h, front, small) {
    var G = geom(w, h);
    x.fillStyle = '#fbfaf5'; x.fillRect(0, 0, w, h);
    if (E.level === 'above' && E.run > 0) { x.fillStyle = 'rgba(160,190,230,.25)'; x.fillRect(0, G.base - 4, w, h - G.base + 4); }
    var fy = G.base - (G.base - G.top) * front;
    if (front > 0) { x.fillStyle = 'rgba(170,200,235,.22)'; x.fillRect(0, fy, w, G.base - fy + (h - G.base)); x.strokeStyle = 'rgba(80,120,170,.6)'; x.setLineDash([4, 3]); x.beginPath(); x.moveTo(0, fy); x.lineTo(w, fy); x.stroke(); x.setLineDash([]); }
    // start line
    x.strokeStyle = E.line === 'pen' ? 'rgba(30,60,170,.9)' : '#777'; x.lineWidth = small ? 3 : 1.2; x.beginPath(); x.moveTo(w * 0.04, G.base); x.lineTo(w * 0.96, G.base); x.stroke();
    if (E.line === 'pen' && front > 0.05) { // ballpoint ink runs too
      ['#2a3fb8', '#7a2bb8'].forEach(function (col, k) { for (var i = 0; i < LANES.length; i++) blob(x, G.lane(i) + (small ? 10 : 8), G.base - (G.base - fy) * (k ? 0.55 : 0.8), col, small ? 16 : 6, 0.35); });
    }
    SP = [];
    LANES.forEach(function (lane, li) {
      var X = G.lane(li);
      if (!small) { x.fillStyle = '#5a6878'; x.font = '600 11px "Bricolage Grotesque",sans-serif'; x.textAlign = 'center'; x.fillText(lane, X, h - 6); x.textAlign = 'left'; }
      var dyes = lane.length === 1 ? UNK[lane] : [lane];
      dyes.forEach(function (d) {
        if (E.level === 'above' && front > 0) { blob(x, X, G.base + 6, DYES[d].col, small ? 14 : 5, 0.25); return; }
        var rf = DYES[d].rf[E.solv], y = G.base - (G.base - G.top) * front * rf;
        var spread = small ? 14 : 5 + 4 * front;
        blob(x, X, y, DYES[d].col, spread, front ? 0.85 : 0.95);
        if (!small && E.done) SP.push({ x: X, y: y, lane: lane, d: d, rf: rf });
      });
    });
    if (!small && E.done) { x.fillStyle = '#5a6878'; x.font = '11px "JetBrains Mono",monospace'; x.fillText('solvent front', 6, fy - 4); x.fillText('start', 6, G.base + 13); }
  }
  function blob(x, X, Y, col, r, a) { var g2 = x.createRadialGradient(X, Y, 0, X, Y, r); g2.addColorStop(0, hexA(col, a)); g2.addColorStop(1, hexA(col, 0)); x.fillStyle = g2; x.beginPath(); x.ellipse(X, Y, r, r * 1.25, 0, 0, 6.3); x.fill(); }
  function hexA(h, a) { var n = parseInt(h.slice(1), 16); return 'rgba(' + (n >> 16) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')'; }
  function measure(ev) {
    if (!E.done || !SP) { fb('Run the chromatogram first.', 'bad'); return; }
    var c = q('#cplot'), r = c.getBoundingClientRect(), mx = ev.clientX - r.left, my = ev.clientY - r.top, best = null, bd = 1e9;
    SP.forEach(function (s) { var d = Math.hypot(s.x - mx, s.y - my); if (d < bd) { bd = d; best = s; } });
    if (!best || bd > 28) return;
    var G = geom(c.clientWidth, c.clientHeight), total = (G.base - G.top), moved = G.base - best.y, cm = 8.0;
    var rf = moved / total;
    E.measured[best.lane + ':' + best.d] = rf;
    q('#cmeas').innerHTML = '<b>Lane ' + best.lane + '</b>: spot moved ' + (moved / total * cm).toFixed(1) + ' cm, solvent moved ' + cm.toFixed(1) + ' cm, so <b>Rf = ' + rf.toFixed(2) + '</b>.';
    LAB.sfx('click');
  }
  function ids() {
    var box = q('#cid'); if (!box) return;
    box.innerHTML = ['X', 'Y'].map(function (u) { return '<p style="margin:8px 0 4px"><b>Sweet ' + u + '</b> contains:</p><div class="row">' + DK.map(function (d) { return '<label style="justify-content:flex-start;gap:6px;font-size:13px"><input type="checkbox" data-u="' + u + '" data-d="' + d + '"' + ((E.ids[u] || {})[d] ? ' checked' : '') + '> <span style="color:' + DYES[d].col + '">●</span> ' + d + '</label>'; }).join('') + '</div>'; }).join('') + '<div class="row"><button class="b pri" id="cchk2">Check my answers</button></div>';
    box.querySelectorAll('input').forEach(function (i) { i.onchange = function () { (E.ids[i.dataset.u] = E.ids[i.dataset.u] || {})[i.dataset.d] = i.checked; }; });
    q('#cchk2').onclick = function () {
      if (!E.done || E.level === 'above' || E.line === 'pen') { fb('Run a clean chromatogram first (pencil line, solvent below it).', 'bad'); return; }
      var bad = ['X', 'Y'].filter(function (u) { return DK.some(function (d) { return !!(E.ids[u] || {})[d] !== UNK[u].indexOf(d) >= 0; }); });
      if (!bad.length) { fb('✓ Both right!', 'good'); LAB.note('Chromatography', 'In ' + SOLV[E.solv].toLowerCase() + ': sweet X = ' + UNK.X.join(' + ') + '; sweet Y = ' + UNK.Y.join(' + ') + '.'); LAB.complete('chrom', 'Identified the colourings in both sweets.'); }
      else fb('Look again at sweet ' + bad.join(' and ') + '. Match each spot to a reference spot at the same height (the same Rf). If two dyes overlap, try another solvent.', 'bad');
    };
  }
  LAB.tick(function (dt) {
    if (!E.running) return;
    E.run = Math.min(1, E.run + dt * 0.22);
    draw();
    if (E.run >= 1) {
      E.running = false; E.done = true; draw(); LAB.sfx('pop', 0.5);
      if (E.line === 'pen') fb('The ink from the pen line ran up the paper too and smudged everything. Always draw the start line in pencil: graphite doesn’t dissolve.', 'bad');
      else if (E.level === 'above') fb('The solvent was above the start line, so the dyes dissolved into the solvent instead of running up the paper. Keep the start line above the solvent.', 'bad');
      else fb('Done. Mark the solvent front with a pencil before it dries, then click spots to measure their Rf values.', 'good');
    }
  });
  LAB.chrom = E; if (/[?&]test\b/.test(location.search)) E._unk = UNK;
})();
