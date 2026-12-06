/* Bondline v45: shareable result cards. BLShare.card({kicker, title, big, sub, lines, url, text, accent, tiles})
   draws a 1080×1350 PNG (Instagram portrait) and opens a small window to share it, save it or copy the text.
   Everything is drawn in the browser; nothing is uploaded. */
(function () {
  'use strict';
  if (window.BLShare) return;
  var W = 1080, H = 1350;
  function wrap(x, text, maxW) { var words = String(text).split(' '), lines = [], cur = ''; words.forEach(function (w) { var t = cur ? cur + ' ' + w : w; if (x.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t; }); if (cur) lines.push(cur); return lines; }
  function draw(o) {
    var c = document.createElement('canvas'); c.width = W; c.height = H; var x = c.getContext('2d'), acc = o.accent || '#ff5a5f';
    var g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#0a0f17'); g.addColorStop(1, '#14213a'); x.fillStyle = g; x.fillRect(0, 0, W, H);
    // hexagon pattern
    x.strokeStyle = 'rgba(255,255,255,.05)'; x.lineWidth = 2;
    for (var r = 0; r < 9; r++) for (var q = 0; q < 8; q++) { var cx = q * 150 + (r % 2) * 75, cy = r * 130 + 40; x.beginPath(); for (var k = 0; k < 6; k++) { var a = Math.PI / 3 * k + Math.PI / 6; x[k ? 'lineTo' : 'moveTo'](cx + 60 * Math.cos(a), cy + 60 * Math.sin(a)); } x.closePath(); x.stroke(); }
    var F = '"Bricolage Grotesque",system-ui,sans-serif';
    // brand
    x.fillStyle = '#fff'; x.font = '700 44px ' + F; x.fillText('Bondline', 150, 132);
    x.save(); x.translate(90, 118); x.strokeStyle = '#fff'; x.lineWidth = 5; x.beginPath(); for (var k2 = 0; k2 < 6; k2++) { var a2 = Math.PI / 3 * k2 - Math.PI / 2; x[k2 ? 'lineTo' : 'moveTo'](30 * Math.cos(a2), 30 * Math.sin(a2)); } x.closePath(); x.stroke(); x.strokeStyle = acc; x.beginPath(); x.moveTo(-12, 8); x.quadraticCurveTo(-4, -16, 18, -10); x.stroke(); x.restore();
    var y = 270;
    if (o.kicker) { x.fillStyle = acc; x.font = '700 34px ' + F; x.fillText(String(o.kicker).toUpperCase(), 90, y); y += 90; }
    x.fillStyle = '#fff'; x.font = '700 72px ' + F; wrap(x, o.title || '', W - 180).slice(0, 3).forEach(function (l) { x.fillText(l, 90, y); y += 84; });
    if (o.tiles && o.tiles.length) { // a row of coloured squares, like Bondle
      y += 20; var s = Math.min(110, (W - 180 - (o.tiles[0].length - 1) * 14) / o.tiles[0].length);
      o.tiles.slice(0, 6).forEach(function (row) { row.forEach(function (col, i) { x.fillStyle = col; roundRect(x, 90 + i * (s + 14), y, s, s, 16); x.fill(); }); y += s + 14; });
      y += 20;
    }
    if (o.big) { y += 60; x.font = '800 190px ' + F; x.fillStyle = acc; x.fillText(String(o.big), 84, y + 100); y += 170; }
    if (o.sub) { x.fillStyle = '#c9d4e3'; x.font = '500 44px ' + F; wrap(x, o.sub, W - 180).slice(0, 3).forEach(function (l) { x.fillText(l, 90, y); y += 58; }); }
    y += 20; x.font = '500 38px ' + F; x.fillStyle = '#e6ecf5';
    (o.lines || []).slice(0, 6).forEach(function (l) { wrap(x, l, W - 200).slice(0, 2).forEach(function (t, i) { x.fillText((i ? '   ' : '• ') + t, 90, y); y += 52; }); y += 6; });
    // footer
    x.fillStyle = 'rgba(255,255,255,.08)'; roundRect(x, 60, H - 210, W - 120, 150, 28); x.fill();
    x.fillStyle = '#fff'; x.font = '700 42px ' + F; x.fillText(o.cta || 'Can you beat it?', 100, H - 140);
    x.fillStyle = '#9cc2ff'; x.font = '600 36px "JetBrains Mono",ui-monospace,monospace'; x.fillText((o.url || 'bondline.site').replace(/^https?:\/\//, ''), 100, H - 88);
    return c;
  }
  function roundRect(x, a, b, w, h, r) { x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); }
  function modal(c, o) {
    var old = document.getElementById('blShare'); if (old) old.remove();
    var d = document.createElement('div'); d.id = 'blShare';
    d.innerHTML = '<style>#blShare{position:fixed;inset:0;background:rgba(5,10,18,.72);display:flex;align-items:center;justify-content:center;z-index:9999;padding:16px}#blShare .in{background:#fff;border-radius:20px;padding:16px;max-width:420px;width:100%;max-height:94vh;overflow:auto;font:15px/1.5 "Bricolage Grotesque",system-ui,sans-serif;color:#121a24}#blShare img{width:100%;border-radius:12px;display:block}#blShare .r{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}#blShare button{font:inherit;font-weight:600;padding:9px 14px;border-radius:12px;border:1px solid #d8dfe8;background:#fff;cursor:pointer}#blShare button.p{background:#1f5fd1;color:#fff;border-color:#1f5fd1}#blShare small{display:block;color:#5a6878;margin-top:8px}</style>' +
      '<div class="in" role="dialog" aria-modal="true" aria-label="Share your result"><img alt="Your result card"><div class="r"><button class="p" data-s="share">Share</button><button data-s="save">Save image</button><button data-s="copy">Copy text</button><button data-s="close">Close</button></div><small>Post it to your story or send it to a friend. The card is made on your device; nothing is uploaded.</small></div>';
    document.body.appendChild(d);
    var url = c.toDataURL('image/png'); d.querySelector('img').src = url;
    var text = (o.text || (o.title + (o.big ? ': ' + o.big : ''))) + '\n' + (o.url || 'https://bondline.site');
    function save() { var a = document.createElement('a'); a.href = url; a.download = (o.file || 'bondline-result') + '.png'; document.body.appendChild(a); a.click(); a.remove(); }
    d.addEventListener('click', function (e) {
      if (e.target === d) return d.remove();
      var b = e.target.closest('[data-s]'); if (!b) return; var s = b.dataset.s;
      if (s === 'close') d.remove();
      else if (s === 'save') save();
      else if (s === 'copy') { (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(function () { b.textContent = 'Copied'; }, function () { prompt('Copy this:', text); }); }
      else if (s === 'share') {
        c.toBlob(function (blob) {
          var f = new File([blob], (o.file || 'bondline-result') + '.png', { type: 'image/png' });
          if (navigator.canShare && navigator.canShare({ files: [f] })) navigator.share({ files: [f], text: text }).catch(function () {});
          else if (navigator.share) navigator.share({ text: text }).catch(function () {});
          else save();
        });
      }
    });
    addEventListener('keydown', function esc(e) { if (e.key === 'Escape') { d.remove(); removeEventListener('keydown', esc); } });
  }
  window.BLShare = {
    card: function (o) { var go = function () { modal(draw(o), o); }; if (document.fonts && document.fonts.ready) document.fonts.ready.then(go); else go(); },
    draw: draw
  };
})();
