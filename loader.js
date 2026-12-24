/* Bondline: loads the notebook's scripts (Bondline version 39).
   Returning users get them straight away. First-time visitors see the landing page first, so the 3.5 MB of
   app scripts wait until the landing page has loaded and the browser is idle, or until the visitor opens the app.
   Scripts are added with async=false, so they still run in this order. Add new data files to the lists below. */
(function(){
  var L=['pro-config.js', 'guide-data.js', 'course-x1.js', 'course-x2.js', 'course-x3.js', 'course-x4.js', 'course-x5.js', 'course-x6.js', 'course-x7.js', 'course-x8.js', 'course-x9.js', 'course-x10.js', 'course-x11.js', 'course-x12.js', 'diagrams.js', 'course-deep-1.js', 'course-new-1.js', 'course-new-2.js', 'course-new-3.js', 'course-qn-1.js', 'course-qn-2.js', 'course-qn-3.js', 'course-qn-4.js', 'course-qn-5.js', 'course-qn-6.js', 'course-anal.js', 'syllabus-data.js', 'mistakes.js', 'sq-mark.js', 'sq.js', 'app.js'];
  // Longer lessons (window.BL_DEEP) and structured questions (window.BL_SQ): fetched once the notebook is on screen.
  // app.js adds them to the courses when they arrive (lateDo), and holds a lesson, quiz or mock exam until then.
  // course-deep-1.js stays above because the course-new files use its helpers.
  var LATE=['course-deep-2.js', 'course-deep-3.js', 'course-deep-4.js', 'course-deep-5.js', 'course-deep-6.js', 'course-easy-1.js', 'course-easy-2.js', 'course-easy-3.js', 'course-easy-4.js', 'course-easy-5.js', 'course-easy-6.js', 'course-deep-7.js', 'sq-1.js', 'sq-2.js', 'sq-3.js', 'sq-4.js', 'sq-5.js', 'sq-6.js', 'sq-7.js', 'sq-8.js', 'sq-9.js', 'sq-10.js', 'sq-11.js', 'sq-12.js', 'sq-kw.js'];
  var late=window.BL_LATE={done:false,q:[]};
  var root=document.documentElement,started=false;
  function go(){
    if(started)return;started=true;root.classList.add('app-loading');
    L.forEach(function(src){var e=document.createElement('script');e.src=src;e.async=false;
      if(src==='app.js')e.onload=e.onerror=function(){root.classList.remove('app-loading');rest()};
      document.body.appendChild(e)});
  }
  function rest(){
    var left=LATE.length;
    LATE.forEach(function(src){var e=document.createElement('script');e.src=src;e.async=false;
      // A file that fails is skipped, so nothing waits for ever.
      e.onload=e.onerror=function(){if(--left)return;late.done=true;late.q.splice(0).forEach(function(f){try{f()}catch(x){console.error(x)}})};
      document.body.appendChild(e)});
  }
  window.BL_LOAD_APP=go;
  if(root.classList.contains('lp-off')){go();return}
  document.addEventListener('click',function(e){var t=e.target;if(t&&t.closest&&t.closest('[data-lp-open]'))go()},true);
  window.addEventListener('load',function(){
    if('requestIdleCallback' in window)requestIdleCallback(go,{timeout:4000});else setTimeout(go,2500);
  });
})();
