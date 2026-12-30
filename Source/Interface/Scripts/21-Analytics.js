/* ---------- statistiche (Google Analytics): solo con il consenso ---------- */
var GAID=window.ANALYTICS_ID,CKEY='mcdo-consent',CDAYS=180,consent=null,gaLoaded=false,gaReady=false,banner=null;
function readConsent(){
  try{var o=JSON.parse(localStorage.getItem(CKEY)||'null');if(o&&(o.v==='granted'||o.v==='denied')&&Date.now()-o.t<CDAYS*864e5)return o.v}catch(e){}
  return null;
}
function storeConsent(v){try{localStorage.setItem(CKEY,JSON.stringify({v:v,t:Date.now()}))}catch(e){}}
function gtag(){window.dataLayer.push(arguments)}
function loadAnalytics(){
  if(!GAID)return;
  window['ga-disable-'+GAID]=false;
  if(gaLoaded)return;
  gaLoaded=true;
  window.dataLayer=window.dataLayer||[];
  window.gtag=gtag;
  gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
  gtag('js',new Date());
  gtag('config',GAID,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false});
  var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+GAID;document.head.appendChild(s);
}
function dropAnalyticsCookies(){
  if(GAID)window['ga-disable-'+GAID]=true;
  var host=location.hostname,parts=host.split('.'),root=parts.length>2?parts.slice(-2).join('.'):host;
  document.cookie.split(';').forEach(function(c){
    var n=c.split('=')[0].trim();
    if(n==='_ga'||n.indexOf('_ga_')===0)[host,'.'+host,root,'.'+root].forEach(function(d){document.cookie=n+'=; Max-Age=0; path=/; domain='+d});
  });
}
/* chiamata a ogni cambio pagina (da show) e quando il consenso viene dato */
function trackPage(){
  if(!gaReady||consent!=='granted'||!window.gtag)return;
  gtag('event','page_view',{page_path:location.pathname,page_location:location.href,page_title:document.title});
}
function setConsent(v){
  consent=v;storeConsent(v);
  if(v==='granted'){loadAnalytics();trackPage()}else dropAnalyticsCookies();
  closeBanner();
}
function closeBanner(){
  if(!banner)return;var b=banner;banner=null;
  b.classList.remove('on');setTimeout(function(){b.remove()},RM?0:400);
}
function openBanner(focus){
  if(banner)return;
  banner=document.createElement('section');banner.className='consent';banner.setAttribute('role','region');banner.setAttribute('aria-label',T('Statistiche','Analytics'));
  banner.innerHTML='<p><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5"/><path d="M8.5 8.5v.01M16 15.5v.01M12 12v.01M11 17v.01M7 14v.01"/></svg><span>'
    +T("Uso Google Analytics solo per capire da dove arrivano le visite. Nessuna pubblicità, nessun profilo.","I use Google Analytics only to see where visits come from. No advertising, no profiling.")
    +'</span></p><div><button type="button" data-c="denied">'+T('Rifiuta','Decline')+'</button><button type="button" data-c="granted">'+T('Accetta','Accept')+'</button></div>';
  banner.addEventListener('click',function(e){var b=e.target.closest('button[data-c]');if(b)setConsent(b.dataset.c)});
  document.body.appendChild(banner);
  requestAnimationFrame(function(){requestAnimationFrame(function(){if(banner)banner.classList.add('on')})});
  if(focus){var f=banner.querySelector('button');if(f)f.focus()}
}
(function(){
  consent=readConsent();
  var cb=$('#consBtn');
  if(cb){
    cb.setAttribute('aria-label',T('Preferenze statistiche','Analytics preferences'));
    var tip=cb.querySelector('.consent-tip');if(tip)tip.textContent=T('Preferenze statistiche','Analytics preferences');
    cb.addEventListener('click',function(){openBanner(true)});
  }
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&banner&&consent!==null)closeBanner()});
  gaReady=true;
  if(consent==='granted'){loadAnalytics();if(cur!==null)trackPage()}
  else if(consent===null){
    var t=setInterval(function(){if(!document.getElementById('loader')){clearInterval(t);setTimeout(function(){if(consent===null)openBanner(false)},700)}},300);
  }
})();
