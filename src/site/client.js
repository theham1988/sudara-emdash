(function(){
var CFG={"variant":"invest","formId":"sudara_invest","endpoint":"https://sati-lead-gateway.hamza-06b.workers.dev","sitekey":"6LdczaYtAAAAALiS5m7qSigjNYcSDwBuwpu7hAol","langPhone":{"ru":"+7","fr":"+33","de":"+49","zh":"+86"},"codes":[["66","Thailand"],["7","Russia / Kazakhstan"],["33","France"],["49","Germany"],["41","Switzerland"],["32","Belgium"],["86","China"],["44","United Kingdom"],["1","United States / Canada"],["65","Singapore"],["852","Hong Kong"],["48","Poland"],["971","United Arab Emirates"],["61","Australia"],["91","India"],["93","Afghanistan"],["355","Albania"],["213","Algeria"],["376","Andorra"],["244","Angola"],["54","Argentina"],["374","Armenia"],["43","Austria"],["994","Azerbaijan"],["973","Bahrain"],["880","Bangladesh"],["375","Belarus"],["501","Belize"],["975","Bhutan"],["591","Bolivia"],["387","Bosnia and Herzegovina"],["267","Botswana"],["55","Brazil"],["673","Brunei"],["359","Bulgaria"],["855","Cambodia"],["237","Cameroon"],["238","Cabo Verde"],["56","Chile"],["57","Colombia"],["506","Costa Rica"],["225","Cote d'Ivoire"],["385","Croatia"],["53","Cuba"],["357","Cyprus"],["420","Czechia"],["243","DR Congo"],["45","Denmark"],["593","Ecuador"],["20","Egypt"],["503","El Salvador"],["372","Estonia"],["251","Ethiopia"],["679","Fiji"],["358","Finland"],["241","Gabon"],["220","Gambia"],["995","Georgia"],["233","Ghana"],["30","Greece"],["502","Guatemala"],["224","Guinea"],["592","Guyana"],["509","Haiti"],["504","Honduras"],["36","Hungary"],["354","Iceland"],["62","Indonesia"],["98","Iran"],["964","Iraq"],["353","Ireland"],["972","Israel"],["39","Italy"],["81","Japan"],["962","Jordan"],["254","Kenya"],["965","Kuwait"],["996","Kyrgyzstan"],["856","Laos"],["371","Latvia"],["961","Lebanon"],["218","Libya"],["423","Liechtenstein"],["370","Lithuania"],["352","Luxembourg"],["853","Macau"],["261","Madagascar"],["265","Malawi"],["60","Malaysia"],["960","Maldives"],["223","Mali"],["356","Malta"],["222","Mauritania"],["230","Mauritius"],["52","Mexico"],["373","Moldova"],["377","Monaco"],["976","Mongolia"],["382","Montenegro"],["212","Morocco"],["258","Mozambique"],["95","Myanmar"],["264","Namibia"],["977","Nepal"],["31","Netherlands"],["64","New Zealand"],["505","Nicaragua"],["227","Niger"],["234","Nigeria"],["389","North Macedonia"],["47","Norway"],["968","Oman"],["92","Pakistan"],["970","Palestine"],["507","Panama"],["675","Papua New Guinea"],["595","Paraguay"],["51","Peru"],["63","Philippines"],["351","Portugal"],["974","Qatar"],["40","Romania"],["250","Rwanda"],["966","Saudi Arabia"],["221","Senegal"],["381","Serbia"],["248","Seychelles"],["232","Sierra Leone"],["421","Slovakia"],["386","Slovenia"],["252","Somalia"],["27","South Africa"],["82","South Korea"],["34","Spain"],["94","Sri Lanka"],["249","Sudan"],["597","Suriname"],["46","Sweden"],["963","Syria"],["886","Taiwan"],["992","Tajikistan"],["255","Tanzania"],["228","Togo"],["216","Tunisia"],["90","Turkey"],["993","Turkmenistan"],["256","Uganda"],["380","Ukraine"],["598","Uruguay"],["998","Uzbekistan"],["58","Venezuela"],["84","Vietnam"],["967","Yemen"],["260","Zambia"],["263","Zimbabwe"]]};
var I18N={"en": {"err_name": "Please enter your full name.", "err_email": "Please enter a valid email address.", "err_phone": "Phone must be digits only, 6 to 15 characters.", "err_consent": "Please tick the consent box to continue.", "err_purpose": "Please choose one option.", "sending": "Sending...", "fail": "That did not send. Check your connection and try again.", "succ_title": "Thank you, {name}.", "succ_ref": "Reference {ref}", "submit": "Send me the price list", "succ_line": "Your price list is on its way. A Sudara advisor will contact you shortly."}};

var root=document.getElementById('sati-lp');
if(root){
  /* per-page settings come from data attributes on #sati-lp (see Layout.astro) */
  CFG.variant=root.getAttribute('data-variant')||CFG.variant;
  CFG.formId=root.getAttribute('data-form-id')||CFG.formId;
  if(root.getAttribute('data-submit'))I18N.en.submit=root.getAttribute('data-submit');
  if(root.getAttribute('data-success'))I18N.en.succ_line=root.getAttribute('data-success');
}
if(root && !root.__satiInit){root.__satiInit=1;(function(){
'use strict';
var V=CFG.variant,t0=Date.now(),unitClicked='',userTouchedCode=false,formStarted=false;
window.dataLayer=window.dataLayer||[];
function dl(o){window.dataLayer.push(o)}
function q(s){return root.querySelector(s)}
function qa(s){return Array.prototype.slice.call(root.querySelectorAll(s))}
function param(n){try{return new URLSearchParams(location.search).get(n)||''}catch(e){return ''}}
var TRACK=['utm_source','utm_medium','utm_campaign','utm_content','utm_term','gclid','gbraid','wbraid','fbclid'];
var store={};
/* Squarespace strips utm_source/utm_medium/utm_campaign from the URL, so ads pass them as src/med/cmp */
var ALIAS={utm_source:'src',utm_medium:'med',utm_campaign:'cmp'};
TRACK.forEach(function(k){var v=param(k)||(ALIAS[k]?param(ALIAS[k]):'');try{if(v)sessionStorage.setItem('sati_'+k,v);store[k]=v||sessionStorage.getItem('sati_'+k)||''}catch(e){store[k]=v||''}});
if(!store.utm_source&&(store.gclid||store.gbraid||store.wbraid)){store.utm_source='google';store.utm_medium='cpc'}
var dispLang=(param('lang')||'').slice(0,2).toLowerCase();
if(!I18N[dispLang])dispLang='en';
var payloadLang=param('lang')||((navigator.language||'en').slice(0,2).toLowerCase());
var L=I18N[dispLang]||I18N.en;
function tr(k){return L[k]||I18N.en[k]||''}
/* language swap */
if(dispLang!=='en'){
  root.setAttribute('lang',dispLang);
  qa('[data-i18n]').forEach(function(el){var k=el.getAttribute('data-i18n');if(L[k])el.textContent=L[k]});
  qa('[data-i18n-html]').forEach(function(el){var k=el.getAttribute('data-i18n-html');if(L[k])el.innerHTML=L[k]});
}
/* country codes */
var sel=q('#sati-f-code');
CFG.codes.forEach(function(c){var o=document.createElement('option');o.value='+'+c[0];o.textContent='+'+c[0]+' '+c[1];sel.appendChild(o)});
sel.value=CFG.langPhone[dispLang]||'+66';
sel.addEventListener('change',function(){userTouchedCode=true});
/* budget currency hint from visitor locale (approx FX, update rates as needed) */
(function(){
  var m=(navigator.language||'').match(/[-_]([A-Za-z]{2})\b/),region=m?m[1].toUpperCase():'';
  if(region==='TH')return;
  var EU={AT:1,BE:1,CY:1,DE:1,EE:1,ES:1,FI:1,FR:1,GR:1,HR:1,IE:1,IT:1,LT:1,LU:1,LV:1,MC:1,MT:1,NL:1,PT:1,SI:1,SK:1};
  var byRegion={US:'USD',CA:'USD',GB:'GBP',CN:'CNY',HK:'HKD',AE:'AED',AU:'AUD',SG:'SGD',CH:'CHF',RU:'USD',IN:'USD'};
  var byLang={ru:'USD',fr:'EUR',de:'EUR',zh:'CNY'};
  var cur=region?(EU[region]?'EUR':byRegion[region]||'USD'):(byLang[dispLang]||'USD');
  var RATES={USD:0.029,EUR:0.0265,GBP:0.0225,CNY:0.208,HKD:0.226,AED:0.106,AUD:0.0435,SGD:0.0372,CHF:0.0231};
  var SYM={USD:'$',EUR:'\u20AC',GBP:'\u00A3',CNY:'\u00A5',HKD:'HK$',AED:'AED ',AUD:'A$',SGD:'S$',CHF:'CHF '};
  var rate=RATES[cur];if(!rate)return;
  function fmt(mTHB){var v=mTHB*1e6*rate;return v>=950000?(Math.round(v/5e4)*5e4/1e6).toFixed(2).replace(/0$/,'')+'M':Math.round(v/5e3)*5+'k'}
  qa('.sati-pill[data-thb]').forEach(function(p){
    var r=p.getAttribute('data-thb'),txt;
    if(r.indexOf('+')>-1){txt='\u2248 '+SYM[cur]+fmt(parseFloat(r))+'+'}
    else{var ab=r.split('-');txt='\u2248 '+SYM[cur]+fmt(parseFloat(ab[0]))+' - '+fmt(parseFloat(ab[1]))}
    var s=document.createElement('span');s.className='sati-fx';s.textContent=txt;p.appendChild(s);
  });
})();
/* pills */
qa('.sati-pills').forEach(function(g){
  g.addEventListener('click',function(e){
    var b=e.target.closest('.sati-pill');if(!b)return;
    qa('.sati-pill',g);Array.prototype.slice.call(g.querySelectorAll('.sati-pill')).forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});
  });
});
function pillVal(name){var b=q('.sati-pills[data-group="'+name+'"] .sati-pill[aria-pressed="true"]');return b?b.getAttribute('data-value'):''}
function setPill(name,val){var g=q('.sati-pills[data-group="'+name+'"]');if(!g)return;Array.prototype.slice.call(g.querySelectorAll('.sati-pill')).forEach(function(x){x.setAttribute('aria-pressed',x.getAttribute('data-value')===val?'true':'false')})}
/* scroll to form */
var formCard=q('.sati-form-card');
function scrollForm(){
  var y=formCard.getBoundingClientRect().top+window.pageYOffset-20;
  window.scrollTo({top:y,behavior:'smooth'});
  setTimeout(function(){var f=q('#sati-f-name');if(f&&f.focus)try{f.focus({preventScroll:true})}catch(e){f.focus()}},650);
}
/* CTA buttons */
qa('[data-scroll]').forEach(function(b){
  b.addEventListener('click',function(){
    dl({event:'cta_click',cta_label:(b.textContent||'').trim(),position:b.getAttribute('data-pos')||''});
    scrollForm();
  });
});
/* unit cards */
qa('[data-unit]').forEach(function(b){
  b.addEventListener('click',function(){
    var u=b.getAttribute('data-unit'),bd=b.getAttribute('data-beds');
    unitClicked=u;setPill('bedrooms',bd);
    dl({event:'unit_click',unit_name:u,bedrooms:bd});
    dl({event:'cta_click',cta_label:(b.textContent||'').trim(),position:'unit_card'});
    scrollForm();
  });
});
/* sticky bar visibility */
/* shown whenever the form itself is off screen, so it also works on pages without a hero */
if('IntersectionObserver' in window){
  new IntersectionObserver(function(en){root.classList.toggle('sati-scrolled',!en[0].isIntersecting)},{threshold:0.05}).observe(formCard);
}else{root.classList.add('sati-scrolled')}
/* hero video: the poster <img> is the first paint; the video is fetched only after load, on wide screens, without Save-Data */
var heroVideoOn=false;
function satiVideo(){
  var vd=q('.sati-hero-video');if(!vd)return;
  var conn=navigator.connection||{};
  if(window.innerWidth<=900||conn.saveData||(window.matchMedia&&window.matchMedia('(prefers-reduced-motion:reduce)').matches)){vd.parentNode.removeChild(vd);return}
  var mp4=vd.getAttribute('data-mp4')||'',webm=vd.getAttribute('data-webm')||'',poster=vd.getAttribute('data-poster')||'';
  var has=function(u){return u&&u.indexOf('{{')===-1};
  if(!has(mp4)&&!has(webm)){vd.parentNode.removeChild(vd);return}
  heroVideoOn=true;
  if(has(poster))vd.poster=poster;
  if(has(webm)){var s1=document.createElement('source');s1.src=webm;s1.type='video/webm';vd.appendChild(s1)}
  if(has(mp4)){var s2=document.createElement('source');s2.src=mp4;s2.type='video/mp4';vd.appendChild(s2)}
  var tag=q('.sati-slot-tag');if(tag)tag.style.display='none';
  var p=vd.play();if(p&&p.catch)p.catch(function(){});
  var fell=false;function fb(){if(fell)return;fell=true;heroVideoOn=false;if(vd.parentNode)vd.parentNode.removeChild(vd);if(window.__satiCrossfade)window.__satiCrossfade()}
  vd.addEventListener('error',fb);
  setTimeout(function(){if(vd.readyState<1)fb()},10000);
}
if(document.readyState==='complete')satiVideo();else window.addEventListener('load',satiVideo);
/* hero crossfade (fallback when no video) */
window.__satiCrossfade=function(){
  if(heroVideoOn||window.__satiCrossfadeOn)return;window.__satiCrossfadeOn=true;
  var slides=qa('.sati-slide'),live=[];
  slides.forEach(function(s,i){
    var jpg=s.getAttribute('data-jpg')||'',webp=s.getAttribute('data-webp')||'';
    if(jpg.indexOf('{{')>-1&&webp.indexOf('{{')>-1)return;
    var pic=document.createElement('picture');
    if(webp.indexOf('{{')===-1){var src=document.createElement('source');src.srcset=webp;src.type='image/webp';pic.appendChild(src)}
    var img=document.createElement('img');img.alt='';img.decoding='async';
    if(i>0)img.loading='lazy';else img.setAttribute('fetchpriority','high');
    if(jpg.indexOf('{{')===-1)img.src=jpg;else img.src=webp;
    pic.appendChild(img);s.appendChild(pic);live.push(s);
    img.addEventListener('load',function(){var tag=q('.sati-slot-tag');if(tag)tag.style.display='none';if(live[0]===s)s.classList.add('sati-on')});
  });
  if(live.length>1){var i=0;setInterval(function(){i=(i+1)%live.length;live.forEach(function(s,j){s.classList.toggle('sati-on',j===i)})},5000)}
  else if(live.length===1){live[0].classList.add('sati-on')}
};window.__satiCrossfade();
/* recaptcha */
var RK=CFG.sitekey,rcReady=false;
if(RK.indexOf('{{')===-1){
  var sc=document.createElement('script');sc.src='https://www.google.com/recaptcha/api.js?render='+RK;sc.async=true;
  sc.onload=function(){rcReady=true};document.head.appendChild(sc);
}
function getToken(cb){
  if(RK.indexOf('{{')>-1||!window.grecaptcha){cb('');return}
  var done=false,to=setTimeout(function(){if(!done){done=true;cb('')}},3500);
  try{window.grecaptcha.ready(function(){window.grecaptcha.execute(RK,{action:'sudara_lead'}).then(function(t){if(!done){done=true;clearTimeout(to);cb(t)}},function(){if(!done){done=true;clearTimeout(to);cb('')}})})}
  catch(e){if(!done){done=true;clearTimeout(to);cb('')}}
}
/* validation */
var fName=q('#sati-f-name'),fEmail=q('#sati-f-email'),fPhone=q('#sati-f-phone'),fConsent=q('#sati-f-consent');
function clearErr(){qa('.sati-err').forEach(function(e){e.parentNode.removeChild(e)});qa('.sati-invalid').forEach(function(e){e.classList.remove('sati-invalid')})}
function showErr(el,msg,focusIt){
  clearErr();
  var d=document.createElement('div');d.className='sati-err';d.setAttribute('role','alert');d.textContent=msg;
  var f=el.closest('.sati-field')||el.parentNode;f.appendChild(d);
  if(el.classList)el.classList.add('sati-invalid');
  if(focusIt&&el.focus)try{el.focus({preventScroll:false})}catch(e){}
}
function vName(){return fName.value.trim().length>=2}
function vEmail(){return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(fEmail.value.trim())}
function vPhone(){return /^[0-9]{6,15}$/.test(fPhone.value.trim())}
fName.addEventListener('blur',function(){if(fName.value&&!vName())showErr(fName,tr('err_name'));else if(vName())clearErr()});
fEmail.addEventListener('blur',function(){if(fEmail.value&&!vEmail())showErr(fEmail,tr('err_email'));else if(vEmail())clearErr()});
fPhone.addEventListener('blur',function(){if(fPhone.value&&!vPhone())showErr(fPhone,tr('err_phone'));else if(vPhone())clearErr()});
/* form_start */
root.addEventListener('focusin',function(e){
  if(formStarted)return;
  if(e.target&&(e.target.tagName==='INPUT'||e.target.tagName==='SELECT')&&e.target.closest('.sati-form-card')){formStarted=true;dl({event:'form_start',variant:V})}
});
/* ga ids */
function gaClientId(){var m=document.cookie.match(/(?:^|;\s*)_ga=GA\d+\.\d+\.(\d+\.\d+)/);return m?m[1]:''}
function gclCookie(n){var m=document.cookie.match(new RegExp('(?:^|; )'+n+'=([^;]*)'));if(!m)return '';var p=decodeURIComponent(m[1]).split('.');return p.length>=3?p.slice(2).join('.'):''}
function gaSessionId(){var m=document.cookie.match(/_ga_[A-Z0-9]+=GS\d+\.\d+\.(\d+)/);return m?m[1]:''}
/* submit */
var form=q('#sati-form'),btn=q('.sati-submit'),btnSpan=btn.querySelector('span'),sending=false;
function setLoading(on){sending=on;btn.disabled=on;btnSpan.textContent=on?tr('sending'):tr('submit')}
function renderSuccess(ref){
  root.classList.add('sati-done');
  var first=(fName.value.trim().split(/\s+/)[0])||'';
  var wrap=document.createElement('div');wrap.className='sati-success';
  var h=document.createElement('h2');h.textContent=tr('succ_title').replace('{name}',first);
  var p=document.createElement('p');p.textContent=tr('succ_line');
  wrap.appendChild(h);wrap.appendChild(p);
  if(ref){var r=document.createElement('div');r.className='sati-ref';r.textContent=tr('succ_ref').replace('{ref}',ref);wrap.appendChild(r)}
  formCard.innerHTML='';formCard.appendChild(wrap);
  var y=formCard.getBoundingClientRect().top+window.pageYOffset-80;window.scrollTo({top:y,behavior:'smooth'});
}
function showFail(){
  var ex=q('.sati-fail');if(ex)ex.parentNode.removeChild(ex);
  var d=document.createElement('div');d.className='sati-fail';d.setAttribute('role','alert');d.textContent=tr('fail');
  btn.parentNode.insertBefore(d,btn.nextSibling);
}
function payload(token){
  return {
    form_id:CFG.formId,
    name:fName.value.trim(),email:fEmail.value.trim(),phone:sel.value+fPhone.value.trim(),
    purpose:pillVal('purpose'),bedrooms:pillVal('bedrooms'),budget:pillVal('budget'),timeline:pillVal('timeline'),
    consent:fConsent.checked,
    variant:V,lang:payloadLang,
    utm_source:store.utm_source,utm_medium:store.utm_medium,utm_campaign:store.utm_campaign,utm_content:store.utm_content,utm_term:store.utm_term,
    gclid:store.gclid||gclCookie('_gcl_aw'),gbraid:store.gbraid||gclCookie('_gcl_gb'),wbraid:store.wbraid,fbclid:store.fbclid,
    ga_client_id:gaClientId(),ga_session_id:gaSessionId(),
    page_url:location.href,referrer:document.referrer,
    device:window.innerWidth<=768?'mobile':'desktop',
    unit_clicked:unitClicked,
    time_on_page_sec:Math.round((Date.now()-t0)/1000),
    submitted_at:new Date().toISOString(),
    recaptcha_token:token
  };
}
function onSuccess(data,pl){
  var ref=(data&&(data.lead_ref||data.ref||data.id))||'';
  dl({event:'generate_lead',variant:V,purpose:pl.purpose,bedrooms:pl.bedrooms,budget:pl.budget,timeline:pl.timeline,lang:pl.lang,lead_ref:ref,value:1,currency:'THB',user_data:{email:pl.email,phone_number:pl.phone}});
  setLoading(false);renderSuccess(ref);
}
form.addEventListener('submit',function(e){
  e.preventDefault();
  if(sending)return;
  dl({event:'form_submit_attempt',variant:V});
  clearErr();
  var ex=q('.sati-fail');if(ex)ex.parentNode.removeChild(ex);
  if(!vName()){showErr(fName,tr('err_name'),true);return}
  if(!vEmail()){showErr(fEmail,tr('err_email'),true);return}
  if(!vPhone()){showErr(fPhone,tr('err_phone'),true);return}
  if(!pillVal('purpose')){showErr(q('.sati-pills[data-group="purpose"]'),tr('err_purpose'));return}
  if(!fConsent.checked){showErr(fConsent.closest('.sati-consent'),tr('err_consent'));return}
  /* anti-spam: honeypot + min 3s dwell, reject silently */
  var hp=q('[name="sati_hp_9x"]');
  if((hp&&hp.value)||((Date.now()-t0)/1000)<3){setLoading(true);setTimeout(function(){setLoading(false);renderSuccess('')},900);return}
  setLoading(true);
  getToken(function(token){
    var pl=payload(token);
    if(CFG.endpoint.indexOf('{{')>-1){
      /* endpoint placeholder not set: preview mode */
      setTimeout(function(){onSuccess({lead_ref:'SDR-PREVIEW'},pl)},900);return;
    }
    fetch(CFG.endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(pl)})
      .then(function(r){
        if(!r.ok)throw new Error('http '+r.status);
        return r.json().catch(function(){return{}});
      })
      .then(function(data){onSuccess(data,pl)})
      .catch(function(){setLoading(false);showFail()});
  });
});
/* lp_view */
dl({event:'lp_view',variant:V,lang:dispLang,utm_campaign:store.utm_campaign,utm_content:store.utm_content});
})();}

})();

/* v4 additions: two-step form, click-to-play films */
(function(){
var root=document.getElementById('sati-lp');if(!root||root.__satiV4)return;root.__satiV4=1;
window.dataLayer=window.dataLayer||[];
var V=root.getAttribute('data-variant');
var s1=root.querySelector('#sati-step1'),s2=root.querySelector('#sati-step2'),p2=root.querySelector('#sati-prog2');
function go(n){
  if(!s1||!s2)return;
  s1.hidden=(n===2);s2.hidden=(n!==2);
  if(p2)p2.className=(n===2)?'sati-cur':'';
  if(n===2){var f=root.querySelector('#sati-f-name');if(f)try{f.focus({preventScroll:true})}catch(e){}}
}
var nx=root.querySelector('#sati-next'),bk=root.querySelector('#sati-back');
if(nx)nx.addEventListener('click',function(){
  function pv(g){var b=root.querySelector('.sati-pills[data-group="'+g+'"] .sati-pill[aria-pressed="true"]');return b?b.getAttribute('data-value'):''}
  /* purpose is required: ask for it here, while its pills are still on screen */
  var old=root.querySelector('#sati-step1 .sati-err');if(old)old.parentNode.removeChild(old);
  if(!pv('purpose')){
    var g=root.querySelector('.sati-pills[data-group="purpose"]'),d=document.createElement('div');
    d.className='sati-err';d.setAttribute('role','alert');d.textContent='Please choose one option.';
    g.parentNode.appendChild(d);return;
  }
  window.dataLayer.push({event:'form_step',variant:V,step:2,purpose:pv('purpose'),bedrooms:pv('bedrooms'),budget:pv('budget'),timeline:pv('timeline')});
  go(2);
});
if(bk)bk.addEventListener('click',function(){go(1)});
/* any CTA that scrolls to the form returns to step 1 only if step 2 is untouched */
Array.prototype.slice.call(root.querySelectorAll('[data-unit]')).forEach(function(b){b.addEventListener('click',function(){
  var n=root.querySelector('#sati-f-name');if(s2&&!s2.hidden&&n&&!n.value)go(1);
})});
Array.prototype.slice.call(root.querySelectorAll('.sati-yt')).forEach(function(b){b.addEventListener('click',function(){
  var id=b.getAttribute('data-yt');if(!id||b.querySelector('iframe'))return;
  var f=document.createElement('iframe');
  f.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&rel=0&modestbranding=1&playsinline=1';
  f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.title=b.getAttribute('data-title')||'Video';
  b.appendChild(f);
  window.dataLayer.push({event:'video_play',variant:V,video_id:id,video_title:b.getAttribute('data-title')||''});
})});
})();

/* sections arrive as they scroll into view (no-JS and reduced-motion visitors see everything at once) */
(function(){
var root=document.getElementById('sati-lp');if(!root||root.__satiSeen||!('IntersectionObserver' in window))return;root.__satiSeen=1;
var secs=Array.prototype.slice.call(root.querySelectorAll('main>section'));
var io=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){e.target.classList.add('sati-seen');io.unobserve(e.target)}})},{threshold:0,rootMargin:'0px 0px -14% 0px'});/* threshold 0: a share of the section's own height never fits a phone screen when the section is very tall (the price list) */
root.classList.add('sati-js');
secs.forEach(function(s){io.observe(s)});
var wow=root.querySelector('.sati-wow');
if(wow){root.classList.add('sati-athero');new IntersectionObserver(function(en){root.classList.toggle('sati-athero',en[0].isIntersecting)},{threshold:0.25}).observe(wow)}
/* safety net: whatever has reached the screen is shown on every scroll, in case the observer is late or never fires */
var tick=0;function sweep(){tick=0;var h=window.innerHeight;secs.forEach(function(s){if(!s.classList.contains('sati-seen')&&s.getBoundingClientRect().top<h)s.classList.add('sati-seen')})}
window.addEventListener('scroll',function(){if(!tick)tick=requestAnimationFrame(sweep)},{passive:true});
/* anything still hidden after 4s on screen is shown, in case an observer never fires */
setTimeout(function(){secs.forEach(function(s){var r=s.getBoundingClientRect();if(r.top<window.innerHeight)s.classList.add('sati-seen')})},4000);
})();
