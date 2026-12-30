/* ---------- cursore etichetta, magnetici, scramble, parallasse ---------- */
var tag=$('#tag'),mx=-200,my=-200,tx=-200,ty=-200;
if(FINE){
  document.addEventListener('pointermove',function(e){
    tx=e.clientX;ty=e.clientY;
    var t=e.target.closest&&e.target.closest('[data-tag]');
    if(t){tag.textContent=L(t.dataset.tag);tag.classList.add('on')}else tag.classList.remove('on');
    var par=e.target.closest&&e.target.closest('[data-par]');
    if(par){var r=par.getBoundingClientRect(),cm=$('.comp',par);if(cm){cm.style.setProperty('--mx',((e.clientX-r.left)/r.width-.5)*2);cm.style.setProperty('--my',((e.clientY-r.top)/r.height-.5)*2)}}
  },{passive:true});
  document.addEventListener('pointerleave',function(){tag.classList.remove('on')});
  document.addEventListener('pointerout',function(e){var par=e.target.closest&&e.target.closest('[data-par]');if(par&&!par.contains(e.relatedTarget)){var cm=$('.comp',par);if(cm){cm.style.setProperty('--mx',0);cm.style.setProperty('--my',0)}}});
  $$('[data-mag]').forEach(function(el){
    el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();el.style.transform='translate('+((e.clientX-r.left-r.width/2)*.25)+'px,'+((e.clientY-r.top-r.height/2)*.35)+'px)'});
    el.addEventListener('pointerleave',function(){el.style.transform=''});
  });
  var CH='ABCDEFGHIJKLMNOPQRSTUVWXYZ/_#';
  $$('[data-scr]').forEach(function(a){
    var orig=a.textContent,tm=null;
    a.addEventListener('mouseenter',function(){
      if(RM)return;var n=0;clearInterval(tm);
      tm=setInterval(function(){n++;a.textContent=orig.split('').map(function(c,i){return i<n/2?c:(c===' '?' ':CH[Math.floor(Math.random()*CH.length)])}).join('');if(n/2>=orig.length){clearInterval(tm);a.textContent=orig}},28);
    });
  });
}

