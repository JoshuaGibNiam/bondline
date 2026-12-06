/* Bondline toolkit v46: biochemistry 2. DNA builder (pairing, antiparallel strands, transcription, translation, 3D helix) and
   lipids and carbohydrates (triglycerides, glycosidic links, hydrolysis).
   Sources: standard genetic code (NCBI translation table 1); B-DNA geometry (≈10.5 bp per turn, 0.34 nm rise, ≈2 nm diameter) from
   Berg, Tymoczko & Stryer "Biochemistry" and Lehninger "Principles of Biochemistry"; fatty-acid melting points from the CRC Handbook;
   relative atomic masses from the toolkit's element data (IUPAC). Haworth projections follow the usual textbook (D-sugar) conventions. */
(function () {
  'use strict';
  var B = window.BLTK, $ = B.$, $$ = B.$$, esc = B.esc, sig = B.sig, chem = B.chem;
  // Own explanation first; the shared slip box (which also logs the mistake) only when it adds something different.
  function slipBox(prompt, right, given, o) { var h = B.slip(prompt, right, given, o), plain = function (x) { return String(x || '').replace(/<[^>]+>/g, ''); }; var mine = o.msg ? '<div class="tk-mis">' + o.msg + '</div>' : ''; return mine + (h && plain(h).indexOf(plain(o.msg)) < 0 ? h : ''); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function withThree(cb) { if (window.THREE) return cb(); var s = document.createElement('script'); s.src = '/vendor/three.min.js'; s.onload = function () { cb(); }; s.onerror = function () { cb(new Error('three')); }; document.head.appendChild(s); }
  function css() {
    if (document.getElementById('tk-bio2-css')) return;
    var st = document.createElement('style'); st.id = 'tk-bio2-css';
    st.textContent = '.b2-scroll{overflow-x:auto;max-width:100%}.b2-seq{font-family:"JetBrains Mono",ui-monospace,monospace;font-size:15px;letter-spacing:.06em;word-break:break-all;line-height:1.7}' +
      '.b2-bases button{min-width:44px;min-height:40px;font-weight:700;font-size:15px}.b2-cod{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.b2-cod span{display:inline-flex;flex-direction:column;align-items:center;border:1px solid var(--line);border-radius:10px;padding:4px 8px;font-family:"JetBrains Mono",ui-monospace,monospace;font-size:13px;background:#fbfcfe}' +
      '.b2-cod span b{font-family:inherit;font-size:12px;color:#1f5fd1}.b2-cod span.st{border-color:#1f8a5b;background:#e8f6ee}.b2-cod span.sp{border-color:#c62828;background:#fdecec}.b2-cod span.out{opacity:.45}' +
      '.b2-tr{white-space:nowrap;overflow-x:auto;word-break:normal}.tk-tabs{flex-wrap:wrap}.b2-q{font-size:17px;margin:8px 0}.b2-svg text{font-family:"Bricolage Grotesque",sans-serif}.tk-opts button:disabled{color:var(--ink)}';
    document.head.appendChild(st);
  }
  function tabs(list, cur) { return '<div class="tk-tabs" role="tablist">' + list.map(function (t) { return '<button role="tab" data-t="' + t[0] + '"' + (t[0] === cur ? ' class="on"' : '') + '>' + t[1] + '</button>'; }).join('') + '</div>'; }
  function wireTabs(root, fn) { root.querySelector('.tk-tabs').onclick = function (e) { var b = e.target.closest('[data-t]'); if (!b) return; $$('.tk-tabs button', root).forEach(function (x) { x.classList.toggle('on', x === b); }); fn(b.dataset.t); }; }

  // ===================================== 3. DNA builder =====================================
  var COMP = { A: 'T', T: 'A', C: 'G', G: 'C' }, COL = { A: '#e05a47', T: '#e8a800', G: '#2e9e5b', C: '#2f6fd6' }, HEX = { A: 0xe05a47, T: 0xf0b400, G: 0x2e9e5b, C: 0x2f6fd6 };
  var PUR = { A: 1, G: 1 }, NAME = { A: 'adenine', T: 'thymine', C: 'cytosine', G: 'guanine' };
  // NCBI table 1, codon order UCAG × UCAG × UCAG
  var CODE = 'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG';
  var AA3 = { F: 'Phe', L: 'Leu', S: 'Ser', Y: 'Tyr', C: 'Cys', W: 'Trp', P: 'Pro', H: 'His', Q: 'Gln', R: 'Arg', I: 'Ile', M: 'Met', T: 'Thr', N: 'Asn', K: 'Lys', V: 'Val', A: 'Ala', D: 'Asp', E: 'Glu', G: 'Gly', '*': 'Stop' };
  function codon(c) { var o = 'UCAG'; return CODE[16 * o.indexOf(c[0]) + 4 * o.indexOf(c[1]) + o.indexOf(c[2])]; }
  function comp(s) { return s.split('').map(function (c) { return COMP[c]; }).join(''); }
  function revcomp(s) { return comp(s).split('').reverse().join(''); }

  function ladder(top, topIsCoding) {
    var n = top.length, cw = 46, L = 46, W = L * 2 + n * cw, H = 250, s = '';
    s += '<svg class="tk-svg b2-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="DNA double strand: ' + top + ' paired with ' + comp(top) + '" style="min-width:' + Math.min(W, 70 + n * 34) + 'px">';
    s += '<text x="10" y="34" font-size="15" font-weight="700" fill="#121a24">5′</text><text x="' + (W - 26) + '" y="34" font-size="15" font-weight="700" fill="#121a24">3′</text>';
    s += '<text x="10" y="224" font-size="15" font-weight="700" fill="#121a24">3′</text><text x="' + (W - 26) + '" y="224" font-size="15" font-weight="700" fill="#121a24">5′</text>';
    // backbones
    s += '<line x1="' + (L - 6) + '" x2="' + (L + n * cw - 10) + '" y1="30" y2="30" stroke="#9aa8ba" stroke-width="2.5"/><line x1="' + (L - 6) + '" x2="' + (L + n * cw - 10) + '" y1="220" y2="220" stroke="#9aa8ba" stroke-width="2.5"/>';
    top.split('').forEach(function (b, i) {
      var x = L + i * cw + cw / 2 - 6, c = COMP[b], lt = PUR[b] ? 56 : 40, lb = PUR[c] ? 56 : 40, hb = b === 'A' || b === 'T' ? 2 : 3;
      [[30, 50, b, lt, 1], [220, 200, c, lb, -1]].forEach(function (q) {
        var yP = q[0], yS = q[1], base = q[2], len = q[3], d = q[4];
        // phosphate (between this sugar and the next, on the 3' side of the strand's direction)
        var px = d > 0 ? x - cw / 2 : x + cw / 2;
        s += '<circle cx="' + px + '" cy="' + yP + '" r="8" fill="#f0a500" stroke="#b37800"/><text x="' + px + '" y="' + (yP + 4) + '" text-anchor="middle" font-size="10" font-weight="700" fill="#5a3b00">P</text>';
        // deoxyribose pentagon
        var pts = [0, 1, 2, 3, 4].map(function (k) { var a = -Math.PI / 2 + k * 2 * Math.PI / 5 + (d < 0 ? Math.PI : 0); return (x + 10 * Math.cos(a)).toFixed(1) + ',' + (yS + 10 * Math.sin(a)).toFixed(1); }).join(' ');
        s += '<line x1="' + x + '" x2="' + px + '" y1="' + yS + '" y2="' + yP + '" stroke="#9aa8ba" stroke-width="2"/><polygon points="' + pts + '" fill="#dfe7f3" stroke="#6b7a8f"/>';
        // base
        var y0 = d > 0 ? yS + 10 : yS - 10 - len;
        s += '<rect x="' + (x - 12) + '" y="' + y0 + '" width="24" height="' + len + '" rx="5" fill="' + COL[base] + '"/><text x="' + x + '" y="' + (y0 + len / 2 + 5) + '" text-anchor="middle" font-size="15" font-weight="800" fill="#fff">' + base + '</text>';
        s += '<text x="' + x + '" y="' + (d > 0 ? y0 + len + 11 : y0 - 4) + '" text-anchor="middle" font-size="8.5" fill="#5a6878">' + (PUR[base] ? 'Pu' : 'Py') + '</text>';
      });
      // hydrogen bonds between base ends (gap region 116..134)
      var y1 = 50 + 10 + lt, y2 = 200 - 10 - lb;
      for (var k = 0; k < hb; k++) { var hx = x - (hb - 1) * 4 + k * 8; s += '<line x1="' + hx + '" x2="' + hx + '" y1="' + (y1 + 12) + '" y2="' + (y2 - 12) + '" stroke="#121a24" stroke-width="1.3" stroke-dasharray="3 2.5"/>'; }
      s += '<text x="' + (x + 15) + '" y="' + ((y1 + y2) / 2 + 4) + '" font-size="10" font-weight="700" fill="#121a24">' + hb + '</text>';
    });
    s += '<text x="' + (W / 2) + '" y="14" text-anchor="middle" font-size="11.5" fill="#5a6878">' + (topIsCoding ? 'coding (sense) strand' : 'template (antisense) strand') + ', 5′ → 3′</text>';
    s += '<text x="' + (W / 2) + '" y="246" text-anchor="middle" font-size="11.5" fill="#5a6878">' + (topIsCoding ? 'template (antisense) strand' : 'coding (sense) strand') + ', 3′ → 5′ (antiparallel)</text>';
    return s + '</svg>';
  }

  function helix(canvas) {
    var T = window.THREE, r = new T.WebGLRenderer({ canvas: canvas, antialias: true });
    r.setPixelRatio(Math.min(2, devicePixelRatio || 1));
    var sc = new T.Scene(); sc.background = new T.Color(0x0f1722);
    var cam = new T.PerspectiveCamera(40, 1, 0.1, 200); cam.position.set(0, 0, 12);
    sc.add(new T.AmbientLight(0xffffff, 0.55)); var dl = new T.DirectionalLight(0xffffff, 0.9); dl.position.set(4, 6, 8); sc.add(dl);
    var g = new T.Group(); sc.add(g);
    var st = { rx: 0.15, ry: 0, drag: null, auto: true, raf: 0, dist: 12 };
    function size() { var w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
    canvas.addEventListener('pointerdown', function (e) { st.drag = [e.clientX, e.clientY]; st.auto = false; try { canvas.setPointerCapture(e.pointerId); } catch (x) {} });
    canvas.addEventListener('pointermove', function (e) { if (!st.drag) return; st.ry += (e.clientX - st.drag[0]) * 0.01; st.rx += (e.clientY - st.drag[1]) * 0.01; st.drag = [e.clientX, e.clientY]; });
    canvas.addEventListener('pointerup', function () { st.drag = null; });
    canvas.addEventListener('wheel', function (e) { e.preventDefault(); st.dist = Math.max(4, Math.min(60, st.dist + e.deltaY * 0.01)); }, { passive: false });
    (function loop() { if (!canvas.isConnected) { r.dispose(); return; } if (st.auto) st.ry += 0.006; g.rotation.set(st.rx, st.ry, 0); cam.position.z = st.dist; r.render(sc, cam); st.raf = requestAnimationFrame(loop); })();
    size(); B.onResize = size;
    function clear() { while (g.children.length) { var o = g.children.pop(); if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); } }
    function cyl(a, b, rad, col) { var d = b.clone().sub(a), Lh = d.length(); var m = new T.Mesh(new T.CylinderGeometry(rad, rad, Lh, 10), new T.MeshStandardMaterial({ color: col, roughness: 0.6 })); m.position.copy(a.clone().add(b).multiplyScalar(0.5)); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); g.add(m); }
    // B-DNA: rise 0.34 nm, 10.5 bp per turn, backbone radius ≈ 0.9 nm (1 unit = 1 nm). The second backbone is offset by ~140° around the axis
    // at the same height, which makes the narrow minor groove and the wide major groove.
    st.build = function (seq) {
      clear();
      var n = seq.length, rise = 0.34, tw = 2 * Math.PI / 10.5, R = 0.9, off = 140 * Math.PI / 180, y0 = -(n - 1) * rise / 2;
      var p1 = [], p2 = [];
      for (var i = -0.5; i <= n - 0.5 + 1e-9; i += 0.25) { var a = i * tw, y = y0 + i * rise; p1.push(new T.Vector3(R * Math.cos(a), y, -R * Math.sin(a))); p2.push(new T.Vector3(R * Math.cos(a + off), y, -R * Math.sin(a + off))); }
      [[p1, 0xf0a500], [p2, 0xc98a00]].forEach(function (q) { var curve = new T.CatmullRomCurve3(q[0]); g.add(new T.Mesh(new T.TubeGeometry(curve, Math.max(16, q[0].length * 2), 0.09, 8, false), new T.MeshStandardMaterial({ color: q[1], roughness: 0.5 }))); });
      seq.split('').forEach(function (b, k) {
        var a = k * tw, y = y0 + k * rise, A = new T.Vector3(R * Math.cos(a), y, -R * Math.sin(a)), C = new T.Vector3(R * Math.cos(a + off), y, -R * Math.sin(a + off)); // z = −sin keeps the helix right-handed with y as the axis
        var f = PUR[b] ? 0.57 : 0.43, M = A.clone().lerp(C, f);
        cyl(A, M, 0.11, HEX[b]); cyl(M, C, 0.11, HEX[COMP[b]]);
        [A, C].forEach(function (P) { var s = new T.Mesh(new T.SphereGeometry(0.16, 14, 10), new T.MeshStandardMaterial({ color: 0xffd27a, roughness: 0.4 })); s.position.copy(P); g.add(s); });
      });
      st.dist = Math.max(6, n * rise * 1.75 + 1.5);
    };
    B.cleanup = function () { cancelAnimationFrame(st.raf); clear(); r.dispose(); };
    return st;
  }

  B.def('dna', function (root, arg) {
    css();
    var seq = (/^[ATCG]{1,40}$/.test(arg || '') ? arg : (B.store('dnaSeq') || 'ATGGCTTACGGATAA')).toUpperCase().replace(/[^ATCG]/g, '').slice(0, 40), topCoding = B.store('dnaTop') !== 'template', mode = 'build', H3 = null, qs = { n: 0, ok: 0 };
    root.innerHTML = tabs([['build', 'Build and transcribe'], ['3d', '3D double helix'], ['quiz', 'Quiz']], 'build') + '<div id="dnB"></div>';
    wireTabs(root, function (t) { mode = t; show(); });
    function show() {
      if (B.cleanup) { try { B.cleanup(); } catch (x) {} B.cleanup = null; B.onResize = null; } H3 = null;
      ({ build: build, '3d': three, quiz: quiz })[mode]();
    }
    function editor() {
      return '<div class="tk-row"><label class="tk-f" style="flex:3 1 260px"><span>Your strand, 5′ → 3′ (A, T, C, G; up to 40)</span><input id="dnS" type="text" value="' + esc(seq) + '" autocomplete="off" spellcheck="false" autocapitalize="characters"></label>' +
        B.sel('dnW', 'Your strand is the…', [['coding', 'coding (sense) strand'], ['template', 'template (antisense) strand']], topCoding ? 'coding' : 'template') + '</div>' +
        '<div class="tk-row b2-bases" id="dnK">' + 'ATCG'.split('').map(function (b) { return '<button class="tk-btn" data-b="' + b + '" style="border-color:' + COL[b] + ';color:' + COL[b] + '">' + b + '</button>'; }).join('') +
        '<button class="tk-btn" data-b="del" aria-label="Delete last base">⌫</button><button class="tk-btn" data-b="rnd">Random</button><button class="tk-btn" data-b="gene">Mini gene</button><button class="tk-btn" data-b="clr">Clear</button></div>';
    }
    function wireEditor(after) {
      $('#dnS').oninput = function () { var v = this.value.toUpperCase().replace(/[^ATCG]/g, '').slice(0, 40); seq = v; after(); };
      $('#dnW').onchange = function () { topCoding = this.value === 'coding'; B.store('dnaTop', topCoding ? 'coding' : 'template'); after(); };
      $('#dnK').onclick = function (e) {
        var b = e.target.closest('[data-b]'); if (!b) return; var k = b.dataset.b;
        if (k === 'del') seq = seq.slice(0, -1); else if (k === 'clr') seq = ''; else if (k === 'rnd') { seq = ''; for (var i = 0; i < 15; i++) seq += 'ATCG'[Math.floor(Math.random() * 4)]; }
        else if (k === 'gene') { seq = 'ATG'; var n = 3 + Math.floor(Math.random() * 3); for (var j = 0; j < n; j++) { var c; do { c = ''; for (var m = 0; m < 3; m++) c += 'ATCG'[Math.floor(Math.random() * 4)]; } while (codon(c.replace(/T/g, 'U')) === '*'); seq += c; } seq += pick(['TAA', 'TAG', 'TGA']); topCoding = true; $('#dnW').value = 'coding'; }
        else if (seq.length < 40) seq += k;
        $('#dnS').value = seq; after();
      };
    }
    function build() {
      $('#dnB').innerHTML = editor() + '<div id="dnL" class="b2-scroll"></div><div class="tk-chips" style="margin:6px 0">' + 'ATCG'.split('').map(function (b) { return '<span class="tk-tag" style="background:' + COL[b] + ';color:#fff">' + b + ' ' + NAME[b] + (PUR[b] ? ' (purine)' : ' (pyrimidine)') + '</span>'; }).join('') + '<span class="tk-tag" style="background:#f0a500;color:#3a2600">P phosphate</span><span class="tk-tag" style="background:#dfe7f3;color:#3a4655">⬠ deoxyribose</span></div><div id="dnO"></div>';
      wireEditor(draw); draw();
    }
    function draw() {
      B.store('dnaSeq', seq);
      if (!seq.length) { B.out('dnL', '<p class="tk-note">Type or tap some bases to build a strand.</p>'); B.out('dnO', ''); return; }
      B.out('dnL', ladder(seq, topCoding));
      var n = seq.length, cnt = { A: 0, T: 0, C: 0, G: 0 }; seq.split('').forEach(function (c) { cnt[c]++; });
      var at = cnt.A + cnt.T, gc = cnt.G + cnt.C, hb = 2 * at + 3 * gc;
      var coding = topCoding ? seq : revcomp(seq), template = topCoding ? revcomp(seq) : seq, mrna = coding.replace(/T/g, 'U');
      var start = mrna.indexOf('AUG'), cods = '', prot = [];
      var f0 = start >= 0 ? start : 0, stopped = false;
      var chips = [];
      for (var p = f0 % 3; p + 3 <= mrna.length; p += 3) {
        var c = mrna.substr(p, 3), aa = codon(c), active = start >= 0 && p >= start && !stopped;
        var cls = !active ? 'out' : p === start ? 'st' : aa === '*' ? 'sp' : '';
        chips.push('<span class="' + cls + '">' + c + '<b>' + AA3[aa] + '</b></span>');
        if (active) { if (aa === '*') stopped = true; else prot.push(AA3[aa]); }
      }
      cods = chips.join('');
      B.out('dnO', '<div class="tk-kpi"><div><small>Base pairs</small><b>' + n + '</b></div><div><small>GC content</small><b>' + (gc / n * 100).toFixed(1) + '%</b></div><div><small>Hydrogen bonds</small><b>' + hb + '</b></div><div><small>A–T pairs / C–G pairs</small><b>' + at + ' / ' + gc + '</b></div></div>' +
        '<p class="tk-note">Hydrogen bonds = 2 × ' + at + ' (A–T) + 3 × ' + gc + ' (C–G) = ' + hb + '. More C–G pairs means more hydrogen bonds (and stronger base stacking), so GC-rich DNA has a higher melting temperature.</p>' +
        '<h3>Chargaff’s rules</h3><table class="tk-t"><thead><tr><th></th><th>A</th><th>T</th><th>G</th><th>C</th></tr></thead><tbody><tr><td>Your strand</td><td>' + cnt.A + '</td><td>' + cnt.T + '</td><td>' + cnt.G + '</td><td>' + cnt.C + '</td></tr><tr><td>Double strand</td><td>' + at + '</td><td>' + at + '</td><td>' + gc + '</td><td>' + gc + '</td></tr></tbody></table>' +
        '<p class="tk-note">In double-stranded DNA, A = T and G = C (so purines = pyrimidines = 50%), because every A pairs with a T and every G with a C. A single strand need not obey this' + (cnt.A !== cnt.T || cnt.G !== cnt.C ? ', as yours shows.' : '.') + '</p>' +
        '<h3>Transcription</h3><div class="tk-box b2-seq b2-tr">Coding strand&nbsp;&nbsp; 5′-' + coding + '-3′<br>Template strand 3′-' + comp(coding) + '-5′<br><b style="color:#1f5fd1">mRNA&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 5′-' + mrna + '-3′</b></div>' +
        '<p>RNA polymerase reads the <b>template</b> strand 3′ → 5′ and builds mRNA 5′ → 3′, pairing A with U (RNA has uracil, not thymine), T with A, C with G and G with C. So the mRNA has the same sequence as the <b>coding</b> strand, with U in place of T. ' + (topCoding ? 'Your strand is the coding strand, so the template is the strand underneath.' : 'Your strand is the template, so the mRNA is complementary to it: read your strand backwards (3′ → 5′) and pair each base.') + '</p>' +
        '<h3>Translation</h3><div class="b2-cod">' + cods + '</div>' +
        (start < 0 ? '<p class="tk-note">No AUG start codon in this mRNA, so a ribosome would not start translating. Codons are shown in the first reading frame for practice. Tap “Mini gene” for a sequence with a start and a stop codon.</p>' :
          '<p>Starting at the first AUG (Met): <b>' + (prot.join('–') || '—') + '</b>' + (stopped ? ', then a stop codon ends the chain.' : '. No stop codon in frame yet, so the chain would carry on.') + '</p>') +
        '<p class="tk-note">Standard genetic code. Stop codons: UAA, UAG, UGA. Simplified: real genes have promoters, introns (in eukaryotes) and untranslated regions; here the mRNA is the whole coding strand.</p>');
    }
    function three() {
      $('#dnB').innerHTML = editor() + '<canvas class="tk-3d" id="dnC" aria-label="3D model of the DNA double helix. Drag to rotate, scroll to zoom."></canvas>' +
        '<p class="tk-note">Drag to rotate, scroll to zoom. Gold tubes: sugar–phosphate backbones (spheres mark the phosphate of each nucleotide). Rungs: base pairs, each half coloured by its base (<span style="color:' + COL.A + '">A</span>, <span style="color:' + COL.T + '">T</span>, <span style="color:' + COL.G + '">G</span>, <span style="color:' + COL.C + '">C</span>; purines are the longer half).</p>' +
        '<ul class="tk-steps"><li>B-DNA is a right-handed helix about 2 nm across, with about 10.5 base pairs per turn and 0.34 nm between pairs (≈3.6 nm per turn).</li><li>The two backbones are not opposite each other, so the gaps between them alternate: a wide <b>major groove</b> and a narrow <b>minor groove</b>. Proteins that read the sequence usually bind in the major groove.</li><li>The bases are stacked flat on the inside, away from water; the charged phosphates are on the outside.</li></ul>' +
        '<p class="tk-note">Simplified model: the base pairs are drawn as straight rods and the backbone as a smooth tube. Up to 40 base pairs.</p>';
      withThree(function (e) {
        if (e || mode !== '3d') { if (e) B.out('dnB', B.err('The 3D viewer didn’t load.')); return; }
        H3 = helix($('#dnC')); H3.build(seq || 'A');
      });
      wireEditor(function () { B.store('dnaSeq', seq); if (H3 && seq.length) H3.build(seq); });
    }
    function quiz() {
      var q;
      $('#dnB').innerHTML = '<div class="tk-row" style="justify-content:space-between"><div class="tk-chips" id="dnQk"><button data-k="comp">Complementary strand</button><button data-k="chg">Chargaff</button><button data-k="mrna">mRNA</button></div><div class="tk-note" id="dnSc"></div></div><div id="dnQ"></div>';
      $('#dnQk').onclick = function (e) { var b = e.target.closest('[data-k]'); if (b) next(b.dataset.k); };
      function sc() { B.out('dnSc', 'This session: ' + qs.ok + ' / ' + qs.n); }
      function next(k) {
        k = k || pick(['comp', 'comp', 'chg', 'mrna']); sc();
        if (k === 'chg') {
          var a = 15 + Math.floor(Math.random() * 21), base = pick(['A', 'T', 'G', 'C']), ask = pick(['A', 'T', 'G', 'C'].filter(function (x) { return x !== base; }));
          var vals = {}; vals[base] = a; vals[COMP[base]] = a; var o = (100 - 2 * a) / 2; ['A', 'T', 'G', 'C'].forEach(function (x) { if (vals[x] == null) vals[x] = o; });
          q = { k: k, ans: vals[ask], txt: 'A sample of double-stranded DNA contains ' + a + '% ' + NAME[base] + ' (' + base + '). What percentage of its bases are ' + NAME[ask] + ' (' + ask + ')?', base: base, ask: ask, a: a };
          $('#dnQ').innerHTML = '<p class="b2-q">' + q.txt + '</p><div class="tk-row">' + B.field('dnA', 'Answer', '', { unit: '%' }) + '<button class="tk-btn pri" id="dnGo">Check</button><button class="tk-btn" id="dnNx">Next</button></div><div id="dnR"></div>';
        } else {
          var s; do { s = ''; var L = 4 + Math.floor(Math.random() * 4); for (var i = 0; i < L; i++) s += 'ATCG'[Math.floor(Math.random() * 4)]; } while (revcomp(s) === comp(s) || revcomp(s) === s || comp(s) === s.split('').reverse().join(''));
          if (k === 'comp') { q = { k: k, s: s, ans: revcomp(s), txt: 'Write the complementary DNA strand of 5′-' + s + '-3′, also written 5′ → 3′.' }; }
          else { var tmpl = pick([true, false]); q = { k: k, s: s, tmpl: tmpl, ans: tmpl ? revcomp(s).replace(/T/g, 'U') : s.replace(/T/g, 'U'), txt: 'This is the <b>' + (tmpl ? 'template' : 'coding') + '</b> strand of a gene: 5′-' + s + '-3′. Write the mRNA transcribed from this region, 5′ → 3′.' }; }
          $('#dnQ').innerHTML = '<p class="b2-q">' + q.txt + '</p><div class="tk-row">' + B.field('dnA', 'Answer (5′ → 3′)', '', { type: 'text', ph: 'e.g. GCAT' }) + '<button class="tk-btn pri" id="dnGo">Check</button><button class="tk-btn" id="dnNx">Next</button></div><div id="dnR"></div>';
        }
        $('#dnGo').onclick = check; $('#dnA').onkeydown = function (e) { if (e.key === 'Enter') check(); }; $('#dnNx').onclick = function () { next(); };
      }
      function check() {
        var raw = $('#dnA').value, first = !q.done, ok, msg = '';
        if (q.k === 'chg') {
          var g = parseFloat(raw); if (!isFinite(g)) { B.out('dnR', B.err('Type a number.')); return; }
          ok = Math.abs(g - q.ans) < 0.01;
          if (!ok) msg = g === q.a ? 'That is the ' + NAME[q.base] + ' figure. ' + (q.ask === COMP[q.base] ? '' : NAME[q.ask].charAt(0).toUpperCase() + NAME[q.ask].slice(1) + ' doesn’t pair with ' + NAME[q.base] + '. ') : g === 100 - q.a ? 'You subtracted from 100 but forgot that the pairing partner also has ' + q.a + '%, and the rest is split equally between the other two bases.' : g === 100 - 2 * q.a ? 'That is the total for the other pair; it is shared equally between its two bases, so halve it.' : '';
          var cap = function (x) { return x.charAt(0).toUpperCase() + x.slice(1); };
          msg = msg || (q.ask === COMP[q.base] ? cap(NAME[q.base]) + ' pairs with ' + NAME[q.ask] + ', so in double-stranded DNA they are equal: ' + q.a + '%.' : cap(NAME[q.base]) + ' pairs with ' + NAME[COMP[q.base]] + ', so both are ' + q.a + '%. That leaves 100 − ' + (2 * q.a) + ' = ' + (100 - 2 * q.a) + '%, split equally between the other pair: ' + q.ans + '% each.');
          if (first) { q.done = true; qs.n++; if (ok) qs.ok++; sc(); }
          B.out('dnR', '<div class="tk-box"><p class="' + (ok ? 'tk-good">Right: ' : 'tk-bad">Not quite: ') + q.ans + '%.</p>' + (ok ? '<p>' + msg + '</p>' : slipBox(q.txt, String(q.ans), raw, { tool: 'dna', msg: msg })) + '</div>');
          return;
        }
        var t = raw.toUpperCase().replace(/[′'’]/g, ''), written3first = /^\s*3/.test(t), g2 = t.replace(/[^ATCGU]/g, '');
        ok = g2 === q.ans && !written3first;
        var s = q.s, R = s.split('').reverse().join('');
        if (!ok) {
          if (q.k === 'comp') {
            if (g2 === comp(s)) msg = written3first ? 'Your strand is right but written 3′ → 5′. The question asks for 5′ → 3′, so reverse it: ' + q.ans + '.' : 'You paired each base correctly but forgot that the strands are <b>antiparallel</b>. Paired base by base, the complement runs 3′-' + comp(s) + '-5′; written 5′ → 3′ it reads <b>' + q.ans + '</b>.';
            else if (g2 === R) msg = 'You reversed the order but didn’t swap the bases. Pair A with T and C with G as well.';
            else if (g2 === s) msg = 'That is the original strand. Pair each base (A–T, C–G), then write the result 5′ → 3′.';
            else if (/U/.test(g2)) msg = 'DNA has thymine (T), not uracil (U). U is only in RNA.';
            else msg = 'Pair each base (A–T, C–G): 3′-' + comp(s) + '-5′, then read it from the 5′ end: ' + q.ans + '.';
          } else {
            var other = q.tmpl ? s.replace(/T/g, 'U') : revcomp(s).replace(/T/g, 'U');
            if (g2 === other) msg = q.tmpl ? 'You copied the template strand with U for T. The mRNA is <b>complementary</b> to the template (and the same as the coding strand).' : 'You made the complement, but this is the coding strand: the mRNA has the same sequence as the coding strand, with U in place of T.';
            else if (/T/.test(g2)) msg = 'RNA has uracil (U) instead of thymine (T).';
            else if (q.tmpl && g2 === comp(s).replace(/T/g, 'U')) msg = 'Right bases, wrong direction: the mRNA is antiparallel to the template, so write it 5′ → 3′: ' + q.ans + '.';
            else msg = q.tmpl ? 'Pair the template with RNA bases (A→U, T→A, C→G, G→C) and write the result 5′ → 3′.' : 'Copy the coding strand, changing every T to U.';
          }
        }
        if (first) { q.done = true; qs.n++; if (ok) qs.ok++; sc(); }
        B.out('dnR', '<div class="tk-box"><p class="' + (ok ? 'tk-good">Right: ' : 'tk-bad">Not quite. The answer is ') + '5′-' + q.ans + '-3′.</p>' + (ok ? '' : slipBox(q.txt, q.ans, raw, { tool: 'dna', type: 'swap', msg: msg })) +
          '<p class="b2-seq">5′-' + s + '-3′<br>3′-' + comp(s) + '-5′' + (q.k === 'mrna' ? '<br>mRNA 5′-' + q.ans + '-3′' : '') + '</p></div>');
      }
      next('comp');
    }
    show();
  });

  // ===================================== 4. Lipids and carbohydrates =====================================
  // [key, name, shorthand, carbons, H in the acid, cis double-bond positions (Δ), m.p. / °C (CRC), condensed R of RCOOH]
  var FA = [
    ['lau', 'lauric', 'C12:0', 12, 24, [], 43.8, 'CH₃(CH₂)₁₀'], ['myr', 'myristic', 'C14:0', 14, 28, [], 54.4, 'CH₃(CH₂)₁₂'], ['pal', 'palmitic', 'C16:0', 16, 32, [], 62.9, 'CH₃(CH₂)₁₄'],
    ['ste', 'stearic', 'C18:0', 18, 36, [], 69.3, 'CH₃(CH₂)₁₆'], ['ole', 'oleic', 'C18:1 cis-9', 18, 34, [9], 13.4, 'CH₃(CH₂)₇CH=CH(CH₂)₇'],
    ['lin', 'linoleic', 'C18:2 cis-9,12', 18, 32, [9, 12], -5, 'CH₃(CH₂)₄(CH=CHCH₂)₂(CH₂)₆'], ['aln', 'α-linolenic', 'C18:3 cis-9,12,15', 18, 30, [9, 12, 15], -11, 'CH₃CH₂(CH=CHCH₂)₃(CH₂)₆']
  ];
  var FB = {}; FA.forEach(function (f) { FB[f[0]] = f; });
  function rFormula(f) { return 'C' + (f[3] - 1) + 'H' + (f[4] - 1); } // R in RCOOH
  function mr(c) { return B.molarMass(c); }
  function tgSVG(fs) {
    var Lb = 17, pts = [], s = '', minX = 0, maxX = 0, minY = 0, maxY = 0, ys = [70, 200, 330];
    function ext(x, y) { minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y); }
    var body = '';
    fs.forEach(function (f, i) {
      var y = ys[i];
      // glycerol carbon, ester O, carbonyl C
      body += '<text x="40" y="' + (y + 5) + '" text-anchor="middle" font-size="15" font-weight="700" fill="#121a24">' + (i === 1 ? 'CH' : 'CH₂') + '</text>';
      body += '<rect x="62" y="' + (y - 42) + '" width="84" height="58" rx="10" fill="#fde2e4" stroke="#d33f49" stroke-dasharray="4 3"/>';
      body += '<line x1="62" y1="' + y + '" x2="86" y2="' + y + '" stroke="#121a24" stroke-width="2"/><text x="94" y="' + (y + 5) + '" text-anchor="middle" font-size="15" font-weight="700" fill="#d33f49">O</text><line x1="102" y1="' + y + '" x2="124" y2="' + y + '" stroke="#121a24" stroke-width="2"/>';
      body += '<line x1="122" y1="' + (y - 1) + '" x2="122" y2="' + (y - 26) + '" stroke="#121a24" stroke-width="2"/><line x1="128" y1="' + (y - 1) + '" x2="128" y2="' + (y - 26) + '" stroke="#121a24" stroke-width="2"/><text x="125" y="' + (y - 30) + '" text-anchor="middle" font-size="15" font-weight="700" fill="#d33f49">O</text>';
      ext(0, y - 50); ext(150, y + 20);
      // chain: C1 = carbonyl carbon at (125, y)
      var x0 = 125, y0 = y, a = 0, sgn = i === 0 ? -1 : i === 2 ? 1 : 0, P = [[x0, y0]], bendN = 0;
      for (var k = 2; k <= f[3]; k++) {
        var zig = (k % 2 === 0 ? 1 : -1) * Math.PI / 6, ang = a + zig;
        var nx = P[P.length - 1][0] + Lb * Math.cos(ang), ny = P[P.length - 1][1] + Lb * Math.sin(ang); P.push([nx, ny]); ext(nx, ny);
        if (f[5].indexOf(k) >= 0) { bendN++; a += (sgn || (bendN % 2 ? 1 : -1)) * 0.6; } // cis kink: the chain changes direction at each cis C=C
      }
      for (var j = 1; j < P.length; j++) {
        var c1 = j, isDB = f[5].indexOf(c1) >= 0; // bond from C(c1) to C(c1+1) is P[j-1]→P[j]
        body += '<line x1="' + P[j - 1][0].toFixed(1) + '" y1="' + P[j - 1][1].toFixed(1) + '" x2="' + P[j][0].toFixed(1) + '" y2="' + P[j][1].toFixed(1) + '" stroke="' + (isDB ? '#1f5fd1' : '#3a4655') + '" stroke-width="2"/>';
        if (isDB) { var dx = P[j][0] - P[j - 1][0], dy = P[j][1] - P[j - 1][1], l = Math.hypot(dx, dy), ox = -dy / l * 4.5, oy = dx / l * 4.5; body += '<line x1="' + (P[j - 1][0] + ox + dx * 0.15).toFixed(1) + '" y1="' + (P[j - 1][1] + oy + dy * 0.15).toFixed(1) + '" x2="' + (P[j][0] + ox - dx * 0.15).toFixed(1) + '" y2="' + (P[j][1] + oy - dy * 0.15).toFixed(1) + '" stroke="#1f5fd1" stroke-width="2"/>'; }
      }
      var e = P[P.length - 1]; body += '<text x="' + (e[0] + 8).toFixed(1) + '" y="' + (e[1] + 4).toFixed(1) + '" font-size="12.5" fill="#5a6878">' + esc(f[1] + ' ' + f[2]) + '</text>'; ext(e[0] + 150, e[1]);
    });
    body += '<line x1="40" y1="' + (ys[0] + 12) + '" x2="40" y2="' + (ys[1] - 14) + '" stroke="#121a24" stroke-width="2"/><line x1="40" y1="' + (ys[1] + 10) + '" x2="40" y2="' + (ys[2] - 14) + '" stroke="#121a24" stroke-width="2"/>';
    body += '<text x="104" y="' + (ys[2] + 44) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#d33f49">ester links</text>'; ext(0, ys[2] + 50);
    var W = maxX - minX + 20, H = maxY - minY + 20;
    return '<svg class="tk-svg b2-svg" viewBox="' + (minX - 10) + ' ' + (minY - 10) + ' ' + W + ' ' + H + '" role="img" aria-label="Triglyceride skeletal formula" style="min-width:' + Math.min(560, W) + 'px">' + body + '</svg>';
  }

  // ---------- Haworth projections ----------
  // Pyranose ring (C1 right, ring O back right). Coordinates in a 110 × 110 box; flip = turned upside down (ring O at the front).
  var PYR = { C1: [105, 55], C2: [80, 82], C3: [30, 82], C4: [5, 55], C5: [30, 28], O: [80, 28] }, PYR_ORDER = ['C1', 'C2', 'C3', 'C4', 'C5', 'O'];
  var FUR_STD = { C2: [95, 48], C3: [80, 88], C4: [30, 88], C5: [15, 48], O: [55, 22] }, FUR_SUC = { C2: [15, 48], C3: [30, 88], C4: [80, 88], C5: [95, 48], O: [55, 22] }, FUR_ORDER = ['C2', 'C3', 'C4', 'C5', 'O'];
  // substituents [carbon, 'u'|'d', label]; the first OH listed at the anomeric carbon is the one used in glycosidic links
  var SUGAR = {
    aglc: { n: 'α-glucose', ring: 'p', subs: [['C1', 'd', 'OH'], ['C2', 'd', 'OH'], ['C3', 'u', 'OH'], ['C4', 'd', 'OH'], ['C5', 'u', 'CH₂OH']] },
    bglc: { n: 'β-glucose', ring: 'p', subs: [['C1', 'u', 'OH'], ['C2', 'd', 'OH'], ['C3', 'u', 'OH'], ['C4', 'd', 'OH'], ['C5', 'u', 'CH₂OH']] },
    bgal: { n: 'β-galactose', ring: 'p', subs: [['C1', 'u', 'OH'], ['C2', 'd', 'OH'], ['C3', 'u', 'OH'], ['C4', 'u', 'OH'], ['C5', 'u', 'CH₂OH']] },
    bfru: { n: 'β-fructose', ring: 'f', subs: [['C2', 'u', 'OH'], ['C2', 'd', 'CH₂OH'], ['C3', 'u', 'OH'], ['C4', 'd', 'OH'], ['C5', 'u', 'CH₂OH']] },
    // β-fructose turned over (rotated 180° about the ring's vertical axis and flipped), as drawn in sucrose: C2 on the left, its OH down
    bfruS: { n: 'β-fructose', ring: 'fs', subs: [['C2', 'd', 'OH'], ['C2', 'u', 'CH₂OH'], ['C3', 'd', 'OH'], ['C4', 'u', 'OH', -8], ['C5', 'd', 'CH₂OH', 16]] }
  };
  function ring(key, ox, oy, k, flip, skip, hl) {
    var S = SUGAR[key], V = S.ring === 'p' ? PYR : S.ring === 'f' ? FUR_STD : FUR_SUC, ord = S.ring === 'p' ? PYR_ORDER : FUR_ORDER;
    var P = function (v) { var p = V[v]; return [ox + p[0] * k, oy + (flip ? 110 - p[1] : p[1]) * k]; }, s = '', ends = {};
    var cy = oy + 55 * k;
    ord.forEach(function (v, i) {
      var a = P(v), b = P(ord[(i + 1) % ord.length]), front = a[1] > cy + 1 && b[1] > cy + 1;
      s += '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="#121a24" stroke-width="' + (front ? 5 : 2) + '" stroke-linecap="round"/>';
    });
    var o = P('O'); s += '<circle cx="' + o[0] + '" cy="' + o[1] + '" r="9" fill="#fff"/><text x="' + o[0] + '" y="' + (o[1] + 5) + '" text-anchor="middle" font-size="14" font-weight="700" fill="#d33f49">O</text>';
    ord.forEach(function (v) { if (v === 'O') return; var a = P(v), dx = a[0] - (ox + 55 * k), dy = a[1] - cy, l = Math.hypot(dx, dy) || 1; s += '<text x="' + (a[0] + dx / l * 11) + '" y="' + (a[1] + dy / l * 11 + 4) + '" text-anchor="middle" font-size="9.5" fill="#8a97a8">' + v.slice(1) + '</text>'; });
    S.subs.forEach(function (q, i) {
      var a = P(q[0]), up = (q[1] === 'u') !== !!flip, L = 24 * k / 1.2, y2 = up ? a[1] - L : a[1] + L, id = q[0] + (q[2] === 'OH' ? '' : 'x');
      var isLink = skip && skip === q[0] && q[2] === 'OH';
      if (isLink) { ends[q[0]] = [a[0], y2, up]; s += '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + a[0] + '" y2="' + y2 + '" stroke="#d33f49" stroke-width="2.5"/>'; return; }
      var isHL = hl && hl === q[0] && q[2] === 'OH', x2 = a[0] + (q[3] || 0) * k;
      s += '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#121a24" stroke-width="2"/>';
      s += '<text x="' + x2 + '" y="' + (up ? y2 - 4 : y2 + 13) + '" text-anchor="middle" font-size="12.5" font-weight="' + (isHL ? 800 : 600) + '" fill="' + (isHL ? '#d33f49' : '#121a24') + '"' + (isHL ? ' data-join="1" style="cursor:pointer"' : '') + '>' + q[2] + '</text>';
      if (isHL) { s += '<circle data-join="1" cx="' + x2 + '" cy="' + (up ? y2 - 9 : y2 + 8) + '" r="15" fill="#d33f49" fill-opacity=".12" stroke="#d33f49" stroke-dasharray="3 2" style="cursor:pointer"/>'; }
    });
    return { s: s, ends: ends };
  }
  // disaccharides: [name, left sugar, left flip, left C, right sugar, right flip, right C, link name, reducing, monomers text, enzyme]
  var DI = {
    maltose: ['maltose', 'aglc', false, 'C1', 'aglc', false, 'C4', 'α-1,4 glycosidic bond', true, 'α-glucose + glucose', 'maltase'],
    cellobiose: ['cellobiose', 'bglc', false, 'C1', 'bglc', true, 'C4', 'β-1,4 glycosidic bond', true, 'β-glucose + glucose', 'cellobiase (β-glucosidase)'],
    lactose: ['lactose', 'bgal', false, 'C1', 'bglc', true, 'C4', 'β-1,4 glycosidic bond (galactose C1 → glucose C4)', true, 'β-galactose + glucose', 'lactase'],
    sucrose: ['sucrose', 'aglc', false, 'C1', 'bfruS', false, 'C2', 'α-1,β-2 glycosidic bond (glucose C1 → fructose C2)', false, 'α-glucose + β-fructose', 'sucrase (invertase)']
  };
  function diSVG(d, joined) {
    var D = DI[d], k = 1.15, gap = joined ? 70 : 120, oxL = 20, oxR = oxL + 110 * k + gap, oy = 40;
    var A = ring(D[1], oxL, oy, k, D[2], joined ? D[3] : null, joined ? null : D[3]), Bq = ring(D[4], oxR, oy, k, D[5], joined ? D[6] : null, joined ? null : D[6]);
    var W = oxR + 110 * k + 60, H = 210, s = '<svg class="tk-svg b2-svg" id="lpDi" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(D[0]) + (joined ? ' (joined)' : ' monomers') + '" style="max-width:600px;min-width:340px">' + A.s + Bq.s;
    if (joined) {
      var a = A.ends[D[3]], b = Bq.ends[D[6]];
      var oyb = a[2] && b[2] ? Math.min(a[1], b[1]) - 8 : !a[2] && !b[2] ? Math.max(a[1], b[1]) + 8 : (a[1] + b[1]) / 2, mx = (a[0] + b[0]) / 2;
      s += '<polyline points="' + a[0] + ',' + a[1] + ' ' + (mx - 10) + ',' + oyb + '" fill="none" stroke="#d33f49" stroke-width="2.5"/><polyline points="' + (mx + 10) + ',' + oyb + ' ' + b[0] + ',' + b[1] + '" fill="none" stroke="#d33f49" stroke-width="2.5"/>';
      s += '<circle cx="' + mx + '" cy="' + oyb + '" r="11" fill="#fde2e4" stroke="#d33f49"/><text x="' + mx + '" y="' + (oyb + 5) + '" text-anchor="middle" font-size="14" font-weight="800" fill="#d33f49">O</text>';
      s += '<text x="' + mx + '" y="' + (a[2] && b[2] ? oyb - 16 : oyb + 30) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#d33f49">' + esc(D[7].split(' (')[0]) + '</text>';
      s += '<text x="' + (W - 10) + '" y="' + (H - 8) + '" text-anchor="end" font-size="13" font-weight="700" fill="#1f5fd1">+ H₂O released</text>';
    } else {
      s += '<text x="' + ((oxL + 110 * k + oxR) / 2) + '" y="' + (oy + 60) + '" text-anchor="middle" font-size="22" fill="#5a6878">+</text>';
      s += '<text x="10" y="' + (H - 8) + '" font-size="12" fill="#5a6878">Tap a red OH to join them</text>';
    }
    s += '<text x="' + (oxL + 55 * k) + '" y="20" text-anchor="middle" font-size="12" fill="#5a6878">' + esc(SUGAR[D[1]].n + (D[2] ? ' (upside down)' : '')) + '</text><text x="' + (oxR + 55 * k) + '" y="20" text-anchor="middle" font-size="12" fill="#5a6878">' + esc(SUGAR[D[4]].n + (D[5] ? ' (upside down)' : D[4] === 'bfruS' ? ' (turned over)' : '')) + '</text>';
    return s + '</svg>';
  }
  function polySVG(kind) {
    var s = '<svg class="tk-svg b2-svg" viewBox="0 0 560 170" role="img" aria-label="Schematic of ' + kind + '">', hex = function (x, y, c, flip) { var p = [0, 1, 2, 3, 4, 5].map(function (i) { var a = Math.PI / 6 + i * Math.PI / 3; return (x + 13 * Math.cos(a)).toFixed(1) + ',' + (y + 13 * Math.sin(a)).toFixed(1); }).join(' '); return '<polygon points="' + p + '" fill="' + c + '" stroke="#3a4655"/>' + (flip ? '<circle cx="' + x + '" cy="' + (y + 6) + '" r="2.5" fill="#d33f49"/>' : '<circle cx="' + x + '" cy="' + (y - 6) + '" r="2.5" fill="#d33f49"/>'); };
    var i, x;
    if (kind === 'cellulose') {
      [40, 85, 130].forEach(function (y, r) { for (i = 0; i < 12; i++) { x = 30 + i * 44; if (i) s += '<line x1="' + (x - 31) + '" x2="' + (x - 13) + '" y1="' + y + '" y2="' + y + '" stroke="#3a4655" stroke-width="2"/>'; s += hex(x, y, '#cdeac0', i % 2 === 1); if (r < 2 && i % 2 === 0) s += '<line x1="' + x + '" x2="' + x + '" y1="' + (y + 14) + '" y2="' + (y + 31) + '" stroke="#1f5fd1" stroke-dasharray="3 3"/>'; } });
      s += '<text x="10" y="164" font-size="12" fill="#5a6878">β-1,4 links; every other glucose is upside down; straight parallel chains held by H-bonds (blue) → microfibrils</text>';
    } else if (kind === 'amylose') {
      for (i = 0; i < 12; i++) { x = 30 + i * 44; var y = 85 + 34 * Math.sin(i * 2 * Math.PI / 6); if (i) s += '<line x1="' + (30 + (i - 1) * 44) + '" y1="' + (85 + 34 * Math.sin((i - 1) * 2 * Math.PI / 6)) + '" x2="' + x + '" y2="' + y + '" stroke="#3a4655" stroke-width="2"/>'; }
      for (i = 0; i < 12; i++) s += hex(30 + i * 44, 85 + 34 * Math.sin(i * 2 * Math.PI / 6), '#fff3b0');
      s += '<text x="10" y="164" font-size="12" fill="#5a6878">α-1,4 links only; the chain coils into a helix (about 6 glucose units per turn), compact for storage</text>';
    } else {
      var gap = kind === 'glycogen' ? 3 : 5;
      for (i = 0; i < 12; i++) { x = 30 + i * 44; if (i) s += '<line x1="' + (x - 31) + '" x2="' + (x - 13) + '" y1="110" y2="110" stroke="#3a4655" stroke-width="2"/>'; s += hex(x, 110, '#fff3b0'); }
      for (var b = 2; b < 12; b += gap) { var bx = 30 + b * 44; s += '<line x1="' + bx + '" y1="96" x2="' + (bx + 20) + '" y2="62" stroke="#d33f49" stroke-width="2.5"/>'; for (var j = 0; j < 3 && b + j < 12; j++) { x = bx + 22 + j * 40; if (j) s += '<line x1="' + (x - 27) + '" x2="' + (x - 13) + '" y1="50" y2="50" stroke="#3a4655" stroke-width="2"/>'; s += hex(x, 50, '#ffd6a5'); } }
      s += '<text x="10" y="164" font-size="12" fill="#5a6878">α-1,4 chains with α-1,6 branches (red), every ' + (kind === 'glycogen' ? '8–12' : '24–30') + ' glucose units: ' + (kind === 'glycogen' ? 'more branched than amylopectin, many ends for fast release' : 'many ends for enzymes to work on') + '</text>';
    }
    return s + '</svg>';
  }

  var LQ = [
    ['How many molecules of water are released when glycerol forms a triglyceride with three fatty acids?', ['3', '1', '2', '6'], 'One ester link forms with each fatty acid, and each condensation releases one H₂O.', { '1': 'One water per ester link, and there are three.', '6': 'Each ester link releases one water, not two.' }],
    ['Which fat is most likely to be liquid at room temperature?', ['triolein (three oleic acids)', 'tristearin (three stearic acids)', 'tripalmitin', 'trimyristin'], 'Cis double bonds put kinks in the chains, so they can’t pack closely; London forces between chains are weaker and the melting point is lower.', { 'tristearin (three stearic acids)': 'Saturated chains are straight and pack closely: strong London forces, solid at room temperature.' }],
    ['Saponification of a triglyceride with NaOH gives…', ['glycerol and sodium salts of the fatty acids (soap)', 'glycerol and fatty acids', 'an ester and water', 'glucose and fatty acids'], 'Alkaline hydrolysis: the carboxylic acids are deprotonated to carboxylate ions, so you get RCOO⁻Na⁺ (soap) and glycerol.', { 'glycerol and fatty acids': 'That is acid (or enzyme) hydrolysis. With NaOH the acids end up as their sodium salts.' }],
    ['Which disaccharide is NOT a reducing sugar?', ['sucrose', 'maltose', 'lactose', 'cellobiose'], 'In sucrose both anomeric carbons (glucose C1 and fructose C2) are used in the glycosidic bond, so neither ring can open to give an aldehyde/ketone group that reduces Cu²⁺.', { 'maltose': 'Maltose has a free anomeric C1 on its second glucose, so it reduces Benedict’s solution.', 'lactose': 'Lactose has a free anomeric C1 on its glucose unit.' }],
    ['What is the difference between α- and β-glucose?', ['the position of the OH on carbon 1', 'the position of the OH on carbon 4', 'the number of carbon atoms', 'α is a straight chain, β is a ring'], 'In a Haworth projection the C1 OH is below the ring in α-glucose and above it in β-glucose (the CH₂OH is above).', { 'the position of the OH on carbon 4': 'C4 is what distinguishes glucose from galactose.' }],
    ['Cellulose is made of…', ['β-glucose joined by β-1,4 links', 'α-glucose joined by α-1,4 links', 'α-glucose with α-1,6 branches', 'fructose units'], 'β-1,4 links make every other glucose flip over, giving straight chains that hydrogen-bond side by side into strong microfibrils.', { 'α-glucose joined by α-1,4 links': 'That is amylose (starch).', 'α-glucose with α-1,6 branches': 'That describes amylopectin and glycogen.' }],
    ['The iodine test for starch gives…', ['a blue-black colour', 'a brick-red precipitate', 'a purple colour', 'no change'], 'Iodine (as polyiodide ions) fits inside the amylose helix and gives an intense blue-black colour; without starch it stays orange-brown.', { 'a brick-red precipitate': 'That is a positive Benedict’s or Fehling’s test (Cu₂O) for reducing sugars.', 'a purple colour': 'Purple is the biuret test for proteins.' }],
    ['How many moles of I₂ add to one mole of trilinolein (three linoleic acid chains, C18:2)?', ['6', '2', '3', '18'], 'Each C=C adds one I₂. Linoleic acid has 2 C=C, and there are three chains: 3 × 2 = 6.', { '2': 'That is per chain; there are three chains.', '3': 'That counts chains, not C=C bonds: each linoleic chain has two.' }],
    ['Hydrolysing maltose gives…', ['two glucose molecules', 'glucose and fructose', 'glucose and galactose', 'two fructose molecules'], 'Maltose is α-glucose-(1→4)-glucose. Adding water across the glycosidic bond (acid, or maltase) gives two glucose.', { 'glucose and fructose': 'That is sucrose.', 'glucose and galactose': 'That is lactose.' }],
    ['Partial hydrogenation of vegetable oils can produce…', ['trans fats', 'more cis double bonds', 'glycerol', 'shorter chains'], 'With a nickel catalyst some double bonds isomerise from cis to trans instead of being hydrogenated. Trans fats are linked to heart disease and are now restricted in many countries.', {}]
  ];

  B.def('lipids', function (root) {
    css();
    var mode = 'tg', tg = B.store('lipTG') || ['pal', 'ole', 'ste'], di = 'maltose', joined = false, qs = { n: 0, ok: 0 };
    if (!Array.isArray(tg) || tg.length !== 3 || !tg.every(function (k) { return FB[k]; })) tg = ['pal', 'ole', 'ste'];
    root.innerHTML = tabs([['tg', 'Triglycerides'], ['carb', 'Carbohydrates'], ['quiz', 'Quiz']], 'tg') + '<div id="lpB"></div>';
    wireTabs(root, function (t) { mode = t; ({ tg: tgTab, carb: carbTab, quiz: quizTab })[t](); });

    function tgTab() {
      var opts = FA.map(function (f) { return [f[0], f[1] + ' (' + f[2] + ')']; });
      $('#lpB').innerHTML = '<div class="tk-row">' + [0, 1, 2].map(function (i) { return B.sel('lpF' + i, 'Glycerol position ' + (i + 1), opts, tg[i]); }).join('') + '</div>' +
        '<div class="tk-chips" id="lpPre"><button data-p="ste,ste,ste">tristearin</button><button data-p="ole,ole,ole">triolein (olive-oil type)</button><button data-p="pal,ole,ste">POS (cocoa butter)</button><button data-p="lin,lin,aln">sunflower/linseed-like</button><button data-p="lau,lau,myr">coconut-like</button></div>' +
        '<div id="lpSvg" class="b2-scroll"></div><div id="lpOut"></div>';
      $('#lpPre').onclick = function (e) { var b = e.target.closest('[data-p]'); if (!b) return; b.dataset.p.split(',').forEach(function (k, i) { $('#lpF' + i).value = k; }); draw(); };
      B.live($('#lpB'), draw);
      function draw() {
        tg = [0, 1, 2].map(function (i) { return $('#lpF' + i).value; }); B.store('lipTG', tg);
        var fs = tg.map(function (k) { return FB[k]; });
        B.out('lpSvg', tgSVG(fs));
        var C = 3 + fs.reduce(function (a, f) { return a + f[3]; }, 0), H = 8 - 6 + fs.reduce(function (a, f) { return a + f[4]; }, 0), M = mr({ C: C, H: H, O: 6 }), db = fs.reduce(function (a, f) { return a + f[5].length; }, 0);
        var unsat = fs.filter(function (f) { return f[5].length; }).length;
        var state = unsat === 0 ? ['solid fat', 'All three chains are saturated and straight, so the molecules pack closely; London forces between the long chains are strong. Melting points of simple saturated triglycerides are roughly 45–75 °C.'] :
          unsat === 1 ? ['soft solid, near the borderline', 'One kinked cis-unsaturated chain disrupts packing. Mixed fats like this (e.g. cocoa butter, mostly POS/SOS) melt around 30–37 °C, close to body temperature.'] :
            ['liquid oil', 'Two or more cis double-bond kinks stop the chains packing closely, so the London forces are weaker and the melting point is below room temperature (triolein melts at about 5 °C).'];
        var macids = fs.map(function (f) { return mr({ C: f[3], H: f[4], O: 2 }); }), group = {};
        fs.forEach(function (f) { group[f[0]] = (group[f[0]] || 0) + 1; });
        var acidList = Object.keys(group).map(function (k) { var f = FB[k], n = group[k]; return (n > 1 ? n + ' ' : '') + chem(rFormula(f) + 'COOH'); }).join(' + ');
        var soapList = Object.keys(group).map(function (k) { var f = FB[k], n = group[k]; return (n > 1 ? n + ' ' : '') + chem(rFormula(f)) + 'COO<sup>−</sup>Na<sup>+</sup>'; }).join(' + ');
        var tgF = chem('C' + C + 'H' + H + 'O6');
        var hC = C, hH = H + 2 * db;
        B.out('lpOut', '<div class="tk-kpi"><div><small>Molecular formula</small><b>' + tgF + '</b></div><div><small>M<sub>r</sub></small><b>' + M.toFixed(1) + '</b></div><div><small>C=C double bonds</small><b>' + db + '</b></div><div><small>At room temperature</small><b style="font-size:17px">' + state[0] + '</b></div></div>' +
          '<p class="tk-note">Formula = glycerol C₃H₈O₃ + ' + fs.map(function (f) { return chem('C' + f[3] + 'H' + f[4] + 'O2'); }).join(' + ') + ' − 3 H₂O (one water lost per ester link). M<sub>r</sub>: 92.09 + ' + macids.map(function (m) { return m.toFixed(2); }).join(' + ') + ' − 3 × 18.02 = ' + M.toFixed(2) + '.</p>' +
          '<p>' + state[1] + '</p>' +
          '<div class="b2-scroll"><table class="tk-t" style="min-width:520px"><thead><tr><th>Position</th><th>Fatty acid</th><th>R in RCOOH</th><th>m.p. of the acid</th></tr></thead><tbody>' + fs.map(function (f, i) { return '<tr><td>' + (i + 1) + '</td><td>' + f[1] + ' ' + f[2] + '</td><td>' + f[7] + '–</td><td>' + f[6] + ' °C</td></tr>'; }).join('') + '</tbody></table></div>' +
          '<h3>Unsaturation (iodine or bromine)</h3><p>Each C=C adds one I₂ (or Br₂), so 1 mol of this fat reacts with <b>' + db + ' mol I₂</b>' + (db ? ': it decolourises bromine water.' : '; bromine water stays orange.') + ' Iodine number (g of I₂ per 100 g of fat) = 100 × ' + db + ' × 253.8 ÷ ' + M.toFixed(1) + ' = <b>' + (100 * db * 253.8 / M).toFixed(0) + '</b>. Higher iodine number → more unsaturated.</p>' +
          '<h3>Hydrolysis</h3><div class="tk-eq" style="font-size:16px">' + tgF + ' + 3H₂O → C₃H₅(OH)₃ + ' + acidList + '</div><p>Heat with dilute acid (catalyst), or use the enzyme <b>lipase</b> (in digestion). The ester links break, giving glycerol and the free fatty acids.</p>' +
          '<h3>Saponification</h3><div class="tk-eq" style="font-size:16px">' + tgF + ' + 3NaOH → C₃H₅(OH)₃ + ' + soapList + '</div><p>Boiling with NaOH(aq) gives glycerol and the sodium salts of the fatty acids: soap. The ionic head dissolves in water and the long hydrocarbon tail in grease.</p>' +
          (db ? '<h3>Hydrogenation</h3><div class="tk-eq" style="font-size:16px">' + tgF + ' + ' + (db > 1 ? db : '') + 'H₂ → ' + chem('C' + hC + 'H' + hH + 'O6') + ' &nbsp;<span class="tk-note">(Ni catalyst, about 150 °C)</span></div><p>Adding H₂ across the C=C bonds straightens the chains and raises the melting point: this is how oils were hardened into margarine. Partial hydrogenation also isomerises some cis bonds to <b>trans</b>, giving trans fats (straighter chains, linked to heart disease).</p>' : '') +
          '<p class="tk-note">Simplified: real fats are mixtures of many triglycerides, and their melting behaviour also depends on chain position and crystal form. The state given here is a rule of thumb.</p>');
      }
    }

    function carbTab() {
      $('#lpB').innerHTML = '<h3 style="margin-top:4px">α- and β-glucose</h3><div class="tk-grid2"><div>' + oneRing('aglc') + '<p class="tk-note"><b>α-glucose</b>: OH on C1 <b>below</b> the ring (opposite side to the CH₂OH on C5).</p></div><div>' + oneRing('bglc') + '<p class="tk-note"><b>β-glucose</b>: OH on C1 <b>above</b> the ring (same side as the CH₂OH).</p></div></div>' +
        '<p class="tk-note">Haworth projections: the thick edge is nearest you; H atoms on the ring carbons are left out. Both forms interconvert in water through the open-chain form, which has an aldehyde group at C1.</p>' +
        '<h3>Build a disaccharide</h3><div class="tk-chips" id="lpDs">' + Object.keys(DI).map(function (k) { return '<button data-d="' + k + '"' + (k === di ? ' style="border-color:#1f5fd1"' : '') + '>' + k + '</button>'; }).join('') + '</div>' +
        '<div id="lpDv" class="b2-scroll"></div><div class="tk-row"><button class="tk-btn pri" id="lpJ">Join (condensation)</button><button class="tk-btn" id="lpH">Hydrolyse</button></div><div id="lpDo"></div>' +
        '<h3>Polysaccharides</h3><div class="tk-chips" id="lpPs"><button data-k="amylose">amylose</button><button data-k="amylopectin">amylopectin</button><button data-k="glycogen">glycogen</button><button data-k="cellulose">cellulose</button></div><div id="lpPv" class="b2-scroll"></div>' +
        '<table class="tk-t"><thead><tr><th>Polymer</th><th>Monomer and links</th><th>Shape and job</th></tr></thead><tbody>' +
        '<tr><td>amylose (starch, 20–30%)</td><td>α-glucose, α-1,4</td><td>unbranched helix; compact energy store in plants</td></tr><tr><td>amylopectin (starch, 70–80%)</td><td>α-glucose, α-1,4 + α-1,6 branches</td><td>branched; many ends, so glucose is released quickly</td></tr>' +
        '<tr><td>glycogen</td><td>α-glucose, α-1,4 + more α-1,6 branches</td><td>very branched, compact; energy store in animals (liver, muscle)</td></tr><tr><td>cellulose</td><td>β-glucose, β-1,4</td><td>straight chains, H-bonded into microfibrils; strong plant cell walls</td></tr></tbody></table>' +
        '<div class="tk-grid2"><div class="tk-box"><b>Condensation and hydrolysis</b><p>n C₆H₁₂O₆ → (C₆H₁₀O₅)ₙ + n H₂O (roughly: n − 1 waters for a chain of n). Hydrolysis adds the water back: boil with dilute HCl, or use enzymes: amylase (starch → maltose), then maltase (maltose → glucose).</p></div>' +
        '<div class="tk-box"><b>Tests</b><p><b>Benedict’s / Fehling’s</b> (warm): reducing sugars turn the blue Cu²⁺ solution to a brick-red precipitate of Cu₂O. All monosaccharides, maltose and lactose are reducing; sucrose is not until it is hydrolysed (boil with dilute HCl, neutralise with NaHCO₃, then test).<br><b>Iodine</b> (in KI): orange-brown → <b>blue-black</b> with starch (the iodine sits inside the amylose helix).</p></div></div>';
      $('#lpDs').onclick = function (e) { var b = e.target.closest('[data-d]'); if (!b) return; di = b.dataset.d; joined = false; $$('#lpDs button').forEach(function (x) { x.style.borderColor = x === b ? '#1f5fd1' : ''; }); dr(); };
      $('#lpJ').onclick = function () { joined = true; dr(); }; $('#lpH').onclick = function () { joined = false; dr(true); };
      $('#lpDv').onclick = function (e) { if (e.target.closest('[data-join]')) { joined = true; dr(); } };
      $('#lpPs').onclick = function (e) { var b = e.target.closest('[data-k]'); if (b) B.out('lpPv', polySVG(b.dataset.k)); };
      B.out('lpPv', polySVG('amylose'));
      function dr(hyd) {
        var D = DI[di];
        B.out('lpDv', diSVG(di, joined));
        $('#lpJ').disabled = joined; $('#lpH').disabled = !joined;
        var mono = D[9].split(' + ').map(function (x) { return x.replace(/^[αβ]-/, ''); });
        B.out('lpDo', joined ? '<div class="tk-box"><p><b>' + D[0] + '</b>: ' + D[9] + ', joined by an <b>' + D[7] + '</b>. The OH on ' + D[3] + ' of the first sugar and the OH on ' + D[6] + ' of the second react; one H₂O is lost (condensation).</p><div class="tk-eq" style="font-size:16px">C₆H₁₂O₆ + C₆H₁₂O₆ → C₁₂H₂₂O₁₁ + H₂O</div>' +
          '<p>M<sub>r</sub>: 2 × 180.2 − 18.0 = 342.3. ' + (D[8] ? 'Reducing sugar: the second ring still has a free anomeric carbon, which can open to an aldehyde, so Benedict’s turns brick-red.' : '<b>Non-reducing</b>: both anomeric carbons (glucose C1 and fructose C2) are tied up in the bond, so neither ring can open. Benedict’s stays blue.') + '</p>' +
          (di === 'cellobiose' || di === 'lactose' ? '<p class="tk-note">For a β-1,4 link the second sugar is drawn upside down, so its C4 OH points up towards the C1 OH above the first ring. This is why alternate glucose units are flipped in cellulose.</p>' : '') + (di === 'sucrose' ? '<p class="tk-note">The fructose ring is drawn turned over (C2 on the left, its OH pointing down) so the two reacting OH groups face each other.</p>' : '') + '</div>' :
          '<div class="tk-box"><p>' + (hyd ? '<b>Hydrolysed</b>: water added back across the glycosidic bond (boil with dilute acid, or use ' + D[10] + '), giving ' + mono.join(' and ') + '.</p><div class="tk-eq" style="font-size:16px">C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ + C₆H₁₂O₆</div><p>' : '') + 'The two OH groups that react are in red. Tap one of them, or “Join”, to make the glycosidic bond.</p></div>');
      }
      dr();
    }
    function oneRing(key) { var r = ring(key, 30, 30, 1.25, false, null, null); return '<svg class="tk-svg b2-svg" viewBox="0 0 220 210" role="img" aria-label="' + SUGAR[key].n + ' Haworth projection" style="max-width:300px">' + r.s + '<text x="110" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#121a24">' + SUGAR[key].n + '</text></svg>'; }

    function quizTab() {
      var order = shuffle(LQ.map(function (_, i) { return i; })), pos = 0;
      function next() {
        var q = LQ[order[pos % order.length]], opts = shuffle(q[1]); pos++;
        $('#lpB').innerHTML = '<div class="tk-row" style="justify-content:space-between"><div><span class="tk-tag">Question ' + pos + '</span></div><div class="tk-note">This session: ' + qs.ok + ' / ' + qs.n + '</div></div><p class="b2-q">' + q[0] + '</p><div class="tk-opts" id="lpO">' + opts.map(function (o) { return '<button data-v="' + esc(o) + '">' + esc(o) + '</button>'; }).join('') + '</div><div id="lpR"></div><div class="tk-row"><button class="tk-btn" id="lpN">Next question</button></div>';
        var done = false;
        $('#lpO').onclick = function (e) {
          var b = e.target.closest('[data-v]'); if (!b || done) return; done = true; var v = b.dataset.v, ok = v === q[1][0]; qs.n++; if (ok) qs.ok++;
          $$('#lpO button').forEach(function (x) { x.disabled = true; if (x.dataset.v === q[1][0]) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
          B.out('lpR', '<div class="tk-box"><p class="' + (ok ? 'tk-good">Right.' : 'tk-bad">Not quite: ' + esc(q[1][0]) + '.') + '</p>' + (!ok && q[3][v] ? '<div class="tk-mis">' + q[3][v] + '</div>' : '') + '<p>' + q[2] + '</p></div>');
        };
        $('#lpN').onclick = next;
      }
      next();
    }
    tgTab();
  });
})();
