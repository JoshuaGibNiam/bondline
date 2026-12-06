/* Bondline v45 (v46: edges read from the map itself): map of chemistry hover links. */
(function(){var box=document.getElementById('chWhy'),names={},E=[];if(!box)return;
document.querySelectorAll('.ch-n').forEach(function(n){names[n.dataset.id]=n.textContent;});
document.querySelectorAll('.ch-e').forEach(function(l){var t=l.querySelector('title');E.push([l.dataset.a,l.dataset.b,t?t.textContent:'']);});
function on(id){var hits=[];document.querySelectorAll('.ch-e').forEach(function(l){var h=l.dataset.a===id||l.dataset.b===id;l.classList.toggle('on',h);});E.forEach(function(e){if(e[0]===id||e[1]===id)hits.push('<b>'+names[e[0]===id?e[1]:e[0]]+':</b> '+e[2]);});box.innerHTML=hits.length?'<b>'+names[id]+'</b> connects to '+hits.join(' · '):'';}
document.querySelectorAll('.ch-n').forEach(function(n){n.addEventListener('mouseenter',function(){on(n.dataset.id);});n.addEventListener('focus',function(){on(n.dataset.id);});});
})();
