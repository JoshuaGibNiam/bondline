/* Bondline virtual lab: the room. 16 m × 12 m, ceiling 3 m. x runs west→east, z runs north→south, the entrance is on the south wall.
   Islands: titration (west island) and flame tests (east island). West wall: test-tube bench. North: fume cupboard, window bench, spectroscopy bench.
   South: door, PPE rack, safety shower, eyewash, extinguishers. East: chemical stores, waste, door to the NMR suite. */
(function () {
  'use strict';
  var LAB = window.LAB; if (!LAB || !LAB.R) return;
  var T = LAB.T, scene = LAB.scene, PR = LAB.props, S = LAB.state;
  var M = LAB.mat, B = LAB.box;
  LAB.blockers = []; LAB.refs = {};
  var BENCH_H = 0.92;
  LAB.BENCH_H = BENCH_H;

  // ---------- environment light (image-based) ----------
  (function () {
    var env = new T.Scene(), g = new T.BoxGeometry(1, 1, 1);
    var room = new T.Mesh(new T.BoxGeometry(16, 3, 12), new T.MeshBasicMaterial({ color: 0x5d636c, side: T.BackSide })); room.position.y = 1.5; env.add(room);
    var floorE = new T.Mesh(new T.PlaneGeometry(16, 12), new T.MeshBasicMaterial({ color: 0x484d55 })); floorE.rotation.x = -Math.PI / 2; floorE.position.y = 0.01; env.add(floorE);
    for (var i = -2; i <= 2; i++) for (var j = -1; j <= 1; j++) { var p = new T.Mesh(new T.PlaneGeometry(1.2, 0.6), new T.MeshBasicMaterial({ color: 0xffffff })); p.material.color.multiplyScalar(3); p.position.set(i * 3, 2.98, j * 3.5); p.rotation.x = Math.PI / 2; env.add(p); }
    var win = new T.Mesh(new T.PlaneGeometry(4.5, 1.4), new T.MeshBasicMaterial({ color: 0xbfe3ff })); win.material.color.multiplyScalar(2.2); win.position.set(-0.6, 1.9, -5.95); env.add(win);
    var pm = new T.PMREMGenerator(LAB.R); scene.environment = pm.fromScene(env, 0.03).texture; pm.dispose();
  })();
  scene.add(new T.HemisphereLight(0xf2f6ff, 0x6c6460, 0.22));
  var sun = new T.DirectionalLight(0xfff4e6, 0.75); sun.position.set(-3, 7, -9); sun.target.position.set(0, 0, 1); scene.add(sun); scene.add(sun.target);
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); var sc = sun.shadow.camera; sc.left = -10; sc.right = 10; sc.top = 9; sc.bottom = -9; sc.near = 1; sc.far = 25; sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.02;
  [[-3.3, 1], [3.3, 1], [-5, -4], [4.5, -4], [0, 4]].forEach(function (p) { var l = new T.PointLight(0xfff8f0, 0.22, 9, 2); l.position.set(p[0], 2.8, p[1]); scene.add(l); });

  // ---------- floor, walls, ceiling ----------
  var floorTex = LAB.canvasTex(512, 512, function (x, w, h) {
    x.fillStyle = '#a7b0bc'; x.fillRect(0, 0, w, h);
    for (var i = 0; i < 2600; i++) { x.fillStyle = Math.random() < .5 ? 'rgba(90,100,115,.18)' : 'rgba(255,255,255,.28)'; x.fillRect(Math.random() * w, Math.random() * h, 2, 2); }
    x.strokeStyle = 'rgba(80,88,100,.35)'; x.lineWidth = 2; x.strokeRect(1, 1, w - 2, h - 2);
  }, [26, 20]);
  var floor = new T.Mesh(new T.PlaneGeometry(16, 12), M(0xffffff, { map: floorTex, roughness: 0.42, envMapIntensity: 0.7 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  var wallM = M(0xe6e3dc, { roughness: 0.95, envMapIntensity: 0.6 }), skirt = M(0x3a4254, { roughness: 0.6 });
  function wall(w, x, z, ry) { var m = B(w, 3, 0.12, wallM, x, 1.5, z, null, false); m.rotation.y = ry || 0; LAB.blockers.push(m); var s = B(w, 0.1, 0.02, skirt, x + (ry ? 0.07 * (x > 0 ? -1 : 1) : 0), 0.05, z + (ry ? 0 : 0.07 * (z > 0 ? -1 : 1)), null, false); s.rotation.y = ry || 0; return m; }
  // south wall with the entrance (x −0.6…0.6)
  wall(2, -7, 6.06); wall(4.2, -2.7, 6.06); wall(7.4, 4.3, 6.06); B(1.2, 0.8, 0.12, wallM, -5.4, 2.6, 6.06, null, false); // v1.50: doorway to the instrument wing at x −6…−4.8
  B(1.2, 0.8, 0.12, wallM, 0, 2.6, 6.06, null, false);
  // north wall with window opening (x −3…1.6, y 1.2…2.6)
  wall(5, -5.5, -6.06); wall(6.4, 4.8, -6.06); B(4.6, 1.2, 0.12, wallM, -0.7, 0.6, -6.06, null, false); B(4.6, 0.4, 0.12, wallM, -0.7, 2.8, -6.06, null, false);
  // east wall with the NMR door (z −3.6…−2.4)
  wall(2.4, 8.06, -4.8, Math.PI / 2); wall(8.4, 8.06, 1.8, Math.PI / 2); B(0.12, 0.8, 1.2, wallM, 8.06, 2.6, -3, null, false);
  wall(12, -8.06, 0, Math.PI / 2);
  var ceil = new T.Mesh(new T.PlaneGeometry(16, 12), M(0xf7f8fa, { roughness: 1, emissive: 0x55585c })); ceil.rotation.x = Math.PI / 2; ceil.position.y = 3; scene.add(ceil);
  var panelM = new T.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
  for (var i = -2; i <= 2; i++) for (var j = -1; j <= 1; j++) { B(1.2, 0.03, 0.6, panelM, i * 3, 2.985, j * 3.5, null, false); B(1.26, 0.02, 0.66, M(0xd0d5dc), i * 3, 2.99, j * 3.5, null, false); }
  // window: frame, glass, outside view
  var outside = LAB.canvasTex(512, 256, function (x, w, h) { var g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#9fd0ff'); g.addColorStop(.62, '#d9efff'); g.addColorStop(.63, '#7fae6e'); g.addColorStop(1, '#5e8e52'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(255,255,255,.8)'; [[80, 50], [300, 70], [420, 40]].forEach(function (c) { x.beginPath(); x.ellipse(c[0], c[1], 50, 16, 0, 0, 6.3); x.fill(); }); x.fillStyle = '#4b7444'; for (var k = 0; k < 9; k++) { x.beginPath(); x.arc(30 + k * 60, 162, 26 + (k % 3) * 8, 0, 6.3); x.fill(); } });
  var view = new T.Mesh(new T.PlaneGeometry(6, 2.2), new T.MeshBasicMaterial({ map: outside, toneMapped: false })); view.position.set(-0.7, 1.9, -6.6); scene.add(view);
  var frameM = M(0xf2f4f7, { roughness: 0.4 });
  B(4.6, 0.06, 0.16, frameM, -0.7, 1.2, -6.0, null, false); B(4.6, 0.06, 0.16, frameM, -0.7, 2.6, -6.0, null, false);
  for (var k = 0; k <= 4; k++) B(0.05, 1.4, 0.14, frameM, -3 + k * 1.15, 1.9, -6.0, null, false);
  B(4.6, 0.04, 0.3, M(0xdfe3e8), -0.7, 1.19, -5.86, null, false); // sill

  // ---------- benches ----------
  var resin = M(0x15181d, { roughness: 0.62, envMapIntensity: 0.35 }), cab = M(0x9fb3c8, { roughness: 0.6, envMapIntensity: 0.6 }), handleM = M(0x8a94a3, { metalness: 0.8, roughness: 0.3 }), kick = M(0x2b3140);
  function bench(x0, z0, x1, z1, opts) {
    opts = opts || {}; var w = x1 - x0, d = z1 - z0, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
    var body = B(w - 0.04, BENCH_H - 0.12, d - 0.06, cab, cx, (BENCH_H - 0.12) / 2 + 0.08, cz); LAB.blockers.push(body);
    B(w - 0.1, 0.08, d - 0.14, kick, cx, 0.04, cz, null, false);
    var top = B(w, 0.04, d, resin, cx, BENCH_H - 0.02, cz); LAB.blockers.push(top);
    // cupboard doors and handles on the open long sides
    (opts.faces || ['s']).forEach(function (f) {
      var along = f === 's' || f === 'n', L = along ? w : d, n = Math.max(1, Math.round(L / 0.6)), dw = L / n;
      for (var i = 0; i < n; i++) {
        var p = -L / 2 + dw * (i + 0.5);
        var px = along ? cx + p : (f === 'e' ? x1 : x0), pz = along ? (f === 's' ? z1 : z0) : cz + p, off = 0.006;
        var door = B(along ? dw - 0.012 : 0.01, BENCH_H - 0.2, along ? 0.01 : dw - 0.012, M(0xb8c8da, { roughness: 0.55, envMapIntensity: 0.6 }), px + (f === 'e' ? -0.025 + off : f === 'w' ? 0.025 - off : 0), 0.5, pz + (f === 's' ? -0.025 + off : f === 'n' ? 0.025 - off : 0), null, false);
        B(along ? 0.12 : 0.012, 0.012, along ? 0.012 : 0.12, handleM, px + (f === 'e' ? -0.012 : f === 'w' ? 0.012 : 0), BENCH_H - 0.2, pz + (f === 's' ? -0.012 : f === 'n' ? 0.012 : 0), null, false);
      }
    });
    LAB.solid(x0, z0, x1, z1, opts.tag);
    return top;
  }
  function sink(x, z, ry) {
    var g = new T.Group(); g.position.set(x, BENCH_H, z); g.rotation.y = ry || 0; scene.add(g);
    var steel = M(0xc9ced6, { metalness: 0.9, roughness: 0.25 });
    B(0.42, 0.005, 0.34, M(0x0e1116, { roughness: 0.5 }), 0, 0.003, 0, g, false);
    B(0.38, 0.004, 0.3, M(0x9aa3ae, { metalness: 0.8, roughness: 0.35 }), 0, 0.006, 0, g, false);
    var tap = LAB.mesh(new T.CylinderGeometry(0.012, 0.014, 0.3, 12), steel, 0, 0.15, -0.2, g);
    var arc = LAB.mesh(new T.TorusGeometry(0.07, 0.011, 8, 16, Math.PI), steel, 0, 0.3, -0.13, g); arc.rotation.y = Math.PI / 2;
    LAB.mesh(new T.CylinderGeometry(0.01, 0.01, 0.06, 8), steel, 0, 0.27, -0.06, g);
    return g;
  }
  function gasTap(x, z, ry) {
    var g = new T.Group(); g.position.set(x, BENCH_H, z); g.rotation.y = ry || 0; scene.add(g);
    LAB.mesh(new T.CylinderGeometry(0.012, 0.016, 0.05, 12), M(0xb08d57, { metalness: 0.9, roughness: 0.3 }), 0, 0.025, 0, g);
    var nozzle = LAB.mesh(new T.CylinderGeometry(0.005, 0.006, 0.05, 10), M(0xb08d57, { metalness: 0.9, roughness: 0.3 }), 0, 0.045, 0.02, g); nozzle.rotation.x = Math.PI / 2;
    var handle = B(0.045, 0.008, 0.012, M(0xf2c12e, { roughness: 0.5 }), 0, 0.058, 0, g); g.userData.handle = handle;
    return g;
  }
  // islands (south faces are the working sides)
  bench(-5.4, -0.55, -1.2, 0.55, { faces: ['s', 'n'], tag: 'titration' });
  bench(1.2, -0.55, 5.4, 0.55, { faces: ['s', 'n'], tag: 'flame' });
  // v41: two more islands nearer the door: inorganic analysis (west), rates of reaction + electrochemistry (east)
  bench(-5.4, 2.6, -1.2, 3.7, { faces: ['s', 'n'], tag: 'qual' });
  bench(1.2, 2.6, 5.4, 3.7, { faces: ['s', 'n'], tag: 'rates' });
  // v42: west wall (chromatography, colorimetry) and east wall (distillation) benches
  bench(-8, 2.0, -7.25, 5.2, { faces: ['e'], tag: 'westlab' });
  bench(7.25, -1.9, 8, 0.4, { faces: ['w'], tag: 'distil' });
  // spine shelves on the islands with bottles
  [[-3.3], [3.3]].forEach(function (p) {
    var x = p[0], post = M(0x9aa3ad, { metalness: 0.8, roughness: 0.3 });
    B(4.0, 0.025, 0.26, M(0xf3f5f8, { roughness: 0.4 }), x, 1.42, 0, null);
    B(0.03, 0.5, 0.03, post, x - 1.9, 1.17, 0); B(0.03, 0.5, 0.03, post, x + 1.9, 1.17, 0); B(0.03, 0.5, 0.03, post, x - 0.95, 1.17, 0); B(0.03, 0.5, 0.03, post, x + 0.95, 1.17, 0);
    var names = [['Ethanol', 'C₂H₅OH'], ['Propanone', 'acetone'], ['Sodium chloride', '0.1 M'], ['Silver nitrate', '0.05 M', 1], ['Sulfuric acid', '1 M', 0, 1], ['Copper sulfate', '0.5 M'], ['Iodine', 'in KI', 1], ['Starch', 'indicator']];
    names.forEach(function (n, i) { var b = PR.bottle(n[0], n[1], { brown: !!n[2], hz: !!n[3], color: [0xeef6ff, 0xeef6ff, 0xeef6ff, 0, 0xeef6ff, 0x3b7dd8, 0, 0xf6f2e8][i], r: 0.026, h: 0.1 }); b.position.set(x - 1.6 + i * 0.45, 1.433, 0.02 * ((i % 2) * 2 - 1)); b.rotation.y = Math.PI + (Math.random() - 0.5) * 0.4; scene.add(b); });
  });
  sink(-1.65, 0.1, Math.PI); sink(4.95, 0.1, Math.PI);
  LAB.refs.gasTaps = [gasTap(2.2, 0.38, Math.PI), gasTap(3.4, 0.38, Math.PI), gasTap(4.4, 0.38, Math.PI)];
  gasTap(-4.9, 0.38, Math.PI);
  // west wall bench (test tubes) with wall shelf
  bench(-8, -4.6, -7.25, 1.6, { faces: ['e'], tag: 'tests' });
  B(0.3, 0.025, 6.0, M(0xf3f5f8), -7.84, 1.55, -1.5); B(0.3, 0.025, 6.0, M(0xf3f5f8), -7.84, 1.95, -1.5);
  sink(-7.6, 1.15, -Math.PI / 2);
  // north: window bench with sinks, spectroscopy bench
  bench(-3, -6, 1.6, -5.35, { faces: ['s'] }); sink(-1.9, -5.68, 0); sink(0.6, -5.68, 0);
  bench(2.2, -6, 7.75, -5.25, { faces: ['s'], tag: 'spectra' });

  // ---------- fume cupboard ----------
  (function () {
    var x0 = -6.4, x1 = -4.0, cx = (x0 + x1) / 2, g = new T.Group(); scene.add(g);
    var body = M(0xeef1f5, { roughness: 0.5 });
    bench(x0, -6, x1, -5.2, { faces: ['s'] });
    B(0.08, 1.4, 0.8, body, x0 + 0.04, BENCH_H + 0.7, -5.6, g); B(0.08, 1.4, 0.8, body, x1 - 0.04, BENCH_H + 0.7, -5.6, g);
    B(x1 - x0, 0.6, 0.8, body, cx, BENCH_H + 1.7, -5.6, g); B(x1 - x0, 1.4, 0.04, M(0xd6dbe2), cx, BENCH_H + 0.7, -5.98, g);
    var sash = new T.Group(); sash.position.set(cx, BENCH_H + 0.55, -5.22); g.add(sash);
    var sg = new T.Mesh(new T.PlaneGeometry(x1 - x0 - 0.18, 0.7), LAB.glassMat({ opacity: 0.18 })); sash.add(sg);
    B(x1 - x0 - 0.16, 0.05, 0.04, M(0x30384a), 0, -0.36, 0, sash); B(x1 - x0 - 0.16, 0.03, 0.03, M(0x30384a), 0, 0.36, 0, sash);
    var lamp = new T.PointLight(0xffffff, 0.5, 2.5); lamp.position.set(cx, BENCH_H + 1.3, -5.6); g.add(lamp);
    LAB.plane(0.9, 0.16, LAB.label([['FUME CUPBOARD', 74, '#ffffff', 800, 14]], { w: 768, h: 130, bg: '#1f5fd1' }), cx, BENCH_H + 1.85, -5.195, 0, g);
    var flow = LAB.mesh(new T.SphereGeometry(0.018, 10, 8), new T.MeshBasicMaterial({ color: 0x2fbf7a }), x1 - 0.2, BENCH_H + 1.55, -5.19, g);
    LAB.refs.hood = { g: g, sash: sash, flowLed: flow, cx: cx, x0: x0, x1: x1 };
    LAB.mapMarks.push({ x: cx, z: -5.5, c: '#6fa8ff' });
  })();

  // ---------- south wall: door, PPE rack, safety kit ----------
  var door = new T.Group(); door.position.set(0, 0, 6.0); scene.add(door);
  B(1.2, 2.2, 0.06, M(0x2b5a8a, { roughness: 0.5 }), 0, 1.1, 0, door); B(0.3, 0.5, 0.01, LAB.glassMat({ opacity: 0.5 }), 0.25, 1.55, -0.035, door);
  B(0.03, 0.03, 0.18, handleM, -0.45, 1.05, -0.08, door);
  LAB.plane(0.5, 0.18, LAB.label([['EXIT', 110, '#ffffff', 900, 6]], { w: 512, h: 180, bg: '#16a34a' }), 0, 2.45, 5.99, Math.PI, null, { emissive: 0x16a34a, emissiveIntensity: 0.6 });
  LAB.refs.door = door;
  // PPE rack: hooks with coats, goggles shelf, glove dispenser
  (function () {
    var g = new T.Group(); g.position.set(-3.1, 0, 5.94); scene.add(g);
    B(1.8, 0.06, 0.04, M(0x8a6a48, { roughness: 0.7 }), 0, 1.85, 0, g);
    var coats = [];
    for (var i = 0; i < 4; i++) {
      var c = new T.Group(); c.position.set(-0.68 + i * 0.3, 1.8, -0.09); g.add(c);
      var body = LAB.mesh(new T.CylinderGeometry(0.11, 0.17, 1.0, 14, 1, true), M(0xf7f8fa, { roughness: 0.95, side: T.DoubleSide }), 0, -0.52, 0, c); body.scale.set(0.8, 1, 0.42);
      LAB.mesh(new T.SphereGeometry(0.1, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), M(0xf7f8fa, { roughness: 0.95 }), 0, -0.04, 0, c).scale.set(1.2, 0.5, 0.5);
      coats.push(c);
    }
    B(0.6, 0.02, 0.2, M(0xf3f5f8), 0.55, 1.25, -0.1, g); // goggle shelf
    var gog = [];
    for (var j = 0; j < 3; j++) {
      var gg = new T.Group(); gg.position.set(0.35 + j * 0.18, 1.29, -0.1); g.add(gg);
      var lensM = new T.MeshPhysicalMaterial({ color: 0xcfe8ff, transparent: true, opacity: 0.55, roughness: 0.05, clearcoat: 1 });
      LAB.box(0.15, 0.05, 0.03, lensM, 0, 0, 0, gg); LAB.mesh(new T.TorusGeometry(0.075, 0.006, 6, 16, Math.PI), M(0x1f2a44), 0, 0, 0.0, gg).rotation.x = Math.PI / 2;
      gog.push(gg);
    }
    var gl = new T.Group(); gl.position.set(0.55, 1.05, -0.1); g.add(gl);
    B(0.24, 0.12, 0.12, M(0x2f6fd8, { roughness: 0.6 }), 0, 0, 0, gl); B(0.1, 0.02, 0.005, M(0xffffff), 0, 0.03, 0.062, gl);
    LAB.plane(0.5, 0.34, LAB.label([['PPE', 92, '#16365f', 900, 18], ['coat · goggles · gloves', 40, '#334', 700, 8]], { w: 512, h: 330, bg: '#ffe066' }), -0.1, 2.25, -0.025, Math.PI, g);
    LAB.solid(-4.1, 5.75, -2.1, 6, 'ppe');
    var ppeDone = function () { if (S.ppe.coat && S.ppe.goggles && S.ppe.gloves) LAB.complete('ppe', 'You’re dressed for the lab. Now pick a bench.'); };
    var coatItem = { label: function () { return S.ppe.coat ? 'lab coat (take off)' : 'lab coat'; }, verb: function () { return S.ppe.coat ? 'Hang up' : 'Put on'; }, use: function () { S.ppe.coat = !S.ppe.coat; coats[0].visible = !S.ppe.coat; LAB.sfx('pop'); if (S.ppe.coat) LAB.toast('Lab coat on and buttoned up. It protects your skin and clothes from splashes.'); LAB.updateHud(); ppeDone(); } };
    coats.forEach(function (c) { LAB.interact(c, Object.assign({}, coatItem)); });
    var gogItem = { label: 'safety goggles', verb: function () { return S.ppe.goggles ? 'Take off' : 'Put on'; }, use: function () { S.ppe.goggles = !S.ppe.goggles; gog[0].visible = !S.ppe.goggles; LAB.sfx('pop'); if (S.ppe.goggles) LAB.toast('Goggles on. Keep them on whenever anyone is working with chemicals, not just you.'); LAB.updateHud(); ppeDone(); } };
    gog.forEach(function (g2) { LAB.interact(g2, Object.assign({}, gogItem)); });
    var shelfHit = new T.Mesh(new T.BoxGeometry(0.62, 0.14, 0.22), new T.MeshBasicMaterial({ visible: false })); shelfHit.position.set(0.55, 1.3, -0.1); g.add(shelfHit);
    LAB.interact(shelfHit, Object.assign({}, gogItem));
    LAB.interact(gl, { label: 'nitrile gloves', verb: function () { return S.ppe.gloves ? 'Take off' : 'Put on'; }, use: function () { S.ppe.gloves = !S.ppe.gloves; LAB.sfx('pop'); if (S.ppe.gloves) LAB.toast('Gloves on. Don’t touch your face, phone or door handles with them.'); else { S.washed = false; LAB.toast('Gloves off. Bin them and wash your hands at a sink.'); } LAB.updateHud(); ppeDone(); } });
    LAB.mapMarks.push({ x: -3.1, z: 5.6, c: '#ffe066' });
  })();
  // safety shower and eyewash
  (function () {
    var g = new T.Group(); g.position.set(2.6, 0, 5.75); scene.add(g);
    var green = M(0x1f9d55, { roughness: 0.5 }), steel = M(0xc9ced6, { metalness: 0.9, roughness: 0.25 });
    LAB.mesh(new T.CylinderGeometry(0.03, 0.03, 2.6, 12), green, 0, 1.3, 0.2, g);
    var head = LAB.mesh(new T.CylinderGeometry(0.16, 0.06, 0.08, 20), green, 0, 2.4, -0.25, g);
    LAB.mesh(new T.CylinderGeometry(0.02, 0.02, 0.45, 8), green, 0, 2.45, -0.02, g).rotation.x = Math.PI / 2;
    var rod = LAB.mesh(new T.CylinderGeometry(0.006, 0.006, 0.6, 6), steel, 0.12, 2.1, -0.25, g);
    LAB.mesh(new T.TorusGeometry(0.04, 0.008, 6, 16), green, 0.12, 1.78, -0.25, g);
    LAB.plane(0.36, 0.36, LAB.label([['SAFETY', 70, '#fff', 900, 60], ['SHOWER', 70, '#fff', 900]], { w: 360, h: 360, bg: '#1f9d55' }), -0.35, 2.0, 0.24, Math.PI, g, { emissive: 0x1f9d55, emissiveIntensity: 0.25 });
    LAB.refs.shower = g;
    var e = new T.Group(); e.position.set(4.3, 0, 5.75); scene.add(e);
    B(0.7, 0.9, 0.45, cab, 0, 0.45, 0, e); B(0.74, 0.04, 0.5, resin, 0, 0.92, 0, e);
    var bowl = LAB.mesh(new T.CylinderGeometry(0.17, 0.12, 0.1, 24, 1, true), M(0xf2c12e, { roughness: 0.4, side: T.DoubleSide }), 0, 1.0, -0.02, e);
    LAB.mesh(new T.CylinderGeometry(0.03, 0.025, 0.05, 12), green, -0.07, 1.0, -0.02, e); LAB.mesh(new T.CylinderGeometry(0.03, 0.025, 0.05, 12), green, 0.07, 1.0, -0.02, e);
    LAB.plane(0.36, 0.36, LAB.label([['EYE', 80, '#fff', 900, 60], ['WASH', 80, '#fff', 900]], { w: 360, h: 360, bg: '#1f9d55' }), 0, 1.55, 0.2, Math.PI, e, { emissive: 0x1f9d55, emissiveIntensity: 0.25 });
    LAB.refs.eyewash = e; LAB.refs.eyeBowl = bowl;
    LAB.solid(3.9, 5.5, 4.7, 6, 'eyewash');
    LAB.mapMarks.push({ x: 2.6, z: 5.6, c: '#2fbf7a' }, { x: 4.3, z: 5.6, c: '#2fbf7a' });
  })();
  // extinguishers + fire blanket + first aid
  function extinguisher(x, z, kind) {
    var g = new T.Group(); g.position.set(x, 0, z); scene.add(g);
    var red = M(0xc62828, { roughness: 0.35, metalness: 0.2 });
    LAB.mesh(new T.CylinderGeometry(0.075, 0.075, 0.55, 24), red, 0, 0.75, 0, g);
    LAB.mesh(new T.SphereGeometry(0.075, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), red, 0, 1.025, 0, g);
    LAB.mesh(new T.CylinderGeometry(0.075, 0.075, 0.1, 24), M(kind === 'co2' ? 0x111111 : 0xc62828, { roughness: 0.4 }), 0, 0.92, 0.002, g).scale.set(1.01, 1, 1.01);
    LAB.mesh(new T.CylinderGeometry(0.02, 0.02, 0.07, 10), M(0x222222), 0, 1.11, 0, g);
    var horn = LAB.mesh(new T.CylinderGeometry(kind === 'co2' ? 0.04 : 0.012, 0.012, 0.22, 12), M(0x111111), 0.09, 0.95, 0, g); horn.rotation.z = 0.5;
    B(0.12, 0.02, 0.06, M(0x444444), 0, 0.46, 0.05, g);
    LAB.plane(0.22, 0.3, LAB.label([[kind === 'co2' ? 'CO₂' : 'WATER', 64, kind === 'co2' ? '#fff' : '#c62828', 900, 30], [kind === 'co2' ? 'electrical,' : 'paper, wood', 34, kind === 'co2' ? '#ddd' : '#333', 700, 14], [kind === 'co2' ? 'flammable liquids' : 'NOT liquids/electrics', 30, kind === 'co2' ? '#ddd' : '#333', 700]], { w: 300, h: 400, bg: kind === 'co2' ? '#111' : '#fff' }), 0, 1.45, -0.05, Math.PI, g);
    return g;
  }
  LAB.refs.extCO2 = extinguisher(6.0, 5.85, 'co2'); LAB.refs.extWater = extinguisher(6.6, 5.85, 'water');
  LAB.mapMarks.push({ x: 6.3, z: 5.6, c: '#ff6b6b' });
  (function () {
    var fb = new T.Group(); fb.position.set(-1.25, 1.35, 5.98); scene.add(fb);
    B(0.32, 0.36, 0.08, M(0xc62828, { roughness: 0.6 }), 0, 0, 0, fb);
    LAB.plane(0.28, 0.12, LAB.label([['FIRE BLANKET', 58, '#fff', 900, 24]], { w: 512, h: 200, bg: '#c62828' }), 0, 0.05, -0.045, Math.PI, fb);
    B(0.05, 0.08, 0.02, M(0xffffff), -0.06, -0.2, -0.03, fb); B(0.05, 0.08, 0.02, M(0xffffff), 0.06, -0.2, -0.03, fb);
    LAB.refs.blanket = fb;
    var fa = new T.Group(); fa.position.set(1.5, 1.5, 5.98); scene.add(fa);
    B(0.36, 0.3, 0.12, M(0x16a34a, { roughness: 0.5 }), 0, 0, 0, fa);
    B(0.06, 0.18, 0.01, M(0xffffff), 0, 0, -0.065, fa); B(0.18, 0.06, 0.01, M(0xffffff), 0, 0, -0.065, fa);
    LAB.interact(fa, { label: 'first-aid kit', verb: 'Look at', use: function () { LAB.toast('First-aid kit. Tell the supervisor about every injury, even a small cut or burn. Run a burn under cool water for 20 minutes.', 'sup'); } });
    var stop = new T.Group(); stop.position.set(0.95, 1.4, 5.98); scene.add(stop);
    B(0.16, 0.16, 0.06, M(0xffd400), 0, 0, 0, stop); var btn = LAB.mesh(new T.CylinderGeometry(0.045, 0.045, 0.04, 20), M(0xd32f2f, { roughness: 0.4 }), 0, 0, -0.045, stop); btn.rotation.x = Math.PI / 2;
    LAB.refs.gasStop = stop;
  })();
  // clipboard on a stand (safety missions)
  (function () {
    var g = new T.Group(); g.position.set(-1.5, 0, 5.55); scene.add(g);
    LAB.mesh(new T.CylinderGeometry(0.02, 0.02, 1.1, 8), M(0x30384a, { metalness: 0.5 }), 0, 0.55, 0, g);
    LAB.mesh(new T.CylinderGeometry(0.16, 0.18, 0.03, 20), M(0x30384a, { metalness: 0.5 }), 0, 0.015, 0, g);
    var board = new T.Group(); board.position.y = 1.12; board.rotation.x = -0.7; board.rotation.y = Math.PI; g.add(board);
    B(0.26, 0.34, 0.012, M(0x8a6a48), 0, 0, 0, board);
    LAB.plane(0.22, 0.29, LAB.label([['SAFETY', 46, '#c62828', 900, 30], ['inspection', 40, '#222', 700, 8], ['+ emergency', 36, '#222', 600, 30], ['drills', 36, '#222', 600]], { w: 300, h: 400 }), 0, -0.01, 0.0065, 0, board);
    LAB.refs.clipboard = g;
    LAB.mapMarks.push({ x: -1.5, z: 5.55, c: '#ff9e8f' });
  })();
  // ---------- east wall: stores, waste, NMR door ----------
  (function () {
    function cabinet(z, color, title, sym) {
      var g = new T.Group(); g.position.set(7.68, 0, z); scene.add(g);
      B(0.6, 1.9, 1.15, M(color, { roughness: 0.45, metalness: 0.2 }), 0, 0.95, 0, g);
      B(0.01, 1.7, 0.005, M(0x222222), -0.302, 0.97, 0, g);
      B(0.03, 0.2, 0.03, handleM, -0.31, 1.0, -0.08, g); B(0.03, 0.2, 0.03, handleM, -0.31, 1.0, 0.08, g);
      LAB.plane(0.8, 0.28, LAB.label([[title, 62, '#111', 900, 22]], { w: 640, h: 220, bg: color === 0xf2c12e ? '#f2c12e' : '#ffffff' }), -0.303, 1.6, 0, -Math.PI / 2, g);
      LAB.plane(0.3, 0.3, ghs(sym), -0.303, 1.15, 0, -Math.PI / 2, g);
      LAB.solid(7.36, z - 0.6, 8, z + 0.6, 'store'); LAB.blockers.push(g.children[0]); return g;
    }
    cabinet(1.2, 0xf2c12e, 'FLAMMABLE', 'flame'); cabinet(2.5, 0x2f6fd8, 'CORROSIVE', 'corrosive');
    // waste
    function bin(z, col, title) { var g = new T.Group(); g.position.set(7.6, 0, z); scene.add(g); LAB.mesh(new T.CylinderGeometry(0.2, 0.18, 0.62, 20), M(col, { roughness: 0.6 }), 0, 0.31, 0, g); LAB.mesh(new T.CylinderGeometry(0.21, 0.21, 0.05, 20), M(0x222833), 0, 0.64, 0, g); LAB.plane(0.32, 0.2, LAB.label([[title[0], 54, '#111', 900, 30], [title[1], 40, '#333', 700, 4]], { w: 400, h: 250 }), -0.205, 0.4, 0, -Math.PI / 2, g); LAB.solid(7.38, z - 0.22, 7.82, z + 0.22); return g; }
    LAB.refs.binHalo = bin(3.7, 0xf2c12e, ['HALOGENATED', 'organic waste']); LAB.refs.binOrg = bin(4.25, 0x2fbf7a, ['ORGANIC', 'waste']);
    var glassBox = new T.Group(); glassBox.position.set(7.6, 0, 4.85); scene.add(glassBox); B(0.4, 0.55, 0.4, M(0xc9a26b, { roughness: 0.9 }), 0, 0.275, 0, glassBox);
    LAB.plane(0.36, 0.2, LAB.label([['BROKEN', 54, '#c62828', 900, 30], ['GLASS ONLY', 44, '#111', 800, 4]], { w: 400, h: 250, bg: '#e8d2ad' }), -0.205, 0.35, 0, -Math.PI / 2, glassBox);
    LAB.refs.glassBox = glassBox; LAB.solid(7.38, 4.63, 7.82, 5.07);
    // NMR door
    var nd = new T.Group(); nd.position.set(8.0, 0, -3); scene.add(nd);
    B(0.06, 2.2, 1.2, M(0x3b4f7a, { roughness: 0.5 }), 0, 1.1, 0, nd); B(0.03, 0.03, 0.18, handleM, -0.06, 1.05, 0.45, nd);
    LAB.plane(1.0, 0.22, LAB.label([['NMR SUITE →', 84, '#fff', 900, 20]], { w: 640, h: 140, bg: '#1f5fd1' }), -0.04, 2.45, 0, -Math.PI / 2, nd);
    LAB.plane(0.3, 0.3, ghs('magnet'), -0.04, 1.6, 0.0, -Math.PI / 2, nd);
    LAB.interact(nd, { label: 'the NMR suite', verb: 'Go into', use: function () { LAB.toast('Opening the NMR suite…'); LAB.save(); setTimeout(function () { location.href = '/lab/nmr/?from=lab'; }, 600); } });
    LAB.mapMarks.push({ x: 7.8, z: -3, c: '#9fc0ff' });
  })();
  // GHS-style pictograms (simplified drawings)
  function ghs(kind) {
    return LAB.canvasTex(256, 256, function (x, w) {
      x.fillStyle = '#fff'; x.fillRect(0, 0, w, w);
      x.save(); x.translate(128, 128); x.rotate(Math.PI / 4); x.fillStyle = '#fff'; x.strokeStyle = kind === 'magnet' ? '#111' : '#d32f2f'; x.lineWidth = 16; x.strokeRect(-78, -78, 156, 156); x.restore();
      x.fillStyle = '#111'; x.strokeStyle = '#111'; x.lineWidth = 8;
      if (kind === 'flame') { x.beginPath(); x.moveTo(128, 70); x.bezierCurveTo(175, 120, 160, 165, 128, 175); x.bezierCurveTo(95, 165, 85, 125, 112, 100); x.bezierCurveTo(115, 125, 125, 130, 128, 70); x.fill(); x.fillRect(86, 178, 84, 10); }
      else if (kind === 'corrosive') { x.fillRect(80, 160, 96, 14); x.beginPath(); x.moveTo(84, 90); x.lineTo(104, 140); x.stroke(); x.beginPath(); x.moveTo(150, 90); x.lineTo(166, 140); x.stroke(); x.beginPath(); x.arc(104, 150, 6, 0, 6.3); x.fill(); x.beginPath(); x.arc(166, 150, 6, 0, 6.3); x.fill(); }
      else if (kind === 'magnet') { x.lineWidth = 18; x.beginPath(); x.arc(128, 120, 34, Math.PI, 0); x.stroke(); x.fillStyle = '#d32f2f'; x.fillRect(85, 120, 18, 40); x.fillRect(153, 120, 18, 40); }
      else { x.font = '900 120px sans-serif'; x.textAlign = 'center'; x.fillText('!', 128, 170); }
    });
  }
  LAB.ghs = ghs; LAB.bench = bench; LAB.wallMat = wallM; LAB.floorMat = floor.material;
  // ---------- posters, whiteboard, periodic table ----------
  (function () {
    var wb = LAB.canvasTex(1024, 512, function (x, w, h) {
      x.fillStyle = '#fbfcfd'; x.fillRect(0, 0, w, h); x.strokeStyle = '#c4cbd4'; x.lineWidth = 14; x.strokeRect(0, 0, w, h);
      x.fillStyle = '#1f3c88'; x.font = '700 56px "Segoe Print", "Comic Sans MS", cursive'; x.fillText('Today’s practicals', 60, 100);
      x.font = '600 38px "Segoe Print", "Comic Sans MS", cursive'; x.fillStyle = '#222';
      ['1. Titration: [HCl] (3 concordant titres!)', '2. Flame tests: two unknowns', '3. Test-tube reactions: A–D', '4. Spectra: identify the unknown', 'Goggles ON at all times'].forEach(function (t, i) { x.fillStyle = i === 4 ? '#c62828' : '#222'; x.fillText(t, 70, 180 + i * 62); });
    });
    LAB.plane(2.4, 1.2, wb, -7.99, 1.75, 3.4, Math.PI / 2);
    var rules = LAB.label([['LAB RULES', 66, '#c62828', 900, 26], ['Goggles, coat and gloves on', 34, '#222', 600, 22], ['No food or drink', 34, '#222', 600, 6], ['Tie long hair back', 34, '#222', 600, 6], ['Never leave a flame unattended', 34, '#222', 600, 6], ['Report every spill and breakage', 34, '#222', 600, 6], ['Know where the exits, eyewash', 34, '#222', 600, 6], ['and extinguishers are', 34, '#222', 600, 0]], { w: 600, h: 620, border: '#c62828', bw: 14 });
    LAB.plane(0.7, 0.72, rules, -6.6, 1.6, 5.99, Math.PI);
    // periodic table (first 4 periods + simplified)
    var EL = 'H,He,Li,Be,B,C,N,O,F,Ne,Na,Mg,Al,Si,P,S,Cl,Ar,K,Ca,Sc,Ti,V,Cr,Mn,Fe,Co,Ni,Cu,Zn,Ga,Ge,As,Se,Br,Kr,Rb,Sr,Y,Zr,Nb,Mo,Tc,Ru,Rh,Pd,Ag,Cd,In,Sn,Sb,Te,I,Xe'.split(',');
    var POS = []; var row = function (p, cols, start) { cols.forEach(function (c, i) { POS.push([p, c]); }); };
    row(1, [1, 18]); row(2, [1, 2, 13, 14, 15, 16, 17, 18]); row(3, [1, 2, 13, 14, 15, 16, 17, 18]);
    for (var p = 4; p <= 5; p++) row(p, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18]);
    var pt = LAB.canvasTex(1024, 512, function (x, w, h) {
      x.fillStyle = '#0f1a33'; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; x.font = '800 34px sans-serif'; x.fillText('Periodic Table of the Elements', 250, 44);
      var cw = (w - 40) / 18, chh = 62;
      EL.forEach(function (s, i) { var r = POS[i][0], c = POS[i][1], z = i + 1; var X = 20 + (c - 1) * cw, Y = 60 + (r - 1) * (chh + 8);
        var col = c <= 2 ? (z === 1 ? '#7fb6ff' : '#ff8a80') : c >= 3 && c <= 12 ? '#ffd180' : c === 18 ? '#b39ddb' : c === 17 ? '#80deea' : '#a5d6a7';
        x.fillStyle = col; x.fillRect(X + 2, Y, cw - 4, chh); x.fillStyle = '#111'; x.font = '600 14px sans-serif'; x.fillText(String(z), X + 6, Y + 16); x.font = '800 26px sans-serif'; x.fillText(s, X + 8, Y + 48); });
    });
    LAB.plane(2.2, 1.1, pt, 7.99, 1.75, -0.9, -Math.PI / 2);
    // hazard symbols poster on the north wall
    var hz = LAB.canvasTex(512, 640, function (x, w, h) { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.fillStyle = '#111'; x.font = '900 44px sans-serif'; x.fillText('HAZARD SYMBOLS', 60, 64); });
    var hp = LAB.plane(0.6, 0.75, hz, 2.0, 1.75, -5.99, 0);
    ['flame', 'corrosive', 'excl', 'magnet'].forEach(function (k, i) { LAB.plane(0.2, 0.2, ghs(k), 1.86 + (i % 2) * 0.28, 1.78 - Math.floor(i / 2) * 0.26, -5.985, 0); });
    // stools
    [[-4.4, 0.85], [-2.2, 0.85], [2.2, 0.85], [4.4, 0.85], [-4.4, -0.85], [3.3, -0.85]].forEach(function (p) { var s = PR.stool(); s.position.set(p[0], 0, p[1]); s.rotation.y = Math.random(); scene.add(s); });
  })();
  // ---------- leaving the lab ----------
  LAB.interact(door, { label: 'the lab', verb: 'Leave', use: function () {
    if (S.ppe.gloves) { LAB.safetyHit('glovesout', 3, 'Gloves off before you leave, then wash your hands. Gloves carry chemicals onto door handles.'); return; }
    if (S.ppe.coat || S.ppe.goggles) { LAB.toast('Hang your coat and goggles back on the rack before leaving.', 'sup'); return; }
    LAB.toast('See you next time! Your missions and notebook are saved in this browser.', 'sup'); setTimeout(function () { location.href = '/learn/'; }, 1500);
  } });
  // sinks: hand washing
  LAB.items.forEach(function () {});
  LAB.solid(-1.7, 5.4, -1.3, 5.7); // clipboard stand
  LAB.solid(2.4, 5.55, 2.8, 6); // shower pipe
  LAB.shadowsDirty();
})();
/* floating signs above each bench, easy to find from anywhere in the room */
(function () {
  var LAB = window.LAB; if (!LAB || !LAB.R) return; var T = LAB.T;
  LAB.sign = sign;
  function sign(text, sub, col, x, y, z, far) {
    var tex = LAB.label([[text, 66, '#ffffff', 800, 16], [sub, 36, 'rgba(255,255,255,.8)', 600, 4]], { w: 640, h: 170, bg: col });
    var s = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false })); s.scale.set(far ? 0.62 : 0.95, far ? 0.165 : 0.25, 1); s.position.set(x, y, z); LAB.scene.add(s);
    LAB.tick(function (dt, t) { var d = Math.hypot(LAB.player.pos.x - x, LAB.player.pos.z - z); s.material.opacity = LAB.mode() === 'walk' ? Math.min(1, Math.max(0, (d - (far ? 0.9 : 1.6)) / (far ? 0.6 : 1.5))) * (far ? Math.min(1, Math.max(0, (far - d) / 1.2)) : 1) : 0; s.visible = s.material.opacity > 0.01; s.position.y = y + Math.sin(t * 1.5 + x) * 0.02; });
  }
  sign('Titration', 'acid–base · burette', '#c2410c', -3.3, 2.15, 0);
  sign('Flame tests', 'metal ions · Bunsen', '#b45309', 3.3, 2.15, 0);
  sign('Inorganic analysis', 'cation and anion tests', '#0e7490', -3.3, 2.15, 3.15);
  sign('Rates', 'gas syringe · stopwatch', '#7e22ce', 2.25, 2.15, 3.15);
  sign('Electrochemistry', 'cells · electrolysis', '#a16207', 4.4, 2.15, 3.15);
  sign('Food dyes', 'paper chromatography', '#be185d', -7.0, 2.5, 2.75);
  sign('Colorimetry', 'Beer–Lambert', '#1d4ed8', -7.0, 2.5, 4.4);
  sign('Distillation', 'fractional · ethanol', '#4d7c0f', 7.0, 2.55, -0.75);
  sign('Organic synthesis', 'make aspirin', '#7c2d12', -5.2, 2.75, -5.0);
  sign('Test-tube reactions', 'organic unknowns', '#15803d', -7.0, 2.45, -1.5);
  sign('Spectroscopy', 'IR · mass spec · NMR', '#6d28d9', 4.6, 2.3, -5.3);
  sign('PPE', 'coat · goggles · gloves', '#1d4ed8', -3.1, 2.55, 5.5);
  sign('Safety clipboard', 'inspection · drills', '#b91c1c', -1.5, 1.85, 5.4);
})();
