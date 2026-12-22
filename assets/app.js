/* La Vie en Rose – installeerbare app (PWA) en bediening op de gsm. Op elke pagina geladen (in <head>, met defer).
   - registreert de service worker (sw.js: werkt ook even zonder internet)
   - op de gsm en in de app: tabbalk onderaan (Start, Yoga, Massage, Huren, Mijn; getekend door assets/splash.js)
     en vegen naar links of rechts: de pagina volgt je vinger en haar buur schuift mee (zie "GSM" hieronder)
   - op de website: knop "Installeer de app" (Android: meteen; iPhone: korte uitleg met de Deel-knop)
   Zelf oproepen: installeerApp() (bv. vanuit een knop). */
(function(){
  var standalone=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;
  var ua=navigator.userAgent||'';
  var ios=/iphone|ipad|ipod/i.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);
  var iosSafari=ios&&/Safari/i.test(ua)&&!/CriOS|FxiOS|EdgiOS|OPiOS/i.test(ua);
  var uitgesteld=null;   // Android/Chrome: het installatievenster van de browser

  if('serviceWorker' in navigator&&location.protocol!=='file:'&&!(window.LVR_TABS&&LVR_TABS.buur)){
    window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){});});
  }
  if(standalone)document.documentElement.classList.add('app-modus');

  function bewaar(k,v){try{localStorage.setItem(k,v);}catch(e){}}
  function lees(k){try{return localStorage.getItem(k);}catch(e){return null;}}

  var CSS=
    /* in de app: wat enkel bij de website hoort, valt weg */
    'html.app-modus .wa,html.app-modus .yoga-balk,html.app-modus .cursor,html.app-modus .cursor-ring,html.app-modus #petalCanvas{display:none!important;}'+
    '[data-app-installeer][hidden]{display:none!important;}'+
    /* in de app enkel de tabbalk onderaan: de menubalk bovenaan valt weg en de pagina schuift op */
    'html.app-modus #nav,html.app-modus #mobMenu,html.app-modus .progress-bar,html.app-modus footer{display:none!important;}'+
    'html.app-modus .yg,html.app-modus .hu,html.app-modus .st{padding-top:calc(22px + env(safe-area-inset-top))!important;}'+
    'html.app-modus .page-hero{padding-top:calc(3.5rem + env(safe-area-inset-top))!important;}'+
    /* installatiekaart */
    '.app-inst{position:fixed;left:12px;right:12px;bottom:12px;z-index:1150;max-width:460px;margin:0 auto;background:#fff;border:2px solid rgba(61,32,7,.14);border-radius:20px;box-shadow:0 14px 40px rgba(40,20,5,.25);padding:14px 14px 14px 16px;display:flex;align-items:center;gap:12px;font-family:Nunito,system-ui,sans-serif;color:#2E1A08;}'+
    '.app-inst img{width:52px;height:52px;border-radius:14px;flex-shrink:0;}'+
    '.app-inst b{display:block;font-size:1.02rem;}.app-inst span{font-size:.92rem;color:#5C3314;}'+
    '.app-inst .ja{margin-left:auto;flex-shrink:0;min-height:46px;padding:0 16px;border:none;border-radius:14px;background:#3F6B34;color:#fff;font-weight:800;font-size:1rem;font-family:inherit;cursor:pointer;}'+
    '.app-inst .nee{position:absolute;top:-10px;right:-6px;width:32px;height:32px;border-radius:50%;border:2px solid rgba(61,32,7,.15);background:#fff;color:#5C3314;font-size:1.1rem;line-height:1;cursor:pointer;}'+
    '.app-uitleg-bg{position:fixed;inset:0;z-index:1300;background:rgba(40,20,5,.55);display:flex;align-items:flex-end;justify-content:center;}'+
    '.app-uitleg{background:#FDF8EE;width:100%;max-width:520px;border-radius:26px 26px 0 0;padding:22px 20px calc(22px + env(safe-area-inset-bottom));font-family:Nunito,system-ui,sans-serif;font-size:1.12rem;line-height:1.5;color:#2E1A08;}'+
    '.app-uitleg h2{font-family:"Playfair Display",Georgia,serif;font-size:1.6rem;margin:0 0 .6rem;}'+
    '.app-uitleg ol{margin:.4rem 0 1rem 1.3rem;padding:0;}.app-uitleg li{margin-bottom:.6rem;}'+
    '.app-uitleg .deel{display:inline-flex;vertical-align:-6px;width:30px;height:30px;border-radius:8px;background:#fff;border:1.5px solid rgba(61,32,7,.2);align-items:center;justify-content:center;color:#1D6FE0;}'+
    '.app-uitleg button{width:100%;min-height:58px;border:none;border-radius:16px;background:#3F6B34;color:#fff;font-size:1.1rem;font-weight:800;font-family:inherit;cursor:pointer;}'+
    '@media(max-width:760px){.app-inst{bottom:calc(82px + env(safe-area-inset-bottom));}}'+
    '@media(min-width:700px){.app-uitleg-bg{align-items:center;}.app-uitleg{border-radius:26px;}}';

  // Installatiekaart: enkel op de gsm-pagina's waar het zin heeft, en niet meer na "nee" (30 dagen)
  var KAART_PAGINAS=['','index.html','yoga.html','massage.html','huren.html','account.html','app.html'];
  function magKaart(){
    if(standalone)return false;
    if(KAART_PAGINAS.indexOf(location.pathname.split('/').pop())<0)return false;
    var nee=+lees('lvr-app-nee')||0;return Date.now()-nee>30*864e5;
  }
  function toonKaart(){
    if(!magKaart()||document.querySelector('.app-inst'))return;
    var d=document.createElement('div');d.className='app-inst';d.setAttribute('role','dialog');d.setAttribute('aria-label','App installeren');
    d.innerHTML='<img src="icons/roos-192.png" alt=""><div><b>Zet onze app op je gsm</b><span>Sneller reserveren, met één tik.</span></div>'+
      '<button class="ja" type="button">Installeer</button><button class="nee" type="button" aria-label="Nee, bedankt">×</button>';
    d.querySelector('.ja').onclick=function(){installeerApp();};
    d.querySelector('.nee').onclick=function(){bewaar('lvr-app-nee',String(Date.now()));d.remove();};
    // boven de groene yogaknop en de WhatsApp-knop
    document.body.appendChild(d);
  }
  function uitlegIphone(){
    var bg=document.createElement('div');bg.className='app-uitleg-bg';
    bg.innerHTML='<div class="app-uitleg" role="dialog" aria-modal="true" aria-labelledby="appUitlegT"><h2 id="appUitlegT">App op je iPhone zetten</h2><ol>'+
      '<li>Tik onderaan in Safari op de knop <b>Delen</b> <span class="deel" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3M8 7l4-4 4 4"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg></span></li>'+
      '<li>Scroll een beetje en tik op <b>Zet op beginscherm</b>.</li><li>Tik rechtsboven op <b>Voeg toe</b>.</li></ol>'+
      '<p>Daarna staat La Vie en Rose als app tussen je andere apps.</p><button type="button">Begrepen</button></div>';
    bg.addEventListener('click',function(e){if(e.target===bg||e.target.tagName==='BUTTON')bg.remove();});
    document.body.appendChild(bg);
  }
  window.installeerApp=function(){
    if(uitgesteld){
      uitgesteld.prompt();
      uitgesteld.userChoice.then(function(k){if(k&&k.outcome==='accepted'){var d=document.querySelector('.app-inst');if(d)d.remove();}uitgesteld=null;});
    }else if(ios)uitlegIphone();
    else alert('Open deze website in Chrome (Android) of Safari (iPhone) en kies in het menu "App installeren" of "Zet op beginscherm".');
  };
  window.appKanInstalleren=function(){return !standalone&&(!!uitgesteld||ios);};
  // knoppen met data-app-installeer enkel tonen als installeren kan
  function knoppen(){document.querySelectorAll('[data-app-installeer]').forEach(function(el){el.hidden=!appKanInstalleren();});}
  window.appKnoppen=knoppen;

  window.addEventListener('beforeinstallprompt',function(e){
    e.preventDefault();uitgesteld=e;
    if(document.body){toonKaart();knoppen();}
    document.dispatchEvent(new Event('app-installeerbaar'));
  });
  window.addEventListener('appinstalled',function(){var d=document.querySelector('.app-inst');if(d)d.remove();uitgesteld=null;knoppen();});

  /* ── MELDINGEN OP DE GSM ──
     Meldingen.toon(element) tekent een kaartje om meldingen aan/uit te zetten (Mijn account, startscherm).
     Op een iPhone kan dit enkel in de geïnstalleerde app (iOS 16.4 of nieuwer). */
  function naarBytes(b64){var p='='.repeat((4-b64.length%4)%4),r=atob((b64+p).replace(/-/g,'+').replace(/_/g,'/'));
    var u=new Uint8Array(r.length);for(var i=0;i<r.length;i++)u[i]=r.charCodeAt(i);return u;}
  function zelfdeSleutel(s,k){try{var a=new Uint8Array(s.options.applicationServerKey),b=naarBytes(k);
    if(a.length!==b.length)return false;for(var i=0;i<a.length;i++)if(a[i]!==b[i])return false;return true;}catch(e){return true;}}
  function abonneer(reg,k){
    return reg.pushManager.getSubscription().then(function(s){
      if(s&&zelfdeSleutel(s,k))return s;
      return (s?s.unsubscribe():Promise.resolve()).then(function(){
        return reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:naarBytes(k)});});
    });
  }
  var Meldingen={
    ondersteund:function(){return 'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;},
    status:function(){
      if(!this.ondersteund())return Promise.resolve(ios&&!standalone?'installeer':'nee');
      if(Notification.permission==='denied')return Promise.resolve('geblokkeerd');
      if(Notification.permission!=='granted')return Promise.resolve('uit');
      return navigator.serviceWorker.ready.then(function(r){return r.pushManager.getSubscription();}).then(function(s){return s?'aan':'uit';});
    },
    aan:function(){
      // toestemming vragen moet meteen bij de tik gebeuren (iPhone)
      return Notification.requestPermission().then(function(p){
        if(p!=='granted')throw p==='denied'?'Je weigerde meldingen. Zet ze aan in de instellingen van je gsm.':'Je gaf (nog) geen toestemming.';
        return Promise.all([navigator.serviceWorker.ready,DB.push.sleutel()]);
      }).then(function(r){return abonneer(r[0],r[1]);})
        .then(function(s){bewaar('lvr-push-sync',String(Date.now()));return DB.push.bewaar(s);});
    },
    uit:function(){
      return navigator.serviceWorker.ready.then(function(r){return r.pushManager.getSubscription();}).then(function(s){
        if(!s)return;var ep=s.endpoint;
        return s.unsubscribe().then(function(){return DB.push.verwijder(ep).catch(function(){});});
      });
    },
    // bij het openen: het toestel opnieuw doorgeven (één keer per dag), of opnieuw aanmelden als het abonnement verliep
    synchroniseer:function(){
      if(!this.ondersteund()||Notification.permission!=='granted'||!window.DB||!DB.push)return;
      var laatst=+lees('lvr-push-sync')||0;
      navigator.serviceWorker.ready.then(function(r){return r.pushManager.getSubscription().then(function(s){
        if(s&&Date.now()-laatst<864e5)return;
        return DB.push.sleutel().then(function(k){return abonneer(r,k);}).then(function(s2){
          bewaar('lvr-push-sync',String(Date.now()));return DB.push.bewaar(s2);});
      });}).catch(function(){});
    },
    uitleg:function(){
      var u=window.DB&&DB.user,t='Je krijgt een bericht de dag voor je les, als je beurten klaarstaan en als je feest bevestigd is.';
      if(u&&u.isAdmin)t+=' Als beheerder ook bij elke nieuwe aanvraag om het café te huren.';
      if(u&&window.magBeurtenBeheren&&magBeurtenBeheren(u)&&!u.isAdmin)t+=' Als lesgever ook bij elke nieuwe beurtenkaart.';
      return t;
    },
    toon:function(el,opties){
      if(typeof el==='string')el=document.getElementById(el);if(!el)return;
      opties=opties||{};var self=this;
      this.status().then(function(st){
        if(opties.enkelUit&&st!=='uit'){el.innerHTML='';return;}
        var h='<div class="meld-kaart meld-'+st+'"><div class="meld-kop"><span class="meld-ic" aria-hidden="true"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>'+(st==='aan'?'':'<path d="M3 3l18 18"/>')+'</svg></span><b>'+
          (st==='aan'?'Meldingen staan aan op deze gsm':'Meldingen op je gsm')+'</b></div>';
        if(st==='aan')h+='<p>'+self.uitleg()+'</p><div class="meld-knoppen"><button type="button" class="meld-knop" data-a="test">Stuur me een testmelding</button><button type="button" class="meld-knop wit" data-a="uit">Uitzetten</button></div>';
        else if(st==='uit')h+='<p>'+self.uitleg()+'</p><div class="meld-knoppen"><button type="button" class="meld-knop" data-a="aan">Meldingen aanzetten</button>'+
          (opties.nietNu?'<button type="button" class="meld-knop wit" data-a="nietnu">Niet nu</button>':'')+'</div>';
        else if(st==='installeer')h+='<p>Op een iPhone werken meldingen enkel in de app. Zet de app eerst op je beginscherm en open hem daar.</p><div class="meld-knoppen"><button type="button" class="meld-knop" data-a="installeer">Installeer de app</button></div>';
        else if(st==='geblokkeerd')h+='<p>Meldingen staan geblokkeerd op deze gsm. Zet ze aan bij <b>Instellingen → Meldingen → La Vie en Rose</b> (of via het slotje naast het adres in je browser).</p>';
        else h+='<p>Deze browser kan geen meldingen tonen. Gebruik Chrome op Android, of de app op een iPhone.</p>';
        el.innerHTML=h+'<p class="meld-fout" role="alert"></p></div>';
        el.querySelectorAll('[data-a]').forEach(function(b){b.onclick=function(){
          var a=b.getAttribute('data-a'),fout=el.querySelector('.meld-fout');fout.textContent='';
          if(a==='installeer')return installeerApp();
          if(a==='nietnu'){bewaar('lvr-meld-nietnu',String(Date.now()));el.innerHTML='';return;}
          b.disabled=true;var oud=b.textContent;b.textContent='Even geduld…';
          var p=a==='aan'?self.aan():a==='uit'?self.uit():DB.push.test();
          p.then(function(){
            if(a==='test'){b.disabled=false;b.textContent=oud;fout.textContent='✓ Verstuurd. Je krijgt zo dadelijk een melding.';fout.className='meld-fout ok';return;}
            if(window.showToast)showToast(a==='aan'?'🔔 Meldingen staan aan':'Meldingen staan uit');
            self.toon(el,opties&&opties.enkelUit?{}:opties);
          }).catch(function(e){b.disabled=false;b.textContent=oud;fout.className='meld-fout';fout.textContent=String(e&&e.message||e);});
        };});
      });
    },
    // startscherm: enkel tonen als ze uit staan en niet net weggeklikt
    magVragen:function(){return Date.now()-(+lees('lvr-meld-nietnu')||0)>14*864e5;}
  };
  window.Meldingen=Meldingen;
  CSS+='.meld-kaart{background:#fff;border:1px solid rgba(30,20,12,.09);border-radius:22px;padding:18px;box-shadow:0 1px 2px rgba(30,20,12,.04),0 6px 20px rgba(30,20,12,.05);font-family:"DM Sans",system-ui,sans-serif;color:#1E140C;font-size:14.5px;line-height:1.5;text-align:left;}'+
    '.meld-kop{display:flex;align-items:center;gap:10px;font-size:15.5px;margin-bottom:4px;}.meld-kop b{font-weight:700;}'+
    '.meld-ic{display:inline-flex;width:34px;height:34px;border-radius:10px;align-items:center;justify-content:center;background:#F6E6E2;color:#B05D59;flex-shrink:0;}'+
    '.meld-aan .meld-ic{background:#E7EFE2;color:#3B6A38;}'+
    '.meld-kaart p{margin:6px 0 0;color:#5B4A3C;}'+
    '.meld-knoppen{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px;}'+
    '.meld-knop{flex:1 1 150px;white-space:nowrap;min-height:44px;border:1px solid transparent;border-radius:12px;background:#22160D;color:#fff;font-family:inherit;font-size:14.5px;font-weight:600;cursor:pointer;padding:0 14px;}'+
    '.meld-knop.wit{background:#fff;color:#1E140C;border-color:rgba(30,20,12,.16);}.meld-knop:disabled{opacity:.55;cursor:wait;}'+
    '.meld-knop:focus-visible{outline:2px solid #B05D59;outline-offset:3px;}'+
    '.meld-fout{color:#A33A3A!important;font-weight:600;}.meld-fout:empty{display:none;}.meld-fout.ok{color:#3B6A38!important;}';


  /* ── GSM: VEGEN VAN PAGINA NAAR PAGINA ──
     Start · Yoga · Massage · Huren · Mijn liggen naast elkaar. Tik in de tabbalk of veeg zijwaarts: de pagina volgt je
     vinger en haar buur schuift mee; laat los voorbij een derde van het scherm (of geef een veeg) en ze schuift door,
     anders veert ze terug. De buurpagina's zijn echte pagina's: ze worden even na het laden klaargezet in een kader
     buiten beeld (.lvr-buur, assets/site.css). Na het vegen opent de browser de echte pagina; het beeld van de buur
     blijft staan tot die haar gegevens heeft (assets/splash.js), zodat er geen flits is.
     Niet vegen: op iets dat zelf zijwaarts schuift (de dagen bij massage, de foto's van de evenementen), in een
     invulveld, met een venster of het menu open, en niet vanaf de rand van het scherm (daar zit "terug" van de gsm).
     "Minder beweging" op de gsm: niets volgt je vinger; een duidelijke veeg wisselt meteen van pagina.
     Een eigen onderdeel uitsluiten: geef het het attribuut data-no-swipe. */
  var T=window.LVR_TABS||{lijst:[],nu:-1,hier:-1,buur:false};
  var BUUR=!!T.buur;
  var html=document.documentElement;
  var GSM=window.matchMedia?matchMedia('(max-width: 760px)'):{matches:false};
  var STIL=window.matchMedia?matchMedia('(prefers-reduced-motion: reduce)'):{matches:false};
  var KAN_SCHUIVEN='translate' in html.style;
  var buren={},sleep=null,vinger=null,beeld=0,oud=false,verversTimer=0;

  function veegActief(){return !BUUR&&T.hier>=0&&(GSM.matches||standalone);}
  function tabBalk(){return document.querySelector('.app-tabs');}
  function merkTab(i){
    var b=tabBalk();if(!b)return;
    [].forEach.call(b.querySelectorAll('a'),function(a,n){if(n===i)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
  }
  // het briefje voor de volgende pagina (zie "Paginawissel" in assets/splash.js)
  function zetBriefje(url,hoe){try{sessionStorage.setItem('lvr-veeg',JSON.stringify({naar:url,hoe:hoe,t:Date.now()}));}catch(e){}}
  function vensterOpen(){
    return !!document.querySelector('.blad-bg.open,.modal-bg.open,.re-modal-bg.open,.mob-menu.open,.lightbox.open,.app-uitleg-bg,dialog[open]')||
      document.body.classList.contains('re-slepen');
  }
  function zuinig(){var c=navigator.connection;return !!(c&&(c.saveData||/(^|-)2g$/.test(c.effectiveType||'')));}

  // De buur links (-1) of rechts (1) klaarzetten. De homepagina is te zwaar om klaar te zetten: daar enkel haar naam.
  function maakBuur(stap){
    var t=T.lijst[T.hier+stap];if(!t)return null;
    var vak=document.createElement('div');vak.className='lvr-buur'+(stap<0?' links':'');vak.setAttribute('aria-hidden','true');
    try{vak.inert=true;}catch(e){}
    vak.innerHTML='<div class="lvr-buur-naam">'+T.icoon(t.ic)+'<span>'+t.naam+'</span></div>';
    var b={vak:vak,tab:t,stap:stap,klaar:false,frame:null};
    if(t.url!=='index.html'&&KAN_SCHUIVEN&&!STIL.matches&&!zuinig()){
      var f=document.createElement('iframe');f.name='lvr-buur';f.tabIndex=-1;f.title='';f.setAttribute('aria-hidden','true');
      f.addEventListener('load',function(){
        var w=null;try{w=f.contentWindow;void w.document;}catch(e){return;}
        var af=function(){setTimeout(function(){b.klaar=true;vak.classList.add('klaar');},350);};
        if(w.klaar)w.klaar(af);else af();
      });
      f.src=t.url;vak.appendChild(f);b.frame=f;
    }
    document.body.appendChild(vak);buren[stap]=b;return b;
  }
  function zetBurenKlaar(){
    if(!veegActief()||!KAN_SCHUIVEN||STIL.matches||zuinig())return;
    if(!('ontouchstart' in window)&&!(navigator.maxTouchPoints>0))return;
    [-1,1].forEach(function(st){if(!buren[st])maakBuur(st);});
  }
  // Na een wijziging (reservatie, beurtenkaart …) tonen de buren oude gegevens: opnieuw laden zodra het rustig is
  function ververs(){
    clearTimeout(verversTimer);
    verversTimer=setTimeout(function(){
      if(!oud||document.hidden)return;
      if(sleep||vinger||vensterOpen()){ververs();return;}
      oud=false;
      [-1,1].forEach(function(st){var b=buren[st];if(!b||!b.frame)return;
        b.klaar=false;b.vak.classList.remove('klaar');
        try{b.frame.contentWindow.location.reload();}catch(e){b.frame.src=b.tab.url;}});
    },2500);
  }

  // Twee pagina's naast elkaar zolang de ene naar de andere schuift. naar(p): 0 = nog de oude pagina, 1 = de nieuwe.
  function openSleep(stap){
    var b=buren[stap]||maakBuur(stap);if(!b)return null;
    var breed=window.innerWidth,hoog=window.innerHeight;
    // alles van deze pagina dat in beeld staat, schuift mee; de tabbalk blijft staan
    var mee=[].filter.call(document.body.children,function(el){
      if(/^(SCRIPT|STYLE|LINK|TEMPLATE)$/.test(el.tagName)||el.classList.contains('app-tabs')||el.classList.contains('lvr-buur'))return false;
      var r=el.getBoundingClientRect();return (r.width>0||r.height>0)&&r.bottom>-60&&r.top<hoog+60;});
    var alle=mee.concat([b.vak]),gedaan=false,timer=0;
    html.classList.add('lvr-sleept');b.vak.classList.add('zicht');
    mee.forEach(function(el){el.style.willChange='translate';});   // elk onderdeel als één laag: vloeiend schuiven
    var s={stap:stap,buur:b,breed:breed,p:0,
      naar:function(p){
        s.p=p;var a=(-stap*p*breed)+'px 0',n=(stap*(1-p)*breed)+'px 0';
        for(var i=0;i<mee.length;i++)mee[i].style.translate=a;
        b.vak.style.translate=n;
      },
      // loslaten: doorschuiven naar de nieuwe pagina (door) of terug naar de oude, en dan opruimen
      los:function(door,ms){
        if(gedaan)return;ms=ms||260;
        if(door)merkTab(T.hier+stap);
        alle.forEach(function(el){el.style.transition='translate '+ms+'ms cubic-bezier(.22,.75,.25,1)';});
        void b.vak.offsetWidth;
        s.naar(door?1:0);
        timer=setTimeout(function(){s.einde(door);},ms+40);
      },
      einde:function(door){
        if(gedaan)return;gedaan=true;clearTimeout(timer);
        if(!door){s.ruim();return;}
        // de buur staat nu in beeld en blijft staan tot de browser de echte pagina toont
        alle.forEach(function(el){el.style.transition='';});
        zetBriefje(b.tab.url,b.klaar?'vast':'los');
        location.href=b.tab.url;
      },
      ruim:function(){
        gedaan=true;clearTimeout(timer);
        alle.forEach(function(el){el.style.translate='';el.style.transition='';});
        mee.forEach(function(el){el.style.willChange='';});
        b.vak.classList.remove('zicht');html.classList.remove('lvr-sleept');
        merkTab(T.nu);if(sleep===s)sleep=null;
      }
    };
    s.naar(0);sleep=s;return s;
  }

  // Schuift dit onderdeel zelf zijwaarts, of is het een invulveld? Dan niet vegen.
  function zijwaarts(el){
    for(var n=el;n&&n!==document.body&&n.nodeType===1;n=n.parentElement){
      if(n.matches('input,textarea,select,[contenteditable],[data-no-swipe],iframe,canvas.re-canvas,.re-wrap,.app-tabs'))return true;
      if(n.scrollWidth>n.clientWidth+8&&/auto|scroll/.test(getComputedStyle(n).overflowX))return true;
    }
    return false;
  }
  function laatVallen(){   // de vinger is weg zonder beslissing: terug naar de oude pagina
    if(vinger&&vinger.sleep){cancelAnimationFrame(beeld);vinger.sleep.los(false,180);}
    vinger=null;
  }
  function gaNaar(stap){   // zonder schuiven (minder beweging)
    var t=T.lijst[T.hier+stap];if(!t)return;
    zetBriefje(t.url,'los');merkTab(T.hier+stap);location.href=t.url;
  }
  function veegBediening(){
    // terwijl een pagina schuift, doet een tik erop niets
    document.addEventListener('click',function(e){
      if(sleep&&!(e.target.closest&&e.target.closest('.app-tabs'))){e.preventDefault();e.stopPropagation();}
    },true);
    document.addEventListener('touchstart',function(e){
      if(vinger&&vinger.sleep){laatVallen();return;}
      vinger=null;
      if(!veegActief()||e.touches.length!==1||sleep||vensterOpen())return;
      var t=e.touches[0];
      if(t.clientX<24||t.clientX>window.innerWidth-24||zijwaarts(e.target))return;
      vinger={x:t.clientX,y:t.clientY,om:Date.now(),sleep:null,stap:0,x0:0,ver:0,spoor:[]};
    },{passive:true});
    document.addEventListener('touchmove',function(e){
      if(!vinger)return;
      if(e.touches.length!==1){laatVallen();return;}   // knijpen (zoomen)
      var t=e.touches[0],dx=t.clientX-vinger.x,dy=t.clientY-vinger.y,ax=Math.abs(dx),ay=Math.abs(dy);
      if(!vinger.sleep){
        if(STIL.matches||!KAN_SCHUIVEN){if(ay>24&&ay>ax)vinger=null;return;}   // geen beweging gewenst: beslissen bij het loslaten
        if(!e.cancelable||(ay>10&&ay>=ax)){vinger=null;return;}                // omhoog of omlaag scrollen
        if(ax<10||ax<ay*1.3)return;                                            // nog niet duidelijk
        var stap=dx<0?1:-1;                                                    // naar links vegen = de pagina rechts
        var s=T.lijst[T.hier+stap]?openSleep(stap):null;
        if(!s){vinger=null;return;}
        vinger.sleep=s;vinger.stap=stap;vinger.x0=t.clientX;
      }
      if(e.cancelable)e.preventDefault();
      vinger.ver=Math.max(0,Math.min(vinger.sleep.breed,(vinger.x0-t.clientX)*vinger.stap));
      vinger.spoor.push([e.timeStamp,vinger.ver]);
      if(vinger.spoor.length>12)vinger.spoor.shift();
      cancelAnimationFrame(beeld);
      beeld=requestAnimationFrame(function(){if(vinger&&vinger.sleep)vinger.sleep.naar(vinger.ver/vinger.sleep.breed);});
    },{passive:false});
    document.addEventListener('touchend',function(e){
      if(!vinger)return;
      var v=vinger;vinger=null;
      if(!v.sleep){   // geen beweging gewenst: een duidelijke veeg wisselt meteen van pagina
        if(!STIL.matches&&KAN_SCHUIVEN)return;
        var t=e.changedTouches[0],dx=t.clientX-v.x,dy=t.clientY-v.y;
        if(Math.abs(dx)<70||Math.abs(dx)<Math.abs(dy)*1.8||Date.now()-v.om>800)return;
        gaNaar(dx<0?1:-1);
        return;
      }
      cancelAnimationFrame(beeld);
      var s=v.sleep,p=v.ver/s.breed;
      s.naar(p);
      // hoe snel de vinger op het einde ging (px per ms, in de richting van de nieuwe pagina)
      var b=v.spoor[v.spoor.length-1],a=null;
      if(b)for(var i=0;i<v.spoor.length;i++)if(b[0]-v.spoor[i][0]<150){a=v.spoor[i];break;}
      var snel=a&&b[0]>a[0]&&e.timeStamp-b[0]<100?(b[1]-a[1])/(b[0]-a[0]):0;
      var door=snel>0.3?v.ver>12:snel<-0.3?false:p>0.33;
      var rest=(door?1-p:p)*s.breed;
      s.los(door,Math.round(Math.max(140,Math.min(320,rest/Math.max(Math.abs(snel),1.1)))));
    },{passive:true});
    document.addEventListener('touchcancel',laatVallen,{passive:true});
  }

  function gsm(){
    var balk=tabBalk();
    if(BUUR||!balk)return;
    document.body.appendChild(balk);   // getekend in <html> (assets/splash.js); hoort onderaan de pagina
    // Tik in de tabbalk: naar een buur die klaarstaat schuift de pagina zelf; anders laat de browser de pagina's wisselen
    balk.addEventListener('click',function(e){
      var a=e.target.closest&&e.target.closest('a[data-tab]');
      if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
      var i=+a.getAttribute('data-tab'),t=T.lijst[i];
      if(i===T.hier){e.preventDefault();window.scrollTo({top:0,behavior:STIL.matches?'auto':'smooth'});return;}   // al hier: naar boven
      if(sleep){e.preventDefault();return;}
      if(!(GSM.matches||standalone)||T.nu<0||i===T.nu)return;
      var stap=i-T.hier,b=T.hier>=0&&Math.abs(stap)===1?buren[stap]:null;
      if(b&&b.klaar&&KAN_SCHUIVEN&&!STIL.matches&&!vensterOpen()){
        e.preventDefault();
        var s=openSleep(stap);void document.body.offsetWidth;s.los(true,300);
        return;
      }
      zetBriefje(t.url,i>T.nu?'next':'prev');
    });
    if(T.hier<0)return;
    veegBediening();
    var straks=function(){setTimeout(function(){(window.requestIdleCallback||function(f){setTimeout(f,200);})(zetBurenKlaar);},900);};
    if(window.klaar)klaar(straks);else straks();
    document.addEventListener('lvr-gewijzigd',function(){oud=true;ververs();});
    document.addEventListener('visibilitychange',function(){if(!document.hidden&&oud)ververs();});
    // terug via de knop van de gsm: de pagina komt uit het geheugen zoals ze bij het vertrek stond
    window.addEventListener('pageshow',function(e){
      if(!e.persisted)return;
      if(sleep)sleep.ruim();
      html.classList.remove('lvr-sleept');merkTab(T.nu);
      oud=true;ververs();
    });
  }

  function start(){
    var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
    knoppen();
    gsm();
    if(!standalone&&iosSafari&&!BUUR)setTimeout(toonKaart,2500);   // iPhone kent geen installatievenster: kaart met uitleg
    if(window.klaar&&!BUUR)klaar(function(u){if(u)Meldingen.synchroniseer();});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
