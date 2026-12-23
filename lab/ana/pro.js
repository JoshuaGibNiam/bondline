/* Bondline analytical lab: the instrument wing is part of Bondline Pro. The main lab's 11 benches stay free.
   Anyone can walk in and look around; opening a bench, instrument or case desk needs Pro (see /assets/pro.js). */
(function () {
  'use strict';
  var LAB = window.LAB, P = window.BLPro; if (!LAB || !P) return; var waiting = null;
  LAB.pro = { open: P.open, left: function () { waiting = null; }, gate: function (root, name, again) { waiting = again; root.innerHTML = P.gate({ title: name + ' is part of Bondline Pro', what: 'Pro opens the whole instrument wing: 20 instruments, the free bench with 270 chemicals, titrate-anything and 18 case files.', free: 'The main lab is free: titration, flame tests, spectroscopy and 8 more benches through the doorway.' }); } };
  P.on(function (yes) { if (LAB.renderJump) LAB.renderJump(); if (!waiting) return; if (yes) { var f = waiting; waiting = null; f(); LAB.toast('<b>Pro is on.</b> The whole wing is open.', 'win', 5000); } else { var n = document.querySelector('.pg-c'); if (n) n.remove(); } });
})();
