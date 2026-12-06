/* Bondline toolkit v46: the daily calculation. One exam-style calculation a day, the same for everyone (the drill generators
   from drills.js run with a random number generator seeded by the date). You type the answer; one go per day.
   Streaks and history stay on this device in bondline.dailyCalc (synced with toolkit progress when signed in). */
(function () {
  'use strict';
  var B = window.BLTK, $ = B.$, esc = B.esc;
  var EPOCH = Date.UTC(2026, 11, 6); // Daily calculation #1 is 6 December 2026
  function dayKey(d) { d = d || new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function dayNo(k) { var p = k.split('-'); return Math.round((Date.UTC(+p[0], +p[1] - 1, +p[2]) - EPOCH) / 864e5) + 1; }
  function prevKey(k) { var p = k.split('-'), d = new Date(+p[0], +p[1] - 1, +p[2] - 1); return dayKey(d); }
  function mulberry(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  // Topics in a fixed order so everyone gets the same one; skip the very easy ones on most days.
  var ORDER = ['conc', 'titr', 'ideal', 'weak', 'calor', 'kc', 'atom', 'ph', 'gas', 'yield', 'half', 'moles', 'mass'];
  function puzzle(k) {
    var G = B.drillGen, rnd = mulberry(hash('bondline-daily-' + k)), keep = Math.random, topic, g;
    var n = dayNo(k), keys = ORDER.filter(function (x) { return G[x]; });
    topic = keys[(n * 5 + Math.floor(rnd() * 3)) % keys.length];
    Math.random = rnd; try { g = G[topic][1](); } finally { Math.random = keep; }
    g.topic = topic; g.title = G[topic][0]; return g;
  }
  function parseNum(s) {
    s = String(s || '').trim().replace(/−/g, '-').replace(/\s+/g, '').replace(/,(?=\d{3}\b)/g, '').replace(/[×x]10\^?\(?([-+]?\d+)\)?/i, 'e$1');
    if (!/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(s)) return null; return +s;
  }
  function okAns(g, v) { if (v == null) return false; if (g.fixed != null) return Math.abs(v - g.ans) <= 0.021; return Math.abs(v - g.ans) <= Math.abs(g.ans) * 0.01 + 1e-12; }
  B.def('daily', function (root) {
    var today = dayKey(), st = B.store('dailyCalc') || { streak: 0, best: 0, last: '', hist: {} };
    if (st.last && st.last !== today && st.last !== prevKey(today)) st.streak = 0; // a missed day ends the streak
    function render() {
      if (!B.drillGen) { root.innerHTML = '<p class="tk-note">Loading…</p>'; B.load('drills', function (e) { if (e) root.innerHTML = B.err('The daily calculation didn’t load. Check your connection.'); else render(); }); return; }
      var g = puzzle(today), done = st.hist[today], n = dayNo(today);
      var head = '<div style="display:flex;flex-wrap:wrap;gap:6px 14px;justify-content:space-between;align-items:center;margin:4px 0 8px"><b class="tk-tag">Daily calculation #' + n + ' · ' + esc(g.title) + '</b><small class="tk-note">Streak ' + st.streak + ' · best ' + st.best + '</small></div>';
      var unit = g.unit && g.unit !== '(no units)' ? g.unit : '';
      if (!done) {
        root.innerHTML = head + '<p style="font-size:19px;line-height:1.5">' + g.q + '</p><p class="tk-note">Everyone gets the same question today. You have one go, so work it out on paper first. ' + (g.fixed != null ? 'Give your answer to 2 decimal places.' : 'Three significant figures is plenty.') + '</p>' +
          '<div class="tk-row">' + B.field('dcA', 'Your answer', '', { type: 'text', unit: unit, ph: 'e.g. 0.125 or 2.5e-3' }) + '<span><button class="tk-btn pri" id="dcGo">Submit</button></span></div><div id="dcF"></div>';
        var t0 = Date.now(), inp = $('#dcA');
        inp.focus({ preventScroll: true }); inp.onkeydown = function (e) { if (e.key === 'Enter') sub(); }; $('#dcGo').onclick = sub;
        function sub() {
          var v = parseNum(inp.value); if (v == null) { B.out('dcF', B.err('Type a number, like 0.0125, 1.25e-2 or 1.25 × 10^-2.')); return; }
          var ok = okAns(g, v), rec = { ok: ok, v: v, secs: Math.round((Date.now() - t0) / 1000) };
          if (ok) { st.streak = (st.last === prevKey(today) || st.last === today ? st.streak : 0) + 1; st.best = Math.max(st.best, st.streak); } else st.streak = 0;
          st.last = today; st.hist[today] = rec; var ks = Object.keys(st.hist).sort(); while (ks.length > 120) delete st.hist[ks.shift()];
          B.store('dailyCalc', st);
          if (!ok) {
            var named = g.wrong.filter(function (w) { return isFinite(w[0]) && Math.abs(v - w[0]) <= Math.abs(w[0]) * 0.02 + 1e-12; })[0];
            rec.why = named ? named[1] : ''; B.store('dailyCalc', st);
            B.slip(g.q, B.drillFmt(g.ans, g.d, g.fixed), String(inp.value), { tool: 'daily', msg: named ? named[1] : '' });
          }
          render();
        }
        return;
      }
      var fmt = function (x) { return B.drillFmt(x, g.d, g.fixed); };
      var mis = !done.ok ? (done.why ? '<div class="tk-mis"><b>What went wrong:</b> ' + done.why + '</div>' : (window.BLMistake && window.BLMistake(g.q, fmt(g.ans), fmt(done.v)) ? '<div class="tk-mis"><b>Likely slip:</b> ' + window.BLMistake(g.q, fmt(g.ans), fmt(done.v)) + '</div>' : '')) : '';
      var week = []; for (var i = 6, k = today; i >= 0; i--) { week.unshift(st.hist[k] ? (st.hist[k].ok ? '🟩' : '🟥') : '⬜'); k = prevKey(k); }
      root.innerHTML = head + '<p style="font-size:17px;line-height:1.5">' + g.q + '</p>' +
        '<div class="tk-box"><p class="' + (done.ok ? 'tk-good' : 'tk-bad') + '">' + (done.ok ? 'Correct' : 'Not today') + ': you said ' + esc(fmt(done.v)) + ' ' + esc(unit) + '. The answer is <b>' + fmt(g.ans) + ' ' + esc(unit) + '</b>.</p>' + mis +
        '<p><b>Worked answer:</b></p><ol class="tk-steps">' + g.steps.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '<li><b>' + fmt(g.ans) + ' ' + esc(unit) + '</b></li></ol></div>' +
        '<div class="tk-kpi"><div><small>Streak</small><b>' + st.streak + '</b></div><div><small>Best streak</small><b>' + st.best + '</b></div><div><small>Last 7 days</small><b style="font-size:18px">' + week.join('') + '</b></div></div>' +
        '<p class="tk-note">A new calculation appears at midnight (your time). Want more now? Try the <a href="#drills">calculation drills</a>' + (done.ok ? '' : ' on <a href="#drills/' + g.topic + '">' + esc(g.title.toLowerCase()) + '</a>') + '.</p>' +
        '<div class="tk-row"><button class="tk-btn pri" id="dcSh">Share my result</button></div>';
      $('#dcSh').onclick = function () {
        B.share({ kicker: 'Bondline daily calculation #' + n, title: g.title, big: done.ok ? '✓ in ' + Math.floor(done.secs / 60) + ':' + String(done.secs % 60).padStart(2, '0') : '✗', sub: 'Streak: ' + st.streak + ' day' + (st.streak === 1 ? '' : 's'), tiles: [week.map(function (x) { return x === '🟩' ? '#2fbf71' : x === '🟥' ? '#ff5a5f' : '#3a4a60'; })], url: 'bondline.site/calc', file: 'bondline-daily-calc', text: 'Bondline daily calculation #' + n + (done.ok ? ': solved. ' : ': got me today. ') + 'Same question for everyone:', accent: '#ffb000' });
      };
    }
    render();
  });
})();
