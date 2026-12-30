/* ---------- timeline progresso ---------- */
(function(){var tk=0;
function upd(){tk=0;var l=document.querySelector('.stp-l');if(!l)return;var mid=innerHeight*.6,rows=[].slice.call(l.querySelectorAll('.stp'));var on=rows.map(function(e){return e.getBoundingClientRect().top<mid});rows.forEach(function(e,i){e.classList.toggle('on',on[i]);e.classList.toggle('done',!!on[i+1])})}
function q(){if(!tk){tk=1;requestAnimationFrame(upd)}}
addEventListener('scroll',q,{passive:true});addEventListener('resize',q);
new MutationObserver(function(){setTimeout(upd,120);setTimeout(upd,700)}).observe(document.body,{attributes:true,attributeFilter:['data-view']});
setTimeout(upd,600)})();
