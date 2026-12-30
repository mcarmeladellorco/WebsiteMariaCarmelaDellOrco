/* ---------- CTA fisso + privacy ---------- */
(function(){
  var c=$('#cta'),f=$('#fcta'),near=false;
  function upd(){
    var v=document.body.getAttribute('data-view'),ld=document.getElementById('loader');
    var on=!ld&&scrollY>innerHeight*.6&&!near&&v!=='contact';
    c.classList.toggle('on',on);c.tabIndex=on?0:-1;c.setAttribute('aria-hidden',on?'false':'true');
  }
  if('IntersectionObserver' in window&&f)new IntersectionObserver(function(e){near=e[0].isIntersecting;upd()}).observe(f);
  addEventListener('scroll',upd,{passive:true});
  new MutationObserver(upd).observe(document.body,{attributes:true,attributeFilter:['data-view']});
  setInterval(upd,1500);
  var d=$('#priv'),b=$('#privBtn');
  function fill(){
    $('#privT').innerHTML=emT(T('Informativa privacy','Privacy notice'),1);
    $('#privX').textContent=T('Chiudi','Close');
    $('#privB').innerHTML=
     '<p>'+T("Titolare del trattamento: Maria Carmela Dell'Orco · ","Data controller: Maria Carmela Dell'Orco · ")+'<a href="mailto:mcarmeladesign@gmail.com">mcarmeladesign@gmail.com</a></p>'
    +'<p>'+T("Questo sito non usa cookie di profilazione né pubblicità. I font sono ospitati sul sito stesso: mentre navighi non viene inviato alcun dato a servizi terzi, a parte le statistiche descritte qui sotto, e solo se le accetti.","This site uses no profiling cookies or advertising. Fonts are hosted on the site itself: no data is sent to third parties while you browse, apart from the analytics described below, and only if you accept them.")+'</p>'
    +'<p>'+T("Statistiche: se accetti, uso Google Analytics 4 (Google) solo per capire da dove arrivano le visite e quali pagine vengono viste. Imposta cookie (_ga) e raccoglie dati di navigazione come pagina visitata, dispositivo, paese e provenienza. Non attivo le funzioni pubblicitarie di Google. I dati sono conservati fino a un massimo di 14 mesi. Se rifiuti, Google Analytics non viene caricato. Puoi cambiare idea in ogni momento con l'icona del cookie in fondo alla pagina.","Analytics: if you accept, I use Google Analytics 4 (Google) only to see where visits come from and which pages are viewed. It sets cookies (_ga) and collects browsing data such as page visited, device, country and referrer. I do not turn on Google's advertising features. Data is kept for 14 months at most. If you decline, Google Analytics is not loaded. You can change your mind at any time with the cookie icon at the bottom of the page.")+'</p>'
    +'<p>'+T("Sul tuo dispositivo vengono salvate solo le preferenze di lingua e tema, la tua scelta sulle statistiche e l'informazione di aver già visto l'animazione iniziale. Non sono dati personali e non lasciano il tuo browser.","Only your language and theme preferences, your analytics choice, and whether you have already seen the intro animation are saved on your device. They are not personal data and never leave your browser.")+'</p>'
    +'<p>'+T("Se mi scrivi via email uso il tuo indirizzo e il contenuto del messaggio solo per risponderti, conservandoli per il tempo necessario. Puoi chiedere accesso, rettifica o cancellazione scrivendo allo stesso indirizzo.","If you email me, I use your address and message only to reply, keeping them for as long as needed. You can ask for access, correction or deletion by writing to the same address.")+'</p>'
    +'<p>'+T("Il provider di hosting può registrare dati tecnici di accesso (ad esempio l'indirizzo IP) nei log del server. I link verso servizi esterni (LinkedIn, Instagram, Google Maps, servizi di posta) seguono le informative di quei servizi.","The hosting provider may record technical access data (such as the IP address) in server logs. Links to external services (LinkedIn, Instagram, Google Maps, email services) follow those services' own policies.")+'</p>';
  }
  if(b&&d&&d.showModal){
    b.addEventListener('click',function(){fill();d.showModal()});
    $('#privX').addEventListener('click',function(){d.close()});
    d.addEventListener('click',function(e){if(e.target===d)d.close()});
  }else if(b)b.style.display='none';
  upd();
})();

(function(){
  var ld=$('#loader'),h=PATHMODE?(curH()==='home'?'':'#'+curH()):location.hash;
  var SW=document.documentElement.classList.contains('sw');
  var FORCE=/[?&]intro\b/.test(location.search),SEEN=false;
  try{var ts=+sessionStorage.getItem('mcdo-seen-t')||0;SEEN=Date.now()-ts<6e5;sessionStorage.setItem('mcdo-seen-t',String(Date.now()))}catch(e){}
  var LDONE=false;try{LDONE=!!sessionStorage.getItem('mcdo-ld');sessionStorage.setItem('mcdo-ld','1')}catch(e){}
  var skip=window.__NOLOAD||SW||(!FORCE&&(RM||LDONE));
  loading=!skip;
  start();
  if(SW){
    var cu=$('#curtain');try{sessionStorage.removeItem('mcdo-sw')}catch(e){}
    if(RM){document.documentElement.classList.remove('sw')}
    else{
      $('#ctL').textContent=LANG==='en'?'English':'Italiano';
      cu.style.setProperty('--cc','#54A2A8');cu.style.setProperty('--cf','#222222');cu.style.visibility='visible';
      var an=cu.animate([{clipPath:'inset(0 0 0 0)',offset:0},{clipPath:'inset(0 0 0 0)',offset:.3},{clipPath:'inset(0 0 100% 0)',offset:1}],{duration:1100,easing:EASE,fill:'both'});
      document.documentElement.classList.remove('sw');
      an.finished.then(function(){cu.style.visibility='hidden';cu.getAnimations().forEach(function(a){a.cancel()})});
    }
  }
  if(skip){ld.remove();return}
  document.documentElement.style.overflow='hidden';
  var OUTE='cubic-bezier(.16,1,.3,1)';
  var home=cur==='home',vw=innerWidth,vh=innerHeight,port=vw<vh*1.1||vw<700,done=false,ready=false,t0=performance.now(),MINT=1450;
  var D=Math.round(port?vw*.56:Math.min(vh*.52,vw*.34)),cx=Math.round((vw-D)/2),cy=Math.round((vh-D)/2),NS='http://www.w3.org/2000/svg';
  ld.innerHTML='<i class="ldbg"></i>';
  var bg=ld.firstChild,sv=document.createElementNS(NS,'svg'),ci=document.createElementNS(NS,'circle'),LC=Math.PI*(D-4);
  sv.setAttribute('class','ldr');sv.setAttribute('width',D);sv.setAttribute('height',D);sv.style.left=cx+'px';sv.style.top=cy+'px';
  ci.setAttribute('cx',D/2);ci.setAttribute('cy',D/2);ci.setAttribute('r',D/2-2);ci.style.strokeDasharray=LC;ci.style.strokeDashoffset=LC;ci.style.transformOrigin='center';ci.style.transform='rotate(-90deg)';
  sv.appendChild(ci);ld.appendChild(sv);
  var dc=document.createElement('div');dc.className='ldd';dc.style.width=dc.style.height=D+'px';dc.innerHTML='<img src="/img/av-wave.jpg" alt="" width="1100" height="728">';ld.appendChild(dc);
  var im=dc.firstChild,T0s='translate('+cx+'px,'+cy+'px)';
  dc.style.transform=T0s;dc.style.opacity='0';
  ci.animate([{strokeDashoffset:LC},{strokeDashoffset:0}],{duration:700,easing:'cubic-bezier(.6,0,.2,1)',fill:'both'});
  dc.animate([{opacity:0,transform:T0s+' scale(.9)'},{opacity:1,transform:T0s+' scale(1)'}],{delay:380,duration:520,easing:OUTE,fill:'both'});
  sv.animate([{opacity:1},{opacity:0}],{delay:1000,duration:300,fill:'both'});
  setTimeout(function(){im.classList.add('go')},650);
  function finish(){
    if(done)return;done=true;
    document.documentElement.style.overflow='';ld.style.pointerEvents='none';ld.style.cursor='';loading=false;
    var hd=home&&$('.hero-art .disc'),r=hd&&hd.getBoundingClientRect(),ok=r&&r.width>40&&r.left>=0&&r.top>=-4&&r.bottom<=vh+4,MV=860;
    if(ok){
      var k=r.width/D,tx=r.left-(D-r.width)/2,ty=r.top-(D-r.width)/2;
      dc.animate([{transform:T0s+' scale(1)'},{transform:'translate('+tx+'px,'+ty+'px) scale('+k+')'}],{duration:MV,easing:EASE,fill:'forwards'});
      bg.animate([{opacity:1},{opacity:0}],{delay:240,duration:520,fill:'forwards'});
      dc.animate([{opacity:1},{opacity:0}],{delay:MV-120,duration:200,fill:'forwards'});
      setTimeout(revealHero,330);
      setTimeout(function(){ld.remove()},MV+120);
    }else{
      ld.animate([{opacity:1},{opacity:0}],{duration:420,easing:EASE,fill:'forwards'});
      setTimeout(function(){if(cur==='home')revealHero();else enter()},200);
      setTimeout(function(){ld.remove()},520);
    }
  }
  function tick(){if(done)return;if(ready&&performance.now()-t0>=MINT){finish();return}setTimeout(tick,40)}
  tick();
  var pl=document.readyState==='complete'?Promise.resolve():new Promise(function(r){addEventListener('load',r,{once:true})});
  Promise.race([pl,new Promise(function(r){setTimeout(r,4500)})]).then(function(){ready=true});
  ld.addEventListener('click',function(){ready=true;MINT=0});
  setTimeout(finish,7000);
})();
/* pallini da prendere e lanciare nell'hero */
(function(){
  var host=$('#shapes'),hero=$('#hero'),strip=$('#stripW');if(!host||!hero)return;
  var els=$$('.shp',host),S=[],raf=0,vis=false,SC=[1,1,1,1,1],seeds=[[.62,.2],[.92,.46],[.52,.7],[.8,.86],[.9,.74]];
  function fit(){
    var H=strip?strip.offsetTop:hero.clientHeight;host.style.height=Math.max(0,H)+'px';
    var k=innerWidth<700?.55:1;
    els.forEach(function(el,i){el.style.setProperty('--s',Math.round([92,58,74,40,66][i]*k)+'px')});
  }
  function place(){
    fit();var W=host.clientWidth,H=host.clientHeight;if(!W||!H)return;
    var sd=innerWidth<700?[[.8,.5],[.92,.4],[.5,.74],[.82,.88],[.9,.7]]:seeds;S=els.map(function(el,i){var r=el.offsetWidth/2;return {el:el,r:r,x:sd[i][0]*W-r,y:Math.min(sd[i][1]*H,H-r*2-8)-r,vx:(Math.random()-.5)*1.3,vy:(Math.random()-.5)*1.3,rot:0,vr:(Math.random()-.5)*.5,drag:false}});
    draw();
  }
  function draw(){S.forEach(function(s){s.el.style.transform='translate('+s.x+'px,'+s.y+'px) rotate('+s.rot+'deg)'})}
  function step(){
    raf=0;if(!vis)return;
    var W=host.clientWidth,H=host.clientHeight;
    S.forEach(function(s){
      if(s.drag)return;
      s.x+=s.vx;s.y+=s.vy;s.vx*=.994;s.vy*=.994;s.rot+=s.vr;
      if(Math.hypot(s.vx,s.vy)<.25){s.vx+=(Math.random()-.5)*.08;s.vy+=(Math.random()-.5)*.08}
      if(s.x<0){s.x=0;s.vx=Math.abs(s.vx)*.85}if(s.y<0){s.y=0;s.vy=Math.abs(s.vy)*.85}
      if(s.x>W-2*s.r){s.x=W-2*s.r;s.vx=-Math.abs(s.vx)*.85}if(s.y>H-2*s.r){s.y=H-2*s.r;s.vy=-Math.abs(s.vy)*.85}
    });
    for(var i=0;i<S.length;i++)for(var j=i+1;j<S.length;j++){
      var a=S[i],b=S[j],dx=b.x+b.r-a.x-a.r,dy=b.y+b.r-a.y-a.r,d=Math.hypot(dx,dy),m=a.r+b.r;
      if(d>0&&d<m){var nx=dx/d,ny=dy/d,ov=(m-d)/2;if(!a.drag){a.x-=nx*ov;a.y-=ny*ov}if(!b.drag){b.x+=nx*ov;b.y+=ny*ov}
        var rv=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;if(rv<0){if(!a.drag){a.vx+=nx*rv;a.vy+=ny*rv}if(!b.drag){b.vx-=nx*rv;b.vy-=ny*rv}}}
    }
    draw();raf=requestAnimationFrame(step);
  }
  function run(){if(RM||raf||!vis)return;raf=requestAnimationFrame(step)}
  els.forEach(function(el,i){
    el.addEventListener('pointerdown',function(e){
      var s=S[i];if(!s)return;s.drag=true;s.vx=s.vy=0;el.classList.add('grab');
      var b=host.getBoundingClientRect();s.ox=e.clientX-b.left-s.x;s.oy=e.clientY-b.top-s.y;s.lt=performance.now();
      try{el.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault();
    });
    el.addEventListener('pointermove',function(e){
      var s=S[i];if(!s||!s.drag)return;var b=host.getBoundingClientRect(),n=performance.now(),dt=Math.max(1,n-s.lt);
      var nx=Math.max(0,Math.min(host.clientWidth-2*s.r,e.clientX-b.left-s.ox)),ny=Math.max(0,Math.min(host.clientHeight-2*s.r,e.clientY-b.top-s.oy));
      s.vx=(nx-s.x)/dt*16;s.vy=(ny-s.y)/dt*16;s.x=nx;s.y=ny;s.lt=n;if(RM)draw();
    });
    var up=function(){var s=S[i];if(s)s.drag=false;el.classList.remove('grab');if(RM)return};
    el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
  });
  if('IntersectionObserver' in window)new IntersectionObserver(function(es){
    vis=es[0].isIntersecting;if(vis){if(!S.length||!S[0].r)place();run()}
  },{threshold:0}).observe(hero);else{vis=true}
  addEventListener('resize',function(){if(vis)place()});
  window.__shapesOn=function(){place();run()};
})();