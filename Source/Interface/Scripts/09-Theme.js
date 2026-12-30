/* ---------- tema ---------- */
function setTheme(t,ev){
  var apply=function(){document.documentElement.setAttribute('data-theme',t);try{localStorage.setItem('mcdo-theme-v3',t)}catch(e){}};
  if(document.startViewTransition&&!RM&&ev&&ev.clientX!=null){
    try{
      var x=ev.clientX,y=ev.clientY,r=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
      var vt=document.startViewTransition(apply);
      vt.ready.then(function(){document.documentElement.animate({clipPath:['circle(0px at '+x+'px '+y+'px)','circle('+r+'px at '+x+'px '+y+'px)']},{duration:800,easing:'cubic-bezier(.65,0,.2,1)',pseudoElement:'::view-transition-new(root)'})}).catch(function(){});
      return;
    }catch(e){}
  }
  apply();
}
$('#themeBtn').addEventListener('click',function(e){setTheme(document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark',e)});

$('#skip').addEventListener('click',function(){$('#app').focus();window.scrollTo(0,0)});
