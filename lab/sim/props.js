/* Bondline virtual lab: glassware and equipment builders. Sizes are in metres and roughly true to life. */
(function () {
  'use strict';
  var LAB = window.LAB; if (!LAB || !LAB.R) return;
  var T = LAB.T, V2 = T.Vector2;
  var PR = LAB.props = {};
  var glass = LAB.glassMat();
  PR.liquidMat = function (c, o) { return new T.MeshPhysicalMaterial({ color: c, roughness: 0.15, metalness: 0, transparent: true, opacity: o == null ? 0.78 : o, clearcoat: 0.6, depthWrite: true }); };
  function lathe(pts, mat, seg) { var g = new T.LatheGeometry(pts.map(function (p) { return new V2(p[0], p[1]); }), seg || 40); var m = new T.Mesh(g, mat); m.castShadow = true; m.receiveShadow = true; return m; }
  PR.lathe = lathe;

  // beaker: radius r, height h. Returns group with .setFill(0–1) and .setColor(hex)
  PR.beaker = function (r, h, color, fill) {
    var g = new T.Group(), t = 0.0015;
    var gl = lathe([[0, 0], [r - 0.004, 0], [r, 0.004], [r, h], [r + 0.004, h + 0.004], [r - t, h], [r - t, t], [0, t]], glass); g.add(gl);
    var liq = new T.Mesh(new T.CylinderGeometry(r - t * 1.5, r - t * 1.5, 1, 40), PR.liquidMat(color || 0xdbeeff, 0.55)); liq.position.y = t; g.add(liq);
    g.userData.liq = liq;
    g.setFill = function (f) { f = Math.max(0.001, Math.min(0.95, f)); liq.scale.y = h * f; liq.position.y = t + h * f / 2; liq.visible = f > 0.002; };
    g.setColor = function (c, op) { liq.material.color.set(c); if (op != null) liq.material.opacity = op; };
    g.setFill(fill == null ? 0.4 : fill); return g;
  };
  // conical (Erlenmeyer) flask, 250 cm3-ish
  PR.flask = function (color) {
    var g = new T.Group(), R0 = 0.042, H = 0.13, n = 0.016, t = 0.0016;
    var prof = [[0, 0], [R0 - 0.004, 0], [R0, 0.006], [n, H * 0.78], [n, H], [n + 0.004, H + 0.003], [n - t, H], [n - t, H * 0.78], [R0 - t, 0.006 + t], [0, t]];
    g.add(lathe(prof, glass));
    var liqMat = PR.liquidMat(color || 0xeef6ff, 0.5), liq = new T.Mesh(new T.CylinderGeometry(1, 1, 1, 40), liqMat); g.add(liq); g.userData.liq = liq;
    g.setFill = function (f) { // f = height fraction of the conical part
      f = Math.max(0.01, Math.min(0.75, f)); var h = H * 0.78 * f, rTop = R0 - (R0 - n) * f;
      liq.geometry.dispose(); liq.geometry = new T.CylinderGeometry(rTop - t * 1.3, R0 - t * 1.6, h, 40); liq.position.y = t + h / 2; liq.scale.set(1, 1, 1);
    };
    g.setColor = function (c, op) { liqMat.color.set(c); if (op != null) liqMat.opacity = op; };
    g.setFill(0.2); return g;
  };
  PR.testTube = function (color) {
    var g = new T.Group(), r = 0.0085, h = 0.15, t = 0.0008;
    var pts = [[r + 0.0012, h + 0.001], [r, h]]; for (var i = 0; i <= 8; i++) { var a = Math.PI / 2 * (i / 8); pts.push([r * Math.cos(a), r - r * Math.sin(a)]); }
    var outer = pts.slice(1).reverse(); outer = outer.concat([[r + 0.0012, h + 0.001]]);
    g.add(lathe(outer.map(function (p) { return p; }), glass, 24));
    var liqMat = PR.liquidMat(color || 0xeef6ff, 0.75), liq = new T.Group(); g.add(liq);
    var cap = new T.Mesh(new T.SphereGeometry(r - t, 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), liqMat); cap.position.y = r; liq.add(cap);
    var col = new T.Mesh(new T.CylinderGeometry(r - t, r - t, 1, 20), liqMat); liq.add(col);
    var ppt = new T.Mesh(new T.SphereGeometry(r - t * 2, 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), new T.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 })); ppt.position.y = r + 0.0005; ppt.visible = false; g.add(ppt);
    var mirror = new T.Mesh(new T.CylinderGeometry(r + 0.0002, r + 0.0002, 0.05, 20, 1, true), new T.MeshStandardMaterial({ color: 0xd8dde3, metalness: 1, roughness: 0.12, side: T.DoubleSide })); mirror.position.y = r + 0.02; mirror.visible = false; g.add(mirror);
    g.userData = { liqMat: liqMat, col: col, cap: cap, ppt: ppt, mirror: mirror, r: r };
    g.setFill = function (f) { var hh = Math.max(0, 0.12 * f - r); col.scale.y = Math.max(0.0001, hh); col.position.y = r + hh / 2; col.visible = hh > 0.0005; cap.visible = f > 0.01; };
    g.setColor = function (c, op) { liqMat.color.set(c); if (op != null) liqMat.opacity = op; };
    g.setFill(0); return g;
  };
  // reagent bottle with printed label
  PR.bottle = function (name, sub, o) {
    o = o || {}; var g = new T.Group(), r = o.r || 0.032, h = o.h || 0.11;
    var bm = o.brown ? new T.MeshPhysicalMaterial({ color: 0x6b3a12, roughness: 0.1, transparent: true, opacity: 0.85, clearcoat: 1 }) : LAB.glassMat({ opacity: 0.35 });
    g.add(lathe([[0, 0], [r - 0.004, 0], [r, 0.005], [r, h * 0.78], [r * 0.45, h * 0.92], [r * 0.4, h], [0, h]], bm, 32));
    if (!o.brown && o.color != null) { var l = new T.Mesh(new T.CylinderGeometry(r - 0.002, r - 0.002, h * 0.6, 32), PR.liquidMat(o.color, 0.7)); l.position.y = h * 0.32; g.add(l); }
    var cap = new T.Mesh(new T.CylinderGeometry(r * 0.46, r * 0.46, h * 0.16, 24), LAB.mat(o.cap || 0x1f2a44, { roughness: 0.5 })); cap.position.y = h + h * 0.07; cap.castShadow = true; g.add(cap);
    var tex = LAB.label([[name, 64, '#121a24', 800, 18], [sub || '', 38, '#55606f', 600, 6]], { w: 512, h: 220, border: o.hz ? '#d33f49' : null, bw: 12 });
    var lab = new T.Mesh(new T.CylinderGeometry(r + 0.0006, r + 0.0006, h * 0.42, 32, 1, true, -Math.PI * 0.55, Math.PI * 1.1), new T.MeshStandardMaterial({ map: tex, roughness: 0.7 }));
    lab.position.y = h * 0.42; g.add(lab);
    g.traverse(function (m) { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
    return g;
  };
  PR.tile = function () { return LAB.box(0.15, 0.008, 0.15, LAB.mat(0xffffff, { roughness: 0.3 }), 0, 0.004, 0, new T.Group()).parent; };
  PR.stand = function (h) {
    var g = new T.Group(), steel = LAB.mat(0x9aa3ad, { metalness: 0.85, roughness: 0.3 });
    LAB.box(0.16, 0.012, 0.26, LAB.mat(0x2b3242, { roughness: 0.6 }), 0, 0.006, -0.02, g);
    LAB.mesh(new T.CylinderGeometry(0.006, 0.006, h, 12), steel, 0, h / 2, -0.11, g);
    return g;
  };
  PR.clamp = function (len) {
    var g = new T.Group(), steel = LAB.mat(0x9aa3ad, { metalness: 0.85, roughness: 0.3 });
    LAB.box(0.03, 0.03, 0.03, LAB.mat(0x30384a, { metalness: 0.4 }), 0, 0, 0, g);
    LAB.mesh(new T.CylinderGeometry(0.004, 0.004, len, 10), steel, 0, 0, len / 2, g).rotation.x = Math.PI / 2;
    var j = LAB.box(0.04, 0.012, 0.02, LAB.mat(0x30384a), 0, 0, len, g); return g;
  };
  // burette 50 cm3: 0.00 at top. Graduated region from y=0.14 to y=0.74 (0.012 m per cm3)
  PR.burette = function () {
    var g = new T.Group(), r = 0.0062, top = 0.80;
    g.add(lathe([[0.0012, 0], [0.0016, 0], [0.002, 0.045], [r, 0.11], [r, top], [r + 0.0012, top + 0.003], [r - 0.0008, top], [r - 0.0008, 0.11], [0.0012, 0.05]], glass, 24));
    var scale = LAB.canvasTex(64, 2048, function (x, w, h) {
      x.clearRect(0, 0, w, h); x.fillStyle = '#111'; var y0 = h * (1 - 0.74 / 0.80), y1 = h * (1 - 0.14 / 0.80);
      for (var v = 0; v <= 500; v++) { var y = y0 + (y1 - y0) * v / 500, L = v % 10 === 0 ? 40 : v % 5 === 0 ? 26 : 14; x.fillRect(0, y - 1, L, 2); if (v % 50 === 0) { x.font = '700 22px sans-serif'; x.fillText(String(v / 10), 42, y + 8); } }
    });
    var sm = new T.Mesh(new T.CylinderGeometry(r + 0.0003, r + 0.0003, top, 24, 1, true, -0.6, 1.2), new T.MeshBasicMaterial({ map: scale, transparent: true, side: T.DoubleSide, depthWrite: false }));
    sm.position.y = top / 2; g.add(sm);
    var liqMat = PR.liquidMat(0xeaf4ff, 0.45), liq = new T.Mesh(new T.CylinderGeometry(r - 0.0012, r - 0.0012, 1, 20), liqMat); g.add(liq);
    var stem = new T.Mesh(new T.CylinderGeometry(0.0011, 0.0011, 0.1, 10), liqMat); stem.position.y = 0.06; g.add(stem);
    // stopcock
    var cock = new T.Group(); cock.position.y = 0.085; g.add(cock);
    LAB.mesh(new T.CylinderGeometry(0.0055, 0.0055, 0.026, 16), LAB.mat(0xe9edf3, { roughness: 0.3 }), 0, 0, 0, cock).rotation.z = Math.PI / 2;
    var handle = LAB.box(0.03, 0.008, 0.004, LAB.mat(0x1f5fd1, { roughness: 0.4 }), 0.018, 0, 0, cock);
    g.userData = { liq: liq, stem: stem, cock: cock, top: top };
    g.setVolume = function (v) { // v = reading in cm3 (0 = full to the zero line)
      var yTop = 0.74 - v * 0.012, h = Math.max(0.0005, yTop - 0.11);
      liq.scale.y = h; liq.position.y = 0.11 + h / 2; liq.visible = v < 50.5;
    };
    g.setVolume(50.9); return g;
  };
  PR.pipette = function () { // 25 cm3 bulb pipette, lying flat when idle
    var g = new T.Group();
    g.add(lathe([[0.001, 0], [0.0025, 0], [0.0028, 0.18], [0.011, 0.2], [0.012, 0.25], [0.011, 0.29], [0.0032, 0.31], [0.0032, 0.46], [0.0042, 0.46]], glass, 20));
    var mark = new T.Mesh(new T.TorusGeometry(0.0033, 0.0004, 6, 20), LAB.mat(0x111111)); mark.rotation.x = Math.PI / 2; mark.position.y = 0.42; g.add(mark);
    var liq = new T.Mesh(new T.CylinderGeometry(0.009, 0.009, 0.08, 20), PR.liquidMat(0xeaf4ff, 0.5)); liq.position.y = 0.245; liq.visible = false; g.add(liq);
    var filler = new T.Mesh(new T.SphereGeometry(0.02, 20, 14), LAB.mat(0xc0392b, { roughness: 0.6 })); filler.scale.y = 1.3; filler.position.y = 0.5; g.add(filler);
    g.userData.liq = liq; return g;
  };
  PR.washBottle = function () {
    var g = new T.Group(), m = new T.MeshPhysicalMaterial({ color: 0xf6f8fb, roughness: 0.5, transparent: true, opacity: 0.85 });
    g.add(lathe([[0, 0], [0.034, 0], [0.036, 0.01], [0.036, 0.13], [0.012, 0.16], [0, 0.16]], m, 28));
    var tube = new T.Mesh(new T.CylinderGeometry(0.002, 0.002, 0.08, 8), m); tube.position.set(0.02, 0.19, 0); tube.rotation.z = -0.9; g.add(tube);
    var l = LAB.plane(0.04, 0.03, LAB.label([['distilled', 70, '#1f5fd1', 800, 40], ['water', 70, '#1f5fd1', 800]], { w: 300, h: 260 }), 0, 0.07, 0.0365, 0, g); return g;
  };
  PR.watchGlass = function (saltColor) {
    var g = new T.Group();
    g.add(lathe([[0, 0.004], [0.03, 0.007], [0.04, 0.012], [0.039, 0.013], [0.029, 0.0085], [0, 0.0055]], glass, 32));
    var pile = new T.Mesh(new T.SphereGeometry(0.012, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), LAB.mat(saltColor || 0xf6f6f2, { roughness: 1 })); pile.scale.y = 0.45; pile.position.y = 0.006; g.add(pile);
    return g;
  };
  PR.rack = function (n) { // test-tube rack
    var g = new T.Group(), w = 0.04 * n + 0.02, wood = LAB.mat(0xb9895a, { roughness: 0.7 });
    LAB.box(w, 0.008, 0.06, wood, 0, 0.004, 0, g); LAB.box(w, 0.01, 0.06, wood, 0, 0.07, 0, g);
    LAB.box(0.008, 0.07, 0.06, wood, -w / 2 + 0.004, 0.04, 0, g); LAB.box(0.008, 0.07, 0.06, wood, w / 2 - 0.004, 0.04, 0, g);
    return g;
  };
  PR.bunsen = function () {
    var g = new T.Group(), brass = LAB.mat(0xb08d57, { metalness: 0.9, roughness: 0.3 });
    LAB.mesh(new T.CylinderGeometry(0.035, 0.042, 0.015, 28), LAB.mat(0x30384a, { metalness: 0.4 }), 0, 0.0075, 0, g);
    LAB.mesh(new T.CylinderGeometry(0.0085, 0.0085, 0.13, 20), brass, 0, 0.08, 0, g);
    var collar = LAB.mesh(new T.CylinderGeometry(0.011, 0.011, 0.022, 20), LAB.mat(0x8c6a3a, { metalness: 0.9, roughness: 0.35 }), 0, 0.035, 0, g);
    var hose = LAB.mesh(new T.CylinderGeometry(0.005, 0.005, 0.12, 10), LAB.mat(0xd9792b, { roughness: 0.6 }), -0.07, 0.012, 0, g); hose.rotation.z = Math.PI / 2;
    // flame: inner cone + outer cone, additive
    var fl = new T.Group(); fl.position.y = 0.145; g.add(fl);
    var outer = new T.Mesh(new T.ConeGeometry(0.014, 0.12, 20, 1, true), new T.MeshBasicMaterial({ color: 0xffb347, transparent: true, opacity: 0.6, depthWrite: false, side: T.DoubleSide, toneMapped: false }));
    outer.position.y = 0.06; fl.add(outer);
    var inner = new T.Mesh(new T.ConeGeometry(0.008, 0.04, 20, 1, true), new T.MeshBasicMaterial({ color: 0x66aaff, transparent: true, opacity: 0.8, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide }));
    inner.position.y = 0.02; fl.add(inner);
    var light = new T.PointLight(0xffa040, 0, 1.2); light.position.y = 0.08; fl.add(light);
    var glowTex = LAB.canvasTex(128, 128, function (x) { var gr = x.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 128, 128); });
    var glow = new T.Sprite(new T.SpriteMaterial({ map: glowTex, color: 0xffb347, transparent: true, opacity: 0.7, depthWrite: false, toneMapped: false }));
    glow.scale.set(0.09, 0.2, 1); glow.position.y = 0.07; fl.add(glow);
    fl.visible = false;
    g.userData = { flame: fl, outer: outer, inner: inner, light: light, collar: collar, glow: glow };
    return g;
  };
  PR.hotplate = function () {
    var g = new T.Group(); LAB.box(0.16, 0.07, 0.18, LAB.mat(0xe9edf3, { roughness: 0.4 }), 0, 0.035, 0, g);
    var top = LAB.mesh(new T.CylinderGeometry(0.065, 0.065, 0.006, 32), LAB.mat(0x5b6474, { metalness: 0.6, roughness: 0.3 }), 0, 0.073, 0, g);
    var knob = LAB.mesh(new T.CylinderGeometry(0.012, 0.012, 0.012, 16), LAB.mat(0x222833), 0, 0.03, 0.092, g); knob.rotation.x = Math.PI / 2;
    var led = LAB.mesh(new T.SphereGeometry(0.004, 8, 6), new T.MeshBasicMaterial({ color: 0x441111 }), 0.05, 0.05, 0.091, g);
    g.userData = { top: top, led: led }; return g;
  };
  // screen with a canvas the station can draw on
  PR.screen = function (w, h, pxw, pxh) {
    var c = document.createElement('canvas'); c.width = pxw || 512; c.height = pxh || 320;
    var t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding;
    var m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: t, toneMapped: false }));
    m.userData = { canvas: c, ctx: c.getContext('2d'), tex: t }; return m;
  };
  PR.stool = function () {
    var g = new T.Group(), steel = LAB.mat(0x7d8794, { metalness: 0.8, roughness: 0.35 });
    LAB.mesh(new T.CylinderGeometry(0.17, 0.17, 0.05, 28), LAB.mat(0x2b3a5c, { roughness: 0.7 }), 0, 0.66, 0, g);
    for (var i = 0; i < 4; i++) { var a = i * Math.PI / 2 + Math.PI / 4, leg = LAB.mesh(new T.CylinderGeometry(0.012, 0.012, 0.68, 8), steel, Math.cos(a) * 0.12, 0.33, Math.sin(a) * 0.12, g); leg.rotation.set(Math.sin(a) * 0.12, 0, -Math.cos(a) * 0.12); }
    var ring = LAB.mesh(new T.TorusGeometry(0.15, 0.008, 6, 24), steel, 0, 0.24, 0, g); ring.rotation.x = Math.PI / 2;
    return g;
  };
  // particles (bubbles, spray, sparks) – simple pooled sprites
  PR.particles = function (n, color, size) {
    var geo = new T.BufferGeometry(), pos = new Float32Array(n * 3), vel = [], life = new Float32Array(n);
    geo.setAttribute('position', new T.BufferAttribute(pos, 3));
    if (!PR.dot) PR.dot = LAB.canvasTex(64, 64, function (x) { var gr = x.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.5, 'rgba(255,255,255,.6)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64); });
    var pts = new T.Points(geo, new T.PointsMaterial({ color: color, size: size || 0.01, map: PR.dot, transparent: true, opacity: 0.9, depthWrite: false, toneMapped: false }));
    for (var i = 0; i < n; i++) { vel.push(new T.Vector3()); pos[i * 3 + 1] = -99; }
    pts.frustumCulled = false;
    pts.userData = { emit: function (p, v, spread, l) { for (var i = 0; i < n; i++) if (life[i] <= 0) { pos[i * 3] = p.x; pos[i * 3 + 1] = p.y; pos[i * 3 + 2] = p.z; vel[i].set(v.x + (Math.random() - .5) * spread, v.y + (Math.random() - .5) * spread, v.z + (Math.random() - .5) * spread); life[i] = l || 1; return; } },
      step: function (dt, grav) { for (var i = 0; i < n; i++) { if (life[i] > 0) { life[i] -= dt; vel[i].y -= (grav || 0) * dt; pos[i * 3] += vel[i].x * dt; pos[i * 3 + 1] += vel[i].y * dt; pos[i * 3 + 2] += vel[i].z * dt; if (life[i] <= 0) pos[i * 3 + 1] = -99; } } geo.attributes.position.needsUpdate = true; } };
    return pts;
  };
})();
