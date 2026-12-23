// Bondline landing page: one WebGL canvas behind the whole page.
//   Hero: a glossy caffeine molecule in front of the wordmark. Ink follows the pointer (or wanders by itself on phones);
//   wherever it flows, the 3D model is shown as its bond-line drawing.
//   Below: small 3D objects sit in the .lp-obj boxes, and the ink uncovers patches of colour.
// Loaded by landing.js. Without WebGL the page keeps its plain HTML version. With reduced motion nothing moves by itself.
window.BL_ink = function (lp, T, reduce) {
  'use strict';
  var cv = lp.querySelector('.lp-gl'), hero = lp.querySelector('.lp-hero'), word = lp.querySelector('.lp-word');
  var story = lp.querySelector('.lp-3d'), lilac = lp.querySelector('.lp-lilac'), dark = lp.querySelector('.lp-final');
  var R; try { R = new T.WebGLRenderer({ canvas: cv, alpha: true, antialias: false, powerPreference: 'high-performance' }); } catch (e) { return false; }
  if (!R.capabilities.isWebGL2) { R.dispose(); return false; }
  R.outputEncoding = T.LinearEncoding; R.autoClear = false; R.setClearColor(0, 0);
  var C = { coral: '#ff5a3c', ink: '#0e0f1a', lilac: '#cdb4ff', blue: '#2f45ff', pearl: '#f4f1ff', mint: '#7de8c0', red: '#b3002d' };
  var lerp = function (a, b, t) { return a + (b - a) * t; }, clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  // ---------- light: a dark studio with soft boxes, for the glossy reflections ----------
  var env = (function () {
    var s = new T.Scene(), box = new T.BoxGeometry(1, 1, 1);
    s.add(new T.Mesh(new T.BoxGeometry(20, 20, 20), new T.MeshBasicMaterial({ color: 0x7d7d92, side: T.BackSide })));
    [[0, 9, 0, 9, .2, 5, 7], [-9, 2, 2, .2, 7, 4, 5], [9, 0, -2, .2, 9, 2, 6], [2, -1, 9, 3, 6, .2, 3.4], [-4, 3, 9, 1, 8, .2, 5]].forEach(function (b) {
      var m = new T.Mesh(box, new T.MeshBasicMaterial({ color: new T.Color(b[6], b[6], b[6]) })); m.position.set(b[0], b[1], b[2]); m.scale.set(b[3], b[4], b[5]); s.add(m);
    });
    var g = new T.PMREMGenerator(R), t = g.fromScene(s, .02).texture; g.dispose(); return t;
  })();
  function gloss(c, o) { return new T.MeshPhysicalMaterial(Object.assign({ color: new T.Color(c).convertSRGBToLinear(), roughness: .22, metalness: 0, clearcoat: 1, clearcoatRoughness: .06, envMap: env, envMapIntensity: .85 }, o || {})); }
  function lights(s) { s.add(new T.HemisphereLight(0xffffff, 0x8a7fa8, .55)); var d = new T.DirectionalLight(0xffffff, 1.1); d.position.set(-4, 6, 7); s.add(d); }
  var M = { ink: gloss(C.ink), pearl: gloss(C.pearl), blue: gloss(C.blue), lilac: gloss('#a87bff'), mint: gloss(C.mint), red: gloss(C.red), glass: gloss('#ffffff', { transparent: true, opacity: .22, roughness: .04, side: T.DoubleSide, depthWrite: false, envMapIntensity: 1.5 }) };
  var sph = new T.SphereGeometry(1, 40, 28), cyl = new T.CylinderGeometry(1, 1, 1, 20), UP = new T.Vector3(0, 1, 0);
  function stick(a, b, r, mat) { var d = b.clone().sub(a), m = new T.Mesh(cyl, mat); m.scale.set(r, d.length(), r); m.position.copy(a).add(b).multiplyScalar(.5); m.quaternion.setFromUnitVectors(UP, d.normalize()); return m; }

  // ---------- molecules (3D coordinates in ångström, MMFF-optimised; bonds: from, to, order, in a ring) ----------
  var CAF = { a: [['C', -2.34, 2.12, 0], ['N', -1.36, 1.06, 0], ['C', 0, 1.4, 0], ['O', .42, 2.56, 0], ['C', .86, .27, 0], ['C', .4, -1.01, 0], ['N', 1.42, -1.91, 0], ['C', 2.51, -1.18, 0], ['N', 2.22, .16, 0], ['C', 3.17, 1.24, 0], ['N', -.94, -1.3, 0], ['C', -1.39, -2.69, 0], ['C', -1.87, -.26, 0], ['O', -3.09, -.47, 0], ['H', -2.97, 2.03, -.89], ['H', -2.97, 2.03, .89], ['H', -1.88, 3.12, 0], ['H', 3.53, -1.55, 0], ['H', 4.18, .84, 0], ['H', 3.01, 1.84, .9], ['H', 3.01, 1.84, -.9], ['H', -2.48, -2.76, 0], ['H', -1, -3.18, .89], ['H', -1, -3.18, -.89]],
    b: [[0, 1, 1, 0], [1, 2, 1, 1], [2, 3, 2, 0], [2, 4, 1, 1], [4, 5, 2, 1], [5, 6, 1, 1], [6, 7, 2, 1], [7, 8, 1, 1], [8, 9, 1, 0], [5, 10, 1, 1], [10, 11, 1, 0], [10, 12, 1, 1], [12, 13, 2, 0], [12, 1, 1, 1], [8, 4, 1, 1], [0, 14, 1, 0], [0, 15, 1, 0], [0, 16, 1, 0], [7, 17, 1, 0], [9, 18, 1, 0], [9, 19, 1, 0], [9, 20, 1, 0], [11, 21, 1, 0], [11, 22, 1, 0], [11, 23, 1, 0]] };
  var ACID = { a: [['C', -1.41, -.22, 0], ['C', .07, -.06, 0], ['O', .9, -.96, 0], ['O', .45, 1.23, 0], ['H', -1.84, .24, -.9], ['H', -1.66, -1.28, 0], ['H', -1.84, .24, .9], ['H', 1.43, 1.19, 0]], b: [[0, 1, 1, 0], [1, 2, 2, 0], [1, 3, 1, 0], [0, 4, 1, 0], [0, 5, 1, 0], [0, 6, 1, 0], [3, 7, 1, 0]] };
  var at = function (m, i) { return new T.Vector3(m.a[i][1], m.a[i][2], m.a[i][3]); };
  function side(m, b) { var d = at(m, b[1]).sub(at(m, b[0])).normalize(); return new T.Vector3(-d.y, d.x, 0); }
  function model(m) {
    var g = new T.Group(), RAD = { C: .46, H: .29, N: .46, O: .46 }, MAT = { C: M.ink, H: M.pearl, N: M.blue, O: M.red };
    m.a.forEach(function (x, i) { var s = new T.Mesh(sph, MAT[x[0]]); s.position.copy(at(m, i)); s.scale.setScalar(RAD[x[0]]); g.add(s); });
    m.b.forEach(function (b) {
      var p = at(m, b[0]), q = at(m, b[1]), n = side(m, b).multiplyScalar(.15);
      if (b[2] === 2) { g.add(stick(p.clone().add(n), q.clone().add(n), .075, M.pearl)); g.add(stick(p.clone().sub(n), q.clone().sub(n), .075, M.pearl)); } else g.add(stick(p, q, .115, M.pearl));
    });
    return g;
  }
  function letter(s) {
    var c = document.createElement('canvas'); c.width = c.height = 128; var x = c.getContext('2d');
    x.fillStyle = C.ink; x.beginPath(); x.arc(64, 64, 50, 0, 7); x.fill(); x.fillStyle = '#fff'; x.font = '600 88px "Bricolage Grotesque",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(s, 64, 69);
    var k = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(c), depthTest: false, transparent: true })); k.scale.setScalar(.92); k.renderOrder = 2; return k;
  }
  // The same molecule as a bond-line drawing: carbons are corners, hydrogens on carbon are left out.
  function drawing(m) {
    var g = new T.Group(), w = new T.MeshBasicMaterial({ color: 0xffffff }), ring = [new T.Vector3(-.48, .02, 0), new T.Vector3(1.48, -.73, 0)];
    m.b.forEach(function (b) {
      if (m.a[b[0]][0] === 'H' || m.a[b[1]][0] === 'H') return;
      var p = at(m, b[0]), q = at(m, b[1]), n = side(m, b), mid = p.clone().add(q).multiplyScalar(.5);
      if (b[2] === 2 && !b[3]) { n.multiplyScalar(.1); g.add(stick(p.clone().add(n), q.clone().add(n), .045, w)); g.add(stick(p.clone().sub(n), q.clone().sub(n), .045, w)); return; }
      g.add(stick(p, q, .045, w));
      if (b[2] === 2) { // the second line goes inside the five-membered ring, a little shorter
        if (ring[1].clone().sub(mid).dot(n) < 0) n.negate(); n.multiplyScalar(.21);
        var d = q.clone().sub(p).multiplyScalar(.14); g.add(stick(p.clone().add(n).add(d), q.clone().add(n).sub(d), .045, w));
      }
    });
    [].concat.apply([], m.b.map(function (b) { return [b[0], b[1]]; })).forEach(function (i, k, all) { if (all.indexOf(i) !== k || !/[NO]/.test(m.a[i][0])) return; var s = letter(m.a[i][0]); s.position.copy(at(m, i)); g.add(s); });
    return g;
  }

  // ---------- the objects ----------
  function lathe(p, mat) { return new T.Mesh(new T.LatheGeometry(p.map(function (v) { return new T.Vector2(v[0], v[1]); }), 56), mat); }
  var MAKE = {
    arrow: function () {
      var g = new T.Group(), c = new T.CubicBezierCurve3(new T.Vector3(-1.15, -.75, 0), new T.Vector3(-1.1, 1.35, .3), new T.Vector3(.95, 1.5, -.3), new T.Vector3(1.02, -.25, 0));
      g.add(new T.Mesh(new T.TubeGeometry(c, 70, .17, 22), M.blue)); var cap = new T.Mesh(sph, M.blue); cap.scale.setScalar(.17); cap.position.set(-1.15, -.75, 0); g.add(cap);
      var h = new T.Mesh(new T.ConeGeometry(.42, .72, 40), M.blue); h.position.set(1.02, -.5, 0); h.rotation.x = Math.PI; g.add(h);
      [-1.36, -.94].forEach(function (x) { var e = new T.Mesh(sph, M.ink); e.scale.setScalar(.15); e.position.set(x, -1.12, 0); g.add(e); }); return g;
    },
    molecule: function () { var g = model(ACID); g.scale.setScalar(.8); return g; },
    flask: function () {
      var g = new T.Group(); g.add(lathe([[0, -.98], [.93, -.98], [1, -.88], [.84, -.5], [.66, -.12], [.5, -.12], [0, -.12]], M.lilac));
      g.add(lathe([[0, -1.1], [1.02, -1.1], [1.16, -.98], [1.12, -.82], [.34, .62], [.32, 1.15], [.46, 1.24]], M.glass));
      var r = new T.Mesh(new T.TorusGeometry(.42, .055, 16, 48), M.pearl); r.rotation.x = Math.PI / 2; r.position.y = 1.23; g.add(r);
      [[.2, .12, .12], [-.12, .36, .09], [.06, .66, .07]].forEach(function (b) { var s = new T.Mesh(sph, M.lilac); s.position.set(b[0], b[1], 0); s.scale.setScalar(b[2]); g.add(s); }); return g;
    },
    peaks: function () { // an ethyl group: a quartet (1:3:3:1, 2H) and a triplet (1:2:1, 3H)
      var g = new T.Group(); [[-1.15, .35], [-.88, 1.05], [-.61, 1.05], [-.34, .35], [.5, 1.05], [.8, 2.1], [1.1, 1.05]].forEach(function (p) { var h = p[1], b = new T.Mesh(cyl, M.mint), t = new T.Mesh(sph, M.mint); b.scale.set(.115, h, .115); b.position.set(p[0], h / 2 - 1, 0); t.scale.setScalar(.115); t.position.set(p[0], h - 1, 0); g.add(b, t); });
      var s = stick(new T.Vector3(-1.45, -1, 0), new T.Vector3(1.4, -1, 0), .09, M.ink); g.add(s); return g;
    },
    orbital: function () {
      var g = new T.Group(), p = []; for (var i = 0; i <= 26; i++) { var t = i / 26; p.push([Math.sin(t * Math.PI) * .46 * Math.pow(t, .55) + .001, t * 1.28]); }
      for (var k = 0; k < 4; k++) { var l = lathe(p, k % 2 ? M.lilac : M.blue); l.rotation.z = Math.PI / 4 + k * Math.PI / 2; g.add(l); } var n = new T.Mesh(sph, M.pearl); n.scale.setScalar(.12); g.add(n); return g;
    },
    cards: function () {
      var g = new T.Group(), s = new T.Shape(), w = .74, h = 1, r = .14; s.moveTo(-w + r, -h); s.lineTo(w - r, -h); s.quadraticCurveTo(w, -h, w, -h + r); s.lineTo(w, h - r); s.quadraticCurveTo(w, h, w - r, h); s.lineTo(-w + r, h); s.quadraticCurveTo(-w, h, -w, h - r); s.lineTo(-w, -h + r); s.quadraticCurveTo(-w, -h, -w + r, -h);
      var geo = new T.ExtrudeGeometry(s, { depth: .07, bevelEnabled: true, bevelSize: .03, bevelThickness: .03, bevelSegments: 4, curveSegments: 10 });
      [[M.blue, .3, -.34], [M.mint, 0, 0], [M.pearl, -.3, .34]].forEach(function (c) { var m = new T.Mesh(geo, c[0]); m.rotation.z = c[1]; m.position.set(-c[1] * 1.7, -Math.abs(c[1]) * .3, c[2]); g.add(m); });
      var hex = new T.Mesh(new T.TorusGeometry(.36, .055, 12, 6), M.ink); hex.position.set(.51, -.09, .46); hex.rotation.z = -.3 + Math.PI / 6; g.add(hex); g.scale.setScalar(.95); return g;
    }
  };
  var objs = [].map.call(lp.querySelectorAll('.lp-obj'), function (el, i) {
    var s = new T.Scene(), g = MAKE[el.dataset.obj](); lights(s); s.add(g); var o = { el: el, s: s, g: g, spin: 0, over: 0, on: false, i: i }, host = el.closest('a,button') || el;
    host.addEventListener('pointerenter', function () { o.on = true; }); host.addEventListener('pointerleave', function () { o.on = false; }); return o;
  });
  var ocam = new T.PerspectiveCamera(30, 1, .1, 50); ocam.position.z = 6.4;

  // ---------- hero scenes: the same pose twice ----------
  var cam = new T.PerspectiveCamera(30, 1, .1, 80); cam.position.z = 14;
  var none = new T.Scene(), drawn = false, sA = new T.Scene(), sB = new T.Scene(), gA = model(CAF), gB = drawing(CAF); lights(sA); sA.add(gA); sB.add(gB);

  // ---------- ink: a small feedback texture that fades, spreads and drips ----------
  var quad = new T.Mesh(new T.PlaneGeometry(2, 2)), qs = new T.Scene(), qc = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); quad.frustumCulled = false; qs.add(quad);
  var VS = 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
  var NOISE = 'float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}';
  var opt = { depthBuffer: false, minFilter: T.LinearFilter, magFilter: T.LinearFilter }, ia = new T.WebGLRenderTarget(4, 4, opt), ib = new T.WebGLRenderTarget(4, 4, opt);
  var inkM = new T.ShaderMaterial({ depthTest: false, vertexShader: VS, uniforms: { t: { value: null }, a: { value: new T.Vector2() }, b: { value: new T.Vector2() }, asp: { value: 1 }, r: { value: .1 }, k: { value: .98 }, z: { value: 0 }, sh: { value: 0 }, on: { value: 0 } },
    fragmentShader: 'varying vec2 v;uniform sampler2D t;uniform vec2 a,b;uniform float asp,r,k,z,sh,on;' + NOISE + 'void main(){vec2 q=v*vec2(asp,1.);vec2 w=vec2(n(q*5.+z*.35),n(q*5.+31.-z*.3))-.5;float o=texture2D(t,v+w*.0065+vec2(0.,.0012+sh)).r*k-.0015;vec2 s=vec2(asp,1.),p=v*s,A=a*s,B=b*s,d=B-A;float u=clamp(dot(p-A,d)/max(dot(d,d),1e-6),0.,1.);float e=length(p-A-d*u)/(r*(.8+.45*n(q*7.+z)));gl_FragColor=vec4(max(o,on*exp(-e*e*1.25)),0.,0.,1.);}' });
  var big = { }, wordTex = new T.CanvasTexture(document.createElement('canvas')); wordTex.minFilter = T.LinearFilter; wordTex.generateMipmaps = false;
  var mix = new T.ShaderMaterial({ depthTest: false, transparent: true, blending: T.NoBlending, vertexShader: VS,
    uniforms: { A: { value: null }, B: { value: null }, I: { value: null }, W: { value: wordTex }, res: { value: new T.Vector2() }, hy: { value: new T.Vector2() }, hb2: { value: 130 }, y1: { value: 0 }, y2: { value: 0 }, intro: { value: 0 }, sc: { value: 0 }, vel: { value: 0 }, z: { value: 0 },
      cc: { value: new T.Color(C.coral) }, ci: { value: new T.Color(C.ink) }, cl: { value: new T.Color(C.lilac) } },
    fragmentShader: 'varying vec2 v;uniform sampler2D A,B,I,W;uniform vec2 res,hy;uniform float hb2,y1,y2,intro,sc,vel,z;uniform vec3 cc,ci,cl;' + NOISE +
      'vec3 tint(vec2 p){float s=max(res.x/5.,150.);vec2 c=floor(p/s);float g=mod(c.x*2.+c.y*3.,5.);return g<1.?vec3(.49,.91,.75):g<2.?vec3(.80,.71,1.):g<3.?vec3(1.,.83,.42):g<4.?vec3(.56,.80,1.):vec3(1.,.68,.82);}' +
      // honeycomb reveal: distance to the nearest cell centre
      'float hexd(vec2 p,out vec2 id){vec2 s=vec2(1.,1.7320508);vec2 a=mod(p,s)-s*.5,b=mod(p-s*.5,s)-s*.5;vec2 g=dot(a,a)<dot(b,b)?a:b;id=p-g;return length(g);}' +
      'void main(){vec2 p=vec2(v.x,1.-v.y)*res;float wob=sin(p.x*.009+z*1.4)*vel;float ink=texture2D(I,v).r;float hb=hy.x+hy.y;bool H=p.y<hb;' +
      'if(H){ink*=smoothstep(0.,70.,p.y-hy.x-26.)*smoothstep(0.,90.,hb-hb2-p.y);}' +
      'float m=smoothstep(.3,.3+max(fwidth(ink)*1.4,.004),ink);vec4 a=texture2D(A,v),b=texture2D(B,v);vec3 lo,hi;' +
      'if(H){float w=texture2D(W,vec2(v.x,1.-(p.y-hy.x)/hy.y)).a;lo=mix(cc,ci,w);hi=mix(ci,cc,w);hi=b.rgb+hi*(1.-b.a);lo=a.rgb+lo*(1.-a.a);}' +
      'else{float y=p.y+wob;float l=clamp(y-y1+.5,0.,1.),D=clamp(y-y2+.5,0.,1.);lo=mix(mix(cc,cl,l),ci,D);hi=mix(mix(tint(p+vec2(0.,sc)),vec3(1.),.45*l),vec3(.16,.13,.36),D);lo=a.rgb+lo*(1.-a.a);hi=a.rgb+hi*(1.-a.a);}' +
      'float al=1.;if(intro<1.){vec2 id;float s=max(res.x/26.,30.);float d=hexd((p-res*.5)/s,id);float t=clamp(intro*2.1-length(id*s)/length(res)*2.,0.,1.);al=step(d,t*.66);float rim=step(d,t*.66)*step(t*.66-.13,d)*step(t,.98);lo=mix(lo,ci,rim);hi=mix(hi,ci,rim);}' +
      'gl_FragColor=vec4(mix(lo,hi,m),1.)*al;}' });

  // ---------- size and the wordmark texture ----------
  var W = 0, H = 0, dpr = 1, quality = Math.min(devicePixelRatio || 1, innerWidth < 900 ? 1.75 : 1.5);
  function drawWord() {
    var c = wordTex.image, r = hero.getBoundingClientRect(), k = Math.min(dpr, 1.5); c.width = Math.round(r.width * k); c.height = Math.round(r.height * k);
    var x = c.getContext('2d'), st = getComputedStyle(word), fs = parseFloat(st.fontSize); x.scale(k, k); x.font = '700 ' + fs + 'px "Bricolage Grotesque",sans-serif'; if ('letterSpacing' in x) x.letterSpacing = st.letterSpacing;
    [].forEach.call(word.children, function (s) { var q = s.getBoundingClientRect(), m = x.measureText(s.textContent), up = m.fontBoundingBoxAscent || fs * .93, dn = m.fontBoundingBoxDescent || fs * .27; x.fillText(s.textContent, q.left - r.left, q.top - r.top + (q.height - up - dn) / 2 + up); });
    wordTex.dispose(); wordTex.needsUpdate = true;
  }
  function size() {
    W = lp.clientWidth; H = cv.clientHeight; dpr = quality; R.setPixelRatio(dpr); R.setSize(W, H, false);
    var w = Math.round(W * dpr), h = Math.round(H * dpr);
    if (big.a) { big.a.dispose(); big.b.dispose(); }
    big.a = new T.WebGLMultisampleRenderTarget(w, h, { format: T.RGBAFormat }); big.b = new T.WebGLMultisampleRenderTarget(w, h, { format: T.RGBAFormat }); big.a.samples = big.b.samples = 4;
    big.a.texture.encoding = T.sRGBEncoding;
    var iw = Math.round(W / 4), ih = Math.round(H / 4); ia.setSize(iw, ih); ib.setSize(iw, ih);
    cam.aspect = W / H; cam.updateProjectionMatrix(); mix.uniforms.res.value.set(W, H); inkM.uniforms.asp.value = W / H; mix.uniforms.hb2.value = lp.querySelector('.lp-bar').offsetHeight + 16; drawWord();
  }

  // ---------- pointer ----------
  var tx = .5, ty = .5, ix = .5, iy = .5, seen = -1e9, px = 0, py = 0;
  lp.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse' || !reduce) { tx = e.clientX / W; ty = 1 - e.clientY / H; if (performance.now() - seen > 2500) { ix = tx; iy = ty; } seen = performance.now(); } }, { passive: true });
  lp.addEventListener('touchmove', function (e) { var t = e.touches[0]; tx = t.clientX / W; ty = 1 - t.clientY / H; if (performance.now() - seen > 2500) { ix = tx; iy = ty; } seen = performance.now(); }, { passive: true });

  // ---------- loop ----------
  var t0 = performance.now(), last = t0, y0 = lp.scrollTop, vel = 0, slow = 0, count = 0, ready = false, dead = false;
  function pass(mat, target) { quad.material = mat; R.setRenderTarget(target); R.render(qs, qc); }
  function frame(now) {
    if (dead) return;
    if (document.documentElement.classList.contains('lp-off')) { dead = true; R.dispose(); return; }
    requestAnimationFrame(frame);
    var raw = now - last, dt = Math.min(.05, raw / 1000); last = now;
    if (cv.clientHeight !== H || lp.clientWidth !== W) size();
    var hr = hero.getBoundingClientRect(), sr = story.getBoundingClientRect(), fr = dark.getBoundingClientRect(), t = (now - t0) / 1000, y = lp.scrollTop, dy = y - y0; y0 = y;
    if ((sr.top <= 0 && sr.bottom >= H) || fr.bottom < 0) return;                       // hidden behind an opaque section
    // If the device can't keep up, draw fewer pixels.
    if (ready && raw < 400) { count++; if (raw > 30) slow++; if (count > 50) { if (slow > 25 && quality > .8) { quality = Math.max(.75, quality * .72); size(); } count = slow = 0; } }
    vel = lerp(vel, reduce ? 0 : clamp(Math.abs(dy) * .5, 0, 26), .1);
    var inHero = hr.bottom > 60, idle = now - seen > 2500, gx = tx, gy = ty;
    if (idle && inHero) { gx = .5 + Math.cos(t * .95) * (W < 760 ? .34 : .2); gy = 1 - (hr.top + hr.height * (.44 + .23 * Math.sin(t * 1.43))) / H; }
    // ink
    var ax = ix, ay = iy, e = 1 - Math.pow(.0008, dt); ix = lerp(ix, gx, e); iy = lerp(iy, gy, e); var U = inkM.uniforms, sp = Math.hypot((ix - ax) * W, (iy - ay) * H);
    U.t.value = ia.texture; U.a.value.set(ax, ay); U.b.value.set(ix, iy); U.z.value = t; U.k.value = Math.pow(.42, dt); U.sh.value = -dy / H;
    U.r.value = (inHero ? (W < 760 ? .105 : .135) : .1) * (.75 + Math.min(.5, sp / 60)); U.on.value = reduce || (idle && !inHero) || t < 1 ? 0 : 1;
    pass(inkM, ib); var s = ia; ia = ib; ib = s;
    // hero molecule, twice
    big.a.viewport.set(0, 0, big.a.width, big.a.height); R.setRenderTarget(big.a); R.clear(); R.render(none, cam); // an empty render, so the cleared picture reaches the texture
    if (inHero) {
      var wh = 2 * 14 * Math.tan(Math.PI / 12), ww = wh * W / H, k = Math.min(.8, ww * .98 / 8.2), hp = clamp(-hr.top / hr.height, 0, 1), mt = reduce ? 0 : t;
      px = lerp(px, idle || reduce ? 0 : tx - .5, .05); py = lerp(py, idle || reduce ? 0 : ty - .5, .05);
      gA.scale.setScalar(k); gA.position.set(0, (.5 - (hr.top + hr.height * .44) / H) * wh, 0); gA.rotation.set(-.32 + Math.sin(mt * .5) * .16 - py * .5, .42 * Math.sin(mt * .37 + .8) + px * .8 + hp * 2.2, .16 + Math.sin(mt * .31) * .08 + hp * .5);
      gB.scale.copy(gA.scale); gB.position.copy(gA.position); gB.rotation.copy(gA.rotation);
      R.render(sA, cam); R.setRenderTarget(big.b); R.clear(); R.render(sB, cam); drawn = true;
    } else if (drawn) { R.setRenderTarget(big.b); R.clear(); R.render(none, cam); drawn = false; }
    // objects
    objs.forEach(function (o) {
      var r = o.el.getBoundingClientRect(); if (r.bottom < -20 || r.top > H + 20 || r.width < 2) return;
      o.over = lerp(o.over, o.on ? 1 : 0, .1); if (!reduce) o.spin += dt * (.35 + o.over * 3);
      o.g.rotation.set(.22 + (reduce ? 0 : Math.sin(t * .8 + o.i) * .1), -.28 + (reduce ? 0 : Math.sin(o.spin + o.i * 1.3) * .5), Math.sin(o.i * 2) * .1); var z = 1 + o.over * .12; o.g.parent.scale.setScalar(z);
      big.a.viewport.set(r.left * dpr, (H - r.bottom) * dpr, r.width * dpr, r.height * dpr); ocam.aspect = r.width / r.height; ocam.updateProjectionMatrix(); R.setRenderTarget(big.a); R.clearDepth(); R.render(o.s, ocam);
    });
    var V = mix.uniforms; V.A.value = big.a.texture; V.B.value = big.b.texture; V.I.value = ia.texture; V.hy.value.set(hr.top, hr.height); V.y1.value = lilac.getBoundingClientRect().top; V.y2.value = fr.top; V.sc.value = y; V.vel.value = vel; V.z.value = t; V.intro.value = reduce ? 1 : clamp(t / 1.5, 0, 1);
    pass(mix, null);
    if (!ready && V.intro.value >= 1) { ready = true; lp.classList.add('lp-inked'); }
  }
  size(); addEventListener('resize', function () { setTimeout(function () { if (!dead) size(); }, 60); });
  t0 = last = performance.now(); requestAnimationFrame(frame);
  return true;
};
