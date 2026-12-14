/* Safe Walls Qatar: visitor counter.
   Counts each opening of the site once per browser session (server: api/visits.php on cPanel/Bluehost,
   or _worker.js + KV on Cloudflare Pages). Public visitors see nothing.
   Only on the owner's own devices (unlocked once at /owner.html) the footer meter and a short
   opening note appear; owner devices are not counted. */
(function(){
var H=document.documentElement,API='/api/visits',KEY='swq-visit',data=null;
function ar(){return H.lang=='ar'}
function T(en,a){return ar()?a:en}
function fmtN(n){return Number(n).toLocaleString('en-US')}
function when(iso){
  var d=new Date(iso);if(isNaN(d))return '';
  try{return new Intl.DateTimeFormat(ar()?'ar-QA-u-nu-latn':'en-GB',{day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit',hour12:true,timeZone:'Asia/Qatar'}).format(d)}
  catch(e){return d.toLocaleString()}}
function ago(iso){
  var s=(Date.now()-new Date(iso).getTime())/1000;if(!(s>=0))s=0;
  var u=[[31536000,'year'],[2592000,'month'],[86400,'day'],[3600,'hour'],[60,'minute']],i,v;
  if(s<60)return T('just now','الآن');
  for(i=0;i<u.length;i++)if(s>=u[i][0]){v=Math.floor(s/u[i][0]);break}
  try{return new Intl.RelativeTimeFormat(ar()?'ar-u-nu-latn':'en',{numeric:'auto'}).format(-v,u[i][1])}
  catch(e){return v+' '+u[i][1]+(v>1?'s':'')+' ago'}}

/* styles */
var css=document.createElement('style');css.textContent=[
'.swv{border-top:1px solid #ffffff1a;padding:22px 16px 20px;display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center}',
'.swv[hidden]{display:none}',
'.swv-row{display:flex;align-items:center;gap:14px;flex-wrap:wrap;justify-content:center}',
'.swv-lbl{display:inline-flex;align-items:center;gap:8px;color:#fff;font-weight:600;font-size:15px;letter-spacing:.06em;text-transform:uppercase}',
'html[lang=ar] .swv-lbl{text-transform:none;font-family:Cairo,Tahoma,sans-serif}',
'.swv-lbl svg{width:20px;height:20px;color:#5fd400}',
'.swv-odo{display:inline-flex;gap:4px;direction:ltr;padding:6px;border-radius:12px;background:#151718;box-shadow:inset 0 2px 6px #000a,0 0 0 1px #ffffff14}',
'.swv-d{position:relative;width:26px;height:38px;overflow:hidden;border-radius:6px;background:linear-gradient(#2b2f2d,#1c1f1e 48%,#141615 52%,#222624);box-shadow:inset 0 1px 0 #ffffff12}',
'.swv-d::after{content:"";position:absolute;left:0;right:0;top:50%;height:1px;background:#0009}',
'.swv-d span{position:absolute;left:0;right:0;top:0;display:flex;flex-direction:column;transition:transform 1.6s cubic-bezier(.2,.8,.2,1)}',
'.swv-d i{display:block;height:38px;line-height:38px;font:700 24px/38px "Titillium Web",system-ui,sans-serif;font-style:normal;color:#5fd400;text-shadow:0 0 8px #4CAF0066}',
'.swv-sep{align-self:flex-end;color:#5fd400;font:700 20px/1 sans-serif;padding:0 1px 4px}',
'.swv-last{font-size:14px;color:#b9bfbb;display:inline-flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:center}',
'.swv-last b{color:#fff;font-weight:600}',
'.swv-dot{width:8px;height:8px;border-radius:50%;background:#5fd400;box-shadow:0 0 0 0 #5fd40099;animation:swvP 2s infinite}',
'@keyframes swvP{70%{box-shadow:0 0 0 8px #5fd40000}100%{box-shadow:0 0 0 0 #5fd40000}}',
'.swv-toast{position:fixed;left:50%;top:calc(88px + env(safe-area-inset-top));z-index:80;transform:translate(-50%,-16px);width:max-content;opacity:0;pointer-events:none;display:flex;align-items:center;gap:10px;max-width:min(92vw,440px);padding:10px 16px 10px 12px;border-radius:20px;background:#222;color:#e9ece9;font-size:14px;line-height:1.35;box-shadow:0 10px 30px -8px #000a,0 0 0 1px #ffffff14;transition:opacity .45s,transform .45s cubic-bezier(.2,.9,.3,1.2);cursor:pointer}',
'html[dir=rtl] .swv-toast{padding:10px 12px 10px 16px;font-family:Cairo,Tahoma,sans-serif}',
'.swv-toast.on{opacity:1;transform:translate(-50%,0);pointer-events:auto}',
'.swv-toast svg{flex:none;width:22px;height:22px;color:#5fd400}',
'.swv-toast b{color:#5fd400;font-weight:700}',
'@media(prefers-reduced-motion:reduce){.swv-d span,.swv-toast{transition:none}.swv-dot{animation:none}}'
].join('');document.head.appendChild(css);

var EYE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>';

/* footer meter */
var box=null,odo=null,lastEl=null,lbl=null,shown=false;
function build(){
  var ft=document.querySelector('footer'),cp=ft&&ft.querySelector('.copy');if(!ft)return;
  box=document.createElement('div');box.className='swv';box.hidden=true;box.setAttribute('aria-live','polite');
  box.innerHTML='<div class="swv-row"><span class="swv-lbl">'+EYE+'<span></span></span><span class="swv-odo" role="img"></span></div><div class="swv-last"><span class="swv-dot" aria-hidden="true"></span><span></span></div>';
  lbl=box.querySelector('.swv-lbl span');odo=box.querySelector('.swv-odo');lastEl=box.querySelector('.swv-last span:last-child');
  ft.insertBefore(box,cp||null);}
function digits(n,roll){
  var s=fmtN(n),i,h='';
  if(s.replace(/,/g,'').length<6)s=('000000'+String(n)).slice(-6).replace(/\B(?=(\d{3})+(?!\d))/g,',');
  for(i=0;i<s.length;i++){
    if(s[i]==','){h+='<span class="swv-sep">,</span>';continue}
    var col='',k;for(k=0;k<=9;k++)col+='<i>'+k+'</i>';
    h+='<span class="swv-d"><span data-v="'+s[i]+'" style="transform:translateY(0)">'+col+'</span></span>';}
  odo.innerHTML=h;odo.setAttribute('aria-label',T('Total visitors: ','إجمالي الزوار: ')+fmtN(n));
  var go=function(){odo.querySelectorAll('.swv-d span').forEach(function(c){c.style.transform='translateY(-'+(+c.dataset.v*38)+'px)'})};
  if(!roll){go();return}
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){if(es[0].isIntersecting){io.disconnect();setTimeout(go,150)}},{threshold:.5});io.observe(odo)}else go();}
function text(){
  if(!box||!data)return;
  lbl.textContent=T('Visitors · owner view','عدد الزوار · للمالك فقط');
  odo.setAttribute('aria-label',T('Total visitors: ','إجمالي الزوار: ')+fmtN(data.total));
  lastEl.innerHTML=data.last?T('Site last opened: ','آخر فتح للموقع: ')+'<b dir="auto">'+when(data.last)+'</b> · '+ago(data.last):T('No visitors yet','لا يوجد زوار بعد');}
function render(){
  if(!data||typeof data.total!='number')return;
  if(!box)build();if(!box)return;
  box.hidden=false;if(!shown){digits(data.total,true);shown=true}else digits(data.total,false);text();}

/* opening note */
function toast(){
  if(!data||!data.fresh)return;
  var t=document.createElement('div');t.className='swv-toast';t.setAttribute('role','status');
  var msg=function(){t.innerHTML=EYE+'<span>'+T('Visitors so far: ','عدد الزوار حتى الآن: ')+'<b dir="ltr">'+fmtN(data.total)+'</b>'+(data.last?T(' · Last opened ',' · آخر فتح للموقع ')+ago(data.last):'')+'</span>'};
  msg();t._msg=msg;document.body.appendChild(t);
  var close=function(){t.classList.remove('on');setTimeout(function(){t.remove()},600)};
  t.addEventListener('click',close);
  var show=function(){setTimeout(function(){t.classList.add('on');setTimeout(close,7000)},900)};
  /* wait for the language entry page to close first */
  if(!H.classList.contains('swi-on'))show();
  else{var mo=new MutationObserver(function(){if(!H.classList.contains('swi-on')){mo.disconnect();show()}});mo.observe(H,{attributes:true,attributeFilter:['class']})}
  window.__swvToast=t;}

/* language switch */
new MutationObserver(function(){text();var t=window.__swvToast;if(t&&t.isConnected&&t._msg)t._msg()}).observe(H,{attributes:true,attributeFilter:['lang']});

function load(){
  if(!window.fetch)return;
  var key=null;try{key=localStorage.getItem('swq-owner')}catch(e){}
  if(!key){
    var done=null;try{done=sessionStorage.getItem(KEY)}catch(e){}
    if(done)return;
    fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:'{}',cache:'no-store',credentials:'same-origin'})
      .then(function(r){if(r.ok)try{sessionStorage.setItem(KEY,'1')}catch(e){}}).catch(function(){});
    return}
  fetch(API,{headers:{'X-Owner-Key':key},cache:'no-store',credentials:'same-origin'})
    .then(function(r){if(r.status==403){try{localStorage.removeItem('swq-owner')}catch(e){}}if(!r.ok)throw 0;return r.json()})
    .then(function(j){if(!j||typeof j.total!='number')return;data={total:j.total,last:j.last||null};
      var seen=null;try{seen=sessionStorage.getItem(KEY+'-o')}catch(e){}
      data.fresh=!seen;try{sessionStorage.setItem(KEY+'-o','1')}catch(e){}
      render();toast()})
    .catch(function(){});}
if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',load);else load();
})();
