/* ---------- fasce di testo + testo che rotola ---------- */
function rollify(root){
  $$('.btn,.flt button,.all b',root||document).forEach(function(el){
    if(el.dataset.rl)return;el.dataset.rl='1';
    if(!el.getAttribute('aria-label'))el.setAttribute('aria-label',el.textContent.replace(/\s+/g,' ').trim());
    Array.prototype.slice.call(el.childNodes).forEach(function(n){
      if(n.nodeType!==3||!n.textContent.trim())return;
      var raw=n.textContent,lead=raw.match(/^\s*/)[0],trail=raw.match(/\s*$/)[0],t=raw.trim(),sp=document.createElement('span'),i=0;
      sp.className='rl';sp.setAttribute('aria-hidden','true');
      sp.innerHTML=t.split('').map(function(c){var ch=c===' '?'\u00a0':esc(c);return '<span class="rc" style="--i:'+(i++)+'" data-c="'+ch+'">'+ch+'</span>'}).join('');
      var fr=document.createDocumentFragment();
      if(lead)fr.appendChild(document.createTextNode(' '));fr.appendChild(sp);if(trail)fr.appendChild(document.createTextNode(' '));
      el.replaceChild(fr,n);
    });
  });
}
rollify();


