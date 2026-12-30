/* ---------- lightbox ---------- */
function ptIdx(){var t=$('#ptTr');return t&&t.clientWidth?Math.round(t.scrollLeft/t.clientWidth):0}
function ptUpd(){
  var t=$('#ptTr'),n=t.children.length,k=Math.min(n-1,Math.max(0,ptIdx()));
  $('#ptCt').textContent=(k+1)+' / '+n;
  $$('#ptDots button').forEach(function(b,j){b.classList.toggle('on',j===k)});
  $('#ptP').disabled=k===0;$('#ptN').disabled=k===n-1;
}
function ptGo(k){var t=$('#ptTr');t.scrollTo({left:k*t.clientWidth,behavior:RM?'auto':'smooth'})}
function ptSetup(im){
  var sl=im.slides||[im],n=sl.length,t=$('#ptTr');
  t.innerHTML=sl.map(function(s,k){return '<div class="pt-s">'+(s.video?'<video src="'+esc(s.video)+'" poster="'+esc(s.src)+'" controls playsinline muted loop autoplay preload="metadata" aria-label="'+esc(im.alt)+'"></video>':'<img src="'+esc(s.src)+'" alt="'+esc(im.alt)+(n>1?' — '+(k+1)+'/'+n:'')+'" width="'+s.w+'" height="'+s.h+'">')+'</div>'}).join('');
  $('#lbPost .pt-vw').style.aspectRatio=sl[0].w+'/'+sl[0].h;
  t.scrollLeft=0;
  var multi=n>1;
  $('#ptDots').innerHTML=multi?sl.map(function(s,k){return '<button type="button" aria-label="Slide '+(k+1)+'"></button>'}).join(''):'';
  $('#ptP').hidden=$('#ptN').hidden=$('#ptCt').hidden=$('#ptDots').hidden=!multi;
  $('#ptH').textContent=(lbIg?'@'+lbIg:'')+(sl[0].video?(lbIg?' · ':'')+L('Reel'):multi?(lbIg?' · ':'')+L('Carosello')+' · '+n:'');
  $('#ptT').innerHTML=(im.copy||[]).map(function(c,k){return '<p'+(c.charAt(0)==='#'?' class="ht"':(k===0?(c.length>60?' class="ld sm"':' class="ld"'):''))+'>'+esc(L(c))+'</p>'}).join('');
  $('#lbPost .pt-cp').scrollTop=0;
  ptUpd();
}
function lbShow(i){
  lbI=(i+lbList.length)%lbList.length;
  var im=lbList[lbI],post=!!(im.slides||im.copy);
  $('#lbImg').hidden=post;$('#lbPost').hidden=!post;
  if(post)ptSetup(im);else{$('#ptTr').innerHTML='';$('#lbImg').src=im.src;$('#lbImg').alt=im.alt}
  $('#lbCap').textContent=pad2(lbI+1)+' / '+pad2(lbList.length);
}
function lbOpen(i){lbFrom=document.activeElement;$('#lb').hidden=false;lbShow(i);$('#lbCl').focus();document.documentElement.style.overflow='hidden'}
function lbClose(){var tr=$('#ptTr');if(tr)tr.innerHTML='';$('#lb').hidden=true;document.documentElement.style.overflow='';if(lbFrom&&lbFrom.focus)lbFrom.focus()}
$('#lbCl').addEventListener('click',lbClose);
$('#lbPv').addEventListener('click',function(){lbShow(lbI-1)});
$('#lbNx').addEventListener('click',function(){lbShow(lbI+1)});
$('#ptTr').addEventListener('scroll',ptUpd,{passive:true});
$('#ptP').addEventListener('click',function(){ptGo(ptIdx()-1)});
$('#ptN').addEventListener('click',function(){ptGo(ptIdx()+1)});
$('#ptDots').addEventListener('click',function(e){var b=e.target.closest('button');if(b)ptGo($$('#ptDots button').indexOf(b))});
$('#lb').addEventListener('click',function(e){if(e.target===$('#lb'))lbClose()});
$('#v-proj').addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&e.target.matches('[data-lb]')){e.preventDefault();lbOpen(+e.target.dataset.lb)}});
document.addEventListener('keydown',function(e){
  if(!$('#lb').hidden){
    if(e.key==='Escape')lbClose();
    else if(e.key==='ArrowLeft'){var pl=!$('#lbPost').hidden&&$('#ptTr').children.length>1;if(pl&&ptIdx()>0)ptGo(ptIdx()-1);else lbShow(lbI-1)}
    else if(e.key==='ArrowRight'){var pr=!$('#lbPost').hidden&&$('#ptTr').children.length>1;if(pr&&ptIdx()<$('#ptTr').children.length-1)ptGo(ptIdx()+1);else lbShow(lbI+1)}
    else if(e.key==='Tab'){var f=$$('#lb button');var i=f.indexOf(document.activeElement);e.preventDefault();f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus()}
    return;
  }
  if(cur==='proj'&&(e.key==='ArrowLeft'||e.key==='ArrowRight')&&!e.target.matches('input,textarea')){
    var p=byId[curId],n=P[(p.idx+(e.key==='ArrowRight'?1:P.length-1))%P.length];
    navTo('progetto-'+n.id);
  }
});

