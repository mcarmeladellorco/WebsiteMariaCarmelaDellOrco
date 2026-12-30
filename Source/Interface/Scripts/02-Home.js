/* ---------- home ---------- */
var STRIP=[['aluxi',1],['cala',0],['laterzapp',0],['granea',3],['traetta',0],['aluxi',2],['jumboscreen',0],['ambriola',3],['cala',3],['granea',0]];
var TRAIL=[['aluxi',1],['granea',0],['cala',0],['laterzapp',0],['jumboscreen',2],['traetta',1],['ambriola',3]];
var AREAS=[
 {t:'Brand identity',d:"Logo, palette, tipografia e linee guida: l'identità visiva che rende un brand riconoscibile e coerente su ogni supporto.",k:['Logo','Linee guida','Restyling','Corporate identity'],rc:'#54A2A8',rf:'#222222'},
 {t:'Packaging',d:"Confezioni ed etichette che raccontano il prodotto e il brand, dal concept ai mockup fino ai file pronti per la stampa.",k:['Etichette','Confezioni','Mockup','Prestampa'],rc:'#C68442',rf:'#222222'},
 {t:'Web & UX/UI design',d:"Siti ed e-commerce responsive pensati sull'utente: wireframe, prototipi in Figma, design system e sviluppo con WordPress.",k:['Wireframe','Figma','WordPress','E-commerce'],rc:'#7FBBC0',rf:'#222222'},
 {t:'Social & content',d:"Piani editoriali, template grafici e contenuti statici e animati per i social, con copy strategico e campagne adv.",k:['Template','Contenuti','Copy','Campagne adv'],rc:'#D29C5A',rf:'#222222'},
 {t:'Montaggio video',d:"Video e reel per i brand e per i social, con ritmo, animazioni e una buona scelta di musiche e footage.",k:['Premiere Pro','After Effects','Reel','Motion'],rc:'#54A2A8',rf:'#222222'}
];
var TOOLS=[
 ['Web & UX',[['Figma','figma.svg'],['Adobe XD','xd.svg'],['WordPress','wordpress.svg'],['Shopify','shopify.svg'],['Wix','wix.svg']]],
 ['Grafica & video',[['Photoshop','photoshop.svg'],['Illustrator','illustrator.svg'],['InDesign','indesign.svg'],['Lightroom','lightroom.svg'],['FontLab','fontlab.png'],['After Effects','aftereffects.svg'],['Premiere Pro','premierepro.svg'],['CapCut','capcut.svg']]],
 ['AI',[['ChatGPT','chatgpt.svg'],['Claude','claude.svg'],['Gemini','googlegemini.svg'],['Adobe Firefly','firefly.svg'],['Magnific AI','magnific.png'],['Artlist','artlist.png']]],
 ['3D & progettazione',[['Rhinoceros 3D','rhinoceros.svg'],['3ds Max','3dsmax.png'],['KeyShot','keyshot.png']]]
];
AREAS=trDeep(AREAS);TOOLS=trDeep(TOOLS);
(function(){
  var h='';
  FEATURED.forEach(function(id,k){
    var p=byId[id];
    h+='<a class="sc" data-id="'+p.id+'" href="#progetto-'+p.id+'" data-tag="Apri" data-par style="--k:'+k+';--cbg:'+p.pc+';--cfg:'+p.fg+'" aria-label="'+L('Apri il progetto')+' '+esc(p.name)+'">'
     +'<div class="sc-m"><div><h3 class="sc-t cond">'+esc(p.name)+'</h3><p class="sc-k">'+esc(p.kind)+'</p></div>'
     +'<div><p class="sc-lead">'+esc(p.lead)+'</p><div class="tags mono" style="margin:18px 0 22px">'+p.scope.map(function(s){return '<span>'+esc(s)+'</span>'}).join('')+'</div><span class="sc-go">'+L('Apri il progetto')+' <i aria-hidden="true">→</i></span></div></div>'
     +'<div class="sc-i">'+compHTML(p)+'</div><span class="sc-dim"></span></a>';
  });
  $('#stack').innerHTML=h;
  $('#svList').innerHTML=AREAS.map(function(a,i){
    return '<div class="ao" data-r style="--d:'+(i*50)+'ms;--rc:'+a.rc+';--rf:'+a.rf+'"><h3 class="ao-t cond">'+esc(a.t)+'</h3><div class="ao-d"><p>'+esc(a.d)+'</p><div class="tags mono">'+a.k.map(function(k){return '<span>'+esc(k)+'</span>'}).join('')+'</div></div></div>';
  }).join('');
  var jobs=[
   {w:'01/2023 — oggi',r:'Senior Graphic & Web Designer / Project Manager',c:'Wecus, Creative Design Company · Bari',d:"Agenzia di consulenza strategica, comunicazione integrata e sviluppo software.",p:[["Direzione artistica e coordinamento","Ideazione e direzione visiva di brand identity e sistemi visivi per clienti B2B e B2C (tech, fashion, food), coordinando un team di 4 professionisti — graphic designer, web designer, content creator — tra assegnazione dei task e flussi operativi."],["Web e usabilità cross-canale","Interfacce web responsive per 25 clienti, con wireframe e prototipi focalizzati su usabilità, accessibilità e coerenza d'esperienza tra desktop e mobile."],["Social design e content creation","Gestione strategica e operativa di 30 clienti tra social e campagne pubblicitarie: template grafici, contenuti statici e animati, copy strategico."],["AI e workflow","Generative AI (ChatGPT, Gemini, Adobe Firefly, Magnific AI) e curation multimediale con Artlist per velocizzare ideazione e produzione degli asset."]]},
   {w:'04/2023',r:'Docente di Graphic & UX/UI Design',c:'W. Academy · Bari',d:"Ente di alta formazione professionale e manageriale. Collaborazione in parallelo a Wecus.",p:[["Attività docente","Moduli didattici su metodologia del design visivo, uso avanzato della suite Adobe e principi fondanti della progettazione UX/UI."],["Mentorship","Sessioni pratiche di revisione dei progetti, per guidare gli studenti verso flussi di lavoro professionali e orientati all'utente."]]},
   {w:'03/2021 — 01/2023',r:'Web & Graphic Designer',c:'I-Factory · Bari',d:"Web agency specializzata in trasformazione digitale, architetture e-commerce e sviluppo web.",p:[["UI/UX web architecture","Interfacce web su misura per aziende e brand nazionali, trasformando requisiti funzionali in layout ad alto tasso di conversione."],["Design system e passaggio agli sviluppatori","UI kit e librerie di componenti riutilizzabili in Figma, in stretta sinergia con i team Front-End per un'implementazione pixel-perfect."],["Digital marketing assets","Campagne visive integrate, landing page promozionali e materiali a supporto del posizionamento del brand."]]},
   {w:'10/2020 — 06/2022',r:'Brand & Web Designer',c:'Little Bear · Bari · dipendente e poi freelance',d:"Azienda di abbigliamento per neonati e bambini.",p:[["Rebranding strategico","Nuova identità visiva: restyling del logo, palette cromatica, selezione tipografica e linee guida, per riposizionare il brand sul mercato."],["Audit UX e UI e-commerce","Audit dell'esperienza utente e nuova interfaccia e-commerce mobile-first, per ottimizzare il checkout e ridurre le frizioni d'acquisto."],["Visual content strategy","Kit visivo coordinato per la comunicazione social, per rafforzare coerenza e valore percepito durante le campagne promozionali."]]},
   {w:'07/2020 — 09/2020',r:'Designer istituzionale freelance',c:'Comune di Laterza (TA)',d:"Progettazione e coordinamento visivo dell'immagine pubblica per una campagna istituzionale.",p:[["Identità visiva","Marchio e sistema di comunicazione integrata (supporti cartacei, brochure, manifesti), con coordinamento dell'immagine sui canali digitali ufficiali."],["Supervisione di produzione","Controllo qualità dei file di prestampa e verifica tecnica direttamente presso i centri di stampa."]]}
  ];
  jobs=trDeep(jobs);
  $('#xpList').innerHTML=jobs.map(function(j,i){
    return '<div class="xr" data-r style="--d:'+(i*50)+'ms"><button class="xr-h" type="button" aria-expanded="false"><span class="xr-w mono'+(/oggi|present/i.test(j.w)?' now':'')+'">'+esc(j.w)+'</span><span class="xr-r">'+esc(j.r)+'</span><span class="xr-co mono">'+esc(j.c)+'</span><span class="sv-pl" aria-hidden="true"></span></button><div class="xr-b"><div><p class="xd">'+esc(j.d)+'</p><ul>'+j.p.map(function(t){return '<li><b>'+esc(t[0])+'.</b> '+esc(t[1])+'</li>'}).join('')+'</ul></div></div></div>';
  }).join('');
  var st=$('#st');
  (function(){
    var P=function(c,t){return '<span class="pl '+c+'">'+t+'</span>'};
    st.innerHTML=LANG==='en'
      ?"I'm Maria Carmela, a graphic and web designer from Bari. For over six years I've worked on "+P('p1','visual identities')+", "+P('p2','packaging')+" and "+P('p3','digital experiences')+". I like to understand what makes a project different, before deciding what it should look like."
      :"Sono Maria Carmela, una graphic e web designer di Bari. Da oltre sei anni mi occupo di "+P('p1','identità visive')+", "+P('p2','packaging')+" ed "+P('p3','esperienze digitali')+". Mi piace capire cosa rende diverso un progetto, prima ancora di decidere che aspetto dargli.";
    var out=[];
    Array.prototype.slice.call(st.childNodes).forEach(function(n){
      if(n.nodeType===3)n.textContent.split(/\s+/).filter(Boolean).forEach(function(w){var s=document.createElement('span');s.className='w';s.textContent=w;if(/^[,.;:!?]+$/.test(w))s.setAttribute('data-pn','1');out.push(s)});
      else{n.classList.add('w');out.push(n)}
    });
    st.textContent='';out.forEach(function(e,i){if(i&&!e.getAttribute('data-pn'))st.appendChild(document.createTextNode(' '));st.appendChild(e)});
  })();
  splitTitles();
  $('#ctBig').innerHTML='<span aria-hidden="true">'+lettersHTML(L('Parliamone.'))+'</span>';
  var cols=[['#54A2A8','#222222'],['#C68442','#222222'],['#D29C5A','#222222'],['#7FBBC0','#222222']];
  $('#tlg').innerHTML=TOOLS.map(function(g){return '<div class="tg" data-r><h3 class="tg-h mono">'+esc(g[0])+'</h3><div class="tl-g">'+g[1].map(function(t,i){var c=cols[i%cols.length];
    var ic=t[1]?'<span class="tl-i"><img src="/img/tools/'+t[1]+'" alt="" width="40" height="40"></span>':'<span class="tl-i mg" aria-hidden="true">'+esc(t[2])+'</span>';
    return '<div class="tl" style="--hv:'+c[0]+';--hf:'+c[1]+'">'+ic+'<span class="tl-n">'+esc(t[0])+'</span></div>';
  }).join('')+'</div></div>'}).join('');
})();

