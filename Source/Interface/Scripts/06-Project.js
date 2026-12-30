/* ---------- pagina progetto ---------- */
var lbList=[],lbI=0,lbFrom=null,lbIg='';
function visShots(p){if(p._lb)return p._lb;var o=[];p.shots.forEach(function(s){o.push(s);if(s.hv){var v={};for(var k in s.hv)v[k]=s.hv[k];v._v=1;o.push(v)}});return p._lb=o}
var SMS=null;
function srcsetAttr(sh,frac){
  if(!SMS){SMS={};(window.SMALL||[]).forEach(function(s){SMS[s]=1})}
  var s=sh.src;if(!SMS[s])return '';
  return ' srcset="'+esc(s.replace(/\.webp$/,'-sm.webp'))+' 640w, '+esc(s)+' '+sh.w+'w" sizes="min('+Math.max(8,Math.round(frac*100))+'vw,'+Math.round(frac*1700)+'px)"';
}
function galleryHTML(p){
  var vis=visShots(p),narrow=innerWidth<=900,ux=p.cats.indexOf('uxui')>-1,target=p.g2?(narrow?1.5:3.8):narrow?(ux?1.5:2.0):(ux?2.3:3.2),rows=[],cur=[],sum=0;
  function flush(){if(cur.length)rows.push({a:cur,full:false});cur=[];sum=0}
  vis.forEach(function(sh,i){
    if(sh._v||sh.nog)return;
    var ar=clamp(sh.w/sh.h,.35,5),c={sh:sh,i:i,ar:ar,v:vis[i+1]&&vis[i+1]._v?vis[i+1]:null};
    if(sh.fw||(i===0&&ar>=1.25)){flush();rows.push({a:[c],full:true});return}
    if(ar>=2.4){flush();rows.push({a:[c],full:true});return}
    if(cur.length&&Math.abs(sum+ar-target)>Math.abs(sum-target))flush();
    cur.push(c);sum+=ar;
  });
  if(cur.length){
    var last=rows[rows.length-1];
    if(last&&!last.full&&sum<target*.4&&last.a.reduce(function(a,b){return a+b.ar},0)+sum<=target*1.45){last.a=last.a.concat(cur);cur=[];sum=0}else flush();
  }
  return rows.map(function(r){
    var s2=r.a.reduce(function(a,b){return a+b.ar},0),w=r.full?1:(s2/target>=.8?1:s2/target);
    return '<div class="grow'+(r.full?' full':'')+'" style="--sum:'+s2.toFixed(3)+';--w:'+w.toFixed(3)+'">'+r.a.map(function(c){
      return '<figure class="gi" data-lb="'+c.i+'" data-tag="Zoom" tabindex="0" role="button" style="--ar:'+c.ar.toFixed(3)+'" aria-label="'+L('Ingrandisci')+': '+esc(c.sh.alt)+'"><img src="'+esc(c.sh.src)+'"'+srcsetAttr(c.sh,Math.min(1,c.ar/s2*w))+' alt="'+esc(c.sh.alt)+'" width="'+c.sh.w+'" height="'+c.sh.h+'" loading="lazy" decoding="async">'+(c.v?'<img class="gv" src="'+esc(c.v.src)+'" alt="" aria-hidden="true" width="'+c.v.w+'" height="'+c.v.h+'" loading="lazy">':'')+(c.v?'<span class="gk gk2 mono"><i class="ga">'+L('Azzurro')+'</i><i class="gb">'+L('Blu')+'</i></span>':'')+(c.sh.slides&&c.sh.slides[0].video?'<span class="gk mono">'+L('Reel')+' ▶</span>':c.sh.slides&&c.sh.slides.length>1?'<span class="gk mono">'+L('Carosello')+' · '+c.sh.slides.length+'</span>':'')+'<span class="gz mono" aria-hidden="true"><svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M8 3v10M3 8h10"/></svg>'+(c.sh.copy&&c.sh.copy.length?'<b>'+L(c.sh.slides&&c.sh.slides[0].video?'Guarda e leggi la copy':'Leggi la copy')+'</b>':'')+'</span></figure>';
    }).join('')+'</div>';
  }).join('');
}
function lum(h){var r=parseInt(h.slice(1,3),16)/255,g=parseInt(h.slice(3,5),16)/255,b=parseInt(h.slice(5,7),16)/255;return .2126*r+.7152*g+.0722*b}

function extInfo(p){
  var o=[];
  if(p.web)o.push({href:p.web,label:'Visita il sito ↗',tag:'Apri il sito',ic:'web'});
  if(p.ig)o.push({href:'https://www.instagram.com/'+p.ig+'/',label:'Vedi su Instagram ↗',tag:'Apri Instagram',ic:'ig'});
  return o;
}
function extAttr(p){var o=extInfo(p);if(!o.length)return '';return ' data-href="'+esc(o[0].href)+'" data-tag="'+esc(o[0].tag)+'" role="link" tabindex="0" aria-label="'+esc(L(o[0].tag))+'"'}
function ico(n){return '<svg class="ic" aria-hidden="true"><use href="#i-'+n+'"/></svg>'}
function extBtns(p){return extInfo(p).map(function(x){return '<a class="btn pj-ext" href="'+esc(x.href)+'" target="_blank" rel="noopener" data-tag="'+esc(x.tag)+'">'+ico(x.ic)+esc(x.label)+'</a>'}).join('')}
var PL='b';
function projWork(p){
  return '<section class="pb-gal" id="gal" aria-label="'+L('Immagini del progetto')+'"><div class="pb-gh" aria-hidden="true"></div>'+galleryHTML(p)+'</section>';
}
function renderProject(p){
  lbList=visShots(p);lbIg=p.ig||'';
  return renderProjectB(p);
}
function stepsHTML(p){
  if(!p.steps||!p.steps.length)return '';
  var out='',n=0;
  p.steps.forEach(function(st){
    if(st.g)out+='<li class="stp-g mono">'+esc(L(st.g))+'</li>';
    var sh=p.shots[st.s];n++;
    out+='<li class="stp" data-r><span class="stp-n mono">'+pad2(n)+'</span><div class="stp-b"><h3 class="stp-t">'+esc(st.t)+'</h3><p>'+esc(st.d)+'</p></div>'
      +(sh?'<figure class="stp-i" data-lb="'+st.s+'" data-tag="Zoom" tabindex="0" role="button" aria-label="'+L('Ingrandisci')+': '+esc(st.t)+'"><img src="'+esc(sh.src)+'" alt="" loading="lazy" width="'+sh.w+'" height="'+sh.h+'" style="object-fit:'+(st.fit||'cover')+';object-position:'+(st.fx==null?50:st.fx)+'% '+(st.fy==null?50:st.fy)+'%;--z:'+(st.z||1)+'"></figure>':'')+'</li>';
  });
  return '<section class="pb-stp" aria-label="'+L('Passo dopo passo')+'"><div class="pb-gh"><h2 class="ser">'+emT(L('Passo dopo passo'),2)+'</h2><span class="mono">'+n+' '+L('passaggi')+'</span></div><ol class="stp-l" style="--pg:0">'+out+'</ol></section>';
}

function dk(x){x=String(x);if(/social/i.test(x))return'social';if(/negozio|monomarca/i.test(x))return'store';if(/packag/i.test(x))return'pack';if(/offline/i.test(x))return'offline';if(/campagn/i.test(x))return'camp';if(/sito|web/i.test(x))return'web';if(/\bapp\b|\bui\b|\bux\b/i.test(x))return'app';return'brand'}
var DIC={brand:'<path d="M12 3l7.5 4.3v9.4L12 21l-7.5-4.3V7.3z"/><circle cx="12" cy="12" r="2.6"/>',web:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 9.5h18"/><circle cx="6" cy="7.3" r=".4"/><circle cx="8.4" cy="7.3" r=".4"/>',social:'<rect x="4" y="4" width="16" height="16" rx="4.5"/><circle cx="12" cy="12" r="3.6"/><circle cx="16.7" cy="7.3" r=".5"/>',pack:'<path d="M3.5 8L12 3.5 20.5 8v8L12 20.5 3.5 16z"/><path d="M3.5 8L12 12.5 20.5 8M12 12.5v8"/>',offline:'<path d="M7 3.5h8l3 3v14H7z"/><path d="M15 3.5v3h3M10 11h5M10 14.5h5"/>',app:'<rect x="7" y="3" width="10" height="18" rx="2.4"/><path d="M10.5 18h3"/>',camp:'<path d="M4 10v4h3l7 4V6L7 10z"/><path d="M17.5 9.5a4 4 0 010 5"/>',store:'<path d="M4 9l1.5-5h13L20 9v1a2.5 2.5 0 01-4.5 1.5A2.5 2.5 0 0112 12.5 2.5 2.5 0 018.5 11.5 2.5 2.5 0 014 10z"/><path d="M5.5 13v7h13v-7M10 20v-4h4v4"/>'};
function infoHTML(p,facts){
  var IC=DIC;
  var dv=p.dv.map(function(i){return '<li><span class="ib-i"><svg viewBox="0 0 24 24" aria-hidden="true">'+(IC[i.k]||IC.brand)+'</svg></span><span class="ib-l">'+esc(i.t)+'</span></li>'}).join('');
  var W=[5,3,2,1.4,1],pal=p.palette.map(function(c,i){return '<div style="flex:'+(W[i]||1)+';background:'+c+'"><span style="color:'+(lum(c)>.55?'#111':'#fff')+'">'+c+'</span></div>'}).join('');
  var ns=(p.steps||[]).length,ni=(p.shots||[]).filter(function(s){return !s.nog}).length;
  var nums='<div><b>'+ni+'</b><span>'+L('immagini')+'</span></div><div><b>'+p.palette.length+'</b><span>'+L('Colori')+'</span></div><div><b>'+p.dv.length+'</b><span>'+L('ambiti')+'</span></div>';
  return '<div class="pb-bento">'
   +'<div class="ib ib-a" data-r><span class="mono">'+L('Cosa ho fatto')+'</span><h3 class="ser">'+esc(p.role||p.scope.join(' · '))+'</h3><ul>'+dv+'</ul></div>'
   +'<div class="ib ib-b" data-r style="--d:90ms"><span class="mono">'+L('Colori')+'</span><div class="ib-pal">'+pal+'</div></div>'
   +'<div class="ib ib-c pb-facts" data-r style="--d:60ms">'+facts+'</div>'
   +'<div class="ib ib-d" data-r style="--d:140ms"><span class="mono">'+L('In numeri')+'</span><div class="ib-n">'+nums+'</div></div>'
   +'</div>';
}

function metaHTML(p){
  var ic=p.dv.map(function(i){return '<li><span class="ib-i"><svg viewBox="0 0 24 24" aria-hidden="true">'+(DIC[i.k]||DIC.brand)+'</svg></span><span class="ib-l">'+esc(i.t)+'</span></li>'}).join('');
  var f='';
  if(p.year)f+='<div class="f"><span class="mono">Anno</span><b>'+esc(p.year)+'</b></div>';
  if(p.web)f+='<div class="f"><span class="mono">Sito web</span><b><a href="'+esc(p.web)+'" target="_blank" rel="noopener">'+ico('web')+esc(p.web.replace(/^https?:\/\/(www\.)?/,'').replace(/\/$/,''))+' ↗</a></b></div>';
  if(p.ig)f+='<div class="f"><span class="mono">Instagram</span><b><a href="https://www.instagram.com/'+esc(p.ig)+'/" target="_blank" rel="noopener">'+ico('ig')+'@'+esc(p.ig)+' ↗</a></b></div>';
  return '<div class="cs-meta'+(f?'':' n2')+'" data-r>'
   +'<div><span class="mono">Settore</span><b>'+esc(p.sector)+'</b></div>'
   +'<div><span class="mono">'+L('Cosa ho fatto')+'</span><ul class="cs-ic">'+ic+'</ul></div>'
   +(f?'<div>'+f+'</div>':'')
   +'</div>';
}
function worksHTML(p){
  var out=p.dv.map(function(it,n){return '<li class="stp w" data-r><span class="stp-n"><svg viewBox="0 0 24 24" aria-hidden="true">'+(DIC[it.k]||DIC.brand)+'</svg></span><div class="stp-b"><h3 class="stp-t">'+esc(it.t)+'</h3><p>'+esc((p.wd||[])[n]||'')+'</p></div></li>'}).join('');
  return '<section class="pb-stp" aria-label="'+L('Passo dopo passo')+'"><div class="cs"><div class="cs-l"><span class="mono">02</span><h2 class="ser">'+L('Passo dopo passo')+'</h2></div><div class="cs-r"><ol class="stp-l">'+out+'</ol></div></div></section>';
}
function siteHTML(p){
  var s=p.site;if(!s)return '';
  var head='<span class="mono">'+L('Sito web')+'</span><h2 class="ser">'+esc(L(s.t))+'</h2><p>'+esc(L(s.d))+'</p>'+(p.web?'<a class="btn pj-ext" href="'+esc(p.web)+'" target="_blank" rel="noopener" data-tag="Visita il sito">'+ico('web')+L('Visita il sito')+'</a>':'');
  if(s.imgs&&s.imgs.length){
    return '<section class="pb-site pb-sitei" aria-label="'+esc(L(s.t))+'"><div class="mk1" data-r>'+head+'</div><div class="si-g">'+s.imgs.map(function(ix,k){var sh=p.shots[ix];
      return '<figure class="si'+((s.span||[]).indexOf(ix)>-1?' si0':'')+'" data-r data-lb="'+ix+'" data-tag="Zoom" tabindex="0" role="button" aria-label="'+L('Ingrandisci')+': '+esc(sh.alt)+'"><img src="'+esc(sh.src)+'" alt="'+esc(sh.alt)+'" width="'+sh.w+'" height="'+sh.h+'" loading="lazy"><span class="gz" aria-hidden="true"><svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M8 3v10M3 8h10"/></svg></span></figure>'}).join('')+'</div></section>';
  }
  return '<section class="pb-site" aria-label="'+esc(L(s.t))+'"><div class="mk"><div class="mk-t" data-r>'+head+'</div>'
   +'<div class="sw" data-r><span class="sw-cap mono">'+esc(L(s.lab))+'</span><div class="sw-bar"><span class="sw-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="sw-menu">'+s.menu.map(function(x){return '<span>'+esc(L(x))+'</span>'}).join('')+'</span></div>'
   +'<ol class="sw-l">'+s.secs.map(function(x,i){return '<li><span class="n mono">'+pad2(i+1)+'</span><div><h3>'+esc(L(x.t))+'</h3><p>'+esc(L(x.d))+'</p></div></li>'}).join('')+'</ol></div></div></section>';
}
function mockHTML(p){
  var m=p.mock;if(!m)return '';var sh=p.shots[m.s];
  return '<section class="pb-mock" aria-label="'+esc(L(m.t))+'"><div class="mk"><div class="mk-t" data-r><span class="mono">'+L('Sito web')+'</span><h2 class="ser">'+esc(L(m.t))+'</h2><p>'+esc(L(m.d))+'</p><ul class="mk-l">'+m.l.map(function(x){return '<li>'+esc(L(x))+'</li>'}).join('')+'</ul>'+(p.web?'<a class="btn pj-ext" href="'+esc(p.web)+'" target="_blank" rel="noopener" data-tag="Visita il sito">'+ico('web')+L('Visita il sito')+'</a>':'')+'</div>'
   +'<figure data-r data-lb="'+m.s+'" data-tag="Zoom" tabindex="0" role="button" aria-label="'+L('Ingrandisci')+'"><img src="'+esc(sh.src)+'" alt="'+esc(L(sh.alt))+'" loading="lazy" width="'+sh.w+'" height="'+sh.h+'"></figure></div></section>';
}
function renderProjectB(p){
  var nx=P[(p.idx+1)%P.length];
  var facts='<div><span class="mono">Settore</span><b>'+esc(p.sector)+'</b></div>';
  if(p.year)facts+='<div><span class="mono">Anno</span><b>'+esc(p.year)+'</b></div>';
  if(p.web)facts+='<div><span class="mono">Sito web</span><b><a href="'+esc(p.web)+'" target="_blank" rel="noopener">'+ico('web')+esc(p.web.replace(/^https?:\/\/(www\.)?/,'').replace(/\/$/,''))+' ↗</a></b></div>';
  if(p.ig)facts+='<div><span class="mono">Instagram</span><b><a href="https://www.instagram.com/'+esc(p.ig)+'/" target="_blank" rel="noopener">'+ico('ig')+'@'+esc(p.ig)+' ↗</a></b></div>';
  var pal=p.palette.map(function(c){return '<div style="background:'+c+'"><span style="color:'+(lum(c)>.55?'#111':'#fff')+'">'+c+'</span></div>'}).join('');
  return '<article class="pj pjb" data-id="'+p.id+'" style="--pc:'+p.pc+';--pf:'+p.fg+'">'
   +'<section class="pb-hero" id="stage" data-par>'
   +'<div class="pb-top mono"><a class="back" href="#lavori" data-tag="Indietro">← Tutti i lavori</a><span>'+pad2(p.idx+1)+' / '+pad2(P.length)+'</span><span>'+esc(p.year||p.sector)+'</span></div>'
   +'<h1 class="pb-title cond rt" id="pjT" aria-label="'+esc(p.name)+'"><span aria-hidden="true">'+wordsHTML(p.name)+'</span></h1>'
   +'<div class="pb-sub"><div><p class="pj-kind" data-r style="--d:350ms">'+esc(p.kind)+'</p><div class="tags mono" data-r style="--d:450ms">'+p.scope.map(function(s){return '<span>'+esc(s)+'</span>'}).join('')+'</div><div class="pj-links" data-r style="--d:560ms">'+extBtns(p)+'</div></div><p class="pj-lead" data-r style="--d:500ms">'+esc(p.lead)+'</p></div>'
   +'<div class="pb-comp" id="stageR"'+extAttr(p)+'>'+compHTML(p)+'</div></section>'
   +'<section class="pb-in">'+metaHTML(p)+'<div class="cs"><div class="cs-l"><span class="mono">01</span><h2 class="ser">Il progetto</h2></div><div class="cs-r"><p class="pb-p1" data-fill>'+esc(p.intro[0])+'</p><p class="pb-p2" data-r>'+esc(p.intro[1])+'</p></div></div></section>'
   +worksHTML(p)+projWork(p)+mockHTML(p)+siteHTML(p)
   +'<section class="close"><div class="in"><div><span class="lab mono">In sintesi</span><p class="big">'+esc(p.closing)+'</p></div><div class="cl-pal" role="img" aria-label="Colori">'+pal+'</div></div></section>'
   +'<a class="next" href="#progetto-'+nx.id+'" data-tag="Prossimo" style="--nc:'+nx.pc+';--nf:'+nx.fg+'"><span class="mono">Prossimo progetto</span><span class="nx cond">'+esc(nx.name)+' →</span><span class="pvw">'+compHTML(nx).replace('comp pre','comp').replace(/<figure class="cc c[23]">[\s\S]*?<\/figure>/g,'')+'</span></a>'
   +'</article>';
}
$('#v-proj').addEventListener('click',function(e){
  var xl=e.target.closest('[data-href]');
  if(xl&&!e.target.closest('a')){window.open(xl.dataset.href,'_blank','noopener');return}
  var f=e.target.closest('[data-lb]');if(f)lbOpen(+f.dataset.lb);
});


$('#v-proj').addEventListener('keydown',function(e){var xl=e.target.closest&&e.target.closest('[data-href]');if(xl&&(e.key==='Enter'||e.key===' ')){e.preventDefault();window.open(xl.dataset.href,'_blank','noopener')}});

