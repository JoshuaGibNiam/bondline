/* Bondline virtual lab: engine (v40).
   Renderer, first-person movement with collisions (mouse + keyboard, or joystick + drag on phones), interaction prompts,
   close-up "station" mode for experiments, notebook, missions, minimap, sound and saved progress.
   Everything lives on window.LAB. Room geometry is in room.js, glassware in props.js, experiments in the station files. */
(function () {
  'use strict';
  var T = window.THREE;
  var LAB = window.LAB = { T: T, items: [], boxes: [], stations: {}, tickers: [], dt: 0, time: 0, maxDt: /[?&]test\b/.test(location.search) ? 0.6 : 0.05 };
  var $ = function (s) { return document.querySelector(s); };
  var touch = matchMedia('(pointer: coarse)').matches;
  LAB.touch = touch;

  // ---------------- saved state ----------------
  var KEY = 'bondline.lab';
  var S = LAB.state = { ppe: { coat: false, goggles: false, gloves: false }, safety: 100, done: {}, notes: [], warned: {} };
  try { var sv = JSON.parse(localStorage.getItem(KEY) || 'null'); if (sv) { S.done = sv.done || {}; S.notes = sv.notes || []; S.best = sv.best || {}; } } catch (e) {}
  S.best = S.best || {};
  LAB.save = function () { try { localStorage.setItem(KEY, JSON.stringify({ done: S.done, notes: S.notes.slice(-80), best: S.best })); } catch (e) {} };

  // ---------------- renderer ----------------
  var canvas = $('#lab3d');
  var R;
  try { R = new T.WebGLRenderer({ canvas: canvas, antialias: !touch, powerPreference: 'high-performance' }); }
  catch (e) { $('#intro .go').disabled = true; $('#intro .nogl').hidden = false; return; }
  LAB.R = R;
  R.setPixelRatio(Math.min(touch ? 1.5 : 2, devicePixelRatio || 1));
  R.outputEncoding = T.sRGBEncoding; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 0.92;
  R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.shadowMap.autoUpdate = false; R.shadowMap.needsUpdate = true;
  LAB.shadowsDirty = function () { R.shadowMap.needsUpdate = true; };
  var scene = LAB.scene = new T.Scene();
  scene.background = new T.Color(0xdfe5ec);
  var cam = LAB.cam = new T.PerspectiveCamera(touch ? 70 : 62, 1, 0.03, 60);
  cam.rotation.order = 'YXZ';

  // ---------------- texture + material helpers ----------------
  LAB.canvasTex = function (w, h, draw, rep) {
    var c = document.createElement('canvas'); c.width = w; c.height = h; var x = c.getContext('2d'); draw(x, w, h);
    var t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = R.capabilities.getMaxAnisotropy();
    if (rep) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rep[0], rep[1]); }
    return t;
  };
  LAB.mat = function (c, o) { return new T.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.55, metalness: 0.05 }, o || {})); };
  LAB.glassMat = function (o) { return new T.MeshPhysicalMaterial(Object.assign({ color: 0xf4fbff, roughness: 0.04, metalness: 0, transparent: true, opacity: 0.2, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.6, side: T.DoubleSide, depthWrite: false }, o || {})); };
  LAB.mesh = function (geo, mat, x, y, z, parent, shadow) {
    var m = new T.Mesh(geo, mat); m.position.set(x || 0, y || 0, z || 0);
    m.castShadow = shadow !== false; m.receiveShadow = true; (parent || scene).add(m); return m;
  };
  LAB.box = function (w, h, d, mat, x, y, z, parent, shadow) { return LAB.mesh(new T.BoxGeometry(w, h, d), mat, x, y, z, parent, shadow); };
  LAB.label = function (lines, o) { // text on a canvas texture: lines = [[text, size, colour, weight]]
    o = o || {}; var w = o.w || 512, h = o.h || 256;
    return LAB.canvasTex(w, h, function (x) {
      x.fillStyle = o.bg || '#ffffff'; x.fillRect(0, 0, w, h);
      if (o.border) { x.strokeStyle = o.border; x.lineWidth = o.bw || 10; x.strokeRect(o.bw / 2 || 5, o.bw / 2 || 5, w - (o.bw || 10), h - (o.bw || 10)); }
      var y = o.top || 0; x.textAlign = o.align || 'center'; x.textBaseline = 'top';
      lines.forEach(function (L) { x.font = (L[3] || 700) + ' ' + L[1] + 'px "Bricolage Grotesque", system-ui, sans-serif'; x.fillStyle = L[2] || '#121a24'; x.fillText(L[0], o.align === 'left' ? (o.pad || 24) : w / 2, y + (L[4] || 0)); y += L[1] * 1.22 + (L[4] || 0); });
      if (o.draw) o.draw(x, w, h);
    });
  };
  LAB.plane = function (w, h, tex, x, y, z, ry, parent, o) {
    var m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshStandardMaterial(Object.assign({ map: tex, roughness: 0.8 }, o || {})));
    m.position.set(x, y, z); m.rotation.y = ry || 0; m.receiveShadow = true; (parent || scene).add(m); return m;
  };
  LAB.solid = function (x0, z0, x1, z1, tag) { LAB.boxes.push({ x0: Math.min(x0, x1), z0: Math.min(z0, z1), x1: Math.max(x0, x1), z1: Math.max(z0, z1), tag: tag }); };

  // ---------------- sound (tiny Web Audio synth) ----------------
  var AC = null, master = null;
  function ac() { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); master = AC.createGain(); master.gain.value = 0.5; master.connect(AC.destination); } catch (e) { AC = null; } } return AC; }
  function noise(d) { var a = ac(), b = a.createBuffer(1, Math.max(1, a.sampleRate * d), a.sampleRate), ch = b.getChannelData(0); for (var i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1; var s = a.createBufferSource(); s.buffer = b; return s; }
  function env(g, t0, a, peak, d) { g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(peak, t0 + a); g.gain.exponentialRampToValueAtTime(0.0001, t0 + a + d); }
  LAB.sfx = function (name, vol) {
    var a = ac(); if (!a || LAB.muted) return; var t = a.currentTime, v = vol || 1, g = a.createGain(); g.connect(master);
    var tone = function (f, d, type, pk, delay) { var o = a.createOscillator(), gg = a.createGain(); o.type = type || 'sine'; o.frequency.value = f; o.connect(gg); gg.connect(master); env(gg, t + (delay || 0), 0.005, (pk || 0.2) * v, d); o.start(t + (delay || 0)); o.stop(t + (delay || 0) + d + 0.05); return o; };
    if (name === 'click') tone(1400, 0.05, 'square', 0.04);
    else if (name === 'clink') { tone(2600, 0.25, 'sine', 0.08); tone(3900, 0.18, 'sine', 0.04, 0.01); }
    else if (name === 'pop') tone(660, 0.12, 'triangle', 0.15);
    else if (name === 'good') { tone(784, 0.18, 'sine', 0.15); tone(1046, 0.25, 'sine', 0.15, 0.1); tone(1318, 0.3, 'sine', 0.12, 0.2); }
    else if (name === 'bad') { tone(220, 0.25, 'sawtooth', 0.08); tone(180, 0.3, 'sawtooth', 0.08, 0.12); }
    else if (name === 'step') { var n0 = noise(0.06), f0 = a.createBiquadFilter(); f0.type = 'lowpass'; f0.frequency.value = 500; n0.connect(f0); f0.connect(g); env(g, t, 0.004, 0.05 * v, 0.06); n0.start(t); }
    else if (name === 'pour' || name === 'hiss' || name === 'spray' || name === 'water') {
      var d = name === 'pour' ? 0.7 : name === 'water' ? 1.2 : 0.5, n = noise(d), f = a.createBiquadFilter(); f.type = name === 'hiss' || name === 'spray' ? 'highpass' : 'bandpass'; f.frequency.value = name === 'hiss' ? 4000 : name === 'spray' ? 1800 : 900; f.Q.value = 0.7;
      n.connect(f); f.connect(g); env(g, t, 0.05, (name === 'spray' ? 0.25 : 0.12) * v, d); n.start(t);
    } else if (name === 'whoomp') { var n2 = noise(0.6), f2 = a.createBiquadFilter(); f2.type = 'lowpass'; f2.frequency.setValueAtTime(200, t); f2.frequency.exponentialRampToValueAtTime(1200, t + 0.15); n2.connect(f2); f2.connect(g); env(g, t, 0.02, 0.3 * v, 0.5); n2.start(t); }
    else if (name === 'alarm') { for (var i = 0; i < 4; i++) tone(i % 2 ? 660 : 880, 0.18, 'square', 0.06, i * 0.2); }
    else if (name === 'fizz') { for (var k = 0; k < 14; k++) tone(2000 + Math.random() * 3000, 0.03, 'sine', 0.03, Math.random() * 0.9); }
    else if (name === 'drip') tone(1200 + Math.random() * 300, 0.06, 'sine', 0.08);
  };
  // looping sounds (burner roar, gas hiss)
  LAB.loop = function (name) {
    var a = ac(); if (!a) return { set: function () {}, stop: function () {} };
    var n = noise(2); n.loop = true; var f = a.createBiquadFilter(), g = a.createGain(); g.gain.value = 0;
    f.type = name === 'roar' ? 'lowpass' : 'highpass'; f.frequency.value = name === 'roar' ? 380 : 5000; n.connect(f); f.connect(g); g.connect(master); n.start();
    return { set: function (v) { g.gain.setTargetAtTime(LAB.muted ? 0 : v, a.currentTime, 0.1); }, stop: function () { try { n.stop(); } catch (e) {} } };
  };

  // ---------------- HUD ----------------
  var hud = { prompt: $('#prompt'), toasts: $('#toasts'), tip: $('#tip') };
  LAB.toast = function (html, kind, ms) {
    var d = document.createElement('div'); d.className = 'toast ' + (kind || '');
    d.innerHTML = (kind === 'sup' || kind === 'warn' ? '<b class="who">Lab supervisor</b>' : '') + html;
    hud.toasts.appendChild(d); requestAnimationFrame(function () { d.classList.add('in'); });
    setTimeout(function () { d.classList.remove('in'); setTimeout(function () { d.remove(); }, 400); }, ms || (kind === 'warn' ? 6500 : 4500));
    while (hud.toasts.children.length > 4) hud.toasts.firstChild.remove();
  };
  LAB.safetyHit = function (key, pts, html) {
    if (S.free) { LAB.toast(html + ' <span class="pen">free play: no penalty</span>', 'warn', 5000); return; }
    if (S.warned[key]) { LAB.toast(html, 'warn', 4000); return; }
    S.warned[key] = 1; S.safety = Math.max(0, S.safety - pts); LAB.sfx('bad'); LAB.toast(html + ' <span class="pen">−' + pts + ' safety</span>', 'warn'); LAB.updateHud();
  };
  LAB.note = function (station, html) { S.notes.push({ s: station, h: html, t: Date.now() }); LAB.save(); LAB.renderNotebook(); };
  LAB.complete = function (id, html) {
    if (!S.done[id]) { S.done[id] = Date.now(); LAB.save(); LAB.toast('<b>Mission complete</b> ' + html, 'win', 6000); LAB.sfx('good'); }
    LAB.updateHud(); LAB.renderMissions();
    var core = LAB.MISSIONS.filter(function (m) { return !m[3]; }), all = core.every(function (m) { return S.done[m[0]]; });
    if (all && !S.done.cert) { S.done.cert = Date.now(); LAB.save(); setTimeout(function () { LAB.sfx('good'); LAB.toast('<b>🎓 All ' + core.length + ' main lab missions complete!</b> You’ve earned your Bondline lab certificate, with a safety score of ' + S.safety + '. It’s in your notebook.', 'win', 10000); LAB.note('Certificate', '<b>Bondline virtual lab certificate</b>: PPE, titration, flame tests, organic and inorganic analysis, spectroscopy, rates of reaction, voltaic cells, electrolysis, safety inspection and emergency drills all completed. Safety score ' + S.safety + '/100.'); }, 2500); }
  };
  LAB.MISSIONS = [
    ['ppe', 'Put on your lab coat, goggles and gloves', 'PPE rack by the door'],
    ['titration', 'Find the concentration of the hydrochloric acid', 'Titration bench'],
    ['flame', 'Identify both unknown metal ions with flame tests', 'Flame test bench'],
    ['organic', 'Identify the four unknown organic liquids', 'Test-tube bench (west wall)'],
    ['spectra', 'Identify an unknown from its IR, mass and NMR spectra', 'Spectroscopy bench (north-east)'],
    ['inspect', 'Safety inspection: find all 8 hazards', 'Clipboard by the door'],
    ['drills', 'Pass both emergency drills', 'Clipboard by the door'],
    ['qual', 'Identify the cation and anion in four unknown salts', 'Inorganic analysis bench (south-west island)'],
    ['rates', 'Show how acid concentration changes the rate of reaction', 'Rates bench (south-east island)'],
    ['cells', 'Measure the e.m.f. of three different voltaic cells', 'Electrochemistry bench (south-east island)'],
    ['electrolysis', 'Work out the electrolysis products of three solutions', 'Electrochemistry bench (south-east island)'],
    ['synth', 'Make pure aspirin with at least a 50% yield', 'Fume cupboard (north-west)'],
    ['chrom', 'Identify the food colourings in two sweets', 'Chromatography bench (west wall)'],
    ['color', 'Find an unknown concentration with a colorimeter', 'Colorimeter (west wall)'],
    ['distil', 'Distil an ethanol-rich fraction from ethanol and water', 'Distillation (east wall)'],
  ];
  LAB.renderMissions = function () {
    var el = $('#missions'); if (!el) return;
    var n = 0; el.innerHTML = LAB.MISSIONS.map(function (m) { var d = !!S.done[m[0]]; if (d) n++; return (m[3] && !LAB.MISSIONS[LAB.MISSIONS.indexOf(m) - 1][3] ? '<li class="mh">Case files (solve them any way you like)' + (LAB.pro && !LAB.pro.open() ? ' <i class="pt">Pro</i>' : '') + '</li>' : '') + '<li class="' + (d ? 'done' : '') + '"><b>' + m[1] + '</b><span>' + m[2] + '</span></li>'; }).join('');
    $('#mcount').textContent = n + '/' + LAB.MISSIONS.length;
  };
  LAB.renderNotebook = function () {
    var el = $('#nbody'); if (!el) return;
    el.innerHTML = S.notes.length ? S.notes.slice().reverse().map(function (n) { return '<div class="nb"><i>' + n.s + ' · ' + new Date(n.t).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + '</i>' + n.h + '</div>'; }).join('') : '<p class="mut">Results you record at each bench will appear here.</p>';
  };
  LAB.updateHud = function () {
    ['coat', 'goggles', 'gloves'].forEach(function (k) { var e = $('#ppe-' + k); if (e) e.classList.toggle('on', !!S.ppe[k]); });
    $('#safety').textContent = S.safety; $('#safety').parentNode.className = 'score ' + (S.safety >= 90 ? 'ok' : S.safety >= 70 ? 'mid' : 'low');
    $('#goggles').classList.toggle('on', !!S.ppe.goggles);
  };

  // ---------------- player + controls ----------------
  var P = LAB.player = { pos: new T.Vector3(0, 0, 4.9), yaw: 0, pitch: -0.05, vel: new T.Vector3(), eye: 1.62, r: 0.28, bob: 0, locked: false };
  var keys = {};
  var mode = 'intro'; // intro | walk | station | overlay
  LAB.mode = function () { return mode; };
  function setMode(m) { mode = m; document.body.dataset.mode = m; }
  addEventListener('keydown', function (e) {
    if (e.target.closest && e.target.closest('input,textarea,select')) return;
    keys[e.code] = true;
    if (e.code === 'KeyE' || e.code === 'Enter') { if (mode === 'walk') use(); }
    if (e.code === 'Tab') { e.preventDefault(); toggleBook(); }
    if (e.code === 'KeyM') { LAB.muted = !LAB.muted; LAB.toast(LAB.muted ? 'Sound off' : 'Sound on'); }
    if (e.code === 'Escape' && mode === 'station') LAB.exitStation();
  });
  addEventListener('keyup', function (e) { keys[e.code] = false; });
  function lock() { if (!touch && canvas.requestPointerLock) { try { var p = canvas.requestPointerLock(); if (p && p.catch) p.catch(function () {}); } catch (e) {} } }
  document.addEventListener('pointerlockchange', function () {
    P.locked = document.pointerLockElement === canvas;
    document.body.classList.toggle('locked', P.locked);
    if (!P.locked && mode === 'walk' && !touch) $('#paused').hidden = false; else $('#paused').hidden = true;
  });
  $('#paused').addEventListener('click', function () { $('#paused').hidden = true; lock(); });
  addEventListener('mousemove', function (e) {
    if (mode === 'walk' && P.locked) { P.yaw -= e.movementX * 0.0022; P.pitch = Math.max(-1.3, Math.min(1.25, P.pitch - e.movementY * 0.0022)); }
    if (mode === 'station') stationHover(e);
  });
  canvas.addEventListener('click', function (e) {
    if (mode === 'walk' && !touch) { if (!P.locked) lock(); else use(); }
    else if (mode === 'station') stationClick(e);
  });
  // touch: left joystick, drag elsewhere to look, tap to use
  var joy = { id: null, x: 0, y: 0, dx: 0, dy: 0 }, look = { id: null, x: 0, y: 0, moved: 0 };
  if (touch) {
    document.body.classList.add('touch');
    var jz = $('#joy'), knob = $('#joy i');
    jz.addEventListener('touchstart', function (e) { var t = e.changedTouches[0], r = jz.getBoundingClientRect(); joy.id = t.identifier; joy.x = r.left + r.width / 2; joy.y = r.top + r.height / 2; e.preventDefault(); }, { passive: false });
    canvas.addEventListener('touchstart', function (e) { if (mode === 'station') return; var t = e.changedTouches[0]; look.id = t.identifier; look.x = t.clientX; look.y = t.clientY; look.moved = 0; }, { passive: true });
    addEventListener('touchmove', function (e) {
      for (var i = 0; i < e.changedTouches.length; i++) {
        var t = e.changedTouches[i];
        if (t.identifier === joy.id) { var dx = t.clientX - joy.x, dy = t.clientY - joy.y, L = Math.min(50, Math.hypot(dx, dy)), a = Math.atan2(dy, dx); joy.dx = Math.cos(a) * L / 50; joy.dy = Math.sin(a) * L / 50; knob.style.transform = 'translate(' + Math.cos(a) * L + 'px,' + Math.sin(a) * L + 'px)'; }
        else if (t.identifier === look.id && mode === 'walk') { var mx = t.clientX - look.x, my = t.clientY - look.y; look.moved += Math.abs(mx) + Math.abs(my); P.yaw -= mx * 0.006; P.pitch = Math.max(-1.3, Math.min(1.25, P.pitch - my * 0.005)); look.x = t.clientX; look.y = t.clientY; }
      }
    }, { passive: true });
    addEventListener('touchend', function (e) {
      for (var i = 0; i < e.changedTouches.length; i++) {
        var t = e.changedTouches[i];
        if (t.identifier === joy.id) { joy.id = null; joy.dx = joy.dy = 0; knob.style.transform = ''; }
        if (t.identifier === look.id) { look.id = null; }
      }
    });
    $('#usebtn').addEventListener('click', function () { if (mode === 'walk') use(); });
  }
  LAB.areas = [[-7.75, -5.75, 7.75, 5.75]];
  function collide(p) {
    var r = P.r;
    // walkable areas (v1.50): the main lab, plus any extra rooms and doorways; stay inside the nearest one
    var A0 = LAB.areas, bx = p.x, bz = p.z, bd = Infinity;
    for (var q = 0; q < A0.length; q++) { var a = A0[q], cx = Math.max(a[0], Math.min(a[2], p.x)), cz = Math.max(a[1], Math.min(a[3], p.z)), dd = (cx - p.x) * (cx - p.x) + (cz - p.z) * (cz - p.z); if (dd < bd) { bd = dd; bx = cx; bz = cz; } }
    p.x = bx; p.z = bz;
    for (var i = 0; i < LAB.boxes.length; i++) {
      var b = LAB.boxes[i]; if (p.x > b.x0 - r && p.x < b.x1 + r && p.z > b.z0 - r && p.z < b.z1 + r) {
        var dl = p.x - (b.x0 - r), dr = (b.x1 + r) - p.x, dn = p.z - (b.z0 - r), ds = (b.z1 + r) - p.z, m = Math.min(dl, dr, dn, ds);
        if (m === dl) p.x = b.x0 - r; else if (m === dr) p.x = b.x1 + r; else if (m === dn) p.z = b.z0 - r; else p.z = b.z1 + r;
      }
    }
  }
  var stepT = 0;
  function walk(dt) {
    var f = 0, s = 0;
    if (keys.KeyW || keys.ArrowUp) f += 1; if (keys.KeyS || keys.ArrowDown) f -= 1;
    if (keys.KeyD || keys.ArrowRight) s += 1; if (keys.KeyA || keys.ArrowLeft) s -= 1;
    if (keys.KeyQ) P.yaw += dt * 1.8; if (keys.KeyZ) P.yaw -= dt * 1.8;
    f -= joy.dy; s += joy.dx;
    var run = keys.ShiftLeft || keys.ShiftRight ? 1.6 : 1, sp = 2.1 * run, L = Math.hypot(f, s); if (L > 1) { f /= L; s /= L; }
    var fx = -Math.sin(P.yaw), fz = -Math.cos(P.yaw), rx = Math.cos(P.yaw), rz = -Math.sin(P.yaw);
    var tx = (fx * f + rx * s) * sp, tz = (fz * f + rz * s) * sp, k = 1 - Math.exp(-dt * 10);
    P.vel.x += (tx - P.vel.x) * k; P.vel.z += (tz - P.vel.z) * k;
    var mvx = P.vel.x * dt, mvz = P.vel.z * dt, n = Math.max(1, Math.ceil(Math.hypot(mvx, mvz) / 0.08)); for (var si = 0; si < n; si++) { P.pos.x += mvx / n; P.pos.z += mvz / n; collide(P.pos); }
    var v = Math.hypot(P.vel.x, P.vel.z); P.bob += v * dt * 5.2;
    if (v > 0.6) { stepT += dt * v; if (stepT > 1.15) { stepT = 0; LAB.sfx('step', 0.6); } }
    cam.position.set(P.pos.x, P.eye + Math.sin(P.bob) * 0.018 * Math.min(1, v), P.pos.z);
    cam.rotation.set(P.pitch, P.yaw, 0);
  }

  // ---------------- interaction ----------------
  var ray = new T.Raycaster(), hover = null, center = new T.Vector2(0, 0);
  LAB.interact = function (obj, def) { // def: {label, verb, use(), ok(): bool, dist}
    def.obj = obj; def.meshes = [];
    obj.traverse(function (m) { if (m.isMesh) { m.userData.item = def; def.meshes.push(m); } });
    LAB.items.push(def); return def;
  };
  function glow(item, on) {
    if (!item) return; item.meshes.forEach(function (m) {
      if (!m.material || !m.material.emissive) return;
      if (!m.userData.ownMat) { m.material = m.material.clone(); m.userData.ownMat = true; m.userData.em0 = m.material.emissive.getHex(); }
      m.material.emissive.setHex(on ? 0x3a4f78 : m.userData.em0);
    });
  }
  function pickItem() {
    ray.setFromCamera(center, cam); ray.far = 2.6;
    var meshes = []; LAB.items.forEach(function (it) { if (!it.hidden && (!it.ok || it.ok() !== null)) meshes = meshes.concat(it.meshes); });
    var hits = ray.intersectObjects(meshes, false);
    // walls and furniture block the view
    var block = ray.intersectObjects(LAB.blockers || [], false)[0];
    var h = hits.filter(function (x) { return x.object.userData.item.top; })[0] || hits[0]; if (h && block && block.distance < h.distance - 0.05) h = null;
    return h ? h.object.userData.item : null;
  }
  function use() {
    if (!hover) return;
    var why = hover.ok ? hover.ok() : true;
    if (why !== true) { if (why) LAB.toast(why, 'sup'); LAB.sfx('bad', 0.5); return; }
    LAB.sfx('click'); hover.use();
  }
  function showPrompt(it) {
    var el = hud.prompt;
    if (!it) { el.hidden = true; $('#usebtn').hidden = true; return; }
    el.hidden = false; el.innerHTML = (touch ? '' : '<kbd>E</kbd> ') + (typeof it.verb === 'function' ? it.verb() : (it.verb || 'Use')) + ' <b>' + (typeof it.label === 'function' ? it.label() : it.label) + '</b>';
    if (touch) { $('#usebtn').hidden = false; $('#usebtn').textContent = typeof it.verb === 'function' ? it.verb() : (it.verb || 'Use'); }
  }

  // ---------------- stations (close-up mode) ----------------
  var cur = null, tw = null, saved = null, panel = $('#panel'), shover = null;
  LAB.station = function (def) { LAB.stations[def.id] = def; def.clicks = def.clicks || []; return def; };
  LAB.clickable = function (st, obj, def) { def.obj = obj; def.meshes = []; obj.traverse(function (m) { if (m.isMesh) { m.userData.click = def; def.meshes.push(m); } }); st.clicks.push(def); return def; };
  LAB.enterStation = function (id) {
    var st = LAB.stations[id]; if (!st) return;
    if (st.ppe) { var miss = st.ppe.filter(function (k) { return !S.ppe[k]; }); if (miss.length) { LAB.safetyHit('ppe-' + id, 5, 'Stop! You need ' + miss.map(function (k) { return { coat: 'a lab coat', goggles: 'safety goggles', gloves: 'gloves' }[k]; }).join(' and ') + ' before handling chemicals here. The PPE rack is by the door.'); return; } }
    cur = st; saved = { pos: cam.position.clone(), q: cam.quaternion.clone() };
    if (document.pointerLockElement) document.exitPointerLock();
    setMode('station'); showPrompt(null);
    var vw = innerWidth < 760 && st.mview ? st.mview : st.view, eye = new T.Vector3().fromArray(vw.pos), at = new T.Vector3().fromArray(vw.at), q1 = new T.Quaternion().setFromRotationMatrix(new T.Matrix4().lookAt(eye, at, new T.Vector3(0, 1, 0)));
    tw = { t: 0, d: 0.7, p0: cam.position.clone(), q0: cam.quaternion.clone(), p1: eye, q1: q1 };
    panel.innerHTML = '<div class="ph"><b>' + st.name + '</b><button class="x" aria-label="Leave the bench">Leave bench <kbd>Esc</kbd></button></div><div class="pb"></div>';
    panel.querySelector('.x').addEventListener('click', LAB.exitStation);
    panel.hidden = false; st.build(panel.querySelector('.pb'));
    if (st.enter) st.enter();
  };
  LAB.exitStation = function () {
    if (!cur) return; var st = cur; if (st.leave) st.leave();
    tw = { t: 0, d: 0.6, p0: cam.position.clone(), q0: cam.quaternion.clone(), p1: saved.pos, q1: saved.q, back: true };
    panel.hidden = true; cur = null; $('#ctip').hidden = true;
  };
  LAB.current = function () { return cur; };
  // an invisible box over a bench: look at it and press E to start that station
  LAB.benchZone = function (id, x, y, z, w, h, d, label) {
    var m = new T.Mesh(new T.BoxGeometry(w, h, d), new T.MeshBasicMaterial({ visible: false }));
    m.position.set(x, y, z); scene.add(m);
    return LAB.interact(m, { label: label, verb: 'Work at', use: function () { LAB.enterStation(id); } });
  };
  var mouse = new T.Vector2();
  function stationPick(e) {
    var r = canvas.getBoundingClientRect(); mouse.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
    ray.setFromCamera(mouse, cam); ray.far = 10;
    var meshes = []; cur.clicks.forEach(function (c) { if (!c.hidden && (!c.on || c.on())) meshes = meshes.concat(c.meshes); });
    var h = ray.intersectObjects(meshes, false)[0]; return h ? h.object.userData.click : null;
  }
  function stationHover(e) {
    if (!cur || tw) return; var c = stationPick(e), tip = $('#ctip');
    if (shover !== c) { if (shover) glow(shover, false); if (c) glow(c, true); shover = c; }
    canvas.style.cursor = c ? 'pointer' : 'default';
    if (c) { tip.hidden = false; tip.textContent = typeof c.label === 'function' ? c.label() : c.label; tip.style.left = e.clientX + 14 + 'px'; tip.style.top = e.clientY + 12 + 'px'; } else tip.hidden = true;
  }
  function stationClick(e) { if (!cur || tw) return; var c = stationPick(e); if (c) { LAB.sfx('click'); c.use(); } }

  // ---------------- notebook + overlays ----------------
  function toggleBook(force) {
    var b = $('#book'), open = force != null ? force : b.hidden;
    b.hidden = !open; if (open) { LAB.renderMissions(); LAB.renderNotebook(); if (document.pointerLockElement) document.exitPointerLock(); }
  }
  LAB.toggleBook = toggleBook;
  var _tb = toggleBook; toggleBook = function (f) { _tb(f); if (!$('#book').hidden) renderJump(); }; LAB.toggleBook = toggleBook;
  $('#bookbtn').addEventListener('click', function () { toggleBook(); });
  $('#book .close').addEventListener('click', function () { toggleBook(false); if (mode === 'walk') lock(); });

  // ---------------- minimap ----------------
  var mm = $('#minimap'), mx = mm.getContext('2d');
  LAB.mapMarks = [];
  function drawMap() {
    var w = mm.width = mm.clientWidth * 2, h = mm.height = mm.clientHeight * 2, s = w / 16.6, ox = w / 2, oz = h / 2, far = P.pos.z > 6.06; if (far) { ox += 4.5 * s; oz -= 12.15 * s; }
    mx.clearRect(0, 0, w, h); mx.fillStyle = 'rgba(11,16,32,.94)'; mx.fillRect(0, 0, w, h);
    mx.strokeStyle = '#6f7fa8'; mx.lineWidth = 2; mx.strokeRect(ox - 8 * s, oz - 6 * s, 16 * s, 12 * s); if (LAB.wing) mx.strokeRect(ox - 8 * s, oz + 6 * s, 7 * s, 12.2 * s);
    mx.fillStyle = '#3a4670'; LAB.boxes.forEach(function (b) { mx.fillRect(ox + b.x0 * s, oz + b.z0 * s, (b.x1 - b.x0) * s, (b.z1 - b.z0) * s); });
    LAB.mapMarks.forEach(function (m) { mx.fillStyle = m.c; mx.beginPath(); mx.arc(ox + m.x * s, oz + m.z * s, 5, 0, 6.3); mx.fill(); });
    var px = ox + P.pos.x * s, pz = oz + P.pos.z * s; mx.save(); mx.translate(px, pz); mx.rotate(-P.yaw);
    mx.fillStyle = '#ff9e8f'; mx.beginPath(); mx.moveTo(0, -11); mx.lineTo(7, 8); mx.lineTo(0, 4); mx.lineTo(-7, 8); mx.closePath(); mx.fill(); mx.restore();
  }

  // ---------------- main loop ----------------
  function resize() { var w = innerWidth, h = innerHeight; R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
  addEventListener('resize', resize);
  var last = performance.now(), mapT = 0, frames = 0, fpsT = 0;
  LAB.tick = function (fn) { LAB.tickers.push(fn); };
  function loop(now) {
    var raw = (now - last) / 1000, dt = Math.min(LAB.maxDt, raw); last = now; LAB.dt = dt; LAB.time += dt;
    if (tw) {
      tw.t += dt; var k = Math.min(1, tw.t / tw.d), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      cam.position.lerpVectors(tw.p0, tw.p1, e); cam.quaternion.copy(tw.q0).slerp(tw.q1, e);
      if (k >= 1) { var back = tw.back; tw = null; if (back) { setMode('walk'); cam.rotation.set(P.pitch, P.yaw, 0); if (!touch) lock(); } }
    } else if (mode === 'walk' && $('#book').hidden) walk(dt);
    if (mode === 'walk' && !tw) { var it = pickItem(); if (it !== hover) { glow(hover, false); glow(it, true); hover = it; } showPrompt(hover); }
    for (var i = 0; i < LAB.tickers.length; i++) LAB.tickers[i](dt, LAB.time);
    if (cur && cur.update) cur.update(dt);
    mapT += dt; if (mapT > 0.1) { mapT = 0; drawMap(); }
    R.render(scene, cam);
    frames++; fpsT += raw; if (fpsT > 2) { LAB.fps = frames / fpsT; frames = 0; fpsT = 0; if (LAB.fps < 24 && R.getPixelRatio() > 1) { R.setPixelRatio(Math.max(1, R.getPixelRatio() - 0.25)); resize(); } }
    requestAnimationFrame(loop);
  }
  LAB.start = function () {
    resize(); cam.position.set(P.pos.x, P.eye, P.pos.z); cam.rotation.set(P.pitch, P.yaw, 0);
    LAB.updateHud(); LAB.renderMissions(); LAB.renderNotebook();
    requestAnimationFrame(loop);
  };
  // v42: free play, quick travel between benches and a printable lab report
  var NAMES = { titration: 'Titration', flame: 'Flame tests', tests: 'Organic tests', spectra: 'Spectroscopy', qual: 'Inorganic analysis', rates: 'Rates', cells: 'Electrochemistry', synth: 'Make aspirin', chrom: 'Food dyes (paper)', color: 'Colorimetry', distil: 'Distillation' };
  function renderJump() { var el = $('#jump'); if (!el) return; var by = {}; Object.keys(LAB.stations).forEach(function (k) { var gr = LAB.stations[k].group || 'Main lab'; (by[gr] = by[gr] || []).push(k); });
    el.innerHTML = Object.keys(by).sort(function (a, b) { return (b === 'Make and mix') - (a === 'Make and mix'); }).map(function (gr) { return '<p class="jg">' + gr + (LAB.pro && LAB.stations[by[gr][0]].wing && !LAB.pro.open() ? ' <i class="pt">Pro</i>' : '') + '</p>' + by[gr].map(function (k) { return '<button type="button" data-jump="' + k + '">' + (NAMES[k] || LAB.stations[k].name) + '</button>'; }).join(''); }).join(''); }
  LAB.renderJump = renderJump;
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-jump]'); if (!b) return;
    toggleBook(false); $('#paused').hidden = true; if (cur) LAB.exitStation(); var id = b.dataset.jump; setTimeout(function () { LAB.enterStation(id); }, cur ? 700 : 50);
  });
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function report() {
    var name = ($('#repName').value || '').trim(); try { localStorage.setItem('bondline.labName', name); } catch (e) {}
    var w = window.open('', '_blank'); if (!w) { LAB.toast('Allow pop-ups to open the report.', 'sup'); return; }
    var done = LAB.MISSIONS.filter(function (m) { return S.done[m[0]]; }), d = new Date();
    var byS = {}; S.notes.forEach(function (n) { (byS[n.s] = byS[n.s] || []).push(n); });
    // Notes are Bondline's own text with simple <b> tags; anything else is escaped.
    var safe = function (h) { return esc(String(h).replace(/<\/?b>/g, '\u0001')).replace(/\u0001/g, function () { safe.o = !safe.o; return safe.o ? '<b>' : '</b>'; }); };
    var html = '<!doctype html><html><head><meta charset="utf-8"><title>Bondline lab report' + (name ? ' · ' + esc(name) : '') + '</title><style>body{font:15px/1.55 "Bricolage Grotesque",system-ui,sans-serif;color:#121a24;max-width:780px;margin:32px auto;padding:0 20px}h1{font-size:30px;margin:0}h2{font-size:18px;border-bottom:2px solid #1f5fd1;padding-bottom:4px;margin-top:28px}.m{color:#5a6878}table{border-collapse:collapse;width:100%}td,th{border-bottom:1px solid #d8dfe8;padding:6px 8px;text-align:left;vertical-align:top}.cert{border:3px double #1f5fd1;border-radius:14px;padding:22px;text-align:center;margin:24px 0}.cert b{font-size:22px}@media print{button{display:none}}</style></head><body>' +
      '<button id="pr" style="float:right;font:inherit;padding:8px 14px;border-radius:10px;border:1px solid #1f5fd1;background:#1f5fd1;color:#fff">Print or save as PDF</button>' +
      '<h1>Lab report</h1><p class="m">' + (name ? esc(name) + ' · ' : '') + d.toLocaleDateString([], { day: 'numeric', month: 'long', year: 'numeric' }) + ' · Bondline virtual chemistry lab' + (S.free ? ' · free play' : ' · safety score ' + S.safety + '/100') + '</p>' +
      (done.length === LAB.MISSIONS.length ? '<div class="cert"><b>Certificate of completion</b><p>' + (name ? esc(name) + ' has' : 'This student has') + ' completed all ' + LAB.MISSIONS.length + ' practical missions in the Bondline virtual chemistry lab' + (S.free ? '' : ', with a safety score of ' + S.safety + '/100') + '.</p></div>' : '') +
      '<h2>Missions</h2><table>' + LAB.MISSIONS.map(function (m) { return '<tr><td>' + (S.done[m[0]] ? '✓' : '·') + '</td><td>' + esc(m[1]) + '</td><td class="m">' + (S.done[m[0]] ? new Date(S.done[m[0]]).toLocaleDateString() : 'not yet') + '</td></tr>'; }).join('') + '</table>' +
      Object.keys(byS).map(function (k) { return '<h2>' + esc(k) + '</h2>' + byS[k].map(function (n) { safe.o = false; return '<p><span class="m">' + new Date(n.t).toLocaleString([], { hour: '2-digit', minute: '2-digit', day: 'numeric', month: 'short' }) + '</span><br>' + safe(n.h) + '</p>'; }).join(''); }).join('') +
      (S.notes.length ? '' : '<p class="m">No results recorded yet. Results you record at each bench appear here.</p>') +
      '<h2>Evaluation</h2><p class="m">Write about sources of error and how you would improve each experiment:</p><div style="height:160px;border:1px dashed #c4cbd4;border-radius:10px"></div></body></html>';
    w.document.open(); w.document.write(html); w.document.close();
    var pb = w.document.getElementById('pr'); if (pb) pb.addEventListener('click', function () { w.print(); });
  }
  var rb = $('#repBtn'); if (rb) { rb.addEventListener('click', report); try { $('#repName').value = localStorage.getItem('bondline.labName') || ''; } catch (e) {} }
  $('#intro .free').addEventListener('click', function () {
    S.free = true; S.ppe = { coat: true, goggles: true, gloves: true }; LAB.updateHud();
    $('#intro .go:not(.free)').click();
    LAB.toast('<b>Free play.</b> PPE is on and mistakes cost nothing. Press <kbd>Tab</kbd> to jump straight to any bench.', 'sup', 8000);
  });
  $('#intro .go:not(.free)').addEventListener('click', function () {
    ac(); if (AC && AC.state === 'suspended') AC.resume();
    $('#intro').hidden = true; setMode('walk'); lock();
    LAB.toast('Welcome to the lab. Start at the <b>PPE rack</b> by the door: coat, goggles and gloves. Press <kbd>Tab</kbd> for your missions and notebook.', 'sup', 9000);
  });
  setMode('intro');
})();
