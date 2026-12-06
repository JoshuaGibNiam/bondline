/* Bondline toolkit v45: 3D models with three.js. Molecular shapes (VSEPR) and crystal structures (unit cells). */
(function () {
  'use strict';
  var B = window.BLTK, $ = B.$, esc = B.esc, chem = B.chem;
  function withThree(cb) { if (window.THREE) return cb(); var s = document.createElement('script'); s.src = '/vendor/three.min.js'; s.onload = function () { cb(); }; s.onerror = function () { cb(new Error('three')); }; document.head.appendChild(s); }
  var CPK = { H: 0xffffff, C: 0x505050, N: 0x3050f8, O: 0xff3b30, F: 0x8fe08f, Cl: 0x1fd01f, Br: 0xa62929, I: 0x940094, S: 0xf2c200, P: 0xff8000, B: 0xffb5b5, Be: 0xc2ff00, Xe: 0x429eb0, Na: 0xab5cf2, Cs: 0x57178f, Cu: 0xc88033, Fe: 0xe06633, Po: 0xab5c00, Si: 0xf0c8a0 };
  function stage(canvas) {
    var T = window.THREE, r = new T.WebGLRenderer({ canvas: canvas, antialias: true });
    r.setPixelRatio(Math.min(2, devicePixelRatio || 1));
    var sc = new T.Scene(); sc.background = new T.Color(0x0f1722);
    var cam = new T.PerspectiveCamera(40, 1, 0.1, 100); cam.position.set(0, 0, 9);
    sc.add(new T.AmbientLight(0xffffff, 0.55)); var dl = new T.DirectionalLight(0xffffff, 0.9); dl.position.set(4, 6, 8); sc.add(dl);
    var g = new T.Group(); sc.add(g);
    var st = { r: r, sc: sc, cam: cam, g: g, rx: 0.35, ry: 0.6, drag: null, auto: true, raf: 0 };
    function size() { var w = canvas.clientWidth, h = canvas.clientHeight; r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
    canvas.addEventListener('pointerdown', function (e) { st.drag = [e.clientX, e.clientY]; st.auto = false; canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener('pointermove', function (e) { if (!st.drag) return; st.ry += (e.clientX - st.drag[0]) * 0.01; st.rx += (e.clientY - st.drag[1]) * 0.01; st.drag = [e.clientX, e.clientY]; });
    canvas.addEventListener('pointerup', function () { st.drag = null; });
    canvas.addEventListener('wheel', function (e) { e.preventDefault(); cam.position.z = Math.max(4, Math.min(20, cam.position.z + e.deltaY * 0.01)); }, { passive: false });
    (function loop() { if (!canvas.isConnected) { r.dispose(); return; } if (st.auto) st.ry += 0.006; g.rotation.set(st.rx, st.ry, 0); r.render(sc, cam); st.raf = requestAnimationFrame(loop); })();
    size(); B.onResize = size;
    st.clear = function () { while (g.children.length) { var o = g.children.pop(); if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); } };
    st.ball = function (p, rad, col, op) { var m = new T.Mesh(new T.SphereGeometry(rad, 32, 20), new T.MeshStandardMaterial({ color: col, roughness: 0.45, metalness: 0.05, transparent: op != null, opacity: op == null ? 1 : op })); m.position.set(p[0], p[1], p[2]); g.add(m); return m; };
    st.stick = function (a, b, rad, col) { var A = new T.Vector3(a[0], a[1], a[2]), Bv = new T.Vector3(b[0], b[1], b[2]), d = Bv.clone().sub(A), L = d.length(); var m = new T.Mesh(new T.CylinderGeometry(rad, rad, L, 16), new T.MeshStandardMaterial({ color: col, roughness: 0.6 })); m.position.copy(A.clone().add(Bv).multiplyScalar(0.5)); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); g.add(m); return m; };
    st.lobe = function (dir, len) { var m = st.ball([0, 0, 0], 0.5, 0xf0c040, 0.35); m.scale.set(0.55, 1, 0.55); var v = new T.Vector3(dir[0], dir[1], dir[2]).normalize(); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), v); m.position.copy(v.multiplyScalar(len)); return m; };
    st.line = function (a, b, col) { var geo = new T.BufferGeometry().setFromPoints([new T.Vector3(a[0], a[1], a[2]), new T.Vector3(b[0], b[1], b[2])]); var l = new T.Line(geo, new T.LineBasicMaterial({ color: col || 0x8899aa })); g.add(l); };
    B.cleanup = function () { cancelAnimationFrame(st.raf); st.clear(); r.dispose(); };
    return st;
  }

  // =============== Molecular shapes (VSEPR) ===============
  var s3 = Math.sqrt(3) / 2;
  var DOM = {
    2: [[1, 0, 0], [-1, 0, 0]],
    3: [[0, 1, 0], [s3, -0.5, 0], [-s3, -0.5, 0]],
    4: [[0, 1, 0], [0.943, -0.333, 0], [-0.471, -0.333, 0.816], [-0.471, -0.333, -0.816]],
    5: [[1, 0, 0], [-0.5, 0, s3], [-0.5, 0, -s3], [0, 1, 0], [0, -1, 0]], // first three equatorial (lone pairs go here)
    6: [[0, 1, 0], [0, -1, 0], [1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1]], // first two trans (lone pairs go here)
    7: [[0, 1, 0], [0, -1, 0]].concat([0, 1, 2, 3, 4].map(function (k) { var a = k * 2 * Math.PI / 5; return [Math.cos(a), 0, Math.sin(a)]; }))
  };
  var NAMES = { '2,0': ['Linear', '180°'], '3,0': ['Trigonal planar', '120°'], '2,1': ['Bent (V-shaped)', 'just under 120°'], '4,0': ['Tetrahedral', '109.5°'], '3,1': ['Trigonal pyramidal', 'about 107°'], '2,2': ['Bent (V-shaped)', 'about 104.5°'],
    '5,0': ['Trigonal bipyramidal', '90° and 120°'], '4,1': ['Seesaw', 'about 102° and 173°'], '3,2': ['T-shaped', 'about 87.5°'], '2,3': ['Linear', '180°'], '6,0': ['Octahedral', '90°'], '5,1': ['Square pyramidal', 'about 85°'], '4,2': ['Square planar', '90°'], '3,3': ['T-shaped', 'about 90°'], '2,4': ['Linear', '180°'], '7,0': ['Pentagonal bipyramidal', '72° and 90°'] };
  var MOLS = [
    ['BeCl₂', 'Be', ['Cl', 'Cl'], 0, false, 'Be has only two pairs: an exception to the octet rule.'],
    ['CO₂', 'C', ['O', 'O'], 0, false, 'Each C=O double bond counts as one bonding region.'],
    ['BF₃', 'B', ['F', 'F', 'F'], 0, false, 'B has only six outer electrons.'],
    ['SO₂', 'S', ['O', 'O'], 1, true, 'Two double bonds and one lone pair.'],
    ['CH₄', 'C', ['H', 'H', 'H', 'H'], 0, false, ''],
    ['CH₂Cl₂', 'C', ['H', 'Cl', 'H', 'Cl'], 0, true, 'Tetrahedral, but the dipoles don’t cancel because the atoms around C are different.'],
    ['NH₃', 'N', ['H', 'H', 'H'], 1, true, 'Lone pair–bond pair repulsion is stronger than bond pair–bond pair, so the angle closes from 109.5° to 107°.'],
    ['NH₄⁺', 'N', ['H', 'H', 'H', 'H'], 0, false, 'The lone pair of NH₃ has become an N–H bond (dative), so all four are the same.'],
    ['H₂O', 'O', ['H', 'H'], 2, true, 'Two lone pairs push harder still: 104.5°.'],
    ['H₃O⁺', 'O', ['H', 'H', 'H'], 1, true, 'Isoelectronic with NH₃: same shape.'],
    ['PCl₅', 'P', ['Cl', 'Cl', 'Cl', 'Cl', 'Cl'], 0, false, 'An expanded octet: P uses 10 electrons.'],
    ['SF₄', 'S', ['F', 'F', 'F', 'F'], 1, true, 'The lone pair goes equatorial, where it has fewer 90° neighbours.'],
    ['ClF₃', 'Cl', ['F', 'F', 'F'], 2, true, ''],
    ['XeF₂', 'Xe', ['F', 'F'], 3, false, 'Three equatorial lone pairs; the two F atoms are axial.'],
    ['SF₆', 'S', ['F', 'F', 'F', 'F', 'F', 'F'], 0, false, ''],
    ['BrF₅', 'Br', ['F', 'F', 'F', 'F', 'F'], 1, true, ''],
    ['XeF₄', 'Xe', ['F', 'F', 'F', 'F'], 2, false, 'The two lone pairs sit opposite each other (180°) to keep apart.'],
    ['IF₇', 'I', ['F', 'F', 'F', 'F', 'F', 'F', 'F'], 0, false, 'Seven bonding pairs.']
  ];
  B.def('shapes', function (root) {
    root.innerHTML = '<div class="tk-tabs"><button class="on" data-m="lib">Molecules</button><button data-m="own">Build your own</button></div><div class="tk-row" id="vsCtl"></div>' +
      '<div class="tk-split"><div><canvas class="tk-3d" id="vsC" aria-label="3D model. Drag to rotate, scroll to zoom."></canvas><p class="tk-note">Drag to rotate. Yellow lobes are lone pairs.</p></div><div id="vsOut"></div></div>';
    var mode = 'lib';
    withThree(function (e) {
      if (e) { B.out('vsOut', B.err('The 3D viewer didn’t load.')); return; }
      var S = stage($('#vsC'));
      function ctl() {
        $('#vsCtl').innerHTML = mode === 'lib' ? B.sel('vsM', 'Molecule or ion', MOLS.map(function (m, i) { return [i, m[0]]; }), 6) :
          B.sel('vsBP', 'Bonding pairs', [2, 3, 4, 5, 6, 7].map(function (n) { return [n, n]; }), 4) + B.sel('vsLP', 'Lone pairs on the central atom', [0, 1, 2, 3].map(function (n) { return [n, n]; }), 0);
        $('#vsCtl').querySelectorAll('select').forEach(function (s) { s.onchange = draw; }); draw();
      }
      root.querySelector('.tk-tabs').onclick = function (e) { var b = e.target.closest('[data-m]'); if (!b) return; mode = b.dataset.m; root.querySelectorAll('.tk-tabs button').forEach(function (x) { x.classList.toggle('on', x === b); }); ctl(); };
      function draw() {
        var m, bp, lp;
        if (mode === 'lib') { m = MOLS[+$('#vsM').value]; bp = m[2].length; lp = m[3]; }
        else { bp = +$('#vsBP').value; lp = +$('#vsLP').value; if (bp + lp > 7 || (bp + lp === 7 && lp)) { B.out('vsOut', B.err('At most seven electron pairs around one atom (and seven only as bonding pairs, like IF₇).')); return; } if (bp + lp > 6 && bp < 7) return; m = ['AX' + B.subs(String(bp)) + (lp ? 'E' + B.subs(String(lp)) : ''), 'S', Array(bp).fill('F'), lp, null, '']; }
        var n = bp + lp, D = DOM[n], key = bp + ',' + lp, nm = NAMES[key] || ['—', ''];
        // which domains are lone pairs
        var lpIdx = n === 5 ? [0, 1, 2].slice(0, lp) : n === 6 ? [0, 1].slice(0, lp) : D.map(function (d, i) { return i; }).slice(0, lp);
        S.clear(); S.ball([0, 0, 0], 0.55, CPK[m[1]] || 0xb0b0b0); var li = 0;
        D.forEach(function (d, i) {
          if (lpIdx.indexOf(i) >= 0) { S.lobe(d, 1.05); return; }
          var el = m[2][li++] || 'F', p = [d[0] * 2, d[1] * 2, d[2] * 2]; S.stick([0, 0, 0], p, 0.09, 0x9aa7b6); S.ball(p, el === 'H' ? 0.3 : 0.42, CPK[el] || 0xcccccc);
        });
        var polar = m[4] == null ? (lp && !(key === '2,3' || key === '4,2') ? 'Usually polar (it depends on the atoms)' : 'Non-polar if all the outer atoms are the same') : m[4] ? 'Polar: the bond dipoles don’t cancel' : 'Non-polar: the bond dipoles cancel';
        B.out('vsOut', '<div class="tk-big"><b style="font-size:28px">' + esc(m[0]) + '</b></div><table class="tk-t"><tbody><tr><th>Electron pairs around the central atom</th><td>' + n + ' (' + bp + ' bonding, ' + lp + ' lone)</td></tr><tr><th>Electron-pair arrangement</th><td>' + ['', '', 'Linear', 'Trigonal planar', 'Tetrahedral', 'Trigonal bipyramidal', 'Octahedral', 'Pentagonal bipyramidal'][n] + '</td></tr><tr><th>Shape (atoms only)</th><td><b>' + nm[0] + '</b></td></tr><tr><th>Bond angle</th><td>' + nm[1] + '</td></tr><tr><th>Polarity</th><td>' + polar + '</td></tr></tbody></table>' +
          (m[5] ? '<p>' + esc(m[5]) + '</p>' : '') + '<p class="tk-note">Electron pairs repel and get as far apart as possible. Repulsion order: lone–lone > lone–bond > bond–bond, so each lone pair squeezes the bond angles by about 2.5°. The shape is named from the atoms only.</p>');
      }
      ctl();
    });
  });

  // =============== Crystal structures ===============
  var NA = 6.022e23;
  var CELLS = {
    sc: { n: 'Simple cubic', z: 1, cn: '6', pk: 52.4, rel: 'a = 2r', a: 336, M: 209, el: 'Po', eg: 'polonium (the only element that packs like this)' },
    bcc: { n: 'Body-centred cubic', z: 2, cn: '8', pk: 68.0, rel: 'a = 4r/√3', a: 429, M: 22.99, el: 'Na', eg: 'sodium, potassium, iron (at room temperature), chromium, tungsten' },
    fcc: { n: 'Face-centred cubic (cubic close packed)', z: 4, cn: '12', pk: 74.0, rel: 'a = 2√2 r', a: 361, M: 63.55, el: 'Cu', eg: 'copper, silver, gold, aluminium, nickel' },
    nacl: { n: 'Sodium chloride (rock salt)', z: 4, cn: '6 : 6', pk: null, rel: 'a = 2(r⁺ + r⁻)', a: 564, M: 58.44, el: 'NaCl', eg: 'NaCl, MgO, KCl, AgCl', fu: 'formula units' },
    cscl: { n: 'Caesium chloride', z: 1, cn: '8 : 8', pk: null, rel: 'a√3 = 2(r⁺ + r⁻)', a: 412, M: 168.36, el: 'CsCl', eg: 'CsCl, CsBr, NH₄Cl', fu: 'formula unit' },
    dia: { n: 'Diamond', z: 8, cn: '4', pk: 34.0, rel: 'a√3 = 8r', a: 357, M: 12.011, el: 'C', eg: 'diamond, silicon, germanium (giant covalent)' }
  };
  function cellAtoms(k) {
    var c = [], corner = [], P = function (x, y, z, t) { c.push([x, y, z, t]); };
    for (var i = 0; i < 8; i++) corner.push([(i & 1), (i >> 1) & 1, (i >> 2) & 1]);
    var faces = [[.5, .5, 0], [.5, .5, 1], [.5, 0, .5], [.5, 1, .5], [0, .5, .5], [1, .5, .5]], edges = [];
    [[.5, 0, 0], [.5, 1, 0], [.5, 0, 1], [.5, 1, 1], [0, .5, 0], [1, .5, 0], [0, .5, 1], [1, .5, 1], [0, 0, .5], [1, 0, .5], [0, 1, .5], [1, 1, .5]].forEach(function (e) { edges.push(e); });
    if (k === 'sc') corner.forEach(function (p) { P(p[0], p[1], p[2], 'A'); });
    if (k === 'bcc') { corner.forEach(function (p) { P(p[0], p[1], p[2], 'A'); }); P(.5, .5, .5, 'A'); }
    if (k === 'fcc' || k === 'dia') { corner.forEach(function (p) { P(p[0], p[1], p[2], 'A'); }); faces.forEach(function (p) { P(p[0], p[1], p[2], 'A'); }); }
    if (k === 'dia') [[.25, .25, .25], [.75, .75, .25], [.75, .25, .75], [.25, .75, .75]].forEach(function (p) { P(p[0], p[1], p[2], 'A'); });
    if (k === 'nacl') { corner.forEach(function (p) { P(p[0], p[1], p[2], 'Na'); }); faces.forEach(function (p) { P(p[0], p[1], p[2], 'Na'); }); edges.forEach(function (p) { P(p[0], p[1], p[2], 'Cl'); }); P(.5, .5, .5, 'Cl'); }
    if (k === 'cscl') { corner.forEach(function (p) { P(p[0], p[1], p[2], 'Cl'); }); P(.5, .5, .5, 'Cs'); }
    return c;
  }
  B.def('solids', function (root) {
    root.innerHTML = '<div class="tk-row">' + B.sel('scT', 'Structure', Object.keys(CELLS).map(function (k) { return [k, CELLS[k].n]; }), 'fcc') + B.sel('scV', 'View', [['ball', 'Ball and stick'], ['fill', 'Space filling']], 'ball') + '</div>' +
      '<div class="tk-split"><div><canvas class="tk-3d" id="scC" aria-label="3D unit cell. Drag to rotate."></canvas><p class="tk-note">Drag to rotate. One unit cell is shown.</p></div><div id="scOut"></div></div>' +
      '<h3>Density from the unit cell</h3><div class="tk-row">' + B.field('scA', 'Cell edge a', '361', { unit: 'pm' }) + B.field('scM', 'Molar mass', '63.55', { unit: 'g mol⁻¹' }) + B.field('scZ', 'Particles per cell (Z)', '4') + '</div><div id="scD"></div>';
    withThree(function (e) {
      if (e) { B.out('scOut', B.err('The 3D viewer didn’t load.')); return; }
      var S = stage($('#scC')); S.cam.position.z = 10;
      function draw(fromSel) {
        var k = $('#scT').value, c = CELLS[k], fill = $('#scV').value === 'fill', A = cellAtoms(k), s = 3;
        if (fromSel) { $('#scA').value = c.a; $('#scM').value = c.M; $('#scZ').value = c.z; }
        S.clear(); var o = -s / 2;
        [[0, 0, 0, 1, 0, 0], [0, 0, 0, 0, 1, 0], [0, 0, 0, 0, 0, 1], [1, 1, 0, 0, 1, 0], [1, 1, 0, 1, 0, 0], [1, 0, 1, 1, 0, 0], [1, 0, 1, 0, 0, 1], [0, 1, 1, 0, 1, 0], [0, 1, 1, 0, 0, 1], [1, 1, 1, 1, 1, 0], [1, 1, 1, 1, 0, 1], [1, 1, 1, 0, 1, 1]].forEach(function (l) { S.line([o + l[0] * s, o + l[1] * s, o + l[2] * s], [o + l[3] * s, o + l[4] * s, o + l[5] * s], 0x6d7e92); });
        var rad = { sc: .5, bcc: .433, fcc: .354, dia: .2165 }[k];
        A.forEach(function (p) {
          var col = p[3] === 'Na' ? CPK.Na : p[3] === 'Cl' ? CPK.Cl : p[3] === 'Cs' ? CPK.Cs : CPK[c.el] || 0xb0b0b0;
          var r = fill ? (rad ? rad : p[3] === 'Cl' ? (k === 'nacl' ? .32 : .5) : p[3] === 'Na' ? .18 : .43) * s : 0.1 * s * (p[3] === 'Cl' ? 1.3 : 1);
          S.ball([o + p[0] * s, o + p[1] * s, o + p[2] * s], r, col, fill ? 0.92 : null);
        });
        if (!fill && k === 'dia') A.slice(14).forEach(function (p) { A.slice(0, 14).forEach(function (q) { var d = Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]); if (d < .45) S.stick([o + p[0] * s, o + p[1] * s, o + p[2] * s], [o + q[0] * s, o + q[1] * s, o + q[2] * s], .05, 0x9aa7b6); }); });
        var count = { sc: '8 corners × ⅛ = 1', bcc: '8 × ⅛ + 1 centre = 2', fcc: '8 × ⅛ + 6 faces × ½ = 4', dia: '8 × ⅛ + 6 × ½ + 4 inside = 8', nacl: 'Na⁺: 8 × ⅛ + 6 × ½ = 4; Cl⁻: 12 edges × ¼ + 1 centre = 4', cscl: 'Cl⁻: 8 × ⅛ = 1; Cs⁺: 1 centre' }[k];
        B.out('scOut', '<div class="tk-big"><b style="font-size:26px">' + esc(c.n) + '</b></div><table class="tk-t"><tbody><tr><th>Particles per unit cell</th><td>' + count + '</td></tr><tr><th>Coordination number</th><td>' + c.cn + '</td></tr>' + (c.pk ? '<tr><th>Packing efficiency</th><td>' + c.pk + '% of the space is filled</td></tr>' : '') + '<tr><th>Edge and radius</th><td>' + c.rel + '</td></tr><tr><th>Examples</th><td>' + esc(c.eg) + '</td></tr></tbody></table>' +
          '<p class="tk-note">' + ({ nacl: 'Each Na⁺ has six Cl⁻ neighbours and each Cl⁻ six Na⁺: two interlocking face-centred cubic lattices.', cscl: 'Cs⁺ is big enough to touch eight Cl⁻ ions. This is not body-centred cubic, because the centre and the corners are different ions.', dia: 'Every carbon is bonded to four others in a tetrahedron, which is why diamond is so hard.' }[k] || 'Corner atoms are shared by 8 cells, edge atoms by 4, face atoms by 2.') + '</p>');
        dens();
      }
      function dens() {
        var a = +$('#scA').value, M = +$('#scM').value, Z = +$('#scZ').value;
        if (!(a > 0 && M > 0 && Z > 0)) { B.out('scD', B.err('Enter positive values.')); return; }
        var V = Math.pow(a * 1e-10, 3), rho = Z * M / (NA * V);
        B.out('scD', '<p>ρ = Z × M ÷ (N<sub>A</sub> × a³) = ' + Z + ' × ' + M + ' ÷ (6.022 × 10²³ × (' + a + ' × 10⁻¹⁰ cm)³)</p><div class="tk-big"><span>density</span> <b>' + B.sig(rho, 3) + ' g cm⁻³</b></div><p class="tk-note">1 pm = 10⁻¹⁰ cm, so a³ comes out in cm³.</p>');
      }
      $('#scT').onchange = function () { draw(true); }; $('#scV').onchange = function () { draw(false); };
      ['scA', 'scM', 'scZ'].forEach(function (id) { $('#' + id).oninput = dens; });
      draw(true);
    });
  });
})();
