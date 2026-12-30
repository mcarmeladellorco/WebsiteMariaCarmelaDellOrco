/* ---------- router e transizioni ---------- */
var cur=null,curKey='',curId=null,busy=false,csActive=-1,stepAct=-1,loading=false,G=null;
var TARGETS={servizi:1};
function navTo(h){
  if(!PATHMODE){location.hash='#'+h;return}
  var u=toPath(h);if(u===location.pathname+location.hash)return;
  history.pushState(null,'',u);onRoute(false);
}
function pathify(root){
  if(!PATHMODE)return;
  $$('a[href^="#"]',root).forEach(function(a){var h=a.getAttribute('href');a.dataset.h=h;a.setAttribute('href',toPath(h.slice(1)))});
}
function parse(){
  var h=PATHMODE?curH():(location.hash||'').replace(/^#/,'');
  if(h===''||h==='home')return {view:'home',key:'home'};
  if(h==='chi-sono'||h==='esperienza')return {view:'about',key:'about'};
  if(h==='contatti')return {view:'contact',key:'contact'};
  if(h==='lavori')return {view:'list',cat:'all',key:'list-all'};
  var m=h.match(/^lavori-([a-z]+)$/);
  if(m&&catById[m[1]])return {view:'list',cat:m[1],key:'list-'+m[1]};
  m=h.match(/^progetto-([a-z0-9-]+)$/);
  if(m&&byId[m[1]])return {view:'proj',id:m[1],key:'proj-'+m[1]};
  if(TARGETS[h])return {view:null,target:h};
  return {view:'home',key:'home'};
}
function scrollToEl(sel){
  var el=$(sel);if(!el)return;
  var y=el.getBoundingClientRect().top+window.scrollY-60;
  window.scrollTo({top:y,behavior:RM?'auto':'smooth'});
}
function labelFor(r){
  if(r.view==='proj'){var p=byId[r.id];return {l:p.name,c:p.pc,f:p.fg}}
  if(r.view==='list')return {l:L('Lavori'),c:'#54A2A8',f:'#222222'};
  if(r.view==='about')return {l:L('Chi sono'),c:'#C68442',f:'#222222'};
  if(r.view==='contact')return {l:L('Contatti'),c:'#D29C5A',f:'#222222'};
  return {l:'Home',c:'#54A2A8',f:'#222222'};
}
function curtain(lab,mid,lift){
  var c=$('#curtain');
  if(RM){mid();if(lift)lift();return Promise.resolve()}
  $('#ctL').textContent=lab.l;
  c.style.setProperty('--cc',lab.c);c.style.setProperty('--cf',lab.f);
  c.style.visibility='visible';
  var inn=c.animate([{clipPath:'inset(100% 0 0 0)'},{clipPath:'inset(0% 0 0 0)'}],{duration:520,easing:EASE,fill:'forwards'});
  $('.ct-l',c).animate([{transform:'translateY(60px)',opacity:0},{transform:'none',opacity:1}],{duration:600,delay:180,easing:OUT,fill:'both'});
  return inn.finished.then(function(){mid();return wait(220)}).then(function(){
    if(lift)setTimeout(lift,200);
    return c.animate([{clipPath:'inset(0 0 0 0)'},{clipPath:'inset(0 0 100% 0)'}],{duration:560,easing:EASE,fill:'forwards'}).finished;
  }).then(function(){c.style.visibility='hidden';c.getAnimations().forEach(function(a){a.cancel()})});
}
var NM="Maria Carmela Dell'Orco";
function cut(x,n){x=String(x).replace(/\s+/g,' ').trim();return x.length>n?x.slice(0,n-1).replace(/\s+\S*$/,'')+'…':x}
function absI(src){return /^https?:/.test(src)?src:(SITE?SITE+'/'+String(src).replace(/^\//,''):src)}
function mset(sel,val){
  var e=document.head.querySelector(sel);
  if(!e){e=document.createElement('meta');var m=sel.match(/\[([\w:]+)="([^"]+)"\]/);e.setAttribute(m[1],m[2]);e.setAttribute('data-seo','');document.head.appendChild(e)}
  e.setAttribute('content',val);
}
function lset(rel,href,hl){
  var e=document.createElement('link');e.setAttribute('rel',rel);e.setAttribute('href',href);if(hl)e.setAttribute('hreflang',hl);e.setAttribute('data-seo','');document.head.appendChild(e);
}
function seo(r,p){
  var h=r.view==='proj'?'progetto-'+r.id:r.view==='list'?(r.cat==='all'?'lavori':'lavori-'+r.cat):r.view==='about'?'chi-sono':r.view==='contact'?'contatti':'home';
  var t,d,img=absI('img/og.png'),iw=1200,ih=630,cat=r.view==='list'&&r.cat!=='all'?catById[r.cat]:null;
  if(r.view==='about'){t=T("Chi sono — "+NM+", graphic designer a Bari","About me — "+NM+", graphic designer in Bari");d=T("Chi sono: graphic e digital designer a Bari, con oltre sei anni di esperienza tra agenzia e libera professione. Esperienze, formazione e strumenti.","About me: graphic and digital designer in Bari with over six years of experience across agency work and freelancing. Experience, education and tools.")}
  else if(r.view==='contact'){t=T("Contatti — "+NM,"Contact — "+NM);d=T("Contatta "+NM+", graphic e web designer a Bari: email, social e recapiti.","Contact "+NM+", graphic and web designer in Bari: email, social media and contact details.")}
  else if(cat){var cs=L(cat.short);t=cs+T(" — Lavori — "," — Work — ")+NM;d=T("Progetti di "+cs+" di "+NM+", graphic e web designer a Bari.","Selected "+cs+" projects by "+NM+", graphic and web designer in Bari.")}
  else if(r.view==='list'){t=T("Lavori e progetti — "+NM,"Work and projects — "+NM);d=T("Tutti i progetti di "+NM+": brand identity, packaging, UX/UI e social.","All projects by "+NM+": brand identity, packaging, UX/UI and social media.")}
  else if(r.view==='proj'&&p){t=p.name+': '+p.kind+' — '+NM;d=cut(p.name+' — '+p.kind+'. '+p.lead,158);img=absI(p.cover.src);iw=p.cover.w;ih=p.cover.h}
  else{t=T(NM+" — Graphic & Web Designer a Bari",NM+" — Graphic & Web Designer in Bari");d=T("Portfolio di "+NM+", graphic e web designer a Bari: brand identity, packaging, UX/UI, web design, social e video.","Portfolio of "+NM+", graphic and web designer in Bari: brand identity, packaging, UX/UI, web design, social and video.")}
  document.title=t;
  mset('meta[name="description"]',d);
  mset('meta[property="og:title"]',t);mset('meta[property="og:description"]',d);
  mset('meta[property="og:image"]',img);mset('meta[property="og:image:width"]',iw);mset('meta[property="og:image:height"]',ih);mset('meta[property="og:image:alt"]',r.view==='proj'&&p?p.cover.alt:t);
  mset('meta[property="og:locale"]',T('it_IT','en_US'));
  mset('meta[name="twitter:title"]',t);mset('meta[name="twitter:description"]',d);mset('meta[name="twitter:image"]',img);
  $$('[data-seo][rel="canonical"],[data-seo][rel="alternate"],#ldDyn,meta[property="og:url"][data-seo]',document.head).forEach(function(e){e.remove()});
  var url=null;
  if(SITE){
    url=SITE+toPath(h);
    mset('meta[property="og:url"]',url);
    lset('canonical',url);
    lset('alternate',SITE+toPath(h,'it'),'it');lset('alternate',SITE+toPath(h,'en'),'en');lset('alternate',SITE+toPath(h,'it'),'x-default');
  }
  var g=[],pg={'@type':r.view==='proj'?'CreativeWork':r.view==='about'?'AboutPage':r.view==='contact'?'ContactPage':r.view==='list'?'CollectionPage':'WebPage','name':t,'description':d,'inLanguage':LANG,'image':img};
  if(url)pg.url=url;
  if(SITE)pg.isPartOf={'@id':SITE+'/#website'};
  if(r.view==='proj'&&p){pg.genre=p.kind;pg.creator=SITE?{'@id':SITE+'/#person'}:{'@type':'Person','name':NM};pg.about=p.sector;pg.keywords=p.scope.join(', ')}
  g.push(pg);
  if(r.view==='list'){g.push({'@type':'ItemList','itemListElement':P.filter(function(q){return !cat||q.cats.indexOf(cat.id)>-1}).map(function(q,i){var o={'@type':'ListItem','position':i+1,'name':q.name};if(SITE)o.url=SITE+toPath('progetto-'+q.id);return o})})}
  if(r.view!=='home'&&SITE){
    var bc=[{'@type':'ListItem','position':1,'name':'Home','item':SITE+toPath('home')}];
    if(r.view==='proj')bc.push({'@type':'ListItem','position':2,'name':T('Lavori','Work'),'item':SITE+toPath('lavori')},{'@type':'ListItem','position':3,'name':p.name,'item':url});
    else bc.push({'@type':'ListItem','position':2,'name':t.split(' — ')[0],'item':url});
    g.push({'@type':'BreadcrumbList','itemListElement':bc});
  }
  var sc=document.createElement('script');sc.type='application/ld+json';sc.id='ldDyn';sc.setAttribute('data-seo','');
  sc.textContent=JSON.stringify({'@context':'https://schema.org','@graph':g});document.head.appendChild(sc);
}
function show(r){
  $$('.view').forEach(function(v){v.hidden=true});
  var title="Maria Carmela Dell'Orco — Graphic & Web Designer";
  $('#hdr').style.removeProperty('--hc');
  document.body.setAttribute('data-view',r.view);
  if(r.view==='home'){$('#v-home').hidden=false}
  else if(r.view==='about'){$('#v-about').hidden=false;csActive=-1;title=L('Chi sono')+" — Maria Carmela Dell'Orco"}
  else if(r.view==='contact'){$('#v-contact').hidden=false;title=L('Contatti')+" — Maria Carmela Dell'Orco"}
  else if(r.view==='list'){$('#v-list').hidden=false;applyFilter(r.cat,false);title=L('Lavori')+" — Maria Carmela Dell'Orco"}
  else{
    var p=byId[r.id],v=$('#v-proj');
    v.innerHTML=renderProject(p);trDom(v);v.hidden=false;curId=p.id;stepAct=-1;G=null;splitTitles(v);fillify(v);rollify(v);
    title=p.name+" — Maria Carmela Dell'Orco";
  }
  cur=r.view;curKey=r.key;document.title=title;seo(r,r.view==='proj'?byId[r.id]:null);trackPage();pathify(document.body);
  var hm={home:'#home',list:'#lavori',about:'#chi-sono',contact:'#contatti'};
  $$('.hr nav a').forEach(function(a){if(hm[r.view]&&(a.dataset.h||a.getAttribute('href'))===hm[r.view])a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  rollify($('#v-'+(r.view==='proj'?'proj':r.view)));
  $('#hdr').classList.remove('hide');
  var vw=r.view==='proj'?$('#v-proj'):$('#v-'+r.view);
  $$('[data-r].in,.rt.in,.gi.in',vw).forEach(function(e){e.classList.remove('in')});
  $$('.nm.go',vw).forEach(function(e){e.classList.remove('go');var o=e.querySelector('.od .nv');if(o)o.textContent=0});
  if(r.view==='home'){$('#hx').classList.remove('on')}
  window.scrollTo(0,0);
  measure();
}
function enter(){
  observeAll();
  if(cur==='proj'){var t=$('#pjT');if(t)setTimeout(function(){t.classList.add('in')},60);$$('#stage .comp').forEach(function(c){c.classList.remove('pre')})}
  if(cur==='home'&&!loading)revealHero();
  if(cur==='list')rowsIn();
}
function transition(r,after){
  if(busy)return;busy=true;
  curtain(labelFor(r),function(){show(r)},enter).then(function(){busy=false;if(after)after()});
}
function go(r,first){
  closeMenu();
  if(r.view===null){
    if(cur==='home'){scrollToEl('#'+r.target);return}
    transition({view:'home',key:'home'},function(){scrollToEl('#'+r.target)});
    return;
  }
  if(first){show(r);enter();return}
  if(r.key===curKey){if(r.view==='home')window.scrollTo({top:0,behavior:RM?'auto':'smooth'});return}
  if(r.view==='list'&&cur==='list'){curKey=r.key;applyFilter(r.cat,true);trackPage();return}
  transition(r);
}
function onRoute(first){
  var r=parse();
  if(first&&r.view===null){var t=r.target;show({view:'home',key:'home'});enter();setTimeout(function(){scrollToEl('#'+t)},500);return}
  go(r,first);
}
window.addEventListener(PATHMODE?'popstate':'hashchange',function(){onRoute(false)});
document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a[href^="#"],a[data-h]');
  if(!a)return;
  var hh=a.dataset.h||a.getAttribute('href');
  if(a.id==='toTop'){e.preventDefault();if(cur==='home')window.scrollTo({top:0,behavior:RM?'auto':'smooth'});else navTo('home');return}
  if(PATHMODE){
    if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button)return;
    e.preventDefault();var h=hh.replace(/^#/,'');
    if(h===curH()||(h==='esperienza'&&curH()==='chi-sono'))onRoute(false);else navTo(h);
    return;
  }
  if(hh===location.hash){e.preventDefault();onRoute(false)}
});

