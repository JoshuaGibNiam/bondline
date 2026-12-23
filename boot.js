// Colours, set before anything is drawn. The same rules as getAppearance() in app.js: Calcium Flame on black unless someone chose otherwise.
(function(){var r=document.documentElement,a={};try{a=JSON.parse(localStorage.getItem('bondline.appearance')||'{}')||{}}catch(e){}
var old=a.v!==2&&(!a.scheme||a.scheme==='copper'),s=old?'coral':a.scheme||'coral',m=a.mode==='light'||a.mode==='dark'?a.mode:old?'dark':'';
if(s!=='copper')r.setAttribute('data-scheme',s);if(m)r.setAttribute('data-mode',m)})();
(function(){try{if(localStorage.getItem('bondline.sidebar')==='off')document.documentElement.setAttribute('data-side','off')}catch(e){}})();
// Landing page: shown to first-time visitors (and search engines). Returning users, the installed app,
// share/invite links and ?app go straight to the notebook. Add ?about to the address to see it again.
(function(){var off=true;try{var q=location.search,h=location.hash,ls=localStorage;
if(/[?&]about\b/.test(q))off=false;
else if(/[?&](app|welcome|rx|practise|synth|stereo|class|mode|bondle|feedback|course|live|teach)\b/.test(q)||/[#&](share|join)=/.test(h))off=true;
else if((window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone)off=true;
else off=!!(ls.getItem('bondline.landing')||ls.getItem('bondline.welcomed')||ls.getItem('bondline.uid')||ls.getItem('bondline.pendingAuth')||ls.getItem('bondline.pendingJoin'));
}catch(e){off=true}if(off)document.documentElement.classList.add('lp-off')})();
