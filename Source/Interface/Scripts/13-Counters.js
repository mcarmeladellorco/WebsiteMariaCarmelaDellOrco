/* ---------- reveal, count-up ---------- */
var io=null;
function observeAll(){
  if(!('IntersectionObserver' in window)||RM){$$('[data-r],.gi,.rt').forEach(function(e){e.classList.add('in')});$$('.nm').forEach(numGo);return}
  if(!io){
    io=new IntersectionObserver(function(es){
      es.forEach(function(en){
        if(!en.isIntersecting)return;
        var el=en.target;el.classList.add('in');io.unobserve(el);
        if(el.classList.contains('nm'))numGo(el);
      });
    },{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  }
  $$('[data-r],.gi,.rt').forEach(function(e){if(!e.classList.contains('in'))io.observe(e)});
}
function buildOd(el){
  if(el.dataset.built)return;el.dataset.built=1;
  el.innerHTML='<span class="nv" aria-hidden="true">0</span>'+(el.dataset.suf?'<span class="sf" aria-hidden="true">'+esc(el.dataset.suf)+'</span>':'');
}
$$('.od').forEach(buildOd);
function odCount(n,anim){
  var el=n.querySelector('.od');if(!el)return;
  var nv=el.querySelector('.nv'),to=+el.dataset.count;
  cancelAnimationFrame(el._r);
  if(RM||!anim){nv.textContent=to;return}
  nv.textContent=0;
  var t0=null,D=1400;
  function f(t){
    if(t0===null)t0=t;
    var k=Math.min(1,(t-t0)/D);
    if(k>=1){nv.textContent=to;return}
    nv.textContent=Math.round(to*(1-Math.pow(1-k,4)));
    el._r=requestAnimationFrame(f);
  }
  el._r=requestAnimationFrame(f);
}
function numGo(n){if(n.classList.contains('go'))return;n.classList.add('go');odCount(n,true)}

