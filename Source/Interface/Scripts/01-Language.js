/* ---------- lingua ---------- */
var D=window.I18N||{},LANG='it';
var PATHMODE=(($('meta[name="mcdo-routing"]')||{}).content==='path');
var SITE=((($('meta[name="mcdo-site"]')||{}).content)||'').replace(/\/$/,'');
if(PATHMODE)LANG=/^\/en(\/|$)/.test(location.pathname)?'en':'it';
else try{var sl=localStorage.getItem('mcdo-lang');if(sl==='it'||sl==='en')LANG=sl;else if(!/^it/i.test(navigator.language||'it'))LANG='en'}catch(e){}
function T(it,en){return LANG==='en'?en:it}
var SLUG={it:{about:'chi-sono',list:'lavori',contact:'contatti',proj:'progetti'},en:{about:'about',list:'work',contact:'contact',proj:'projects'}};
function toPath(h,lg){
  lg=lg||LANG;var pre=lg==='en'?'/en':'',S=SLUG[lg],m;
  if(!h||h==='home')return pre+'/';
  if(h==='servizi')return pre+'/#servizi';
  if(h==='chi-sono'||h==='esperienza')return pre+'/'+S.about+'/';
  if(h==='contatti')return pre+'/'+S.contact+'/';
  if(h==='lavori')return pre+'/'+S.list+'/';
  if((m=h.match(/^lavori-([a-z]+)$/)))return pre+'/'+S.list+'/'+m[1]+'/';
  if((m=h.match(/^progetto-([a-z0-9-]+)$/)))return pre+'/'+S.proj+'/'+m[1]+'/';
  return pre+'/';
}
function curH(){
  var q=location.pathname.replace(/\/+$/,'')||'/';q=q.replace(/^\/en(?=\/|$)/,'')||'/';
  if(q==='/'||q==='/index.html')return location.hash==='#servizi'?'servizi':'home';
  var sg=q.split('/').filter(Boolean),a=sg[0],b=sg[1];
  if(a==='chi-sono'||a==='about')return 'chi-sono';
  if(a==='contatti'||a==='contact')return 'contatti';
  if(a==='lavori'||a==='work')return b?'lavori-'+b:'lavori';
  if(a==='progetti'||a==='projects')return b?'progetto-'+b:'lavori';
  return 'home';
}
function L(s){return LANG==='en'&&Object.prototype.hasOwnProperty.call(D,s)?D[s]:s}
function trDeep(x){
  if(typeof x==='string')return L(x);
  if(Array.isArray(x))return x.map(trDeep);
  if(x&&typeof x==='object'){var o={};Object.keys(x).forEach(function(k){o[k]=trDeep(x[k])});return o}
  return x;
}
function trDom(root){
  if(LANG!=='en')return;
  var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),n,list=[];
  while((n=w.nextNode())){var tg=n.parentNode&&n.parentNode.nodeName;if(tg==='SCRIPT'||tg==='STYLE')continue;list.push(n)}
  list.forEach(function(n){
    var raw=n.nodeValue,t=raw.replace(/\s+/g,' ').trim();if(!t)return;
    var r=D[t];if(r!=null)n.nodeValue=raw.replace(raw.trim(),r);
  });
  $$('[aria-label],[alt]',root).forEach(function(el){
    ['aria-label','alt'].forEach(function(a){var v=el.getAttribute(a);if(v&&D[v]!=null)el.setAttribute(a,D[v])});
  });
}
P.forEach(function(p){p.dv=(p.tm||[]).concat(p.solo||[]).map(function(x){return {k:dk(x),t:x}})});
if(LANG==='en'){
  P.forEach(function(p){
    p.kind=L(p.kind);if(p.role)p.role=L(p.role);p.sector=L(p.sector);p.scope=p.scope.map(L);p.dv.forEach(function(d){d.t=L(d.t)});p.wd=(p.wd||[]).map(L);p.lead=L(p.lead);p.intro=p.intro.map(L);p.closing=L(p.closing);
    if(p.cover)p.cover.alt=L(p.cover.alt);
    p.shots.forEach(function(sh){sh.alt=L(sh.alt);if(sh.hv)sh.hv.alt=L(sh.hv.alt)});(p.hs||[]).forEach(function(sh){sh.alt=L(sh.alt)});if(p.pv)p.pv.alt=L(p.pv.alt);(p.stage||[]).forEach(function(c){if(c.sh)c.sh.alt=L(c.sh.alt)});
    (p.steps||[]).forEach(function(st){st.t=L(st.t);st.d=L(st.d)});
  });
  document.documentElement.lang='en';
  var md=$('meta[name="description"]');if(md)md.setAttribute('content',"Portfolio of Maria Carmela Dell'Orco, graphic and web designer in Bari: brand identity, packaging, UX/UI, web, social and video.");
  $$('a[href^="mailto:"]').forEach(function(a){a.setAttribute('href',a.getAttribute('href').replace('Nuovo%20progetto','New%20project'))});
  trDom(document.body);
}
$$('#langBtn button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.lang===LANG)});
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
var byId={};P.forEach(function(p,i){p.idx=i;byId[p.id]=p});
var CATS=[{id:'brand',short:'Brand identity e packaging'},{id:'uxui',short:'UX/UI'},{id:'social',short:'Social'}];
var catById={};CATS.forEach(function(c){catById[c.id]=c});
var FEATURED=['pluma','builda','cala'];
function count(id){return P.filter(function(p){return p.cats.indexOf(id)>-1}).length}
function shotOf(pair){var p=byId[pair[0]];return {p:p,sh:(p.hs||p.shots)[pair[1]]}}
function wordsHTML(str,en){
  var a=str.split(' ');
  return a.map(function(w,i){return '<span class="pw"><span class="iw'+(en&&i>=a.length-en?' em':'')+'" style="--d:'+(i*90)+'ms">'+esc(w)+'</span></span>'}).join(' ');
}
function emT(str,n){var a=str.split(' '),k=a.length-(n||1);return a.slice(0,k).map(esc).join(' ')+(k>0?' ':'')+'<em>'+a.slice(k).map(esc).join(' ')+'</em>'}
function splitTitles(root){
  $$('.rt',root||document).forEach(function(el){
    if(el.querySelector('.pw'))return;
    var t=el.querySelector('.rtx')||el,txt=t.textContent;
    el.setAttribute('aria-label',txt);
    t.innerHTML='<span aria-hidden="true">'+wordsHTML(txt,+el.dataset.em||0)+'</span>';
  });
}
function lettersHTML(str){
  var n=0;
  return str.split(' ').map(function(w){
    return '<span style="display:inline-block;white-space:nowrap">'+w.split('').map(function(c){return '<span class="ltr" style="--i:'+(n++)+'">'+esc(c)+'</span>'}).join('')+'</span>';
  }).join(' ');
}
function shotImg(sh,o,lazy){
  o=o||{};var fx=(o.fx==null?50:o.fx)+'%',fy=(o.fy==null?50:o.fy)+'%',z=o.z||1;
  return '<img decoding="async" src="'+esc(sh.src)+'" alt="'+esc(sh.alt)+'" width="'+sh.w+'" height="'+sh.h+'" style="--fx:'+fx+';--fy:'+fy+';--z:'+z+'"'+(lazy?' loading="lazy"':'')+'>';
}
function compHTML(p){
  return '<div class="comp pre">'+p.stage.map(function(c,i){
    return '<figure class="cc c'+(i+1)+'">'+shotImg(c.sh?{src:c.sh.src,w:c.sh.w,h:c.sh.h,alt:L(c.sh.alt)}:p.shots[c.s],c)+'</figure>';
  }).join('')+'</div>';
}
