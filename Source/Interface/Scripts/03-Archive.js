/* ---------- archivio ---------- */
var curFilter='all',fpCur=null;
(function(){
  var f='<button type="button" data-f="all" aria-pressed="true">'+L('Tutti')+'<sup>'+P.length+'</sup></button>';
  CATS.forEach(function(c){f+='<button type="button" data-f="'+c.id+'" aria-pressed="false">'+esc(L(c.short))+'<sup>'+count(c.id)+'</sup></button>'});
  $('#flt').innerHTML=f;
  var ti='',fp='';
  var PV={builda:1,pluma:8,aluxi:2,granea:0,cala:0,laterzapp:6,traetta:1,ambriola:0,jumboscreen:2};
  var PX={ambriola:40,aluxi:50};
  var CATD={brand:['Brand identity e packaging','Logo, palette, confezioni e sistemi di applicazioni coordinate.'],uxui:['Web e UX/UI','Siti e app dal wireframe al prototipo, fino alla messa online.'],social:['Social e video','Feed coerenti, stories, reel e campagne.']};
  CATS.forEach(function(c,ci){
    var ps=P.filter(function(p){return p.cats.indexOf(c.id)>-1});
    if(c.id==='uxui'){var UXO=['blu','traetta','aluxi','laterzapp'];ps.sort(function(a,b){return UXO.indexOf(a.id)-UXO.indexOf(b.id)})}
    ti+='<section class="cat" data-cat="'+c.id+'" aria-label="'+esc(L(CATD[c.id][0]))+'"><span class="cat-n mono">'+pad2(ci+1)+' / '+pad2(CATS.length+1)+'</span><div class="cat-h"><h2 class="cond">'+esc(L(CATD[c.id][0]))+'</h2><p>'+esc(L(CATD[c.id][1]))+'</p></div><div class="cat-nm cond">'+
      ps.map(function(p,k){return '<a class="nm" href="#progetto-'+p.id+'" data-id="'+p.id+'"'+(c.id==='uxui'&&p.pvw?' data-fp="'+p.id+'-web"':'')+' data-tag="Apri" style="--pc:'+p.pc+'" aria-label="'+esc(p.name)+'">'+esc(p.name)+'</a>'+(k<ps.length-1?'<i aria-hidden="true">/</i><wbr>':'')}).join('')+'</div></section>';
  });
  P.forEach(function(p){
    var sh=p.pv||p.shots[PV[p.id]]||p.shots[0];
    fp+='<div class="fpi" data-id="'+p.id+'" style="--pc:'+p.pc+'"><img src="'+sh.src+'" alt="" width="'+sh.w+'" height="'+sh.h+'" decoding="async" style="object-position:'+(PX[p.id]==null?50:PX[p.id])+'% 50%"></div>';
    if(p.pvw)fp+='<div class="fpi" data-id="'+p.id+'-web" style="--pc:'+p.pc+'"><img src="'+p.pvw.src+'" alt="" width="'+p.pvw.w+'" height="'+p.pvw.h+'" decoding="async"></div>';
  });
  ti+='<section class="cat cat-soon" aria-label="'+esc(L('Nuovi lavori'))+'"><span class="cat-n mono">'+pad2(CATS.length+1)+' / '+pad2(CATS.length+1)+'</span><div class="cat-h"><h2 class="cond">'+esc(L('Nuovi lavori'))+'</h2><p>'+esc(L('Sto lavorando a nuovi casi studio. Torna presto a trovarmi.'))+'</p></div><div class="cat-nm cond"><span class="nm-s">Coming soon</span></div></section>';
  $('#tit').innerHTML=ti;
  $('#fp').innerHTML='<div class="fpw">'+fp+'<span class="fpc mono" id="fpc"></span></div>';
})();
function setFp(id){
  if(!id||id===fpCur)return;
  var items=$$('#fp .fpi'),nw=null;
  items.forEach(function(im){if(im.dataset.id===id)nw=im});
  if(!nw)return;
  items.forEach(function(im){im.classList.remove('prev');if(im.classList.contains('on')){im.classList.remove('on');im.classList.add('prev')}});
  nw.classList.remove('prev');void nw.offsetWidth;nw.classList.add('on');
  fpCur=id;var bp=byId[id.replace(/-web$/,'')];$('#fpc').textContent=pad2(bp.idx+1)+' · '+bp.name;
}
function applyFilter(f,animate){
  curFilter=f;
  $$('#flt button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.f===f)});
  var n=0;
  $$('#tit .cat').forEach(function(a){
    var ok=f==='all'||a.dataset.cat===f;a.hidden=!ok;
    if(ok&&animate&&!RM)a.animate([{opacity:0,transform:'translateY(30px)'},{opacity:1,transform:'none'}],{duration:700,delay:(n++)*80,easing:OUT,fill:'backwards'})
  });
  mqDirty=true;
  $('#lc').textContent='('+(f==='all'?P.length:count(f))+')';
}
function rowsIn(){
  if(RM)return;var n=0;
  $$('#tit .cat').forEach(function(a){if(a.hidden)return;a.animate([{opacity:0,transform:'translateY(46px)'},{opacity:1,transform:'none'}],{duration:900,delay:n++*90,easing:OUT,fill:'backwards'})});
}
$('#flt').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var f=b.dataset.f;navTo(f==='all'?'lavori':'lavori-'+f)});
$('#tit').addEventListener('pointerover',function(e){var a=e.target.closest('.nm');if(a){setFp(a.dataset.fp||a.dataset.id);$('#fp').classList.add('on')}});
$('#tit').addEventListener('pointerleave',function(){$('#fp').classList.remove('on')});
$('#tit').addEventListener('pointerout',function(e){if(e.target.closest('.nm')&&!(e.relatedTarget&&e.relatedTarget.closest&&e.relatedTarget.closest('.nm')))$('#fp').classList.remove('on')});
$('#tit').addEventListener('focusin',function(e){var a=e.target.closest('.nm');if(a)setFp(a.dataset.fp||a.dataset.id)});

