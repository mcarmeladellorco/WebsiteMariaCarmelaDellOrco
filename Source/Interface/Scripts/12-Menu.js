/* ---------- menu, accordion, copia ---------- */
function closeMenu(){$('#menu').classList.remove('open');$('#menuBtn').setAttribute('aria-expanded','false');$('#menuBtn').textContent='Menu'}
$('#menuBtn').addEventListener('click',function(){var o=!$('#menu').classList.contains('open');$('#menu').classList.toggle('open',o);this.setAttribute('aria-expanded',o);this.textContent=o?L('Chiudi'):'Menu'});
$('#menu').addEventListener('click',function(e){if(e.target.closest('a'))closeMenu()});
document.addEventListener('click',function(e){
  var h=e.target.closest('.xr-h');if(!h)return;
  var item=h.parentElement,group=item.parentElement,open=!item.classList.contains('open');
  $$(':scope > .open',group).forEach(function(o){if(o!==item){o.classList.remove('open');$('button',o).setAttribute('aria-expanded','false')}});
  item.classList.toggle('open',open);h.setAttribute('aria-expanded',open);
});
document.addEventListener('click',function(e){
  var b=e.target.closest('[data-copy]');if(!b)return;
  var o=b.textContent,t=b.dataset.copy;
  var ok=function(){b.textContent=L('Copiato ✓');setTimeout(function(){b.textContent=o},2000)};
  var ko=function(){b.textContent=L('Copialo dal testo');setTimeout(function(){b.textContent=o},2400)};
  try{navigator.clipboard.writeText(t).then(ok,ko)}catch(err){ko()}
});

