/* La Vie en Rose – app-modus, tabbalk, paginawissel en laadscherm. Laad dit VROEG in <head> (zonder defer).
   - zet meteen html.app-modus in de geïnstalleerde app (geen flits van de menubalk van de website)
   - tekent de tabbalk onderaan (gsm en app), nog voor de pagina zelf getekend is: zo blijft ze staan bij een paginawissel
   - regelt hoe een pagina binnenkomt na een tik in de tabbalk of na vegen (zie "GSM" in assets/app.js)
   - toont in de app een roos die openklapt terwijl het scherm laadt:
       bij het openen van de app: de hele animatie (± 1,6 s)
       daarna (andere tabbladen): enkel als het laden langer dan 0,3 s duurt */
(function(){
  var html=document.documentElement;
  var standalone=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;
  // Deze pagina staat als voorbeeld naast een andere (vegen op de gsm): geen tabbalk, geen laadscherm
  var buur=false;try{buur=window.name==='lvr-buur'&&window.self!==window.top;}catch(e){}
  if(standalone)html.classList.add('app-modus');
  if(buur)html.classList.add('lvr-is-buur');

  /* ── Tabbalk: Start · Yoga · Massage · Huren · Mijn (van links naar rechts, ook de volgorde bij het vegen) ── */
  var pagina=location.pathname.split('/').pop()||'index.html';
  var IC={
    start:'<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
    yoga:'<circle cx="12" cy="5" r="2"/><path d="M4 12c3 0 5-2 8-2s5 2 8 2M12 10v5l-4 5M12 15l4 5"/>',
    huren:'<path d="M8 3h8l-1 7a3 3 0 0 1-6 0z"/><path d="M12 13v7M8 21h8"/>',
    massage:'<path d="M12 21c-4-2.5-7-5.5-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 12c0 3.5-3 6.5-7 9z"/><path d="M9 13c1 1 2 1.5 3 1.5s2-.5 3-1.5"/>',
    mijn:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>'
  };
  function icoon(n){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+IC[n]+'</svg>';}
  // url: waar de tab naartoe gaat (in de app het startscherm, op de website de homepagina); ook: pagina's die bij de tab horen
  var TABS=[
    {url:standalone?'app.html':'index.html',ic:'start',naam:'Start',ook:['app.html','index.html','fotos.html']},
    {url:'yoga.html',ic:'yoga',naam:'Yoga',ook:['yoga.html','zen.html','boeken.html','reserveren.html','betalen.html']},
    {url:'massage.html',ic:'massage',naam:'Massage',ook:['massage.html']},
    {url:'huren.html',ic:'huren',naam:'Huren',ook:['huren.html']},
    {url:'account.html',ic:'mijn',naam:'Mijn',ook:['account.html','login.html','beurten.html','beheer.html']}
  ];
  var nu=-1,hier=-1;   // nu: de tab die oplicht; hier: deze pagina is zelf een tab (dan kan je vegen naar de buren)
  TABS.forEach(function(t,i){if(t.ook.indexOf(pagina)>=0)nu=i;if(t.url===pagina)hier=i;});
  window.LVR_TABS={lijst:TABS,nu:nu,hier:hier,pagina:pagina,buur:buur,standalone:standalone,icoon:icoon};
  if(!buur){
    // een div met role=navigation: de site geeft elk <nav>-element de stijl van de menubalk bovenaan
    var balk=document.createElement('div');balk.className='app-tabs';balk.setAttribute('role','navigation');balk.setAttribute('aria-label','Hoofdmenu');
    balk.innerHTML=TABS.map(function(t,i){
      return '<a href="'+t.url+'" data-tab="'+i+'"'+(i===nu?' aria-current="page"':'')+'>'+icoon(t.ic)+'<span>'+t.naam+'</span></a>';}).join('');
    html.appendChild(balk);   // <body> bestaat nog niet; assets/app.js zet de balk later onderaan in <body>
  }

  /* ── Paginawissel ──
     assets/app.js zet vlak voor het vertrek een briefje klaar (sessionStorage 'lvr-veeg'): waarheen en hoe.
       next / prev : tik in de tabbalk → de oude pagina schuift weg, de nieuwe schuift binnen
       vast        : geveegd en de buurpagina stond al klaar → haar beeld blijft staan tot deze pagina haar gegevens heeft
     Zonder briefje (een gewone link) vloeien de pagina's in elkaar over. De stijl staat in assets/site.css ("GSM: paginawissel"). */
  var briefje=null;
  if(!buur){
    try{briefje=JSON.parse(sessionStorage.getItem('lvr-veeg')||'null');sessionStorage.removeItem('lvr-veeg');}catch(e){}
    if(briefje&&(briefje.naar!==pagina||Date.now()-briefje.t>6000))briefje=null;
  }
  function houVast(vt){
    var los=false,rust=0,kijker=null;
    function laat(){
      if(los)return;los=true;clearTimeout(rust);if(kijker)kijker.disconnect();
      try{
        html.animate({opacity:[0,1]},{pseudoElement:'::view-transition-new(root)',duration:170,easing:'ease-out',fill:'forwards'})
          .finished.then(function(){vt.skipTransition();},function(){});
      }catch(e){vt.skipTransition();}
    }
    function stil(){clearTimeout(rust);rust=setTimeout(laat,140);}   // klaar = gegevens geladen en de pagina even rustig
    document.addEventListener('DOMContentLoaded',function(){
      function begin(){
        if(los)return;
        if(window.MutationObserver){kijker=new MutationObserver(stil);kijker.observe(document.body,{childList:true,subtree:true,characterData:true});}
        stil();
      }
      if(window.klaar)klaar(begin);else begin();
    });
    setTimeout(laat,1600);
  }
  window.addEventListener('pagereveal',function(e){
    var vt=e.viewTransition;if(!vt)return;
    // afgebroken door de browser (bv. de adresbalk van de gsm schoof weg): geen fout, de pagina staat er gewoon
    if(vt.ready&&vt.ready.catch)vt.ready.catch(function(){});
    if(buur){vt.skipTransition();return;}
    var b=briefje;briefje=null;
    if(!b)return;
    var klas='lvr-vt-'+b.hoe;html.classList.add(klas);
    var weg=function(){html.classList.remove(klas);};
    vt.finished.then(weg,weg);
    if(b.hoe==='vast')houVast(vt);
  });
  // Browsers zonder zulke overgang: de nieuwe pagina schuift zelf een eindje binnen
  if(briefje&&!('onpagereveal' in window)&&(briefje.hoe==='next'||briefje.hoe==='prev')){
    html.classList.add('lvr-kom-'+briefje.hoe);
    setTimeout(function(){html.classList.remove('lvr-kom-next','lvr-kom-prev');},600);
  }

  /* ── Laadscherm (enkel in de app) ── */
  if(!standalone||buur)return;
  if(briefje&&briefje.hoe==='vast'&&'onpagereveal' in window)return;   // geveegd: het beeld van de buurpagina dekt het laden al af
  var eerste=true;try{eerste=!sessionStorage.getItem('lvr-gestart');sessionStorage.setItem('lvr-gestart','1');}catch(e){}
  var start=Date.now(),MIN=eerste?1700:0;

  // roos: 3 kransen blaadjes rond het midden (buiten → binnen), elk met eigen draai, grootte en vertraging
  function blaadjes(n,draai,schaal,vertraging,kleur){
    var s='';
    for(var i=0;i<n;i++)s+='<path class="b" fill="url(#'+kleur+')" stroke="#9E4A47" stroke-opacity=".25" stroke-width=".8" '+
      'style="--r:'+(i*360/n+draai)+'deg;--s:'+schaal+';--d:'+(vertraging+i*0.04).toFixed(2)+'s" d="M0,6 C-36,-4 -42,-48 -24,-66 C-13,-77 13,-77 24,-66 C42,-48 36,-4 0,6Z"/>';
    return s;
  }
  var svg='<svg viewBox="-100 -100 200 200" aria-hidden="true"><defs>'+
    '<linearGradient id="lvrB1" x1="0" y1="-80" x2="0" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#E9A59E"/><stop offset="1" stop-color="#B85A57"/></linearGradient>'+
    '<linearGradient id="lvrB2" x1="0" y1="-80" x2="0" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#F0B5AE"/><stop offset="1" stop-color="#C4625F"/></linearGradient>'+
    '<linearGradient id="lvrB3" x1="0" y1="-80" x2="0" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#F6C6BF"/><stop offset="1" stop-color="#CF6E69"/></linearGradient>'+
    '<linearGradient id="lvrB4" x1="0" y1="-80" x2="0" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#E38C86"/><stop offset="1" stop-color="#A9443F"/></linearGradient>'+
    '<linearGradient id="lvrL" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7FA26F"/><stop offset="1" stop-color="#4C7444"/></linearGradient></defs>'+
    '<g class="roos">'+
      '<g class="loof"><path fill="url(#lvrL)" d="M18,40 C40,40 66,52 78,74 C52,78 30,66 18,40Z"/><path fill="url(#lvrL)" d="M-16,44 C-36,48 -58,64 -66,88 C-42,88 -24,72 -16,44Z"/></g>'+
      blaadjes(5,0,1,0.10,'lvrB1')+blaadjes(5,36,.8,0.26,'lvrB2')+blaadjes(5,14,.6,0.42,'lvrB3')+blaadjes(4,52,.42,0.58,'lvrB4')+
      '<g class="hart"><circle r="13" fill="#9C3D39"/><path d="M-8,2 C-9,-9 8,-11 9,-1 C10,8 -3,10 -4,2 C-5,-3 3,-5 3,0" fill="none" stroke="#E7978F" stroke-width="2" stroke-linecap="round"/></g>'+
    '</g></svg>';
  var el=document.createElement('div');
  el.className='a-splash'+(eerste?'':' kort');el.setAttribute('role','status');el.setAttribute('aria-label','La Vie en Rose wordt geladen');
  el.innerHTML=svg+'<div class="woord"><b>La Vie <i>en Rose</i></b><span>Sports café · Aalst</span></div><div class="lijn"></div>';
  html.appendChild(el);   // <body> bestaat nog niet: rechtstreeks in <html>

  var weg=false;
  function verberg(){
    if(weg)return;weg=true;
    setTimeout(function(){el.classList.add('weg');setTimeout(function(){if(el.parentNode)el.parentNode.removeChild(el);},480);},
      Math.max(0,MIN-(Date.now()-start)));
  }
  // klaar = gegevens geladen (assets/db.js), anders als de pagina geladen is; nooit langer dan 6 s
  document.addEventListener('DOMContentLoaded',function(){
    if(window.klaar)klaar(function(){setTimeout(verberg,60);});
    else window.addEventListener('load',verberg);
  });
  setTimeout(verberg,6000);
  window.lvrVerbergLaadscherm=verberg;
})();
