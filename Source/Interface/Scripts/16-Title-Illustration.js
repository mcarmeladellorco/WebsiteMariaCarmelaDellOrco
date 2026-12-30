/* ---------- illustrazione nel titolo ---------- */
(function(){
  var list=['wave','hero','desk','idea','duck','think'],k=0,b=$('#ava'),il=$('.il',b);
  list.forEach(function(n){var i=new Image();i.src='/img/il-'+n+'.png'});
  b.addEventListener('click',function(){
    k=(k+1)%list.length;
    var set=function(){il.style.setProperty('--m','url(/img/il-'+list[k]+'.png)')};
    if(!RM)il.animate([{transform:'translateY(0) rotate(0)',opacity:1},{transform:'translateY(-30%) rotate(-10deg)',opacity:0}],{duration:200,easing:'ease-in'}).finished.then(function(){
      set();il.animate([{transform:'translateY(30%) rotate(10deg)',opacity:0},{transform:'none',opacity:1}],{duration:400,easing:OUT});
    });else set();
  });
})();

