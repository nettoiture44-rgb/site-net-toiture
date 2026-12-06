/* Suivi Google Analytics (consentement refuse par defaut) */
(function(){try{var ID='G-CJ7RBJF22D';window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments);};gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'});gtag('js',new Date());gtag('config',ID,{anonymize_ip:true});var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.appendChild(s);document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a');if(!a)return;var h=a.getAttribute('href')||'',t=(a.textContent||'').toLowerCase();if(/devis/.test(t)||/contact/.test(h))gtag('event','clic_devis',{lien:h.slice(0,60)});if(/^tel:/.test(h))gtag('event','clic_telephone');if(/guide-gratuit/.test(h))gtag('event','clic_guide');},true);new MutationObserver(function(ml){ml.forEach(function(m){var t=m.target;if(t.classList&&t.classList.contains('nt-msg')&&t.classList.contains('ok')){var f=t.closest('form');var g=/guide/.test(location.pathname)||(f&&f.id==='nt-guide');gtag('event',g?'guide_demande':'devis_envoye');}});}).observe(document.documentElement,{attributes:true,subtree:true,attributeFilter:['class']});}catch(e){}})();
/* Bandeau cookies (petit, en bas a droite) */
(function(){try{var K='nt_cookie_choice',c=null;try{c=localStorage.getItem(K);}catch(e){}if(c==='ok'){gtag('consent','update',{analytics_storage:'granted'});return;}if(c==='no')return;function build(){var b=document.createElement('div');b.setAttribute('role','dialog');b.setAttribute('aria-label','Cookies');b.style.cssText='position:fixed;right:16px;bottom:16px;max-width:300px;z-index:9999;background:#fff;color:#0c2d48;border:1px solid #cfd8e3;border-radius:12px;box-shadow:0 6px 24px rgba(0,0,0,.18);padding:14px;font:14px/1.4 Manrope,Arial,sans-serif';b.innerHTML='<p style="margin:0 0 10px">Ce site mesure sa fréquentation avec Google Analytics. Vous acceptez ?</p><div style="display:flex;gap:8px"><button type="button" data-c="ok" style="flex:1;padding:8px;border:0;border-radius:8px;background:#0c2d48;color:#fff;font-weight:700;cursor:pointer">Accepter</button><button type="button" data-c="no" style="flex:1;padding:8px;border:1px solid #0c2d48;border-radius:8px;background:#fff;color:#0c2d48;font-weight:700;cursor:pointer">Refuser</button></div>';b.addEventListener('click',function(e){var v=e.target.getAttribute&&e.target.getAttribute('data-c');if(!v)return;try{localStorage.setItem(K,v);}catch(x){}if(v==='ok')gtag('consent','update',{analytics_storage:'granted'});b.remove();});document.body.appendChild(b);}if(document.body)build();else document.addEventListener('DOMContentLoaded',build);}catch(e){}})();
(function(){try{var n=document.querySelector('#main-menu');if(!n||n.querySelector('a[href="zones.html"]'))return;var a=document.createElement('a');a.href='zones.html';a.textContent='Zones d’intervention';if(/zones\.html$/.test(location.pathname))a.className='active';var c=n.querySelector('a[href^="contact"]');if(c)n.insertBefore(a,c);else n.appendChild(a);}catch(e){}})();
const form = document.querySelector('#quote-form');
const select = document.querySelector('#prestation');
const menuToggle = document.querySelector('.menu-toggle');
(function(){var f=document.getElementById('nt-devis'),m=document.getElementById('nt-msg');if(!f||!m)return;var d=null;
f.addEventListener('submit',function(){function v(i){var e=document.getElementById(i);return e?e.value.trim():'';}d={Prenom:v('nt-prenom'),Nom:v('nt-nom'),Telephone:v('nt-tel'),Email:v('nt-email'),Adresse:v('nt-adresse'),CodePostal:v('nt-cp'),Ville:v('nt-ville'),Prestation:v('nt-presta'),Surface:v('nt-surface'),Formule:v('nt-formule'),Photos:String(((document.getElementById('nt-photos')||{}).files||[]).length)+' (voir Orion et Drive)'};},true);
new MutationObserver(function(){if(d&&/\bok\b/.test(m.className)){var x=d;d=null;try{x._subject='Nouveau prospect du site Net Toiture : '+x.Prenom+' '+x.Nom;x._template='table';x._captcha='false';fetch('https://formsubmit.co/ajax/58361548aa8c53fb395b4754116560fa',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(x),keepalive:true});}catch(e){}}}).observe(m,{attributes:true,attributeFilter:['class']});})();
(function () {
  var s = document.getElementById('surf');
  if (!s) return;
  try {
    var q = new URLSearchParams(location.search).get('surface');
    if (q && +q > 0 && +q <= 600) s.value = q;
  } catch (e) {}
})();
(function () {
  var f = document.getElementById('nt-devis');
  var m = document.getElementById('nt-msg');
  if (!f || !m) return;
  var go = null;
  f.addEventListener('submit', function () {
    var s = document.getElementById('nt-surface');
    var fo = document.getElementById('nt-formule');
    go = { s: s ? s.value.trim() : '', fo: fo ? fo.value : '' };
  }, true);
  new MutationObserver(function () {
    if (go && /\bok\b/.test(m.className)) {
      var d = go;
      go = null;
      m.textContent += ' Vous allez être redirigé vers nos formules.';
      setTimeout(function () {
        var q = [];
        if (+d.s > 0) q.push('surface=' + encodeURIComponent(d.s));
        if (d.fo) q.push('formule=' + encodeURIComponent(d.fo));
        location.href = 'formules.html' + (q.length ? '?' + q.join('&') : '');
      }, 4000);
    }
  }).observe(m, { attributes: true, attributeFilter: ['class'] });
})();

(function () {
  var o = document.querySelector('.orion-request');
  if (!o || !document.getElementById('devis')) return;
  o.innerHTML = '<h3>Demander un devis à Frédéric</h3><p>Indiquez votre commune, la surface approximative de votre toiture et la formule qui vous intéresse. Frédéric vous rappelle pour fixer une visite gratuite.</p><a class="primary-btn" href="contact.html#demande">Remplir ma demande de devis</a><p class="privacy-note">Cette demande ne vous engage pas à commander des travaux. Si vous préférez échanger directement, appelez le <a href="tel:+33685094855">06 85 09 48 55</a>.</p>';
})();

const mainNav = document.querySelector('.main-nav');
(function () {
  var f = document.getElementById('nt-devis');
  if (!f) return;
  var sel = f.querySelector('#nt-presta');
  var a = f.querySelector('#nt-adresse');
  if (!sel || !a) return;
  var box = sel.parentNode;
  var w = document.createElement('div');
  w.className = 'full';
  w.innerHTML = '<label for="nt-surface">Surface approximative de la toiture en m² (si vous la connaissez)</label><input id="nt-surface" type="number" inputmode="numeric" min="10" max="2000" placeholder="Ex. : 100"><label for="nt-formule" style="display:block;margin-top:10px">Formule souhaitée</label><select id="nt-formule"><option value="">Je ne sais pas encore</option><option value="Essentiel">Essentiel</option><option value="Extérieurs">Extérieurs</option><option value="Intégral">Intégral</option></select>';
  box.parentNode.insertBefore(w, box.nextSibling);
  try {
    var q = new URLSearchParams(location.search).get('formule');
    if (q) document.getElementById('nt-formule').value = q;
  } catch (e) {}
  var base = null;
  a.addEventListener('input', function () { base = null; });
  document.addEventListener('submit', function (e) {
    if (e.target !== f) return;
    if (base === null) base = a.value;
    var s = document.getElementById('nt-surface').value.trim();
    var fo = document.getElementById('nt-formule').value;
    var extra = '';
    if (s) extra += ' | Toiture env. ' + s + ' m²';
    if (fo) extra += ' | Formule ' + fo;
    a.value = base.slice(0, 250 - extra.length) + extra;
  }, true);
})();


(function () {
  var n = document.querySelector('.main-nav');
  if (!n || n.querySelector('a[href="formules.html"]')) return;
  var p = n.querySelector('a[href="prestations.html"]');
  var a = document.createElement('a');
  a.href = 'formules.html';
  a.textContent = 'Nos formules';
  if (p && p.nextSibling) n.insertBefore(a, p.nextSibling); else n.appendChild(a);
})();

if (menuToggle && mainNav) {
  const closeMenu = () => {
    mainNav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Ouvrir le menu');
  };

  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');
  });

  mainNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });
}

if (select) {
  document.querySelectorAll('[data-service]').forEach((link) => {
    link.addEventListener('click', () => {
      const service = link.dataset.service;
      const exact = [...select.options].find((option) => option.text === service);
      select.value = exact ? exact.value : 'Autre prestation';
    });
  });
}

if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const subject = `Demande Net Toiture — ${data.get('prestation') || 'Renseignement'}`;
    const body = [
      `Nom : ${data.get('nom') || ''}`,
      `Téléphone : ${data.get('telephone') || ''}`,
      `Commune : ${data.get('commune') || ''}`,
      `Prestation : ${data.get('prestation') || ''}`,
      '',
      data.get('message') || ''
    ].join('\n');
    const feedback = document.querySelector('#form-feedback');
    if (feedback) feedback.hidden = false;
    window.location.href = `mailto:nettoiture44@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}

(function(){try{var K='nt_entry',s=null;try{s=JSON.parse(sessionStorage.getItem(K)||'null');}catch(e){}if(!s){var q=new URLSearchParams(location.search),r=document.referrer||'',h='';try{h=r?new URL(r).hostname:'';}catch(e){}var c=q.get('utm_source')?'campagne':(/google\./.test(h)?'google-organique':(!h?'direct':(h.indexOf('nettoiture44')>-1?'interne':'autre')));s={p:location.pathname.slice(0,120),s:(q.get('utm_source')||'').slice(0,40),m:(q.get('utm_medium')||'').slice(0,40),c:(q.get('utm_campaign')||'').slice(0,60),k:c};try{sessionStorage.setItem(K,JSON.stringify(s));}catch(e){}}var of=window.fetch;window.fetch=function(u,o){try{if(String(u).indexOf('script.google.com/macros')>-1&&o&&o.body instanceof URLSearchParams&&o.body.get('action')==='demande_devis'){o.body.set('pageEntree',s.p);o.body.set('utmSource',s.s);o.body.set('utmMedium',s.m);o.body.set('utmCampaign',s.c);o.body.set('canal',s.k);var pr=of.apply(this,arguments);pr.then(function(){try{if(window.gtag)gtag('event','generate_lead',{page_entree:s.p,canal:s.k});}catch(e){}}).catch(function(){});return pr;}}catch(e){}return of.apply(this,arguments);};}catch(e){}})();
