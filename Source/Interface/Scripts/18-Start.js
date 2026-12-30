/* ---------- avvio ---------- */
function revealHero(){
  $('#hx').classList.add('on');
  if(window.__shapesOn)setTimeout(window.__shapesOn,500);
  $$('#v-home .comp.pre').forEach(function(c){c.classList.remove('pre')});
  setTimeout(introBurst,700);
}
function start(){
  onRoute(true);
  measure();
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(measure);
  window.addEventListener('resize',measure);
  requestAnimationFrame(loop);
  var io2=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){$$('.comp.pre',en.target).forEach(function(c){c.classList.remove('pre')});io2.unobserve(en.target)}})},{threshold:.2});
  $$('.sc').forEach(function(c){io2.observe(c)});
}
