/* Bondline virtual lab: safety. Hazard inspection (find 8 hazards), emergency drills (eye splash, solvent fire),
   carrying extinguishers, hand washing, and the rule about not leaving a flame unattended. */
(function () {
  'use strict';
  var LAB = window.LAB; if (!LAB || !LAB.R) return;
  var T = LAB.T, PR = LAB.props, S = LAB.state, H = LAB.BENCH_H, scene = LAB.scene, cam = LAB.cam, refs = LAB.refs;
  scene.add(cam);

  // ---------- hand washing at every sink ----------
  [[-1.65, 0.1], [4.95, 0.1], [-7.6, 1.15], [-1.9, -5.68], [0.6, -5.68]].forEach(function (p) {
    var z = new T.Mesh(new T.BoxGeometry(0.5, 0.35, 0.45), new T.MeshBasicMaterial({ visible: false })); z.position.set(p[0], H + 0.15, p[1]); scene.add(z);
    LAB.interact(z, { label: 'hands at the sink', verb: 'Wash', use: function () {
      if (S.ppe.gloves) { LAB.toast('Take your gloves off first (PPE rack), then wash your hands.', 'sup'); return; }
      S.washed = true; LAB.sfx('water'); LAB.toast('Hands washed with soap for 20 seconds. Always do this before you leave the lab.');
    } });
  });

  // ---------- carrying things (extinguishers) ----------
  var held = null, holdG = new T.Group(); holdG.position.set(0.3, -0.36, -0.62); cam.add(holdG);
  var spray = PR.particles(160, 0xffffff, 0.04); scene.add(spray);
  function carry(kind) {
    if (held) { drop(); if (held === kind) return; }
    var src = kind === 'co2' ? refs.extCO2 : refs.extWater; src.visible = false;
    var m = src.clone(); m.visible = true; m.position.set(0.02, -0.5, 0.05); m.rotation.set(-0.55, -0.9, 0.1); m.scale.setScalar(0.62);
    m.traverse(function (o) { o.castShadow = false; }); holdG.add(m); held = kind;
    LAB.toast('You picked up the <b>' + (kind === 'co2' ? 'CO₂' : 'water') + ' extinguisher</b>. Aim at the base of the fire and hold <kbd>E</kbd> (or Use) to spray. Press <kbd>E</kbd> on its bracket to put it back.');
    LAB.updateCarry();
  }
  function drop() { if (!held) return; (held === 'co2' ? refs.extCO2 : refs.extWater).visible = true; holdG.clear ? holdG.clear() : holdG.children.slice().forEach(function (c) { holdG.remove(c); }); held = null; LAB.updateCarry(); }
  LAB.updateCarry = function () { document.body.classList.toggle('carrying', !!held); };
  LAB.held = function () { return held; };
  ['co2', 'water'].forEach(function (k) {
    var src = k === 'co2' ? refs.extCO2 : refs.extWater;
    var spot = new T.Mesh(new T.BoxGeometry(0.3, 1.2, 0.3), new T.MeshBasicMaterial({ visible: false })); spot.position.set(src.position.x, 0.8, src.position.z - 0.05); scene.add(spot);
    LAB.interact(spot, { label: function () { return held === k ? 'the extinguisher back' : (k === 'co2' ? 'CO₂ extinguisher' : 'water extinguisher'); }, verb: function () { return held === k ? 'Put' : 'Pick up'; }, use: function () { if (held === k) drop(); else carry(k); } });
  });
  LAB.interact(refs.blanket, { label: 'fire blanket', verb: 'Read', use: function () { LAB.toast('Fire blanket: pull both tapes sharply. Use it to smother a small fire, or wrap someone whose clothes are on fire (stop, drop and roll).', 'sup', 7000); } });
  LAB.interact(refs.shower, { label: 'safety shower', verb: 'Read', use: function () { LAB.toast('Safety shower: for big chemical spills on your body or clothes on fire. Pull the handle, remove contaminated clothing, rinse for 15 minutes.', 'sup', 7000); } });
  LAB.interact(refs.gasStop, { label: 'emergency gas shut-off', verb: 'Read', use: function () { LAB.toast('Emergency stop: cuts the gas to every bench at once. Use it in a fire or if you smell gas.', 'sup'); } });

  // ---------- hazard inspection ----------
  var insp = { on: false, found: {}, t0: 0, list: [] };
  var hz = new T.Group(); scene.add(hz); hz.visible = false;
  function hazard(id, obj, title, why) { hz.add(obj); var it = LAB.interact(obj, { label: 'hazard: ' + title, verb: 'Report', hidden: true, use: function () { found(id, obj, title, why); } }); insp.list.push({ id: id, obj: obj, it: it, title: title }); return obj; }
  // 1 spill
  var spill = new T.Mesh(new T.CircleGeometry(0.42, 40), new T.MeshPhysicalMaterial({ color: 0xa8c8e8, roughness: 0.02, metalness: 0, transparent: true, opacity: 0.55, clearcoat: 1 }));
  spill.rotation.x = -Math.PI / 2; spill.scale.set(1.3, 0.8, 1); spill.position.set(2.6, 0.004, 1.5); hazard('spill', spill, 'liquid spilled on the floor', 'Someone could slip, and it might be corrosive. Tell the supervisor, put out a warning sign and use the spill kit.');
  // 2 food and drink
  var food = new T.Group(); food.position.set(-5.0, H, 0.35);
  var cup = PR.lathe([[0, 0], [0.035, 0], [0.042, 0.11], [0.044, 0.11], [0.0, 0.11]], LAB.mat(0xffffff, { roughness: 0.6 }), 24); food.add(cup);
  var lid = LAB.mesh(new T.CylinderGeometry(0.045, 0.045, 0.012, 24), LAB.mat(0x6b3a12), 0, 0.116, 0, food);
  var sw = LAB.box(0.12, 0.035, 0.09, LAB.mat(0xe8c48a, { roughness: 0.9 }), 0.13, 0.018, 0.02, food); sw.rotation.y = 0.4;
  hazard('food', food, 'food and drink on a bench', 'Never eat or drink in a lab. Chemicals get onto food and into you.');
  // 3 bag blocking the safety shower
  var bag = new T.Group(); bag.position.set(2.6, 0, 5.2);
  LAB.box(0.42, 0.42, 0.22, LAB.mat(0x2b4a8a, { roughness: 0.9 }), 0, 0.21, 0, bag); LAB.mesh(new T.TorusGeometry(0.12, 0.02, 6, 16, Math.PI), LAB.mat(0x1d2f57), 0, 0.42, 0, bag);
  hazard('bag', bag, 'bag blocking the safety shower', 'Keep walkways, exits and emergency equipment clear. In an emergency every second counts.');
  // 4 unlabelled beaker
  var ub = PR.beaker(0.035, 0.08, 0xe8f2ff, 0.5); ub.position.set(-7.55, H, -3.6);
  hazard('label', ub, 'unlabelled beaker', 'Every container must be labelled with what it is (and any hazard). An unknown clear liquid could be water… or acid.');
  // 5 unattended flame next to ethanol
  var bun = PR.bunsen(); bun.position.set(0.95, H, -5.6); bun.userData.flame.visible = true; bun.userData.light.intensity = 0.5;
  var eth = PR.bottle('Ethanol', 'HIGHLY FLAMMABLE', { color: 0xf3f8ff, hz: true }); eth.position.set(1.12, 0, 0.02); bun.add(eth);
  hazard('flame', bun, 'unattended Bunsen next to ethanol', 'Never leave a flame unattended, and keep flammable liquids well away from flames.');
  // 6 gas tap on
  var hiss = null;
  var gasZone = new T.Mesh(new T.BoxGeometry(0.18, 0.15, 0.18), new T.MeshBasicMaterial({ visible: false })); gasZone.position.set(-4.9, H + 0.05, 0.38);
  hazard('gas', gasZone, 'gas tap left on (hissing)', 'Turn it off at once and tell the supervisor. Gas can build up and explode. If you smell gas, open windows and don’t light anything.');
  // 7 broken glass on the floor
  var glassG = new T.Group(); glassG.position.set(5.6, 0.005, -4.4);
  for (var i = 0; i < 7; i++) { var sh = new T.Mesh(new T.TetrahedronGeometry(0.03 + Math.random() * 0.03), LAB.glassMat({ opacity: 0.45 })); sh.position.set((Math.random() - 0.5) * 0.4, 0.01, (Math.random() - 0.5) * 0.3); sh.rotation.set(Math.random() * 3, Math.random() * 3, 0); sh.scale.y = 0.3; glassG.add(sh); }
  hazard('glass', glassG, 'broken glass on the floor', 'Don’t pick it up with your hands. Sweep it into a dustpan and put it in the broken-glass box, then tell the supervisor.');
  // 8 fume cupboard sash wide open with chemicals inside
  var sashZone = new T.Mesh(new T.BoxGeometry(2.0, 0.8, 0.2), new T.MeshBasicMaterial({ visible: false })); sashZone.position.set(refs.hood.cx, H + 0.55, -5.25);
  var fumes = PR.particles(40, 0xd8e6c8, 0.05); hz.add(fumes);
  hazard('sash', sashZone, 'fume cupboard sash fully open', 'Keep the sash as low as you can (below the marked line). Fully open, fumes escape into the room.');
  insp.list.forEach(function (h) { h.it.hidden = true; });
  function found(id, obj, title, why) {
    if (insp.found[id]) return; insp.found[id] = 1; LAB.sfx('good');
    var n = Object.keys(insp.found).length;
    LAB.toast('<b>Hazard ' + n + '/8: ' + title + '.</b> ' + why, 'win', 8000);
    // fix it
    if (id === 'gas' && hiss) { hiss.stop(); hiss = null; LAB.refs.gasTaps && 0; }
    if (id === 'flame') { bun.userData.flame.visible = false; bun.userData.light.intensity = 0; }
    else if (id === 'sash') { refs.hood.sash.position.y = H + 0.55; fumes.visible = false; }
    else obj.visible = false;
    insp.list.filter(function (h) { return h.id === id; })[0].it.hidden = true;
    if (n === 8) {
      var secs = Math.round(LAB.time - insp.t0); insp.on = false;
      LAB.note('Safety', 'Safety inspection: found all 8 hazards in <b>' + secs + ' s</b>.');
      S.best.inspect = Math.min(secs, S.best.inspect || 9999); LAB.save();
      LAB.complete('inspect', 'All 8 hazards found in ' + secs + ' seconds.');
      setTimeout(function () { hz.visible = false; }, 1500);
    }
  }
  function startInspection() {
    insp.on = true; insp.found = {}; insp.t0 = LAB.time; hz.visible = true;
    insp.list.forEach(function (h) { h.obj.visible = true; h.it.hidden = false; });
    bun.userData.flame.visible = true; bun.userData.light.intensity = 0.5; refs.hood.sash.position.y = H + 1.05; fumes.visible = true;
    if (!hiss) { hiss = LAB.loop('hiss'); hiss.set(0.05); }
    LAB.shadowsDirty();
    LAB.toast('<b>Safety inspection.</b> Someone left the lab in a mess. Walk around and find <b>8 hazards</b>. Look at each one and press <kbd>E</kbd> to report it.', 'sup', 9000);
  }
  // fumes + hiss loudness by distance
  LAB.tick(function (dt, t) {
    if (!insp.on) return;
    if (!insp.found.sash && Math.random() < 0.5) fumes.userData.emit(new T.Vector3(refs.hood.cx + (Math.random() - 0.5) * 1.4, H + 0.12, -5.6), new T.Vector3(0, 0.12, 0.16), 0.05, 4);
    fumes.userData.step(dt, -0.02);
    if (hiss) { var d = Math.hypot(LAB.player.pos.x + 4.9, LAB.player.pos.z - 0.38); hiss.set(Math.max(0, 0.16 - d * 0.03)); }
    if (!insp.found.flame) { var f = bun.userData.flame; f.scale.set(1, 1 + Math.sin(t * 23) * 0.08, 1); }
  });

  // ---------- drills ----------
  var drill = null, blur = document.createElement('div'); blur.id = 'splash'; document.body.appendChild(blur);
  var fire = new T.Group(); scene.add(fire); fire.visible = false;
  var fireBeaker = PR.beaker(0.05, 0.11, 0xf3f8ff, 0.4); fire.add(fireBeaker);
  var flames = PR.particles(160, 0xff7a1a, 0.08); fire.add(flames);
  var fireLight = new T.PointLight(0xff8a2a, 0, 4); fireLight.position.y = 0.35; fire.add(fireLight);
  var fireGlow = new T.Sprite(new T.SpriteMaterial({ map: PR.dot || (PR.particles(1, 0, 0), PR.dot), color: 0xff8a1a, transparent: true, opacity: 0.85, depthWrite: false, toneMapped: false })); fireGlow.position.y = 0.28; fire.add(fireGlow);
  var fireCore = new T.Sprite(new T.SpriteMaterial({ map: PR.dot, color: 0xffe08a, transparent: true, opacity: 0.95, depthWrite: false, toneMapped: false })); fireCore.position.y = 0.2; fire.add(fireCore);
  var smoke = PR.particles(60, 0x555555, 0.09); fire.add(smoke);
  fire.position.set(0.0, H, -5.62);
  function startEye() {
    drill = { kind: 'eye', t: 0, limit: 15 }; blur.className = 'on'; LAB.sfx('bad');
    LAB.toast('<b>Drill: chemical splash in your eye!</b> Your vision is blurred. Get to the <b>eyewash station</b> (green sign, by the door) within 15 seconds.', 'warn', 9000);
  }
  function startFire() {
    drill = { kind: 'fire', t: 0, power: 1, limit: 60 }; fire.visible = true; fireLight.intensity = 1.4; LAB.sfx('whoomp'); LAB.sfx('alarm');
    LAB.toast('<b>Drill: a beaker of ethanol has caught fire</b> on the window bench! Choose the right extinguisher and put it out.', 'warn', 9000);
  }
  var eyeZone = new T.Mesh(new T.BoxGeometry(0.8, 0.6, 0.6), new T.MeshBasicMaterial({ visible: false })); eyeZone.position.set(4.3, H + 0.2, 5.6); scene.add(eyeZone);
  LAB.interact(eyeZone, { label: 'the eyewash station', verb: function () { return drill && drill.kind === 'eye' ? 'Rinse eyes at' : 'Read'; }, use: function () {
    if (!drill || drill.kind !== 'eye') { LAB.toast('Eyewash: hold your eyelids open and rinse for at least 15 minutes. Then get medical help.', 'sup'); return; }
    var t = Math.round(drill.t); drill = null; blur.className = 'rinse'; LAB.sfx('water');
    setTimeout(function () { blur.className = ''; }, 2500);
    S.drillEye = true; LAB.note('Safety', 'Eye-splash drill: reached the eyewash in <b>' + t + ' s</b>.');
    LAB.toast('<b>Well done (' + t + ' s).</b> Keep rinsing for at least 15 minutes with your eyelids held open, then tell the supervisor and get medical help. Don’t rub your eyes.', 'win', 9000);
    checkDrills();
  } });
  function checkDrills() { if (S.drillEye && S.drillFire) LAB.complete('drills', 'Both emergency drills passed.'); }
  var sprayT = 0;
  LAB.tick(function (dt) {
    spray.userData.step(dt, 0.6);
    if (!drill) return; drill.t += dt;
    if (drill.kind === 'eye') {
      blur.style.setProperty('--b', (6 + Math.sin(drill.t * 3) * 2) + 'px');
      if (drill.t > drill.limit) { drill = null; blur.className = ''; LAB.safetyHit('eyedrill', 5, 'Too slow. Learn where the eyewash is <b>before</b> you need it. Try the drill again from the clipboard.'); }
    } else if (drill.kind === 'fire') {
      var p = drill.power; fireLight.intensity = 1.4 * p * (0.8 + Math.random() * 0.4);
      for (var i = 0; i < 6 * p; i++) flames.userData.emit(new T.Vector3((Math.random() - 0.5) * 0.08, 0.12, (Math.random() - 0.5) * 0.08), new T.Vector3(0, 0.5 + p * 0.5, 0), 0.25, 0.5);
      if (Math.random() < 0.3 * p) smoke.userData.emit(new T.Vector3(0, 0.35, 0), new T.Vector3(0, 0.35, 0.05), 0.15, 3);
      flames.userData.step(dt, -0.3); smoke.userData.step(dt, -0.05);
      flames.material.size = 0.07 + 0.07 * p; flames.material.color.setHSL(0.07 + Math.random() * 0.04, 1, 0.55);
      var fk = (0.85 + Math.random() * 0.3) * Math.max(0.05, p); fireGlow.scale.set(0.5 * fk, 0.75 * fk, 1); fireCore.scale.set(0.22 * fk, 0.4 * fk, 1); fireGlow.position.y = 0.12 + 0.2 * fk; fireCore.position.y = 0.1 + 0.12 * fk;
      if (drill.t > drill.limit) { drill = null; fire.visible = false; LAB.safetyHit('firedrill', 5, 'The fire got out of control. In a real fire: raise the alarm, get out, and don’t go back. Try the drill again.'); }
    }
  });
  function trySpray() {
    if (!held) return false;
    var nozzle = new T.Vector3(); holdG.getWorldPosition(nozzle); nozzle.y += 0.25;
    var dir = new T.Vector3(); cam.getWorldDirection(dir);
    for (var i = 0; i < 8; i++) spray.userData.emit(nozzle, dir.clone().multiplyScalar(4), 0.6, 0.6);
    sprayT += LAB.dt; if (sprayT > 0.25) { sprayT = 0; LAB.sfx('spray'); }
    if (drill && drill.kind === 'fire') {
      var fp = new T.Vector3(); fire.getWorldPosition(fp); var to = fp.clone().sub(cam.position), d = to.length(); to.normalize();
      if (d < 3.2 && to.dot(dir) > 0.93) {
        if (held === 'water') { drill.power = Math.min(1.6, drill.power + LAB.dt * 0.6); if (!drill.warnedWater) { drill.warnedWater = 1; LAB.safetyHit('waterfire', 10, '<b>Never use water on a burning solvent!</b> Ethanol floats and spreads the fire, and the water flashes to steam. Use the CO₂ extinguisher.'); } }
        else { drill.power -= LAB.dt * 0.45; if (drill.power <= 0) { var t = Math.round(drill.t); drill = null; fire.visible = false; fireLight.intensity = 0; S.drillFire = true; LAB.sfx('good'); LAB.note('Safety', 'Fire drill: put out the ethanol fire with CO₂ in <b>' + t + ' s</b>.'); LAB.toast('<b>Fire out (' + t + ' s).</b> CO₂ smothers the flames without spreading the solvent. For a small beaker fire you can also just cover it with a heat-proof mat. Always raise the alarm.', 'win', 9000); checkDrills(); } }
      }
    }
    return true;
  }
  // hold E / mouse / Use to spray
  var spraying = false;
  addEventListener('keydown', function (e) { if (e.code === 'KeyE' && held && LAB.mode() === 'walk') spraying = true; });
  addEventListener('keyup', function (e) { if (e.code === 'KeyE') spraying = false; });
  addEventListener('mousedown', function () { if (held && LAB.mode() === 'walk' && document.pointerLockElement) spraying = true; });
  addEventListener('mouseup', function () { spraying = false; });
  var ub2 = document.getElementById('usebtn');
  ub2.addEventListener('touchstart', function () { if (held) spraying = true; }, { passive: true }); ub2.addEventListener('touchend', function () { spraying = false; });
  LAB.tick(function () { if (spraying) trySpray(); });
  LAB.drill = function (k) { if (k === 'eye') startEye(); else startFire(); };

  // ---------- clipboard menu ----------
  LAB.interact(refs.clipboard, { label: 'safety clipboard', verb: 'Read', use: function () {
    var el = document.getElementById('panel');
    document.exitPointerLock && document.exitPointerLock();
    var box = document.createElement('div'); box.id = 'clip';
    box.innerHTML = '<div class="cl"><h2>Safety clipboard</h2><p>Practise spotting hazards and handling emergencies.</p>' +
      '<button class="b pri" data-k="insp">Safety inspection: find 8 hazards</button><button class="b pri" data-k="eye">Drill: chemical in the eye</button><button class="b pri" data-k="fire">Drill: solvent fire</button>' +
      '<p class="mut">Best inspection time: ' + (S.best.inspect ? S.best.inspect + ' s' : '—') + '</p><button class="b" data-k="x">Close</button></div>';
    document.body.appendChild(box);
    box.addEventListener('click', function (e) {
      var b = e.target.closest('[data-k]'); if (!b) return; box.remove();
      if (b.dataset.k === 'insp') startInspection(); else if (b.dataset.k === 'eye') startEye(); else if (b.dataset.k === 'fire') startFire();
      if (!LAB.touch) document.getElementById('lab3d').requestPointerLock();
    });
  } });

  // ---------- leaving a bench with the Bunsen lit ----------
  LAB.flameLeft = function (blue) {
    if (blue) LAB.safetyHit('unattended', 5, 'You walked away from a lit Bunsen on a blue flame. Turn it off, or at least close the air hole for the visible yellow safety flame.');
  };
})();
