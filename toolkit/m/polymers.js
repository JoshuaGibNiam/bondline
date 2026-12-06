/* Bondline toolkit v45: polymers. Addition and condensation polymers, repeat units, degree of polymerisation, and a quiz. */
(function () {
  'use strict';
  var B = window.BLTK, $ = B.$, esc = B.esc;
  // addition: two backbone carbons, each [up, down]; condensation: monomers + repeat-unit text
  var P = [
    { n: 'poly(ethene)', t: 'add', mon: 'ethene', mf: 'C2H4', c: [['H', 'H'], ['H', 'H']], M: 28.05, use: 'Carrier bags (LDPE), bottles and pipes (HDPE).', end: 'Not biodegradable. Can be recycled (codes 2 and 4) or burned for energy.' },
    { n: 'poly(propene)', t: 'add', mon: 'propene', mf: 'C3H6', c: [['H', 'H'], ['H', 'CH₃']], M: 42.08, use: 'Crates, ropes, carpets, food containers.', end: 'Not biodegradable. Recyclable (code 5).' },
    { n: 'poly(chloroethene), PVC', t: 'add', mon: 'chloroethene', mf: 'C2H3Cl', c: [['H', 'H'], ['H', 'Cl']], M: 62.50, use: 'Window frames, pipes, cable insulation (rigid, or flexible with plasticisers).', end: 'Burning releases HCl gas (and can form dioxins), so incinerators need scrubbers.' },
    { n: 'poly(phenylethene), polystyrene', t: 'add', mon: 'phenylethene (styrene)', mf: 'C8H8', c: [['H', 'H'], ['H', 'C₆H₅']], M: 104.15, use: 'Foam packaging, disposable cups, insulation.', end: 'Not biodegradable; expanded foam is bulky and hard to recycle.' },
    { n: 'poly(tetrafluoroethene), PTFE', t: 'add', mon: 'tetrafluoroethene', mf: 'C2F4', c: [['F', 'F'], ['F', 'F']], M: 100.02, use: 'Non-stick pans, plumber’s tape, low-friction bearings.', end: 'Very unreactive, because C–F bonds are very strong.' },
    { n: 'poly(propenenitrile), acrylic', t: 'add', mon: 'propenenitrile', mf: 'C3H3N', c: [['H', 'H'], ['H', 'CN']], M: 53.06, use: 'Acrylic fibres for clothing.', end: 'Burning can release HCN.' },
    { n: 'poly(methyl 2-methylpropenoate), Perspex', t: 'add', mon: 'methyl 2-methylpropenoate', mf: 'C5H8O2', c: [['H', 'H'], ['CH₃', 'COOCH₃']], M: 100.12, use: 'Shatter-resistant “glass”, aquariums, signs.', end: 'Can be depolymerised back to the monomer by heating.' },
    { n: 'nylon-6,6', t: 'con', mon: 'hexanedioic acid + hexane-1,6-diamine', mf: '', lost: 'H₂O', link: 'amide', ru: '–NH–(CH₂)₆–NH–CO–(CH₂)₄–CO–', M: 226.32, use: 'Clothing, ropes, carpets, gear wheels.', end: 'Polyamide: can be hydrolysed by hot acid or alkali, so it is (slowly) degradable.' },
    { n: 'Kevlar', t: 'con', mon: 'benzene-1,4-diamine + benzene-1,4-dicarbonyl dichloride', mf: '', lost: 'HCl', link: 'amide', ru: '–NH–C₆H₄–NH–CO–C₆H₄–CO–', M: 238.24, use: 'Bulletproof vests, helmets, racing tyres.', end: 'Rigid chains line up and hydrogen-bond strongly between chains, giving great strength.' },
    { n: 'PET (Terylene)', t: 'con', mon: 'benzene-1,4-dicarboxylic acid + ethane-1,2-diol', mf: '', lost: 'H₂O', link: 'ester', ru: '–O–CH₂CH₂–O–CO–C₆H₄–CO–', M: 192.17, use: 'Drinks bottles, polyester clothing.', end: 'Polyester: hydrolysable. Widely recycled (code 1).' },
    { n: 'poly(lactic acid), PLA', t: 'con', mon: '2-hydroxypropanoic acid (lactic acid)', mf: '', lost: 'H₂O', link: 'ester', ru: '–O–CH(CH₃)–CO–', M: 72.06, use: 'Compostable cups, 3D-printing filament, dissolving stitches.', end: 'Made from plant sugars and biodegradable in industrial composting.' },
    { n: 'protein (polypeptide)', t: 'con', mon: '2-amino acids', mf: '', lost: 'H₂O', link: 'amide (peptide)', ru: '–NH–CHR–CO–', M: null, use: 'Enzymes, muscle, hair, silk.', end: 'Hydrolysed by proteases or by acid. <a href="#peptide">Build one →</a>' }
  ];
  function addSVG(p) {
    var s = '<svg class="tk-svg" viewBox="0 0 420 170" role="img" aria-label="Repeat unit of ' + esc(p.n) + '"><text x="70" y="98" font-size="64" fill="#3a4655" font-weight="300">[</text><text x="310" y="98" font-size="64" fill="#3a4655" font-weight="300">]</text><text x="345" y="125" font-size="18" font-style="italic">n</text>';
    s += '<line x1="40" y1="80" x2="120" y2="80" stroke="#3a4655" stroke-width="2.4"/><line x1="290" y1="80" x2="370" y2="80" stroke="#3a4655" stroke-width="2.4"/>';
    [160, 250].forEach(function (x, i) {
      var c = p.c[i];
      s += '<text x="' + x + '" y="86" text-anchor="middle" font-size="18" font-weight="700">C</text>';
      s += '<line x1="' + x + '" y1="66" x2="' + x + '" y2="40" stroke="#3a4655" stroke-width="2"/><line x1="' + x + '" y1="92" x2="' + x + '" y2="118" stroke="#3a4655" stroke-width="2"/>';
      s += '<text x="' + x + '" y="34" text-anchor="middle" font-size="15" font-weight="600" fill="' + (c[0] === 'H' ? '#3a4655' : '#d33f49') + '">' + c[0] + '</text><text x="' + x + '" y="138" text-anchor="middle" font-size="15" font-weight="600" fill="' + (c[1] === 'H' ? '#3a4655' : '#d33f49') + '">' + c[1] + '</text>';
    });
    s += '<line x1="120" y1="80" x2="148" y2="80" stroke="#3a4655" stroke-width="2.4"/><line x1="172" y1="80" x2="238" y2="80" stroke="#3a4655" stroke-width="2.4"/><line x1="262" y1="80" x2="290" y2="80" stroke="#3a4655" stroke-width="2.4"/>';
    return s + '</svg>';
  }
  function monSVG(p) {
    var s = '<svg class="tk-svg" viewBox="0 0 260 150" role="img" aria-label="Monomer"><text x="20" y="20" font-size="12" fill="#5a6878">monomer: ' + esc(p.mon) + '</text>';
    [90, 170].forEach(function (x, i) { var c = p.c[i]; s += '<text x="' + x + '" y="86" text-anchor="middle" font-size="18" font-weight="700">C</text><line x1="' + (x + (i ? 8 : -8)) + '" y1="90" x2="' + (x + (i ? 30 : -30)) + '" y2="112" stroke="#3a4655" stroke-width="2"/><line x1="' + (x + (i ? 8 : -8)) + '" y1="70" x2="' + (x + (i ? 30 : -30)) + '" y2="48" stroke="#3a4655" stroke-width="2"/><text x="' + (x + (i ? 38 : -38)) + '" y="44" text-anchor="middle" font-size="14" fill="' + (c[0] === 'H' ? '#3a4655' : '#d33f49') + '">' + c[0] + '</text><text x="' + (x + (i ? 38 : -38)) + '" y="128" text-anchor="middle" font-size="14" fill="' + (c[1] === 'H' ? '#3a4655' : '#d33f49') + '">' + c[1] + '</text>'; });
    return s + '<line x1="104" y1="76" x2="156" y2="76" stroke="#3a4655" stroke-width="2.4"/><line x1="104" y1="84" x2="156" y2="84" stroke="#3a4655" stroke-width="2.4"/></svg>';
  }
  B.def('polymers', function (root) {
    root.innerHTML = '<div class="tk-tabs"><button class="on" data-p="see">Explore</button><button data-p="quiz">Quiz: name the monomer</button></div><div id="poB"></div>';
    root.querySelector('.tk-tabs').onclick = function (e) { var b = e.target.closest('[data-p]'); if (!b) return; root.querySelectorAll('.tk-tabs button').forEach(function (x) { x.classList.toggle('on', x === b); }); b.dataset.p === 'see' ? see() : quiz(); };
    see();
    function see() {
      $('#poB').innerHTML = '<div class="tk-row">' + B.sel('poS', 'Polymer', P.map(function (p, i) { return [i, p.n + (p.t === 'add' ? ' (addition)' : ' (condensation)')]; }), 0) + B.field('poM', 'Polymer molar mass (to find n)', '100000', { unit: 'g mol⁻¹' }) + '</div><div id="poO"></div>';
      B.live($('#poB'), function () {
        var p = P[+$('#poS').value], Mp = +$('#poM').value, html;
        if (p.t === 'add') html = '<div class="tk-grid2"><div>' + monSVG(p) + '</div><div>' + addSVG(p) + '</div></div><p><b>Addition polymerisation:</b> the C=C π bond opens and monomers join end to end. No small molecule is lost, so the polymer has the same empirical formula as the monomer (' + B.chem(p.mf) + '). The repeat unit is two carbons from the C=C, with its substituents.</p>';
        else html = '<div class="tk-eq" style="font-size:20px">[' + esc(p.ru) + ']<sub><i>n</i></sub></div><p><b>Condensation polymerisation:</b> ' + esc(p.mon) + '. Each new <b>' + esc(p.link) + '</b> link releases a molecule of ' + p.lost + '. Monomers need two functional groups each, so chains can grow at both ends.</p>';
        html += '<table class="tk-t"><tbody><tr><th>Uses</th><td>' + esc(p.use) + '</td></tr><tr><th>Properties and disposal</th><td>' + p.end + '</td></tr>' + (p.M ? '<tr><th>Repeat unit molar mass</th><td>' + p.M + ' g mol⁻¹</td></tr>' + (Mp > 0 ? '<tr><th>Degree of polymerisation, n</th><td>' + Mp.toLocaleString() + ' ÷ ' + p.M + ' ≈ <b>' + Math.round(Mp / p.M).toLocaleString() + '</b> repeat units</td></tr>' : '') : '') + '</tbody></table>';
        B.out('poO', html);
      });
    }
    function quiz() {
      var add = P.filter(function (p) { return p.t === 'add'; }), score = 0, n = 0;
      function q() {
        var p = add[Math.floor(Math.random() * add.length)], opts = add.slice().sort(function () { return Math.random() - .5; }).slice(0, 4); if (opts.indexOf(p) < 0) opts[0] = p; opts.sort(function () { return Math.random() - .5; });
        $('#poB').innerHTML = '<p>Which monomer makes this polymer? <span class="tk-note">Score ' + score + '/' + n + '</span></p>' + addSVG(p) + '<div class="tk-opts">' + opts.map(function (o, i) { return '<button data-i="' + i + '">' + esc(o.mon) + '</button>'; }).join('') + '</div><div id="poF"></div>';
        $('#poB').querySelector('.tk-opts').onclick = function (e) { var b = e.target.closest('[data-i]'); if (!b || b.disabled) return; var o = opts[+b.dataset.i], ok = o === p; n++; if (ok) score++; $('#poB').querySelectorAll('.tk-opts button').forEach(function (x, i) { x.disabled = true; if (opts[i] === p) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
          B.out('poF', '<p class="' + (ok ? 'tk-good' : 'tk-bad') + '">' + (ok ? 'Right.' : 'It’s ' + esc(p.mon) + '.') + ' Put the C=C back between the two backbone carbons and keep every substituent: ' + esc(p.n) + '.</p><button class="tk-btn pri" id="poN">Next</button>'); $('#poN').onclick = q; };
      }
      q();
    }
  });
})();
