/* ---------- loop scroll ---------- */
var mqDirty=true,DR=[],fpx=0,fpy=0,fpr=0,badgeA=0,ahx=0,ahy=0;
function measure(){mqDirty=true}
var l1=$('.l1'),l2=$('.l2'),cards=$$('.sc'),stWords=$$('#st .w');
var gmx=innerWidth*.72,gmy=innerHeight*.3,gtx=gmx,gty=gmy,lastY=window.scrollY,vel=0;
heroEl.addEventListener('pointermove',function(e){var r=heroEl.getBoundingClientRect();gtx=e.clientX-r.left;gty=e.clientY-r.top},{passive:true});
function loop(){
  var y=window.scrollY,dy=y-lastY;lastY=y;vel+=(dy-vel)*.12;
  var vh=innerHeight,vw0=innerWidth,dh=document.documentElement.scrollHeight-vh;
  $('#prog').style.transform='scaleX('+(dh>0?clamp(y/dh,0,1):0)+')';
  var hdr=$('#hdr');
  hdr.classList.toggle('solid',y>80&&!(cur==='proj'&&y<vh*.8));
  var dk=document.documentElement.getAttribute('data-theme')==='dark',lgl=dk;
  if(cur==='proj'&&$('#stage')&&y<$('#stage').offsetHeight-80)lgl=lum(byId[curId].pc)<.42;
  hdr.classList.toggle('lgl',lgl);
  if(y>240&&dy>3)hdr.classList.add('hide');else if(dy<-3||y<240)hdr.classList.remove('hide');
  mx+=(tx-mx)*.2;my+=(ty-my)*.2;tag.style.transform='translate3d('+(mx+16)+'px,'+(my+16)+'px,0)';
  if(cur==='home'){
    var hh=heroEl.offsetHeight,p=clamp(y/hh,0,1);
    if(y<hh+50){
      l1.style.transform='translate3d('+(-p*9)+'vw,0,0)';
      l2.style.transform='translate3d('+(p*9)+'vw,0,0)';
      gmx+=(gtx-gmx)*.12;gmy+=(gty-gmy)*.12;
      heroEl.style.setProperty('--mx',gmx+'px');heroEl.style.setProperty('--my',gmy+'px');
      
    }
    if(innerWidth>900){
      for(var i=0;i<cards.length-1;i++){
        var c=cards[i],n=cards[i+1],top=80+i*20,d=n.getBoundingClientRect().top-top,h=c.offsetHeight;
        var k=clamp(1-d/h,0,1);
        c.style.transform='scale('+(1-.05*k)+')';
      }
    }
    var sr=$('#st').getBoundingClientRect();
    var sp=clamp((vh*.82-sr.top)/(sr.height+vh*.25),0,1),lit=Math.round(sp*1.15*stWords.length);
    stWords.forEach(function(w,i){w.classList.toggle('lit',i<lit)});
  }
  if(cur==='about'&&!RM){
    var ail=$('#ahIlw .ah-il'),nx=FINE?(tx/innerWidth-.5):0,ny=FINE?(ty/innerHeight-.5):0;
    if(ail){
      ahx+=(nx*30-ahx)*.07;ahy+=(ny*20-ahy)*.07;
      ail.style.transform='translate3d('+ahx.toFixed(1)+'px,'+(ahy+Math.sin(performance.now()/900)*7).toFixed(1)+'px,0) rotate('+(ahx*.16).toFixed(2)+'deg)';
      badgeA+=.3+Math.abs(vel)*.7;$('#ahBadge').style.transform='rotate('+badgeA.toFixed(1)+'deg)';
    }
  }
  if(cur==='list'){
    if(FINE){
      var fp=$('#fp'),fw=fp.offsetWidth,fh=fp.offsetHeight,gx=tx>innerWidth*.6?tx-fw-46:tx+46,gy=ty-fh/2;
      gy=clamp(gy,70,innerHeight-fh-20);
      var ox=fpx;fpx+=(gx-fpx)*.13;fpy+=(gy-fpy)*.13;fpr+=((clamp((fpx-ox)*1.1,-12,12))-fpr)*.12;
      fp.style.transform='translate3d('+fpx.toFixed(1)+'px,'+fpy.toFixed(1)+'px,0) rotate('+fpr.toFixed(2)+'deg)';
    }
  }
  fillStep(vh,scrollY+vh>=document.documentElement.scrollHeight-4);
  mqDirty=false;
  if(cur==='proj'){
    var st=$('#stage');
    if(st){
      var sh=st.offsetHeight;
      $('#stageR').style.setProperty('--sy',(clamp(y,0,sh)*.12)+'px');
      if(y<sh-80)hdr.style.setProperty('--hc',byId[curId].fg);else hdr.style.removeProperty('--hc');
    }
    $$('.pb-si').forEach(function(c){var r=c.getBoundingClientRect();if(r.bottom<0||r.top>vh)return;var pp=(r.top+r.height/2-vh/2)/vh;c.style.setProperty('--pp',(-pp*r.height*.09).toFixed(1)+'px')});
    var sec=$('#steps'),T=$('#hsT');
    if(sec&&T){
      if(innerWidth>900){
        if(!G||G.w!==innerWidth||G.h!==vh){G={w:innerWidth,h:vh,tw:T.scrollWidth};sec.style.height=(vh+Math.max(0,G.tw-innerWidth))+'px'}
        var sc=Math.max(1,sec.offsetHeight-vh),pr=clamp(-sec.getBoundingClientRect().top/sc,0,1),htx=-pr*Math.max(0,G.tw-innerWidth);
        T.style.transform='translate3d('+htx.toFixed(1)+'px,0,0)';
        var best=0,bd=1e9;
        $$('.hsc',T).forEach(function(c,i){
          var cx=c.offsetLeft+c.offsetWidth/2+htx,d=Math.abs(cx-innerWidth/2),k=clamp(d/(innerWidth*.62),0,1);
          c.style.setProperty('--s',(1-.07*k).toFixed(3));c.style.setProperty('--o',(1-.55*k).toFixed(3));
          if(d<bd){bd=d;best=i}
        });
        if(best!==stepAct){stepAct=best;$('#hsN').textContent=pad2(best+1)}
        $('#hsB').style.transform='scaleX('+pr.toFixed(4)+')';
      }else{G=null}
    }
  }
  requestAnimationFrame(loop);
}

