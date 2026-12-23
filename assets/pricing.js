(function(){var c=window.BONDLINE_PRO||{};var p=c.price||{};
var W=c.was||{},was=function(e,k){if(c.saleOn&&W[k]&&!(e.previousElementSibling&&e.previousElementSibling.classList.contains('was'))){var s=document.createElement('s');s.className='was';s.textContent=W[k];s.setAttribute('aria-label','was '+W[k]);e.parentNode.insertBefore(s,e)}};
document.querySelectorAll('[data-price]').forEach(function(e){var k=e.getAttribute('data-price'),v=p[k];if(v)e.textContent=v;was(e,k)});
document.querySelectorAll('[data-sale]').forEach(function(e){if(c.saleOn){e.innerHTML='<b>'+c.saleText+'.</b> '+(e.getAttribute('data-sale')||'');e.hidden=false}});
var d=c.passDays||150;document.querySelectorAll('[data-days]').forEach(function(e){e.textContent=Math.round(d/30)+' months'});
var pd=/^US\$([\d.]+)$/.exec(p.semester||'');document.querySelectorAll('[data-perday]').forEach(function(e){e.textContent=pd?' About '+Math.round(100*pd[1]/d)+' US cents a day.':''});
var x=c.examDays||60;document.querySelectorAll('[data-xdays]').forEach(function(e){e.textContent=x+' days'});
var ce=c.centre||{};document.querySelectorAll('[data-cprice]').forEach(function(e){if(ce.price)e.textContent=ce.price;was(e,'centre')});
document.querySelectorAll('[data-cmonths]').forEach(function(e){e.textContent=Math.round((ce.days||150)/30)+' months'});
document.querySelectorAll('[data-sprice]').forEach(function(e){if(c.sheets&&c.sheets.price)e.textContent=c.sheets.price});document.querySelectorAll('[data-supprice]').forEach(function(e){if(c.supporter&&c.supporter.price)e.textContent=c.supporter.price});
var pv=document.getElementById('pv');if(pv&&!c.enforce)pv.hidden=false;})();
/* The pricing page: what each plan costs for the time someone picks. Everything is worked out from the prices in pro-config.js,
   and the cheapest plan is labelled whichever one it is. A pass that ends before the exam is never called the cheapest. */
(function(){var pick=document.getElementById('pick');if(!pick)return;
  var c=window.BONDLINE_PRO||{},P=c.price||{},num=function(k){var m=/^US\$([\d.]+)$/.exec(P[k]||'');return m?+m[1]:0},$=function(n){return'US$'+(n%1?n.toFixed(2):n)};
  document.querySelectorAll('[data-trial]').forEach(function(e){e.textContent=(c.trialDays||0)+' days'});
  document.querySelectorAll('[data-cmin]').forEach(function(e){e.textContent=(c.centre||{}).minSeats||10});
  var M=num('monthly'),X=num('exam'),S=num('semester'),xm=Math.round((c.examDays||60)/30),sm=Math.round((c.passDays||150)/30);
  if(!(M&&X&&S))return;document.documentElement.classList.remove('js-off');
  var NAME={monthly:'Monthly',exam:'The exam pass',semester:'The semester pass'};
  pick.addEventListener('change',function(e){var n=+e.target.value,cost={monthly:M*n,exam:xm>=n?X:0,semester:sm>=n?S:0},best='monthly';
    ['exam','semester'].forEach(function(k){if(cost[k]&&cost[k]<=cost[best])best=k});
    var T={free:$(0),monthly:n>1?n+' payments: '+$(cost.monthly)+' in total':'1 payment: '+$(M),exam:cost.exam?$(X)+' in total':'Ends after '+(c.examDays||60)+' days, before your exam',semester:cost.semester?$(S)+' in total':'Ends before your exam'};
    document.querySelectorAll('[data-tot]').forEach(function(t){t.hidden=false;t.textContent=T[t.getAttribute('data-tot')]});
    document.querySelectorAll('.low').forEach(function(t){t.remove()});
    var card=document.querySelector('[data-plan="'+best+'"]'),tag=document.createElement('span');tag.className='low';tag.textContent='Cheapest for '+n+(n>1?' months':' month');card.insertBefore(tag,card.firstChild);
    var say=NAME[best]+' costs least: '+$(cost[best])+'.',alt=cost.exam&&best!=='exam'?'exam':cost.semester&&best!=='semester'?'semester':'';
    if(best==='monthly'){say+=n>1?' Cancel before the '+(n===2?'third':n===3?'fourth':n===4?'fifth':'sixth')+' payment.':' Cancel before the second payment.';
      if(alt)say+=' If you’d rather have nothing to cancel, '+NAME[alt].toLowerCase()+' is '+$(cost[alt]-cost.monthly)+' more.'}
    else say+=cost.monthly>cost[best]?' That’s '+$(cost.monthly-cost[best])+' less than '+n+' monthly payments, and there’s nothing to cancel.':' There’s nothing to cancel.';
    document.getElementById('ans').textContent=say});
})();
