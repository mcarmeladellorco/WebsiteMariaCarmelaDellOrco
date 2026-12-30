/* ---------- scelta del client di posta ---------- */
(function(){
  var MAIL='mcarmeladesign@gmail.com',SUBJ=L('Nuovo progetto'),q=encodeURIComponent,d=document.createElement('div');
  d.id='mp';d.hidden=true;d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label',L('Scegli come scrivermi'));
  d.innerHTML='<div class="mp-c"><button class="mp-x" type="button" aria-label="'+L('Chiudi')+'">✕</button><p class="mp-h cond">'+L('Scrivimi da dove preferisci')+'</p><div class="mp-l">'
   +'<a href="mailto:'+MAIL+'?subject='+q(SUBJ)+'"><b>'+L('App di posta')+'</b><span>'+L('predefinita del dispositivo')+'</span></a>'
   +'<a href="https://mail.google.com/mail/?view=cm&fs=1&to='+q(MAIL)+'&su='+q(SUBJ)+'" target="_blank" rel="noopener"><b>Gmail</b><span>'+L('nel browser')+'</span></a>'
   +'<a href="https://outlook.live.com/mail/0/deeplink/compose?to='+q(MAIL)+'&subject='+q(SUBJ)+'" target="_blank" rel="noopener"><b>Outlook</b><span>'+L('nel browser')+'</span></a>'
   +'<a href="https://compose.mail.yahoo.com/?to='+q(MAIL)+'&subject='+q(SUBJ)+'" target="_blank" rel="noopener"><b>Yahoo Mail</b><span>'+L('nel browser')+'</span></a>'
   +'<button type="button" data-copy="'+MAIL+'">'+L('Copia indirizzo')+'</button></div></div>';
  document.body.appendChild(d);
  var last=null;
  function open(){last=document.activeElement;d.hidden=false;var a=d.querySelector('.mp-l a');if(a)a.focus()}
  function close(){d.hidden=true;if(last&&last.focus)last.focus()}
  document.addEventListener('click',function(e){
    var a=e.target.closest('a[href^="mailto:"]');
    if(a&&!d.contains(a)){e.preventDefault();open();return}
    if(d.hidden)return;
    if(e.target===d||e.target.closest('.mp-x')||(e.target.closest('.mp-l a')))close();
  });
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!d.hidden)close()});
  window.addEventListener('hashchange',function(){d.hidden=true});window.addEventListener('popstate',function(){d.hidden=true});
})();
