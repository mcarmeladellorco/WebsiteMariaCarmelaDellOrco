/* ---------- paragrafi che si accendono + parole che entrano ---------- */
var FILL=[];
function fillify(root){
  $$('[data-fill]',root||document).forEach(function(el){
    if(el._f)return;el._f=1;
    el.innerHTML=el.textContent.trim().split(/\s+/).map(function(w){return '<span class="fw">'+esc(w)+'</span>'}).join(' ');
    el._w=$$('.fw',el);el._n=-1;FILL.push(el);
  });
  $$('[data-wr]',root||document).forEach(function(el){
    if(el._wr)return;el._wr=1;var i=0;
    el.innerHTML=el.textContent.trim().split(/\s+/).map(function(w){return '<span class="wd" style="--i:'+(i++)+'">'+esc(w)+'</span>'}).join(' ');
  });
}
function fillStep(vh,end){
  FILL=FILL.filter(function(e){return document.body.contains(e)});
  FILL.forEach(function(el){
    if(!el.offsetParent)return;
    var r=el.getBoundingClientRect();if(r.bottom<-50||r.top>vh+50)return;
    var sp=end?1:clamp((vh*.92-r.top)/(r.height+vh*.3),0,1),n=Math.round(sp*1.12*el._w.length);
    if(n!==el._n){el._n=n;el._w.forEach(function(w,i){w.classList.toggle('lit',i<n)})}
  });
}
$$('.at-l p,.ao-d p').forEach(function(e){e.setAttribute('data-fill','')});
fillify();


(function(){
  var W=['graphic designer','web designer','video editor','UX/UI designer'],wi=0,ci=0,del=false,el=$('#ahTw');
  if(!el)return;
  if(RM){el.textContent=W[0];return}
  function tick(){
    if(cur!=='about'||document.hidden){setTimeout(tick,500);return}
    var w=W[wi];
    if(!del){
      ci++;el.textContent=w.slice(0,ci);
      if(ci>=w.length){del=true;setTimeout(tick,950);return}
      setTimeout(tick,34+Math.random()*34);
    }else{
      ci--;el.textContent=w.slice(0,ci);
      if(ci<=0){del=false;wi=(wi+1)%W.length;setTimeout(tick,160);return}
      setTimeout(tick,16);
    }
  }
  setTimeout(tick,900);
})();

