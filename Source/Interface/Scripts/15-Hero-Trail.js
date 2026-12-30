/* ---------- scia di immagini nell'hero (leggera) ---------- */
var heroEl=$('#hero'),trailEl=$('#trail'),trIdx=0,lastTx=-999,lastTy=-999;
function spawn(x,y,w){
  var r=shotOf(TRAIL[trIdx++%TRAIL.length]);
  var d=document.createElement('div');d.className='tr';
  var wd=w||(120+Math.random()*50);
  d.style.cssText='left:'+(x-wd/2)+'px;top:'+(y-wd*.6)+'px;width:'+wd+'px;aspect-ratio:'+r.sh.w+'/'+r.sh.h;
  d.innerHTML='<img src="'+esc(r.sh.src)+'" alt="" draggable="false">';
  trailEl.appendChild(d);
  var rot=(Math.random()-.5)*14;
  if(RM){setTimeout(function(){d.remove()},600);d.style.opacity=.3;return}
  var a=d.animate([
    {opacity:0,transform:'scale(.7) rotate('+(rot-6)+'deg)',offset:0},
    {opacity:.3,transform:'scale(1) rotate('+rot+'deg)',offset:.25,easing:OUT},
    {opacity:.3,transform:'scale(1) rotate('+rot+'deg)',offset:.65},
    {opacity:0,transform:'scale(.92) rotate('+(rot+3)+'deg) translateY(14px)',offset:1}
  ],{duration:1400,easing:'ease-out'});
  a.onfinish=function(){d.remove()};
  while(trailEl.children.length>5)trailEl.firstChild.remove();
}
heroEl.addEventListener('pointermove',function(e){
  if(e.pointerType==='touch')return;
  var r=heroEl.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
  if(Math.hypot(x-lastTx,y-lastTy)>190){lastTx=x;lastTy=y;spawn(x,y)}
},{passive:true});
function introBurst(){
  var r=heroEl.getBoundingClientRect(),n=4;
  for(var i=0;i<n;i++){(function(i){setTimeout(function(){
    var k=i/(n-1);
    spawn(r.width*(.18+.64*k),r.height*(.74-.4*Math.sin(k*Math.PI)),innerWidth<700?90:130);
  },i*180)})(i)}
}

