// Gift codes page (Bondline version 44). Buy: POST /api/checkout { plan, from:'giftcode', to, frm }.
// After paying, Stripe sends the buyer back to /gifts/?session=cs_… and the code is fetched from /api/gift-code.
(function(){
  var $=function(id){return document.getElementById(id)},q=new URLSearchParams(location.search),cfg=window.BONDLINE_PRO||{},sale=cfg.checkout||{};
  var S=window.BondlineSeason;if(S&&S.on())$('gxLabel').textContent='Christmas gift codes';
  var session=q.get('session')||'';
  document.querySelectorAll('[data-gxplan]').forEach(function(b){var plan=b.getAttribute('data-gxplan');
    if(!sale[plan]){b.disabled=true;b.textContent='Not on sale yet';return}
    b.addEventListener('click',function(){var t=b.textContent;b.disabled=true;b.textContent='Opening checkout…';$('gxFail').hidden=true;
      fetch('/api/checkout',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({plan:plan,from:'giftcode',to:$('gxTo').value.trim(),frm:$('gxFrom').value.trim()})})
        .then(function(r){return r.json().then(function(j){return{ok:r.ok,j:j}})})
        .then(function(x){if(x.ok&&x.j.url){location.href=x.j.url;return}throw new Error(x.j.error||'')})
        .catch(function(e){b.disabled=false;b.textContent=t;$('gxFail').textContent=e.message||'Couldn’t open the checkout. Please try again.';$('gxFail').hidden=false})})});
  if(!/^cs_(test|live)_[A-Za-z0-9]{10,250}$/.test(session))return;
  $('gxDone').hidden=false;$('gxBuy').hidden=true;
  var tries=0;
  function err(m){$('gxWait').hidden=true;$('gxErr').textContent=m;$('gxErr').hidden=false}
  function load(){fetch('/api/gift-code?session='+encodeURIComponent(session)).then(function(r){return r.json().then(function(j){return{ok:r.ok,j:j}})}).then(function(x){
      if(x.j.pending){if(++tries<20){$('gxWait').textContent='Waiting for the payment to finish…';setTimeout(load,3000)}else err('Your payment is still processing. Refresh this page in a few minutes.');return}
      if(!x.ok||!x.j.code)return err(x.j.error||'We couldn’t load your code. Refresh the page in a minute.');
      show(x.j)}).catch(function(){err('We couldn’t reach Bondline. Check your connection and refresh the page.')})}
  function show(g){var plan=g.plan==='exam'?'Exam pass':'Semester pass',len=g.plan==='exam'?Math.round((g.days||60)/7)+' weeks':Math.round((g.days||150)/30)+' months';
    $('gxWait').hidden=true;$('gxShow').hidden=false;$('gxCode').textContent=g.code;
    $('gxFor').textContent='Bondline Pro · '+plan+' · '+len+(g.to?' · for '+g.to:'');
    if(g.used)$('gxUsed').hidden=false;if(g.void){$('gxUsed').textContent='This code was cancelled because the purchase was refunded.';$('gxUsed').hidden=false}
    var link='https://bondline.site/?app&redeem='+g.code;
    var msg=(g.to?'Hi '+g.to+'! ':'')+'Here’s a gift: '+len+' of Bondline Pro. Open '+link+' and sign in, or go to bondline.site/redeem and type '+g.code+'.'+(g.from?' From '+g.from:'');
    $('gxWa').href='https://wa.me/?text='+encodeURIComponent(msg);
    $('gcTo').textContent=(g.to?'For '+g.to:'For you')+(g.from?', from '+g.from:'');
    $('gcPlan').textContent=plan+': '+len+' of every course, mock exam and cheat sheet in Bondline.';
    $('gcCode').textContent=g.code;
    $('gxCopy').onclick=function(){var b=this;(navigator.clipboard?navigator.clipboard.writeText(g.code):Promise.reject()).then(function(){b.textContent='Copied'},function(){var r=document.createRange();r.selectNodeContents($('gxCode'));var s=getSelection();s.removeAllRanges();s.addRange(r);b.textContent='Selected: press copy'});setTimeout(function(){b.textContent='Copy code'},2500)};
    $('gxPrint').onclick=function(){window.print()};
    setTimeout(function(){$('gxDone').scrollIntoView({behavior:'smooth',block:'start'})},200)}
  load();
})();
