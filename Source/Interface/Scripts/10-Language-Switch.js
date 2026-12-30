/* ---------- cambio lingua ---------- */
function setLang(l){
  if(l===LANG||busy)return;busy=true;
  var swGo=function(){if(PATHMODE)location.assign(toPath(curH(),l));else location.reload()};
  try{if(!PATHMODE)localStorage.setItem('mcdo-lang',l);sessionStorage.setItem('mcdo-sw','1')}catch(e){}
  if(RM){swGo();return}
  var c=$('#curtain');$('#ctL').textContent=l==='en'?'English':'Italiano';
  c.style.setProperty('--cc','#54A2A8');c.style.setProperty('--cf','#222222');c.style.visibility='visible';
  c.animate([{clipPath:'inset(100% 0 0 0)'},{clipPath:'inset(0% 0 0 0)'}],{duration:650,easing:EASE,fill:'forwards'}).finished.then(function(){setTimeout(swGo,200)});
}
$('#langBtn').addEventListener('click',function(e){var b=e.target.closest('button');if(b)setLang(b.dataset.lang)});

