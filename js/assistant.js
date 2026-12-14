/* Safe Walls Qatar – AI assistant robot */
(function(){
var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
var C={wa:'97466649053',waTxt:'+974 6664 9053',land:'+97440392573',landTxt:'+974 4039 2573',mob:'+97470088216',mobTxt:'+974 7008 8216',em1:'info@safewallsqatar.com',em2:'safewallsqatar@gmail.com',
 addr:'Building No. 36, Street 230, Zone 27, C-Ring, Doha, Qatar',addrAr:'مبنى رقم 36، شارع 230، منطقة 27، الدائري الثالث (C-Ring)، الدوحة، قطر'};
var SV=(typeof S!=='undefined'&&S)||[];
var KW=[
 ['construction serv','construction and','new construction','construct a','build a villa','build a house','new build','extension','extend my','add a room','add a floor','floor addition','turnkey','design-build','design build','design and build','civil','infrastructure','remodel','majlis','بناء','تشييد','انشاءات','مقاولات','توسعه','توسعات','ملحق','اضافه غرفه','اضافه دور','تسليم مفتاح','تصميم وتنفيذ','بنيه تحتيه','مجلس'],
 ['maintenance','repair','crack','retrofit','jacket','spalling','structural','beam','column','stitch','صيانه','تصليح','اصلاح','تشقق','شقوق','شروخ','ترميم','تدعيم','تقويه','اعمده','جسور'],
 ['soil','injection','subsidence','settlement','sinking','foundation','underpin','pu foam','هبوط','حقن','تربه','اساسات','انخساف','هبط'],
 ['waterproof','leak','roof','membrane','pool','torch','bitumen','flood test','عزل','تسرب','تسريب','سطح','اسطح','مسبح','بيتومين','تهريب'],
 ['damp','moisture','humid','mold','mould','salt','رطوبه','عفن','املاح'],
 ['grout','joint','expansion','epoxy','void','فواصل','فاصل','ايبوكسي','جراوت','تمدد'],
 ['tile','tiling','marble','floor','ceramic','porcelain','screed','basin','بلاط','رخام','سيراميك','ارضيات','بورسلان','تبليط'],
 ['paint','gypsum','ceiling','plaster','drywall','finishing','stone','دهان','صبغ','جبس','اسقف','سقف','لياسه','بلاستر','تشطيب','حجر'],
 ['wood','door','kitchen','carpent','joinery','cabinet','wardrobe','desk','shelv','نجار','خشب','باب','ابواب','مطبخ','مطابخ','خزائن','خزانه','دولاب'],
 ['iron','gate','fence','railing','balustrade','handrail','metal','welding','حداده','حديد','بوابه','بوابات','سور','اسوار','درابزين','لحام'],
 ['garden','landscape','irrigation','lawn','grass','tree','olive','palm','plant','حدائق','حديقه','الري','شبكه ري','عشب','نجيل','زراعه','شجر','اشجار','زيتون','نخيل','نخل','تنسيق']
];
function ar(){return document.documentElement.lang=='ar'}
function T(en,a){return ar()?a:en}
function nz(s){return (s||'').toLowerCase().replace(/[ً-ْـ]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/ؤ/g,'و').replace(/ئ/g,'ي')}
function lk(x){try{return ar()&&window.swqLook?(window.swqLook(x)||x):x}catch(e){return x}}
function has(q,arr){for(var i=0;i<arr.length;i++)if(q.indexOf(nz(arr[i]))>-1)return true;return false}

/* ---------- styles ---------- */
var css=document.createElement('style');css.textContent=[
'#swbot{position:fixed;left:var(--swx,2px);top:var(--swy,50%);touch-action:none;z-index:90;width:84px;height:88px;margin-top:-44px;border:0;padding:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .5s cubic-bezier(.2,.9,.3,1.3),opacity .3s}',
'#swbot .rb{position:absolute;inset:0;animation:swbob 3.2s ease-in-out infinite;transform-origin:57% 95%;filter:drop-shadow(0 8px 9px rgba(0,0,0,.3))}',
'#swbot .ly{position:absolute;inset:0;width:100%;height:100%}',
'#swbot .ly img{position:absolute;inset:0;width:100%;height:100%;display:block}',
'#swbot .hdl{transform-origin:60.1% 56%;animation:swhead 6s ease-in-out infinite}',
'#swbot .arm{transform-origin:22.8% 58.3%;animation:swarm 4s ease-in-out infinite}',
'#swbot.wave .arm{animation:swwave 1.8s ease-in-out}',
'#swbot.wave .hdl{animation:swnod 1.8s ease-in-out}',
'#swbot .eyes{position:absolute;inset:0;animation:swlook 7s ease-in-out infinite}',
'#swbot .eye{position:absolute;border-radius:50%;background:radial-gradient(ellipse at 45% 40%,#d9ffe8 0,#6dffab 35%,#22e070 75%,#14b955);box-shadow:0 0 5px 1px #39ff8a,0 0 12px #39ff8a88;animation:swblink 4.6s infinite;transform-origin:50% 50%}',
'#swbot .e1{left:44.4%;top:25.7%;width:9.1%;height:11.7%}#swbot .e2{left:64.2%;top:26.9%;width:9.6%;height:12.2%;animation-delay:.04s}',
'#swbot .sm{position:absolute;left:52.2%;top:36.2%;width:10.5%;height:5.6%;border-bottom:2.5px solid #5dffa0;border-radius:0 0 50% 50%;filter:drop-shadow(0 0 3px #39ff8a)}',
'#swbot.wave .sm{height:6.6%;border-bottom-width:3px}',
'#swbot .glow{position:absolute;left:24%;width:67%;bottom:-9%;height:20%;border-radius:50%;background:radial-gradient(closest-side,rgba(70,255,150,.85),rgba(40,230,120,.35) 55%,rgba(40,230,120,0));animation:swglow 3.2s ease-in-out infinite;filter:blur(1px)}',
'#swbot .shd{position:absolute;left:37%;width:41%;bottom:-3%;height:7%;border-radius:50%;background:radial-gradient(closest-side,rgba(0,0,0,.35),transparent)}',
'#swbot.mini{width:30px!important;height:30px!important;margin-top:-15px!important}',
'#swbot.mini .rb{animation:none;transform:scale(.05) translateY(40%);opacity:0;transition:transform .45s cubic-bezier(.5,0,.8,.4),opacity .4s}',
'#swbot .rb{transition:transform .5s cubic-bezier(.2,.9,.3,1.3),opacity .4s}',
'#swbot.mini .shd{opacity:0}',
'#swbot.mini .glow{left:7px;bottom:7px;width:16px;height:16px;border-radius:50%;background:radial-gradient(circle at 40% 35%,#d9ffe8,#33e07a 55%,#1aa850);filter:none;animation:swping 2s infinite}',
'@keyframes swping{0%{box-shadow:0 0 0 0 #33e07aaa,0 0 8px #33e07a}80%,100%{box-shadow:0 0 0 12px #33e07a00,0 0 8px #33e07a}}',
'#swsheet{position:fixed;inset:0;z-index:9994;background:rgba(10,14,12,.38);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);opacity:0;transition:opacity .45s;cursor:zoom-out}',
'#swsheet.on{opacity:1}',
'#swsheetimg{position:fixed;z-index:9995;left:0;top:0;transform-origin:50% 50%;filter:drop-shadow(0 30px 40px rgba(0,0,0,.45));pointer-events:none;will-change:transform}',
'#swbot.give{z-index:9996}',
'#swbot.give .rb{animation:swgive 1.1s ease-in-out}',
'@keyframes swgive{0%{transform:none}35%{transform:translateY(-4px) rotate(5deg) scale(1.06)}70%{transform:translateY(-2px) rotate(3deg) scale(1.04)}100%{transform:none}}',
'#contact h2.swq{cursor:pointer;transition:color .3s}#contact h2.swq:hover{color:#2f8a00}',
'#swcoffee{position:fixed;left:var(--swx,2px);top:var(--swy,50%);z-index:91;height:92px;width:auto;margin-top:-46px;opacity:0;transition:opacity .5s;cursor:pointer;filter:drop-shadow(0 8px 10px rgba(0,0,0,.3))}',
'#swcoffee.on{opacity:1}','#swbot.drag{cursor:grabbing;transition:none!important}','#swbot,#swbot *{-webkit-user-select:none;user-select:none;-webkit-user-drag:none}',
'#swbot.coffee .rb,#swbot.coffee .shd{opacity:0;transition:opacity .4s}',
'#swtip.cf{left:calc(var(--swtx,88px) + var(--swcf,44px))}',
'@media(max-width:600px){#swcoffee{height:78px;margin-top:-39px}#swtip.cf{left:calc(var(--swtx,72px) + var(--swcf,38px))}}',
'#swbot.hid{opacity:0;pointer-events:none;transform:translateX(-90px)}',
'@keyframes swbob{0%,100%{transform:translateY(0) rotate(-1.5deg)}50%{transform:translateY(-6px) rotate(1.5deg)}}',
'@keyframes swglow{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(.78);opacity:.65}}',
'@keyframes swhead{0%,100%{transform:rotate(0)}20%{transform:rotate(-4deg)}45%{transform:rotate(3deg)}70%{transform:rotate(-1deg)}}',
'@keyframes swnod{0%,100%{transform:rotate(0)}20%{transform:rotate(-6deg)}45%{transform:rotate(-2deg) translateY(1px)}70%{transform:rotate(-6deg)}}',
'@keyframes swarm{0%,100%{transform:rotate(0)}50%{transform:rotate(-6deg)}}',
'@keyframes swwave{0%{transform:rotate(0)}12%{transform:rotate(-24deg)}25%{transform:rotate(8deg)}38%{transform:rotate(-24deg)}51%{transform:rotate(8deg)}64%{transform:rotate(-24deg)}80%{transform:rotate(4deg)}100%{transform:rotate(0)}}',
'@keyframes swblink{0%,44%,50%,100%{transform:scaleY(1)}47%{transform:scaleY(.08)}}',
'@keyframes swlook{0%,18%,100%{transform:translate(0,0)}24%,40%{transform:translate(-2.2%,.6%)}48%,62%{transform:translate(2.4%,-.4%)}70%,90%{transform:translate(0,1%)}}',
'#swtip{position:fixed;left:var(--swtx,88px);top:var(--swy,50%);z-index:90;transform:translate(-8px,-50%) scale(.9);opacity:0;pointer-events:none;background:#fff;color:#1d2320;font-weight:600;font-size:13px;line-height:1.3;padding:9px 13px;border-radius:14px 14px 14px 4px;box-shadow:0 8px 24px -8px rgba(0,0,0,.35);transition:all .35s;max-width:170px;font-family:inherit}',
'#swtip.on{opacity:1;transform:translate(0,-50%) scale(1);pointer-events:auto;cursor:pointer}',
'#swchat{position:fixed;left:var(--swcx,10px);top:50%;z-index:9990;width:min(320px,calc(100vw - 20px));height:min(560px,calc(100vh - 110px));transform:translate(var(--dx,0px),var(--dy,0px)) translateY(-50%) scale(.3);transform-origin:0 50%;opacity:0;pointer-events:none;background:rgba(246,248,245,.5);-webkit-backdrop-filter:blur(2px);backdrop-filter:blur(2px);border-radius:22px;box-shadow:0 30px 70px -20px rgba(0,0,0,.55),0 0 0 1px rgba(0,0,0,.05);display:flex;flex-direction:column;overflow:hidden;transition:transform .45s cubic-bezier(.2,.9,.3,1.15),opacity .3s;font-family:inherit}',
'#swchat.drag{transition:opacity .3s}#swchat.drag .hd{cursor:grabbing}',
'#swchat .rz{position:absolute;right:0;bottom:0;width:20px;height:20px;cursor:nwse-resize;touch-action:none;z-index:3;background:linear-gradient(135deg,transparent 0 45%,#5f6b62 45% 53%,transparent 53% 64%,#5f6b62 64% 72%,transparent 72% 83%,#5f6b62 83% 91%,transparent 90%);border-bottom-right-radius:22px;opacity:.9}',
'#swchat.on{transform:translate(var(--dx,0px),var(--dy,0px)) translateY(-50%) scale(1);opacity:1;pointer-events:auto}',
'#swchat .hd{cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none;display:flex;align-items:center;gap:10px;padding:10px 12px;background:linear-gradient(135deg,#1d2320,#24402a);color:#fff}',
'#swchat .hd img{width:46px;height:48px;object-fit:contain}',
'#swchat .hd b{display:block;font-size:15px}#swchat .hd small{font-size:12px;color:#9fe0b0;display:flex;align-items:center;gap:5px}',
'#swchat .hd small::before{content:"";width:7px;height:7px;border-radius:50%;background:#33e07a}',
'#swchat .hd .x{margin-inline-start:auto;width:34px;height:34px;border-radius:50%;border:0;background:#ffffff1f;color:#fff;font-size:22px;line-height:1;cursor:pointer}',
'#swchat .ms{flex:1;overflow-y:auto;padding:14px 12px 6px;display:flex;flex-direction:column;gap:8px;scroll-behavior:smooth}',
'#swchat .m{max-width:86%;padding:9px 12px;border-radius:16px;font-size:14px;line-height:1.5;white-space:pre-line;word-wrap:break-word;animation:swin .3s ease-out}',
'#swchat .m.b{background:rgba(255,255,255,.96);color:#1d2320;border-start-start-radius:4px;align-self:flex-start;box-shadow:0 2px 6px -3px rgba(0,0,0,.2)}',
'#swchat .m.u{background:#2f8a00;color:#fff;border-start-end-radius:4px;align-self:flex-end}',
'@keyframes swin{from{opacity:0;transform:translateY(6px)}}',
'#swchat .m ul{margin:4px 0 0;padding-inline-start:18px;white-space:normal}#swchat .m li{margin:1px 0}',
'#swchat .acts{display:flex;flex-wrap:wrap;gap:6px;align-self:flex-start;max-width:96%}',
'#swchat .acts a,#swchat .acts button,#swchat .swchips button{display:inline-flex;align-items:center;gap:5px;padding:7px 11px;border-radius:999px;border:1px solid #cfe0c6;background:#fff;color:#246b00;font-weight:600;font-size:13px;line-height:1.2;font-family:inherit;text-decoration:none;cursor:pointer;white-space:nowrap;text-transform:none;letter-spacing:0;flex:none;margin:0}',
'#swchat .acts a.wa{background:#25d366;border-color:#25d366;color:#fff}',
'#swchat .acts a.cl{background:#2f8a00;border-color:#2f8a00;color:#fff}',
'#swchat .acts a span,#swchat .acts button span{direction:ltr;unicode-bidi:isolate}',
'#swchat .typing{display:flex;gap:4px;padding:12px 14px}#swchat .typing i{width:7px;height:7px;border-radius:50%;background:#9aa69c;animation:swty 1s infinite}#swchat .typing i:nth-child(2){animation-delay:.15s}#swchat .typing i:nth-child(3){animation-delay:.3s}',
'@keyframes swty{0%,60%,100%{transform:none;opacity:.5}30%{transform:translateY(-5px);opacity:1}}',
'#swchat .swchips{background:rgba(255,255,255,.55);display:flex;gap:6px;overflow-x:auto;padding:6px 12px 4px;scrollbar-width:none}#swchat .swchips::-webkit-scrollbar{display:none}',
'#swchat form{display:flex;gap:8px;padding:8px 20px calc(14px + env(safe-area-inset-bottom)) 10px;background:#fff;border-top:1px solid #e3e8e1}',
'#swchat input{flex:1;min-width:0;border:1px solid #d5ddd2;border-radius:999px;padding:10px 14px;font-size:15px;font-family:inherit;background:#f6f8f5;color:#1d2320;outline:none}',
'#swchat input:focus{border-color:#2f8a00;background:#fff}',
'#swchat form button{width:42px;height:42px;flex:none;border-radius:50%;border:0;background:#2f8a00;color:#fff;cursor:pointer;display:grid;place-items:center}',
'html[dir=rtl] #swchat form button svg{transform:scaleX(-1)}',
'.swflash{animation:swfl 1.6s ease-out}@keyframes swfl{0%,40%{box-shadow:0 0 0 4px #33e07a,0 0 30px #33e07a}100%{box-shadow:0 0 0 0 #33e07a00}}',
'@media(max-width:600px){#swbot{width:70px;height:74px;margin-top:-37px}#swtip{left:var(--swtx,72px)}#swchat{left:var(--swcx,8px);width:min(78vw,320px);height:min(600px,calc(100vh - 90px))}}',
'@media (prefers-reduced-motion: reduce){#swbot *{animation:none!important}#swchat{transition:opacity .2s}}'
,'@media (max-width:700px){#swbot,#swcoffee,#swtip{top:var(--swy,74%)}}'
].join('\n');document.head.appendChild(css);

/* ---------- robot button ---------- */
var bot=document.createElement('button');bot.id='swbot';bot.type='button';bot.innerHTML='<span class="glow"></span><span class="shd"></span><span class="rb"><span class="ly"><img src="img/robot-body.webp" alt=""></span><span class="ly hdl"><img src="img/robot-head.webp" alt=""><span class="eyes"><span class="eye e1"></span><span class="eye e2"></span><span class="sm"></span></span></span><span class="ly arm"><img src="img/robot-arm.webp" alt=""></span></span>';
var tip=document.createElement('div');tip.id='swtip';
document.body.appendChild(bot);document.body.appendChild(tip);
function lbl(){bot.setAttribute('aria-label',T('Chat with the Safe Walls assistant','تحدث مع مساعد الجدران الآمنة'));tip.textContent=T('Hi, welcome! 👋 Need help? Ask me','أهلًا وسهلًا! 👋 كيف أساعدك؟ اسألني')}
lbl();
/* follow the visitor while scrolling: lag + spring back */
var lastY=scrollY,off=0,vel=0,raf=0;
function spring(){vel+=(-off)*.12;vel*=.78;off+=vel;bot.style.transform=Math.abs(off)<.3&&Math.abs(vel)<.3?'':'translateY('+off.toFixed(1)+'px) rotate('+(off*.25).toFixed(1)+'deg)';
 if(Math.abs(off)<.3&&Math.abs(vel)<.3){off=0;vel=0;raf=0;return}raf=requestAnimationFrame(spring)}
if(!still)addEventListener('scroll',function(){var d=scrollY-lastY;lastY=scrollY;off=Math.max(-26,Math.min(26,off-d*.35));if(!raf)raf=requestAnimationFrame(spring)},{passive:true});
function wave(){if(still||open||bot.classList.contains('mini'))return;bot.classList.remove('wave');void bot.offsetWidth;bot.classList.add('wave')}
bot.addEventListener('animationend',function(e){if(e.animationName=='swwave')bot.classList.remove('wave')});
bot.addEventListener('mouseenter',wave);
var tipT=setTimeout(function(){if(!open&&!bot.classList.contains('mini')){wave();tip.classList.add('on');setTimeout(function(){tip.classList.remove('on')},6500)}},1800);
setInterval(function(){if(!document.hidden)wave()},11000);
tip.addEventListener('click',function(){toggle(true)});

/* ---------- chat panel ---------- */
var box=document.createElement('div');box.id='swchat';box.setAttribute('role','dialog');box.setAttribute('aria-modal','false');
box.innerHTML='<div class="hd"><img src="img/robot.webp" alt=""><div><b></b><small></small></div><button type="button" class="x">×</button></div><div class="ms" aria-live="polite"></div><div class="swchips"></div><form><input type="text" autocomplete="off" maxlength="300"><button type="submit"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h15M13 6l6 6-6 6"/></svg></button></form>';
document.body.appendChild(box);
var ms=box.querySelector('.ms'),chips=box.querySelector('.swchips'),inp=box.querySelector('input'),open=false,started=false,history=[];
function ui(){box.setAttribute('aria-label',T('Safe Walls assistant','مساعد الجدران الآمنة'));box.querySelector('.hd b').textContent=T('Safe Walls Assistant','مساعد الجدران الآمنة');box.querySelector('.hd small').textContent=T('Online · replies instantly','متصل · يرد فورًا');
 box.querySelector('.x').setAttribute('aria-label',T('Close','إغلاق'));inp.placeholder=T('Ask about services, contact…','اسأل عن الخدمات أو التواصل…');box.querySelector('form button').setAttribute('aria-label',T('Send','إرسال'));
 chips.innerHTML='';[[T('About us','من نحن'),'about'],[T('Working hours','ساعات العمل'),'hours'],[T('Our services','خدماتنا'),'services'],[T('Contact numbers','أرقام التواصل'),'contact'],['WhatsApp','whatsapp'],[T('Free estimate','عرض سعر مجاني'),'quote'],[T('Location','الموقع'),'location'],[T('Products','المنتجات'),'products'],[T('Projects','المشاريع'),'projects']].forEach(function(c){var b=document.createElement('button');b.type='button';b.textContent=c[0];b.onclick=function(){say(c[0],true);answer(c[1],true)};chips.appendChild(b)})}
ui();
new MutationObserver(function(){lbl();ui()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});


/* drag the chat window by its header */
(function(){var hd=box.querySelector('.hd'),dx=0,dy=0,sx,sy,bx,by,r0,id=null;
 function set(){box.style.setProperty('--dx',dx+'px');box.style.setProperty('--dy',dy+'px')}
 hd.addEventListener('pointerdown',function(e){if(e.target.closest('.x')||(e.pointerType=='mouse'&&e.button!==0))return;id=e.pointerId;try{hd.setPointerCapture(id)}catch(x){}sx=e.clientX;sy=e.clientY;bx=dx;by=dy;r0=box.getBoundingClientRect();box.classList.add('drag');e.preventDefault()});
 hd.addEventListener('pointermove',function(e){if(e.pointerId!==id)return;var W=document.documentElement.clientWidth||innerWidth,H=innerHeight,m=6,
  ddx=e.clientX-sx,ddy=e.clientY-sy;ddx=Math.max(m-r0.left,Math.min(W-m-r0.right,ddx));ddy=Math.max(m-r0.top,Math.min(H-m-r0.bottom,ddy));dx=bx+ddx;dy=by+ddy;set()});
 function up(e){if(e.pointerId!==id)return;id=null;box.classList.remove('drag')}
 hd.addEventListener('pointerup',up);hd.addEventListener('pointercancel',up);
 var rz=document.createElement('div');rz.className='rz';box.appendChild(rz);var rid=null,w0,h0,ry0;
 rz.addEventListener('pointerdown',function(e){if(e.pointerType=='mouse'&&e.button!==0)return;rid=e.pointerId;try{rz.setPointerCapture(rid)}catch(x){}sx=e.clientX;sy=e.clientY;r0=box.getBoundingClientRect();w0=r0.width;h0=r0.height;ry0=dy;box.classList.add('drag');e.preventDefault();e.stopPropagation()});
 rz.addEventListener('pointermove',function(e){if(e.pointerId!==rid)return;var W=document.documentElement.clientWidth||innerWidth,H=innerHeight,m=6,
  w=Math.max(230,Math.min(Math.min(560,W-m-r0.left),w0+e.clientX-sx)),h=Math.max(280,Math.min(H-m-r0.top,h0+e.clientY-sy));
  box.style.width=w+'px';box.style.height=h+'px';dy=ry0+(h-h0)/2;set()});
 function rup(e){if(e.pointerId!==rid)return;rid=null;box.classList.remove('drag')}
 rz.addEventListener('pointerup',rup);rz.addEventListener('pointercancel',rup);
 rz.setAttribute('aria-hidden','true');
 addEventListener('resize',function(){var r=box.getBoundingClientRect(),W=document.documentElement.clientWidth||innerWidth,H=innerHeight;if(!box.classList.contains('on'))return;
  if(r.right>W)dx-=r.right-W+6;if(r.left<0)dx-=r.left-6;if(r.bottom>H)dy-=r.bottom-H+6;if(r.top<0)dy-=r.top-6;set()});
})();
function toggle(on){open=on===undefined?!open:on;box.classList.toggle('on',open);bot.classList.toggle('hid',open);tip.classList.remove('on');clearTimeout(tipT);
 if(open){if(!started){started=true;greet()}setTimeout(function(){if(matchMedia('(min-width:700px)').matches)inp.focus({preventScroll:true})},350)}}
var clickT=null;
function mini(on){bot.classList.toggle('mini',on);tip.classList.remove('on');bot.setAttribute('aria-label',on?T('Show the assistant','إظهار المساعد'):T('Chat with the Safe Walls assistant','تحدث مع مساعد الجدران الآمنة'));try{sessionStorage.setItem('swq-bot-mini',on?'1':'')}catch(e){}}
bot.addEventListener('click',function(){if(bot.classList.contains('mini')){mini(false);setTimeout(wave,500);return}
 if(clickT){clearTimeout(clickT);clickT=null;mini(true);return}
 clickT=setTimeout(function(){clickT=null;toggle(true)},280)});
try{if(sessionStorage.getItem('swq-bot-mini'))mini(true)}catch(e){}
/* drag the robot anywhere on screen (a tap still opens the chat, a double tap still hides it) */
var POS=null,sw=false;
function place(x,y){var W=document.documentElement.clientWidth||innerWidth,H=innerHeight,bw=bot.offsetWidth||70,bh=bot.offsetHeight||74,rs=document.documentElement.style;
 x=Math.max(2,Math.min(W-bw-2,x));y=Math.max(bh/2+4,Math.min(H-bh/2-4,y));POS=[x,y];
 rs.setProperty('--swx',x+'px');rs.setProperty('--swy',y+'px');
 var tw=tip.offsetWidth||220,mob=W<=600;if(x+bw+tw+10<W){rs.setProperty('--swtx',(x+bw+2)+'px');rs.setProperty('--swcf',(mob?38:44)+'px')}else{rs.setProperty('--swtx',Math.max(4,x-tw-4)+'px');rs.setProperty('--swcf','0px')}
 var cw=Math.min(320,mob?W*.78:W-20);rs.setProperty('--swcx',(x<W/2?Math.max(8,x+6):Math.max(8,x+bw-cw))+'px')}
try{var sp=JSON.parse(sessionStorage.getItem('swq-bot-pos')||'null');if(sp)place(sp[0],sp[1])}catch(e){}
addEventListener('resize',function(){if(POS)place(POS[0],POS[1])});
new MutationObserver(function(){if(POS&&tip.classList.contains('on'))place(POS[0],POS[1])}).observe(tip,{attributes:true,attributeFilter:['class']});
(function(){var id=null,sx=0,sy=0,r0=null,dr=false;
 bot.querySelectorAll('img').forEach(function(m){m.draggable=false});bot.addEventListener('dragstart',function(e){e.preventDefault()});
 bot.addEventListener('pointerdown',function(e){if(e.pointerType=='mouse'&&e.button!==0)return;if(e.pointerType=='mouse')e.preventDefault();id=e.pointerId;sx=e.clientX;sy=e.clientY;r0=bot.getBoundingClientRect();dr=false});
 bot.addEventListener('pointermove',function(e){if(e.pointerId!==id)return;var dx=e.clientX-sx,dy=e.clientY-sy;
  if(!dr){if(Math.abs(dx)+Math.abs(dy)<9)return;dr=true;try{bot.setPointerCapture(id)}catch(x){}bot.classList.add('drag');tip.classList.remove('on');if(clickT){clearTimeout(clickT);clickT=null}off=0;vel=0;bot.style.transform=''}
  e.preventDefault();place(r0.left+dx,r0.top+r0.height/2+dy)});
 function end(e){if(e.pointerId!==id)return;id=null;if(!dr)return;dr=false;bot.classList.remove('drag');sw=true;setTimeout(function(){sw=false},400);try{sessionStorage.setItem('swq-bot-pos',JSON.stringify(POS))}catch(x){}}
 bot.addEventListener('pointerup',end);bot.addEventListener('pointercancel',end);
 bot.addEventListener('click',function(e){if(sw){sw=false;e.stopImmediatePropagation();e.preventDefault()}},true)})();

box.querySelector('.x').addEventListener('click',function(){toggle(false)});
addEventListener('keydown',function(e){if(e.key=='Escape'&&open)toggle(false)});
document.addEventListener('click',function(e){if(open&&!box.contains(e.target)&&e.target!==bot&&!bot.contains(e.target)&&!tip.contains(e.target))toggle(false)},true);

function scrollEnd(){ms.scrollTop=ms.scrollHeight}
function say(text,user){var d=document.createElement('div');d.className='m '+(user?'u':'b');d.textContent=text;ms.appendChild(d);scrollEnd();if(user)history.push({role:'user',content:text});return d}
function botMsg(text,items){var d=say(text,false);if(items&&items.length){var u=document.createElement('ul');items.forEach(function(x){var li=document.createElement('li');li.textContent=x;u.appendChild(li)});d.appendChild(u)}history.push({role:'assistant',content:text+(items?'\n- '+items.join('\n- '):'')});return d}
function acts(list){var w=document.createElement('div');w.className='acts';list.forEach(function(a){var e;if(a.href){e=document.createElement('a');e.href=a.href;if(/^https:/.test(a.href)){e.target='_blank';e.rel='noopener noreferrer'}}else{e=document.createElement('button');e.type='button';e.onclick=a.fn}
 if(a.cls)e.className=a.cls;var t=document.createElement('span');t.textContent=a.t;if(a.icon){e.appendChild(document.createTextNode(a.icon+' '))}e.appendChild(t);w.appendChild(e)});ms.appendChild(w);scrollEnd()}
function typing(ms_,fn){var d=document.createElement('div');d.className='m b typing';d.innerHTML='<i></i><i></i><i></i>';ms.appendChild(d);scrollEnd();setTimeout(function(){d.remove();fn()},still?0:ms_)}
function wa(msg){return 'https://wa.me/'+C.wa+(msg?'?text='+encodeURIComponent(msg):'')}
function go(sel,svc){toggle(false);var el=document.querySelector(sel);if(!el)return;
 if(svc!=null&&window.swqOpenSvc&&document.getElementById('svc-'+svc)){window.swqOpenSvc(svc);return}if(svc!=null){var c=document.querySelectorAll('#services .card')[svc];if(c){c.scrollIntoView({behavior:still?'auto':'smooth',block:'center'});setTimeout(function(){c.classList.add('open');c.classList.remove('swflash');void c.offsetWidth;c.classList.add('swflash')},still?0:650);return}}
 el.scrollIntoView({behavior:still?'auto':'smooth',block:'start'})}

function contactActs(){acts([{t:'WhatsApp '+C.waTxt,href:wa(T('Hello Safe Walls Qatar, ','مرحبًا الجدران الآمنة قطر، ')),cls:'wa',icon:'💬'},{t:C.mobTxt,href:'tel:'+C.mob,cls:'cl',icon:'📱'},{t:C.landTxt,href:'tel:'+C.land,icon:'☎'},{t:C.em1,href:'mailto:'+C.em1,icon:'✉'},{t:C.em2,href:'mailto:'+C.em2,icon:'✉'}])}
function greet(){typing(500,function(){botMsg(T("Hello! I'm the Safe Walls Qatar assistant 🤖\nI can tell you about our services, show you where to find them on this page, and give you our phone, WhatsApp and email.\nWhat can I help you with?","مرحبًا! أنا مساعد الجدران الآمنة قطر 🤖\nأستطيع أن أعرّفك بخدماتنا، وأدلّك على مكانها في الصفحة، وأعطيك أرقام الهاتف والواتساب والبريد الإلكتروني.\nكيف أساعدك؟"))})}

/* ---------- knowledge base ---------- */
function svcAnswer(i){var s=SV[i];if(!s)return;var name=T(s.k,s.ar),items=(s.l||[]).concat(s.l2||[]).slice(0,8).map(lk);
 var intro=s.d&&!ar()?s.d+'\n':'';
 botMsg(T('🛠 '+name+'\n'+intro+(items.length?'What we do:':'We diagnose the cause and treat it with proper waterproofing.'),'🛠 '+name+'\n'+(items.length?'ما نقدمه:':'نشخّص السبب ونعالجه بعزل مائي مناسب.')),items);
 acts([{t:T('Show me on the page','اعرضها في الصفحة'),fn:function(){go('#services',i)},icon:'👀'},{t:T('Ask on WhatsApp','اسأل عبر واتساب'),href:wa(T('Hello, I would like a quote for '+s.k,'مرحبًا، أرغب بعرض سعر لـ '+s.ar)),cls:'wa',icon:'💬'}]);
 if(i===0||i===8)acts([{t:T('See before & after','شاهد قبل وبعد'),fn:function(){jw(i===8?0:1)},icon:'✨'}])}
function answer(intent,fromChip){typing(fromChip?420:650,function(){run(intent)})}
function run(it){
 if(typeof it==='number'){svcAnswer(it);return}
 if(it&&it.tp){runTopic(it.tp,it.q);return}
 switch(it){
 case 'services':botMsg(T('We offer these services. Tap one to learn more:','نقدم الخدمات التالية، اضغط على أي خدمة لمعرفة المزيد:'));
  acts(SV.map(function(s,i){return{t:T(s.k,s.ar),fn:function(){say(T(s.k,s.ar),true);answer(i,true)}}}));break;
 case 'contact':botMsg(T('You can reach Safe Walls Qatar here. Tap to call, chat or email:','يمكنك التواصل مع الجدران الآمنة قطر عبر ما يلي، اضغط للاتصال أو المراسلة:'));contactActs();
  acts([{t:T('Go to the contact section','انتقل إلى قسم التواصل'),fn:function(){go('#contact')},icon:'👇'}]);break;
 case 'whatsapp':botMsg(T('Chat with us on WhatsApp at '+C.waTxt+'. We usually reply quickly.','راسلنا على واتساب على الرقم '+C.waTxt+'، وعادةً نرد بسرعة.'));
  acts([{t:T('Open WhatsApp','افتح واتساب'),href:wa(T('Hello Safe Walls Qatar, ','مرحبًا الجدران الآمنة قطر، ')),cls:'wa',icon:'💬'}]);break;
 case 'phone':botMsg(T('Call us on:\n📱 Mobile: '+C.mobTxt+'\n☎ Landline: '+C.landTxt+'\n💬 WhatsApp: '+C.waTxt,'اتصل بنا على:\n📱 الجوال: '+C.mobTxt+'\n☎ الهاتف الأرضي: '+C.landTxt+'\n💬 واتساب: '+C.waTxt));
  acts([{t:C.mobTxt,href:'tel:'+C.mob,cls:'cl',icon:'📱'},{t:C.landTxt,href:'tel:'+C.land,icon:'☎'},{t:'WhatsApp',href:wa(),cls:'wa',icon:'💬'}]);break;
 case 'email':botMsg(T('Email us at:\n'+C.em1+'\n'+C.em2,'راسلنا على البريد الإلكتروني:\n'+C.em1+'\n'+C.em2));acts([{t:C.em1,href:'mailto:'+C.em1,cls:'cl',icon:'✉'},{t:C.em2,href:'mailto:'+C.em2,icon:'✉'}]);break;
 case 'location':botMsg(T('📍 Our office: '+C.addr,'📍 مكتبنا: '+C.addrAr));acts([{t:T('Open in Google Maps','افتح في خرائط Google'),href:'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('Building 36, Street 230, Zone 27, Doha, Qatar'),cls:'cl',icon:'🗺'},{t:T('Call before visiting','اتصل قبل الزيارة'),href:'tel:'+C.mob,icon:'📱'}]);break;
 case 'quote':botMsg(T('Prices depend on the size and condition of the job, so we give a free estimate after a quick look. Send us a few details or photos on WhatsApp, or fill in the short form on this page.','تعتمد الأسعار على حجم العمل وحالته، لذلك نقدّم عرض سعر مجاني بعد معاينة سريعة. أرسل لنا بعض التفاصيل أو الصور عبر واتساب، أو املأ النموذج القصير في هذه الصفحة.'));
  acts([{t:T('Get a free estimate','احصل على عرض سعر'),href:wa(T('Hello, I would like a free estimate for: ','مرحبًا، أرغب بعرض سعر مجاني لـ: ')),cls:'wa',icon:'💬'},{t:T('Open the form','افتح النموذج'),fn:function(){go('#contact')},icon:'📝'},{t:C.mobTxt,href:'tel:'+C.mob,icon:'📱'}]);break;
 case 'products':botMsg(T('Our landscaper online shop has two categories, with free delivery in Qatar and prices on request:\n🪴 Indoor Plants: bonsai (jade, dwarf jade, Ficus Ginseng), snake plant, ZZ, pothos, succulents, peace lily, ferns and shelf sets\n🌳 Outdoor Plants: Bougainvillea (28 varieties) and Olive trees (7 forms)\nOrder any of them on WhatsApp.','متجرنا الإلكتروني للحدائق فيه فئتان، مع توصيل مجاني داخل قطر والأسعار عند الطلب:\n🪴 النباتات الداخلية: بونساي (اليشم، اليشم القزم، فيكس جينسنغ)، نبتة الثعبان، ZZ، البوتس، العصاريات، زنبق السلام، السرخس وأطقم الرفوف\n🌳 النباتات الخارجية: الجهنمية (28 صنفًا) وأشجار الزيتون (7 أشكال)\nاطلب أيًا منها عبر واتساب.'));
  acts([{t:T('Indoor Plants','النباتات الداخلية'),fn:openIndoor,icon:'🪴'},{t:T('Bougainvillea','الجهنمية'),fn:function(){openSel('#boug-open')},icon:'🌺'},{t:T('Olive trees','أشجار الزيتون'),fn:function(){openSel('#olive-open')},icon:'🫒'},{t:T('Show the shop','اعرض المتجر'),fn:function(){go('#shop')},icon:'🛒'},waOrder('a plant','نبتة')]);break;
 case 'projects':botMsg(T('See our completed work, including Old Doha Port, Education City, Al Multaqa Student Center, Lusail Fox Hills Towers and Hamad Hospital, in the Projects gallery. Photos are sorted into folders by service:','شاهد أعمالنا المنجزة، ومنها ميناء الدوحة القديم والمدينة التعليمية ومركز الملتقى الطلابي وأبراج فوكس هيلز في لوسيل ومستشفى حمد، في معرض المشاريع. الصور مرتبة في مجلدات حسب الخدمة:'),(typeof GR!=='undefined'?GR:[]).map(function(g){return (ar()?g[2]:String(g[1]).replace(/&amp;/g,'&'))+' ('+g[3].length+T(' photos',' صورة')+')'}));
  acts([{t:T('Open projects','افتح المشاريع'),fn:function(){go('#projects')},icon:'🏗'},{t:T('Before & after results','نتائج قبل وبعد'),fn:function(){go('#results')},icon:'✨'}]);break;
 case 'about':botMsg(T('Safe Walls Company for Trading, Contracting and Landscaping is a Qatari company, established in the State of Qatar in 2023. We provide construction, expansion, design and building services, including:','شركة الجدران الآمنة للتجارة والمقاولات وتنسيق الحدائق شركة قطرية تأسست في دولة قطر عام 2023. نقدم خدمات الإنشاء والتوسعة والتصميم والبناء، ومنها:'),
  [T('Preventive maintenance','الصيانة الوقائية'),T('Structural maintenance','الصيانة الإنشائية'),T('Building renovation','تجديد المباني'),T('Landscape protection and insulation','حماية وعزل الحدائق والمساحات الخارجية'),T('Finishing work, such as painting and decorating','أعمال التشطيب مثل الدهانات والديكور')]);
  acts([{t:T('Who founded it?','من المؤسس؟'),fn:function(){say(T('Who founded it?','من المؤسس؟'),true);answer('founder',true)}},{t:T('About us section','قسم من نحن'),fn:function(){go('#about')},icon:'ℹ'},{t:T('Our services','خدماتنا'),fn:function(){say(T('Our services','خدماتنا'),true);answer('services',true)}}]);break;
 case 'founder':botMsg(T('Safe Walls Qatar was founded in 2023 by Mustapha Ltifi, from Tunisia. For more about him, visit his LinkedIn profile:','أسس شركة الجدران الآمنة قطر عام 2023 السيد مصطفى لطيفي، وهو تونسي الجنسية. لمعرفة المزيد عنه، تفضل بزيارة حسابه على LinkedIn:'));
  acts([{t:T('Mustapha Ltifi on LinkedIn','مصطفى لطيفي على LinkedIn'),href:'https://www.linkedin.com/in/mustapha-ltifi-a6390861',cls:'cl',icon:'in'}]);break;
 case 'founded':botMsg(T('Safe Walls Qatar was founded in 2023. It is a Qatari company, established in the State of Qatar.','تأسست الجدران الآمنة قطر عام 2023، وهي شركة قطرية تأسست في دولة قطر.'));
  acts([{t:T('Who founded it?','من المؤسس؟'),fn:function(){say(T('Who founded it?','من المؤسس؟'),true);answer('founder',true)}},{t:T('About us','من نحن'),fn:function(){say(T('About us','من نحن'),true);answer('about',true)}}]);break;
 case 'hello':botMsg(T('Hello! 😊 How can I help? You can ask about a service, prices, or how to contact us.','أهلًا وسهلًا! 😊 كيف أساعدك؟ يمكنك السؤال عن خدمة أو الأسعار أو طرق التواصل.'));break;
 case 'thanks':botMsg(T("You're welcome! If you need anything else, I'm right here. 🌿",'العفو! إذا احتجت أي شيء آخر فأنا هنا. 🌿'));break;
 case 'hours':var st=nowStatus();botMsg(T('🕗 Working hours (Doha):\n• Saturday – Wednesday: 8:00 AM – 5:00 PM (break 12:00 – 1:00 PM)\n• Thursday: 8:00 AM – 1:00 PM\n• Friday: Closed\n\n'+st.en,'🕗 ساعات العمل (الدوحة):\n• السبت – الأربعاء: 8:00 صباحًا – 5:00 مساءً (استراحة 12:00 – 1:00 ظهرًا)\n• الخميس: 8:00 صباحًا – 1:00 ظهرًا\n• الجمعة: مغلق\n\n'+st.ar));
  acts(st.open?[{t:C.mobTxt,href:'tel:'+C.mob,cls:'cl',icon:'📱'},{t:'WhatsApp',href:wa(),cls:'wa',icon:'💬'}]:[{t:T('Leave a WhatsApp message','اترك رسالة واتساب'),href:wa(T('Hello Safe Walls Qatar, ','مرحبًا الجدران الآمنة قطر، ')),cls:'wa',icon:'💬'}]);break;
 case 'developer':var dv=document.querySelector('.copy .dev span'),dt=dv?dv.textContent.trim():'';
  if(dt){botMsg(T('According to the credit at the bottom of this page: “'+dt+'”.','بحسب ما هو مذكور أسفل الصفحة: «'+dt+'».'));acts([{t:T('Show me','اعرضه لي'),fn:function(){show(dv.closest('.copy')||dv)},icon:'👇'}])}else fallback();break;
 case 'clients':var cl=uniq(alts('.ctrack img'));botMsg(T('Some of the clients we have worked with:','من العملاء الذين عملنا معهم:'),cl);acts([{t:T('Show clients','اعرض العملاء'),fn:function(){show(document.querySelector('.cband'))},icon:'🤝'}]);break;
 case 'brands':var br=uniq(alts('#brands img'));botMsg(T('We work with trusted material brands such as:','نعمل مع علامات تجارية موثوقة للمواد مثل:'),br);acts([{t:T('Show brands','اعرض العلامات'),fn:function(){show(document.getElementById('brands'))},icon:'🏷'}]);break;
 default:var hit=search(it);if(hit){botMsg(T('Here is what I found on this page:','هذا ما وجدته في هذه الصفحة:')+'\n'+hit.text);acts([{t:T('Show me','اعرضه لي'),fn:function(){show(hit.el)},icon:'👀'}].concat(hit.more?[]:[]));return}ai(it)}}

function nowStatus(){var d=new Date(Date.now()+3*3600e3),day=d.getUTCDay(),m=d.getUTCHours()*60+d.getUTCMinutes(),hm=function(x){var h=Math.floor(x/60),mm=x%60;return{en:((h+11)%12+1)+':'+(mm<10?'0':'')+mm+(h<12?' AM':' PM'),ar:((h+11)%12+1)+':'+(mm<10?'0':'')+mm+(h<12?' صباحًا':' مساءً')}};
 var now=hm(m),o,c,br=false;/* 0=Sun..6=Sat; work: Sat(6),Sun-Wed(0-3): 480-1020 with break 720-780; Thu(4): 480-780 */
 if(day==5)return{open:false,en:'Right now it is Friday ('+now.en+' in Doha), so we are closed. We open again tomorrow, Saturday, at 8:00 AM.',ar:'الآن يوم الجمعة (الساعة '+now.ar+' بتوقيت الدوحة)، ونحن مغلقون. نفتح غدًا السبت الساعة 8:00 صباحًا.'};
 c=day==4?780:1020;
 if(m>=480&&m<c){if(day!=4&&m>=720&&m<780)return{open:false,en:'It is '+now.en+' in Doha. We are on our lunch break and back at 1:00 PM. You can still send a WhatsApp message.',ar:'الساعة الآن '+now.ar+' بتوقيت الدوحة. نحن في استراحة الغداء ونعود الساعة 1:00 ظهرًا، ويمكنك إرسال رسالة واتساب.'};
  return{open:true,en:'✅ We are open now ('+now.en+' in Doha). Call or WhatsApp us.',ar:'✅ نحن مفتوحون الآن (الساعة '+now.ar+' بتوقيت الدوحة). اتصل بنا أو راسلنا على واتساب.'}}
 if(m<480)return{open:false,en:'It is '+now.en+' in Doha. We open today at 8:00 AM.',ar:'الساعة الآن '+now.ar+' بتوقيت الدوحة. نفتح اليوم الساعة 8:00 صباحًا.'};
 var nx=day==4?{en:'on Saturday',ar:'يوم السبت'}:{en:'tomorrow',ar:'غدًا'};
 return{open:false,en:'It is '+now.en+' in Doha and we are closed for today. We open again '+nx.en+' at 8:00 AM. You can leave a WhatsApp message anytime.',ar:'الساعة الآن '+now.ar+' بتوقيت الدوحة وقد انتهى دوام اليوم. نفتح '+nx.ar+' الساعة 8:00 صباحًا، ويمكنك ترك رسالة واتساب في أي وقت.'}}
function alts(sel){return [].map.call(document.querySelectorAll(sel),function(m){return (m.getAttribute('alt')||'').trim()}).filter(Boolean)}
function uniq(a){var o=[],k={};a.forEach(function(x){if(!k[x]){k[x]=1;o.push(x)}});return o}
function show(el){toggle(false);if(!el)return;el.scrollIntoView({behavior:still?'auto':'smooth',block:'center'});setTimeout(function(){el.classList.remove('swflash');void el.offsetWidth;el.classList.add('swflash')},still?0:650)}
var STOP=nz('the is are was were what who whom how where when which why do does did you your yours this that these those a an of in on at for to from and or me my i we our us can could would please about with it its there any some tell know want need have has get page site website company قل اريد ممكن من ما ماذا هل في على عن الى إلى هذا هذه ذلك كيف اين أين متى لماذا انا أنا انت أنت لي لك مع او أو و يا عندكم لديكم الموقع الشركة').split(/\s+/);
function stem(n){return n.split(/[^a-z0-9\u0621-\u064a]+/).map(function(w){return w.replace(/^(وال|بال|لل|ال)/,'').replace(/(s|es|ing|ed)$/,'')}).filter(function(w){return w.length>1})}
function toks(q){return nz(q).split(/[^a-z0-9ء-ي]+/).filter(function(w){return w.length>1&&STOP.indexOf(w)<0}).map(function(w){return w.replace(/^(ال|وال|بال|لل)/,'').replace(/(s|es|ing|ed)$/,'')}).filter(function(w){return w.length>1})}
function blocks(){var out=[];document.querySelectorAll('main h1,main h2,main h3,main h4,main p,main li,main figcaption,main .fn,main .t,section h2,section h3,section p,section li,section .kick,footer li,footer p,footer .copy span,.card .bar').forEach(function(e){if(e.closest('#swchat,#swbot,script,style'))return;var t=(e.innerText||e.textContent||'').replace(/\s+/g,' ').trim();if(t.length>2&&t.length<600)out.push({el:e,text:t})});
 document.querySelectorAll('body img[alt]').forEach(function(m){if(m.closest('#swchat,#swbot'))return;var t=(m.getAttribute('alt')||'').trim();if(t.length>2)out.push({el:m.closest('section,.cband,footer,div')||m,text:t})});
 try{var pj=document.getElementById('projects');if(typeof GR!=='undefined')GR.forEach(function(g){var nm=String(g[1]).replace(/&amp;/g,'&');g[3].forEach(function(x){var c=String(x[1]).replace(/&amp;/g,'&');out.push({el:pj,text:(ar()?lk(c):c)+' ('+(ar()?g[2]:nm)+')'})})})}catch(e){}
 return out}
function search(q){var tk=toks(q);if(!tk.length)return null;var all=[],seen={};blocks().forEach(function(b){var n=nz(b.text),ws=stem(n),sc=0;tk.forEach(function(t){for(var i=0;i<ws.length;i++){var w=ws[i];if(w===t||(t.length>=4&&w.indexOf(t)===0)||(w.length>=4&&t.indexOf(w)===0)){sc+=t.length>3?2:1;break}}});if(sc>0&&!seen[n]){seen[n]=1;all.push({el:b.el,text:b.text,sc:sc/Math.sqrt(1+n.length/120)})}});
 all.sort(function(x,y){return y.sc-x.sc});var need=Math.min(2,tk.length)*.6;if(!all.length||all[0].sc<need)return null;
 var top=all.filter(function(x){return x.sc>=all[0].sc*.8}).slice(0,3);return{el:top[0].el,text:top.map(function(x){return (top.length>1?'• ':'')+x.text}).join('\n')}}


/* ---------- full site knowledge: plants, shop, before & after, gallery ---------- */
function openSel(sel){toggle(false);var b=document.querySelector(sel);if(b)setTimeout(function(){b.click()},still?0:250)}
function openIndoor(){toggle(false);var h=document.querySelector('.prod .hot');if(h)setTimeout(function(){h.click()},still?0:250)}
function waOrder(en,a){return {t:T('Order on WhatsApp','اطلب عبر واتساب'),href:wa(T('Hello Safe Walls, I would like to order: '+en,'مرحبًا الجدران الآمنة، أرغب بطلب: '+a)),cls:'wa',icon:'💬'}}
var BOUG={
 intro:['🌺 Bougainvillea (Bougainvillea spp.)\nA sun-loving, heat-tolerant climber from South America that turns walls, pergolas and courtyards into sheets of colour through the hottest months. It can be grown as a climber, a clipped shrub, a standard tree or a bonsai. The colour comes from papery bracts around tiny white true flowers.','🌺 الجهنمية (البوغنفيليا)\nمتسلقة محبة للشمس وتتحمل الحرارة، موطنها أمريكا الجنوبية، تحوّل الجدران والبرجولات والأفنية إلى لوحات من الألوان في أشد الشهور حرارة. تُزرع كمتسلقة أو شجيرة مقصوصة أو شجرة بساق واحدة أو بونساي. اللون يأتي من القنابات الورقية حول زهرة حقيقية صغيرة بيضاء.'],
 varieties:['We offer 28 varieties, by bract colour:\n• Red: Dr. Rao, Flame, Mahara Red, Partha, Red-Rani, Chitra, Barbara Karst, Common Rani\n• Orange: Maharani, Adarna, Fire Opal, Zakirana, Orange King, Roseville Delight, Emas Perak\n• Pink: Cherry Blossom, Silhouette, Thai Delight, Refulgenca, Kayata\n• Purple: Formosa, Lilac Formosa, Glabra Purple\n• White: Shubhra, Miss Alice\n• Yellow & gold: California Gold, Golden Sunshine, Thimma Yellow','نوفر 28 صنفًا حسب لون القنابات:\n• أحمر: Dr. Rao وFlame وMahara Red وPartha وRed-Rani وChitra وBarbara Karst وCommon Rani\n• برتقالي: Maharani وAdarna وFire Opal وZakirana وOrange King وRoseville Delight وEmas Perak\n• وردي: Cherry Blossom وSilhouette وThai Delight وRefulgenca وKayata\n• بنفسجي: Formosa وLilac Formosa وGlabra Purple\n• أبيض: Shubhra وMiss Alice\n• أصفر وذهبي: California Gold وGolden Sunshine وThimma Yellow'],
 forms:['Forms we install: courtyard specimen tree, bonsai (blush and cascade), statement urn, standard tree on a clear stem, living-wall trellis with LED-lit planters, gateway cascade over stone walls, and pergola climber.','الأشكال التي ننفذها: شجرة فناء، بونساي (وردي فاتح ومنسدل)، جرة لافتة، شجرة بساق واحدة، تعريشة جدار حي بأحواض مضاءة LED، شلال فوق البوابة والأسوار، ومتسلقة للبرجولة.'],
 sun:['☀ Sun: full, direct sun for at least 6 hours. In shade it grows leaves and few bracts.','☀ الشمس: شمس مباشرة 6 ساعات على الأقل. في الظل تكثر الأوراق وتقل الألوان.'],
 water:['💧 Water: water deeply, then let the top soil dry out. Overwatering is the top cause of poor flowering.','💧 الري: اسقِ بعمق ثم اترك سطح التربة يجف. الإفراط في الري هو السبب الأول لضعف الإزهار.'],
 feed:['🌱 Feeding: low-nitrogen, higher-potassium feed in the growing season. Too much nitrogen gives leaves, not colour.','🌱 التسميد: سماد قليل النيتروجين وغني بالبوتاسيوم في موسم النمو. كثرة النيتروجين تعطي أوراقًا لا ألوانًا.'],
 prune:['✂ Pruning: prune after each bloom flush, because flowers form on new growth. Wear gloves for the thorns.','✂ التقليم: قلّم بعد كل دفعة إزهار لأن الأزهار تتكون على النمو الجديد. البس قفازات بسبب الأشواك.'],
 soil:['🪴 Soil: light and free-draining. Avoid heavy, waterlogged ground around the roots.','🪴 التربة: خفيفة وجيدة التصريف. تجنب التربة الثقيلة المشبعة بالماء حول الجذور.'],
 heat:['🔥 Heat: thrives in Qatar\'s summer once established; protect young plants from strong wind.','🔥 الحرارة: تزدهر في صيف قطر بعد تأسيسها، واحمِ النباتات الصغيرة من الرياح القوية.'],
 grow:['🌿 Grow from cuttings (roots in 4 to 8 weeks):\n1. Cut 15–20 cm of firm, pencil-thick semi-woody stem just below a node.\n2. Strip leaves and bracts from the bottom half.\n3. Plant in a free-draining mix with perlite or sand (rooting hormone optional).\n4. Keep warm, bright and slightly moist; a clear dome holds humidity.','🌿 الإكثار بالعُقَل (تتجذر خلال 4 إلى 8 أسابيع):\n1. اقطع 15–20 سم من ساق نصف خشبية بسماكة القلم أسفل العقدة.\n2. انزع الأوراق والقنابات من النصف السفلي.\n3. اغرسها في خلطة جيدة التصريف مع بيرلايت أو رمل (هرمون التجذير اختياري).\n4. أبقها في مكان دافئ ومضيء ورطب قليلًا، والغطاء الشفاف يحفظ الرطوبة.']};
var OLIVE={
 intro:['🫒 Olive tree (Olea europaea)\nAn evergreen Mediterranean tree with silver leaves and a trunk that grows more sculptural every year. It loves sun and heat, needs little water once settled, lives for centuries and is a symbol of peace, ideal for an entrance or majlis garden.','🫒 شجرة الزيتون\nشجرة متوسطية دائمة الخضرة بأوراق فضية وجذع يزداد جمالًا كل عام. تحب الشمس والحرارة، وتحتاج القليل من الماء بعد تأسيسها، وتعيش لقرون، وهي رمز للسلام، ومثالية لمدخل البيت أو حديقة المجلس.'],
 forms:['We offer 7 olive trees:\n• Young olive: natural open canopy on a slim trunk\n• Pom-pom olive: clipped cloud pads, a neat modern accent\n• Cloud-pruned olive: layered pads over a twisted mature trunk\n• Sculpted niwaki olive: Japanese-style tiered pads\n• Multi-stem olive: several stems, soft natural shade\n• Ancient olive: gnarled centuries-old trunk\n• Umbrella olive: wide flat-topped pads, like a giant bonsai\nPrices on request, free delivery in Qatar, sizes vary by tree.','نوفر 7 أشجار زيتون:\n• زيتونة صغيرة: تاج طبيعي مفتوح على جذع نحيف\n• زيتون بومبوم: كتل مقلّمة، لمسة عصرية\n• زيتون مقلّم على شكل غيوم: طبقات فوق جذع ناضج ملتوٍ\n• زيتون نيواكي منحوت: طبقات على الطراز الياباني\n• زيتون متعدد السيقان: ظل طبيعي لطيف\n• زيتون معمّر: جذع متعرّج عمره قرون\n• زيتون المظلة: كتل عريضة مسطحة كأنها بونساي عملاق\nالأسعار عند الطلب، والتوصيل مجاني داخل قطر، وتختلف الأحجام حسب الشجرة.'],
 sun:['☀ Sun: full, direct sun all day. More light means a denser, healthier canopy.','☀ الشمس: شمس مباشرة طوال اليوم. كلما زاد الضوء كان التاج أكثف وأصح.'],
 water:['💧 Water: deeply every one to two weeks in summer, less in winter. Never leave the roots waterlogged.','💧 الري: ري عميق كل أسبوع إلى أسبوعين في الصيف وأقل في الشتاء، ولا تترك الجذور غارقة بالماء.'],
 feed:['🌱 Feeding: a balanced slow-release feed in spring is enough for most garden olives.','🌱 التسميد: سماد متوازن بطيء التحرر في الربيع يكفي معظم أشجار الزيتون.'],
 prune:['✂ Pruning: shape in the cooler months. Cloud-pruned and sculpted forms need a light trim two to three times a year.','✂ التقليم: شكّلها في الأشهر الباردة. الأشكال المقلّمة والمنحوتة تحتاج قصًّا خفيفًا مرتين إلى ثلاث مرات في السنة.'],
 soil:['🪴 Soil: sandy, stony or chalky with good drainage. Tolerates poor and slightly salty ground.','🪴 التربة: رملية أو حصوية أو كلسية جيدة التصريف، وتتحمل التربة الفقيرة والمالحة قليلًا.'],
 heat:['🔥 Heat: handles Qatar\'s summer with ease once established; shelter young trees from strong wind.','🔥 الحرارة: تتحمل صيف قطر بسهولة بعد تأسيسها، واحمِ الأشجار الصغيرة من الرياح القوية.'],
 grow:['🌳 Planting an olive tree:\n1. Pick a sunny spot, away from lawn sprinklers and at a safe distance from walls and foundations.\n2. Dig twice as wide as the root ball, at the same depth.\n3. Mix in sand and gravel for drainage.\n4. Deep drip watering for the first months, then let the soil dry between waterings.','🌳 زراعة شجرة الزيتون:\n1. اختر مكانًا مشمسًا بعيدًا عن رشاشات العشب وعلى مسافة آمنة من الجدران والأساسات.\n2. احفر بضعف عرض كتلة الجذور وعلى العمق نفسه.\n3. اخلط التربة بالرمل والحصى لتحسين التصريف.\n4. ري عميق بالتنقيط في الأشهر الأولى، ثم اترك التربة تجف بين الريّات.']};
var FACET=[['price',['price','cost','how much','buy','order','deliver','سعر','اسعار','تكلفه','بكم','كم سعر','شراء','اطلب','طلب','توصيل']],['water',['water','irrigat','how often','ري','سقي','اسقي','الماء','ماء']],['sun',['sun','light','shade','شمس','ضوء','ظل','اضاءه']],['feed',['feed','fertil','nitrogen','سماد','تسميد','نيتروجين']],['prune',['prun','trim','cut back','shape','تقليم','قص','تشكيل']],['soil',['soil','drain','pot mix','تربه','تصريف']],['heat',['heat','summer','hot','wind','حر','حراره','صيف','رياح']],['grow',['cutting','propagat','grow more','plant it','how to plant','planting','عقل','عقله','اكثار','تكثير','زراعه','ازرع','كيف ازرع']],['varieties',['variet','colour','color','type','kind','اصناف','صنف','انواع','نوع','الوان','لون']],['forms',['form','shape','bonsai','pergola','trellis','gateway','urn','standard','pom','cloud','niwaki','multi','ancient','umbrella','young','اشكال','شكل','بونساي','برجوله','تعريشه','بومبوم','غيوم','نيواكي','معمر','مظله']]];
var PRICE=['💰 Prices on request, depending on size and form. Delivery is free in Qatar. Send us a message on WhatsApp to order or ask for photos and sizes.','💰 الأسعار عند الطلب حسب الحجم والشكل، والتوصيل مجاني داخل قطر. راسلنا على واتساب للطلب أو لطلب صور وأحجام.'];BOUG.price=PRICE;OLIVE.price=PRICE;
BOUG.sum=['🎨 28 varieties in red, orange, pink, purple, white and gold, grown as climbers, trellises, standards, urns and bonsai. Free delivery in Qatar.','🎨 28 صنفًا بالألوان الأحمر والبرتقالي والوردي والبنفسجي والأبيض والذهبي، كمتسلقات وتعريشات وأشجار بساق واحدة وجرار وبونساي. توصيل مجاني داخل قطر.'];
OLIVE.sum=['🌳 7 forms: young, pom-pom, cloud-pruned, niwaki, multi-stem, ancient and umbrella. Free delivery in Qatar.','🌳 7 أشكال: صغيرة، بومبوم، مقلّمة على شكل غيوم، نيواكي، متعددة السيقان، معمّرة، ومظلة. توصيل مجاني داخل قطر.'];
function facet(n){for(var i=0;i<FACET.length;i++)if(has(n,FACET[i][1]))return FACET[i][0];return null}
function plantAns(P,name,en,a,openSel_,q){var n=nz(q||''),f=facet(n),txt;
 if(f=='varieties'&&!P.varieties)f='forms';
 if(f&&P[f]){txt=T(P[f][0],P[f][1])}else{txt=T(P.intro[0],P.intro[1])+'\n\n'+T(P.sum[0],P.sum[1])+'\n'+T('Ask me about sun, water, feeding, pruning, soil, heat or planting.','اسألني عن الشمس أو الري أو التسميد أو التقليم أو التربة أو الحرارة أو الزراعة.')}
 botMsg(txt);acts([{t:T('Open the '+name+' page','افتح صفحة '+a),fn:function(){openSel(openSel_)},icon:'🌿'},waOrder(en,a)])}
var INDOOR_EN='Indoor plants, delivered free in Qatar:\n• Crassula ovata (jade plant) bonsai, with a care guide\n• Portulacaria afra (dwarf jade) bonsai, with a care guide\n• Jade bonsai in several shapes (wide canopy, rounded, dense crown)\n• Ficus Ginseng bonsai\n• Snake plant, ZZ plant and pothos\n• Living wall of hanging plants and indoor plant shelf sets\n• Succulent and echeveria collections\n• Fern and calathea, peace lily and dieffenbachia, mixed foliage\nThey suit low light, and on the indoor plants page you can tap any plant in a photo to learn its name. Prices on request.';
var INDOOR_AR='نباتات داخلية مع توصيل مجاني داخل قطر:\n• بونساي كراسولا أوفاتا (نبات اليشم) مع دليل العناية\n• بونساي بورتولاكاريا أفرا (اليشم القزم) مع دليل العناية\n• بونساي اليشم بأشكال متعددة (تاج عريض، مستدير، كثيف)\n• بونساي فيكس جينسنغ\n• نبتة الثعبان ونبتة ZZ والبوتس\n• جدار حي من النباتات المعلقة وأطقم رفوف النباتات الداخلية\n• مجموعات العصاريات والإيشيفيريا\n• السرخس والكالاثيا، وزنبق السلام والديفنباخيا، ونباتات الأوراق المتنوعة\nتناسب الإضاءة المنخفضة، وفي صفحة النباتات الداخلية يمكنك الضغط على أي نبتة في الصورة لمعرفة اسمها. الأسعار عند الطلب.';
var RESULTS=[['📸 Before and after on this page:\n• Non-structural crack repair on a stairwell wall\n• Bathroom renovation: ceramic to porcelain, double waterproofing membrane, niches and a glass screen\n• Joinery works (6 pairs): wood wall panel, wall cladding beside a door, wall cladding on the right wall, fitted wardrobe, wooden staircase, tall arched door with wood cladding\n• Construction and expansion (3 pairs): majlis hall extension, hall with wood-clad columns, majlis fit-out\n• A video of structural crack repair on interior and exterior boundary walls\nDrag each handle to compare.','📸 قبل وبعد في هذه الصفحة:\n• إصلاح شقوق غير إنشائية في جدار درج\n• تجديد حمّام: من السيراميك إلى البورسلان مع طبقتي عزل مائي وكوّات وفاصل زجاجي\n• أعمال النجارة (6 مقارنات): تكسية جدار خشبية، تكسية جدار بجانب باب، تكسية الجدار الأيمن، خزانة مدمجة، درج خشبي، باب مقوّس طويل بتكسية خشبية\n• الإنشاءات والتوسعات (3 مقارنات): توسعة قاعة مجلس، قاعة بأعمدة مكسوة بالخشب، تجهيز مجلس\n• فيديو لإصلاح الشقوق الإنشائية في الأسوار الداخلية والخارجية\nاسحب المقبض للمقارنة.']];
function jw(i){toggle(false);var h=document.querySelectorAll('#results .jwh')[i];if(h)setTimeout(function(){h.scrollIntoView({behavior:still?'auto':'smooth',block:'start'})},still?0:200)}
var PRODS=[
 {sv:'Waterproofing',j:0,kw:['be 89','be89','be-89','liquid rubber','rubber membrane','مطاط سائل','المطاط السائل'],
  en:'Isonem BE 89, liquid rubber membrane\nA 700% elastic, rubber-modified liquid bitumen coating, applied cold by roller, brush or airless spray. It forms a seamless, jointless rubber membrane.\nUsed on: old and new roofs and terraces, foundations and basement walls, retaining walls, wet areas, balconies, kitchens and bathrooms, gutters and parapets, and re-waterproofing over old bitumen.\nWhy: bridges hairline cracks, resists underground water and plant roots, sticks to dry or slightly damp surfaces, and does not swell, peel or blister.',
  ar:'إيزونيم BE 89، غشاء المطاط السائل\nطلاء بيتوميني سائل معدّل بالمطاط بمرونة 700%، يُطبّق على البارد بالرول أو الفرشاة أو الرش. يكوّن غشاءً مطاطيًا متصلًا بلا فواصل.\nالاستخدامات: الأسطح القديمة والجديدة والتراسات، الأساسات وجدران القبو، الجدران الاستنادية، المناطق الرطبة والبلكونات والمطابخ والحمامات، المزاريب والستائر، وإعادة العزل فوق طبقات البيتومين القديمة.\nالمزايا: يغطي الشقوق الشعرية، ويقاوم المياه الجوفية وجذور النباتات، ويلتصق بالأسطح الجافة أو الرطبة قليلًا، ولا ينتفخ ولا يتقشر.'},
 {sv:'Waterproofing',j:1,kw:['siplast','سيبلاست','sbs','pmma','tpo','pvc membrane','plaza deck','green roof','blindside'],
  en:'Siplast waterproofing membrane systems\nBituminous, PMMA liquid-applied and synthetic sheet membranes for roofs, plazas and below-grade structures.\nTypes: SBS modified bitumen sheets (torch, cold-applied or self-adhered), PMMA liquid resin for complex details, TPO / PVC single-ply roof membranes, below-grade and blindside membranes for foundations, plaza deck and green roof systems, split-slab terraces, parapets and flashings, parking decks and bridges.\nWhy: multi-ply leak protection, high puncture and water pressure resistance, handles structural movement and heat, and every job is checked with a flood test.',
  ar:'أنظمة أغشية العزل المائي من سيبلاست\nأغشية بيتومينية، وراتنج PMMA سائل، وأغشية صناعية للأسطح والساحات والمنشآت تحت الأرض.\nالأنواع: لفائف بيتومين معدّل SBS (باللهب أو على البارد أو ذاتية اللصق)، راتنج PMMA سائل للتفاصيل المعقدة، أغشية TPO وPVC أحادية الطبقة للأسطح، أغشية الأساسات تحت الأرض، أنظمة الساحات والأسطح الخضراء، التراسات، الستائر والحواف، ومواقف السيارات والجسور.\nالمزايا: حماية متعددة الطبقات من التسرب، ومقاومة عالية للثقب وضغط الماء، وتتحمل الحركة الإنشائية والحرارة، ونختبر كل عمل باختبار الغمر.'},
 {sv:'Waterproofing',j:2,kw:['mc-bauchemie','mc bauchemie','bauchemie','injection system','injection resin','curtain injection','pu injection','packer','حقن الشقوق','راتنج الحقن','انظمه الحقن','ام سي'],
  en:'MC-Bauchemie injection systems\nInjection resins for structural repair, stopping water leaks, filling voids and waterproofing masonry.\nUsed for: stopping active high-pressure leaks, sealing dry, damp or wet cracks, expansion and construction joints, curtain injection and soil stabilisation behind walls, masonry consolidation, basements, tunnels and shafts, and sewer repair.\nTechnologies: polyurethane (PU) foaming and elastic resins, fast acrylic gels for curtain injection, and force-transmitting epoxy resins for concrete repair. Durable, non-shrinking and approved for drinking water contact.',
  ar:'أنظمة الحقن من MC-Bauchemie\nراتنجات حقن للإصلاح الإنشائي، وإيقاف تسرب المياه، وملء الفراغات، وعزل جدران البناء.\nالاستخدامات: إيقاف التسربات النشطة عالية الضغط، وسد الشقوق الجافة والرطبة والمبتلة، وفواصل التمدد والإنشاء، والحقن الستاري وتثبيت التربة خلف الجدران، وتقوية جدران البناء، والأقبية والأنفاق، وإصلاح شبكات الصرف.\nالتقنيات: راتنجات البولي يوريثان (PU) الرغوية والمرنة، وجل أكريليك سريع للحقن الستاري، وراتنجات إيبوكسي ناقلة للقوى لإصلاح الخرسانة. متينة ولا تنكمش ومعتمدة للتلامس مع مياه الشرب.'},
 {sv:'Wall dampness',j:0,kw:['monotop','mono top','125 thick','thick es','مونوتوب','مونو توب'],
  en:'Sika MonoTop-125 Thick ES\nA one-component cementitious mortar (just add water) for waterproofing, levelling and protecting concrete and masonry, 5 to 25 mm per coat.\nUsed on: basements, lift pits, foundation and retaining walls, internal and external walls, water tanks, channels, pools and cisterns, and levelling rough concrete.\nWhy: resists water pressure from both sides, lets the wall breathe, bonds well to concrete and masonry, and is CE marked to EN 1504-2.',
  ar:'سيكا مونوتوب 125 ثيك ES\nمونة أسمنتية أحادية المكوّن (تُضاف إليها الماء فقط) لعزل الخرسانة والطوب وتسويتها وحمايتها، بسماكة 5 إلى 25 ملم لكل طبقة.\nالاستخدامات: الأقبية وحفر المصاعد، الأساسات والجدران الاستنادية، الجدران الداخلية والخارجية، خزانات وقنوات المياه، المسابح والصهاريج، وتسوية الخرسانة الخشنة.\nالمزايا: تقاوم ضغط الماء من الجهتين، وتسمح للجدار بالتنفس، وتلتصق جيدًا بالخرسانة والطوب، وتحمل علامة CE وفق EN 1504-2.'},
 {sv:'Wall dampness',j:1,kw:['sikatop','sika top','107','seal in','سيكاتوب','سيكا توب'],
  en:'SikaTop-107 Seal IN\nA two-part, acrylic polymer-modified cementitious waterproofing coating for concrete and masonry, applied by brush, spray or trowel.\nUsed on: drinking water tanks and reservoirs, terraces, balconies and flat roofs, basements, lift pits and sumps, pools and fountains, gutters and planter boxes, wet areas, and damp-proofing interior and exterior walls.\nWhy: approved for potable water contact, no water penetration at 5 bar, protects against chloride and carbonation, bridges fine hairline cracks and bonds to damp surfaces.',
  ar:'سيكاتوب 107 سيل IN\nطلاء عزل مائي أسمنتي من مكوّنين معدّل ببوليمر الأكريليك للخرسانة والطوب، يُطبّق بالفرشاة أو الرش أو المسطرين.\nالاستخدامات: خزانات مياه الشرب، التراسات والبلكونات والأسطح المستوية، الأقبية وحفر المصاعد، المسابح والنوافير، المزاريب وأحواض الزراعة، المناطق الرطبة، ومعالجة رطوبة الجدران الداخلية والخارجية.\nالمزايا: معتمد للتلامس مع مياه الشرب، لا ينفذ منه الماء حتى ضغط 5 بار، يحمي من الكلوريدات والكربنة، يغطي الشقوق الشعرية ويلتصق بالأسطح الرطبة.'},
 {sv:'Wall dampness',j:2,kw:['ms 82','ms82','ms-82','mold paint','mould paint','anti mold','anti-mold','anti mould','دهان العفن','دهان الرطوبه','دهان مقاوم'],
  en:'Isonem MS 82, moisture and mould paint\nAn anti-damp, anti-mould protective coating for damp interior and exterior walls.\nUsed on: damp and humid rooms, walls with mould or fungus, basements, bathrooms and kitchens, walls with efflorescence and salt, ceilings with condensation, and as a damp barrier before painting.\nWhy: stops dampness and mould and prevents them coming back, stays breathable, goes straight onto damp surfaces, stops paint peeling and blistering, and is applied by brush or roller.',
  ar:'إيزونيم MS 82، دهان الرطوبة والعفن\nطلاء واقٍ مضاد للرطوبة والعفن للجدران الرطبة الداخلية والخارجية.\nالاستخدامات: الغرف الرطبة، الجدران المصابة بالعفن والفطريات، الأقبية والحمامات والمطابخ، الجدران التي تظهر عليها الأملاح والتزهّر، الأسقف التي يتكاثف عليها الماء، وكطبقة عازلة للرطوبة قبل الدهان.\nالمزايا: يقضي على الرطوبة والعفن ويمنع عودتهما، يسمح للجدار بالتنفس، يُطبّق مباشرة على الأسطح الرطبة، يمنع تقشر الدهان وانتفاخه، ويُطبّق بالفرشاة أو الرول.'},
 {sv:'General maintenance',j:0,kw:['crack stitch','stitching','permanent crack','تخييط','خياطه الشقوق','تخييط الشقوق'],
  en:'Permanent crack repair with helical bar crack stitching\nWe cut slots across the crack, bond high-tensile stainless steel helical bars into them with non-shrink grout, then close the joint. This stitches the masonry back together and restores its strength.\nWhy: little disruption, an invisible finish once done, and it prevents future settlement cracks.',
  ar:'إصلاح دائم للشقوق بتخييطها بالقضبان الحلزونية\nنقطع مجاري عرضية عبر الشق، ونثبّت فيها قضبانًا حلزونية من الفولاذ المقاوم للصدأ عالية الشد بجراوت لا ينكمش، ثم نغلق الفاصل. هكذا يُخاط الجدار من جديد وتعود قوته.\nالمزايا: إزعاج قليل، وتشطيب غير مرئي بعد الانتهاء، ويمنع ظهور شقوق الهبوط مستقبلًا.'},
 {sv:'General maintenance',j:1,kw:['helibar','heli bar','helifix','helibond','هيليبار','هيلي بار','هيليفكس'],
  en:'Helibar masonry reinforcement\nAustenitic stainless steel helical bars, bonded with HeliBond grout, for repairing and strengthening masonry in old and new buildings.\nUsed for: crack stitching, lintel repair and creation, forming deep masonry beams, reconnecting separated walls, securing parapet walls, reinforcing new masonry, seismic upgrades, and bridges, tunnels and arches.\nWhy: strong yet flexible, accommodates building movement, adds no extra stress, fully hidden once installed, and avoids costly rebuilding.\nInstallation rules we follow: bars extend at least 500 mm (20 in) each side of the crack; near a wall end or opening they return at least 100 mm (4 in) round the corner; thick (over 300 mm) or cavity walls are stitched on both sides; the slot depth includes any render, with the bar set in the masonry itself; in hot weather the slot is pre-wetted before grouting; no grouting at 4°C and falling.',
  ar:'تدعيم جدران البناء بقضبان هيليبار\nقضبان حلزونية من الفولاذ الأوستنيتي المقاوم للصدأ تُثبّت بجراوت HeliBond، لإصلاح جدران البناء وتقويتها في المباني القديمة والجديدة.\nالاستخدامات: تخييط الشقوق، إصلاح الأعتاب وإنشاؤها، تكوين جسور من الطوب، إعادة ربط الجدران المنفصلة، تثبيت جدران السترة، تدعيم البناء الجديد، التحسين الزلزالي، والجسور والأنفاق والأقواس.\nالمزايا: قوية ومرنة، تتحمل حركة المبنى، لا تضيف إجهادات، مخفية تمامًا بعد التركيب، وتغني عن إعادة البناء المكلفة.\nقواعد التركيب التي نلتزم بها: يمتد القضيب 500 ملم على الأقل من كل جانب للشق؛ وقرب نهاية الجدار أو فتحة يلتف 100 ملم على الأقل حول الزاوية؛ وتُخاط الجدران السميكة (أكثر من 300 ملم) أو المزدوجة من الجهتين؛ ويُحسب عمق المجرى مع اللياسة ويُثبّت القضيب داخل الطوب نفسه؛ وفي الحر يُبلّل المجرى قبل الحقن؛ ولا يُحقن الجراوت عند 4 درجات مئوية أو أقل.'},
 {sv:'General maintenance',j:3,kw:['helical coil','helical bar','helical rebar','6mm','6 mm','قضيب حلزوني','قضبان حلزونيه','حديد حلزوني'],
  en:'6 mm x 10 m helical coil\nA continuous 10 m coil of high-tensile austenitic stainless steel helical bar for crack stitching and masonry reinforcement.\nUsed for: stitching cracks in blockwork and brickwork, repairing cracked external walls, reconnecting separated cavity and party walls, lintel repair, securing parapets and gables, and seismic upgrades.\nWhy: cut to length on site with little waste, bonds with mortar or grout, fully hidden in the joints, accommodates movement, and avoids demolition or rebuilding.',
  ar:'لفّة قضيب حلزوني 6 ملم × 10 م\nلفّة متصلة بطول 10 أمتار من قضيب حلزوني من الفولاذ الأوستنيتي المقاوم للصدأ عالي الشد، لتخييط الشقوق وتدعيم جدران البناء.\nالاستخدامات: تخييط شقوق الطوب والبلوك، إصلاح الجدران الخارجية المتشققة، إعادة ربط الجدران المزدوجة والمشتركة، إصلاح الأعتاب، تثبيت جدران السترة والجملونات، والتحسين الزلزالي.\nالمزايا: يُقص بالطول المطلوب في الموقع بهدر قليل، يرتبط بالمونة أو الجراوت، مخفي تمامًا في الفواصل، يتحمل الحركة، ويغني عن الهدم وإعادة البناء.'},
 {sv:'General maintenance',j:4,kw:['2133','injekt','mc-injekt','mc injekt','fast foaming','fast-foaming','active leak','water stop','stop water','ايقاف التسرب','وقف التسرب'],
  en:'MC-Injekt 2133, fast-foaming injection resin\nA one-component, low-viscosity polyurethane foam resin that reacts with water and expands up to 30 to 40 times within seconds.\nUsed for: stopping strongly flowing water in concrete, sealing water-bearing cracks and joints, emergency water stopping in basements, pits, tunnels and shafts, temporary sealing before permanent resin injection, and filling voids around leaks.\nWhy: stops pressurised water at once, the foam stays flexible with structural movement, and it is phthalate-free and EPD certified.',
  ar:'MC-Injekt 2133، راتنج حقن سريع التمدد\nراتنج بولي يوريثان رغوي أحادي المكوّن منخفض اللزوجة، يتفاعل مع الماء ويتمدد من 30 إلى 40 ضعفًا خلال ثوانٍ.\nالاستخدامات: إيقاف تدفق الماء القوي في الخرسانة، سد الشقوق والفواصل الحاملة للماء، الإيقاف الطارئ للمياه في الأقبية والحفر والأنفاق، السد المؤقت قبل الحقن الدائم بالراتنج، وملء الفراغات حول التسربات.\nالمزايا: يوقف الماء المضغوط فورًا، وتبقى الرغوة مرنة مع حركة المبنى، وخالٍ من الفثالات وحاصل على شهادة EPD.'},
 {sv:'General maintenance',j:5,kw:['don crack','crack filler','dcp','skim coat','fairing','حشو الشقوق','معجون الشقوق','دون كراك'],
  en:'DCP Don Crack Filler\nA one-component, polymer-modified cementitious mortar for fairing coats, filling cracks and cosmetic surface repair up to 3 mm. Just add water.\nUsed for: fair-face concrete repair, skim coats over pin holes and minor honeycombing, filling static cracks and blowholes, levelling uneven walls before painting, and precast repairs, inside and outside.\nWhy: shrinkage controlled, bonds without primer or curing, feather-edge finish, and compatible with paints and protective coatings. Comes in 1.5 kg and 25 kg bags.',
  ar:'DCP دون كراك فيلر\nمونة أسمنتية أحادية المكوّن معدّلة بالبوليمر لطبقات التسوية وحشو الشقوق والإصلاح التجميلي للأسطح حتى 3 ملم. تُضاف إليها الماء فقط.\nالاستخدامات: إصلاح الخرسانة الظاهرة، طبقة سكيم فوق الثقوب الصغيرة والتعشيش البسيط، حشو الشقوق الثابتة والفجوات، تسوية الجدران قبل الدهان، وإصلاح العناصر مسبقة الصب، داخليًا وخارجيًا.\nالمزايا: انكماش مضبوط، تلتصق دون برايمر أو معالجة، تشطيب ناعم حتى الحواف، ومتوافقة مع الدهانات والطلاءات الواقية. متوفرة بعبوات 1.5 كغ و25 كغ.'}];
function svIdx(k){for(var i=0;i<SV.length;i++)if(SV[i].k==k)return i;return -1}
function sheet(p){var i=svIdx(p.sv);toggle(false);if(window.swqProd&&i>-1)window.swqProd(i,p.j)}
function prodAns(q){var n=nz(q||''),hit=PRODS.filter(function(p){return has(n,p.kw)});
 if(!hit.length&&has(n,['isonem','ايزونيم','ازونيم']))hit=PRODS.filter(function(p){return /isonem/i.test(p.en)});
 if(!hit.length&&has(n,['sika','سيكا']))hit=PRODS.filter(function(p){return /sika/i.test(p.en)});
 if(hit.length==1){var p=hit[0];botMsg(T(p.en,p.ar));acts([{t:T('View product sheet','اعرض نشرة المنتج'),fn:function(){sheet(p)},icon:'📄'}].concat(/Helibar masonry/.test(p.en)?[{t:T('Installation procedures','خطوات التركيب'),fn:function(){sheet({sv:p.sv,j:2})},icon:'📐'}]:[]).concat([{t:T('Show me on the page','اعرضها في الصفحة'),fn:function(){go('#services',svIdx(p.sv))},icon:'👀'},{t:T('Ask on WhatsApp','اسأل عبر واتساب'),href:wa(T('Hello, I would like to ask about '+p.en.split('\n')[0],'مرحبًا، أود الاستفسار عن '+p.ar.split('\n')[0])),cls:'wa',icon:'💬'}]));return}
 var want=[];if(has(n,['waterproof','leak','roof','عزل','تسرب']))want.push('Waterproofing');if(has(n,['damp','moisture','mold','mould','رطوبه','عفن']))want.push('Wall dampness');if(has(n,['crack','شق','شروخ','maintenance','صيانه']))want.push('General maintenance');
 var list=hit.length?hit:PRODS.filter(function(p){return !want.length||want.indexOf(p.sv)>-1});
 var NM={'Waterproofing':['waterproofing','العزل المائي'],'Wall dampness':['wall dampness','معالجة رطوبة الجدران'],'General maintenance':['crack repair','إصلاح الشقوق']},sv=[];list.forEach(function(p){if(sv.indexOf(p.sv)<0)sv.push(p.sv)});botMsg(T('Products and methods we use for '+sv.map(function(s){return NM[s][0]}).join(', ')+':','المنتجات وطرق العمل التي نستخدمها في '+sv.map(function(s){return NM[s][1]}).join('، ')+':'),list.map(function(p){return T(p.en,p.ar).split('\n')[0]}));
 acts(list.map(function(p){return {t:T(p.en,p.ar).split('\n')[0].split(',')[0],fn:function(){sheet(p)},icon:'📄'}}).concat([{t:T('Ask on WhatsApp','اسأل عبر واتساب'),href:wa(T('Hello, I would like to ask about your waterproofing products','مرحبًا، أود الاستفسار عن منتجات العزل لديكم')),cls:'wa',icon:'💬'}]))}
var TOPICS=[
 ['prod',['crack stitch','stitching','permanent crack','helibar','heli bar','helifix','helibond','helical coil','helical bar','helical rebar','injekt 2133','2133','fast foaming','don crack','crack filler','skim coat','تخييط','هيليبار','قضيب حلزوني','قضبان حلزونيه','حشو الشقوق','معجون الشقوق','دون كراك','crack repair product','crack product','be 89','be89','be-89','liquid rubber','rubber membrane','siplast','سيبلاست','sbs','pmma','tpo','blindside','mc-bauchemie','mc bauchemie','bauchemie','mc-injekt','mc injekt','injection system','injection resin','curtain injection','monotop','mono top','thick es','مونوتوب','sikatop','sika top','seal in','سيكاتوب','ms 82','ms82','ms-82','mold paint','mould paint','anti mold','anti-mold','anti mould','دهان العفن','دهان الرطوبه','مطاط سائل','product sheet','products you use','product do you use','products do you use','material do you use','materials do you use','waterproofing product','waterproofing material','damp product','dampness product','منتجات العزل','مواد العزل','منتجات الرطوبه','نشره المنتج','المنتجات التي تستخدم','المواد التي تستخدم']],
 ['boug',['bougainv','bouganv','bogainv','bugainv','جهنميه','بوغنفيليا','بوغانفيليا','بوجنفيليا','مجنونه']],
 ['olive',['olive','olea','زيتون','زيتونه']],
 ['indoor',['indoor','bonsai','jade','crassula','portulacaria','ficus','ginseng','snake plant','zz plant','pothos','succulent','echeveria','peace lily','fern','calathea','dieffenbachia','house plant','houseplant','living wall','نباتات داخليه','نبات داخلي','نباتات منزليه','بونساي','اليشم','كراسولا','فيكس','جينسنغ','نبته الثعبان','بوتس','عصاريات','صبار','زنبق السلام','سرخس','كالاثيا','ديفنباخيا']],
 ['outdoor',['outdoor plant','outdoor tree','outside plant','نباتات خارجيه','اشجار خارجيه','نبات خارجي']],
 ['results',['before and after','before & after','before/after','result','compare','transformation','قبل وبعد','قبل و بعد','النتائج','نتائج','مقارنه']]];
function topic(n){for(var i=0;i<TOPICS.length;i++)if(has(n,TOPICS[i][1]))return TOPICS[i][0];return null}
function runTopic(k,q){
 if(k=='prod')return prodAns(q);
 if(k=='boug')return plantAns(BOUG,'Bougainvillea','Bougainvillea','الجهنمية','#boug-open',q);
 if(k=='olive')return plantAns(OLIVE,'Olive Tree','Olive tree','شجرة الزيتون','#olive-open',q);
 if(k=='indoor'){botMsg(T(INDOOR_EN,INDOOR_AR));acts([{t:T('Open Indoor Plants','افتح النباتات الداخلية'),fn:openIndoor,icon:'🪴'},waOrder('indoor plants','نباتات داخلية')]);return}
 if(k=='outdoor'){botMsg(T('Outdoor plants, with free delivery in Qatar:\n• Bougainvillea: 28 colourful varieties as climbers, trellises, standards and bonsai\n• Olive trees: 7 forms, from a young tree to an ancient sculpted specimen\nWe also design, plant and maintain gardens, with irrigation planned so water never reaches your walls or foundations.','نباتات خارجية مع توصيل مجاني داخل قطر:\n• الجهنمية: 28 صنفًا ملونًا كمتسلقات وتعريشات وأشجار وبونساي\n• أشجار الزيتون: 7 أشكال، من شجرة صغيرة إلى زيتونة معمّرة منحوتة\nكما نصمم الحدائق ونزرعها ونصونها، مع تخطيط الري بحيث لا يصل الماء إلى الجدران أو الأساسات.'));
  acts([{t:T('Bougainvillea page','صفحة الجهنمية'),fn:function(){openSel('#boug-open')},icon:'🌺'},{t:T('Olive Tree page','صفحة شجرة الزيتون'),fn:function(){openSel('#olive-open')},icon:'🫒'},waOrder('outdoor plants','نباتات خارجية')]);return}
 if(k=='results'){botMsg(T(RESULTS[0][0],RESULTS[0][1]));acts([{t:T('Show before & after','اعرض قبل وبعد'),fn:function(){go('#results')},icon:'✨'},{t:T('Joinery before & after','النجارة قبل وبعد'),fn:function(){jw(0)},icon:'🪵'},{t:T('Construction before & after','الإنشاءات قبل وبعد'),fn:function(){jw(1)},icon:'🏗'}]);return}
}

function intent(q){var n=nz(q);
 if(/^(hi|hello|hey|salam|good (morning|evening))\b/.test(n)||has(n,['مرحبا','السلام','اهلا','هلا','صباح الخير','مساء الخير']))if(n.length<25)return 'hello';
 {var tp=topic(n);if(tp)return {tp:tp,q:q}}
 if(has(n,['thank','thanks','شكرا','مشكور','يعطيك العافيه']))return 'thanks';
 if(has(n,['hour','open now','are you open','opening','closing','close today','working time','working day','work time','timing','schedule','what time','weekend','friday','saturday','thursday','دوام','ساعات','مفتوح','تفتح','تفتحون','تغلق','تغلقون','مغلق','مواعيد','اوقات','وقت العمل','ايام العمل','الجمعه','السبت','الخميس']))return 'hours';
 if(has(n,['develop','who designed','who built','who made','who created the site','who created this','web design','webmaster','programmer','مطور','طور الموقع','من طور','صمم الموقع','من صمم','تصميم الموقع','برمج','من برمج','انشا الموقع','صنع الموقع','تطوير الموقع']))return 'developer';
 if(has(n,['client','customer','worked with','who trust','عملاء','عملاو','عملائكم','عميل','زبائن','تعاملتم']))return 'clients';
 if(has(n,['brand','sika','fosroc','jotun','hempel','knauf','penetron','polybit','isonem','what materials','which materials','علامات','ماركات','ماركه','المواد','مواد']))return 'brands';
 if(has(n,['founder','founded by','who founded','who established','who owns','من اسس','من مؤسس','owner','who started','who created','ceo','manager','director','ltifi','mustapha','mostafa','linkedin','مؤسس','المؤسس','اسس الشركه','صاحب','مالك','المدير','لطيفي','مصطفى','لينكد']))return 'founder';
 if(has(n,['when was','established','founded','since when','how old','what year','founding','تاسست','تاسيس','متى تاسس','منذ متى','اي سنه','اي عام']))return 'founded';
 if(has(n,['qatari','tunisia','nationality','where is the company from','قطريه','تونس','جنسيه']))return 'about';
 if(has(n,['whatsapp','whats app','واتس','واتساب','وتساب']))return 'whatsapp';
 if(has(n,['email','e-mail','mail','بريد','ايميل','إيميل']))return 'email';
 if(has(n,['where are you','location','address','office','map','visit','موقع','عنوان','مكتب','وين','اين','مكانكم','خريطه']))return 'location';
 if(has(n,['price','cost','quote','estimate','how much','budget','offer','سعر','اسعار','تكلفه','عرض سعر','ميزانيه','معاينه','بكم','كم سعر','كم السعر','كم التكلفه','كم يكلف']))return 'quote';
 if(has(n,['phone','call','number','mobile','contact','reach','telephone','هاتف','اتصال','اتصل','رقم','جوال','موبايل','تواصل','تليفون']))return 'contact';
 for(var i=0;i<KW.length;i++)if(has(n,KW[i]))return i;
 if(has(n,['service','what do you do','what you do','خدمات','خدمه','ماذا تعمل','شو تشتغل','ايش تسوون']))return 'services';
 if(has(n,['product','shop','buy','order','pot','planter','منتج','متجر','شراء','طلب','اصيص','حوض']))return 'products';
 if(has(n,['project','portfolio','gallery','previous work','your work','مشاريع','مشروع','اعمالكم','معرض']))return 'projects';
 if(has(n,['about','who are you','company','preventive','renovation','من انتم','من نحن','عن الشركه','الشركه','وقائيه','تجديد']))return 'about';
 return q}

/* ---------- AI fallback (only where the page can ask Claude) ---------- */
var sampleP=null;
function getSample(){if(sampleP)return sampleP;sampleP=new Promise(function(res){try{if(!window.claude||!claude.use)return res(null);var t=setTimeout(function(){res(null)},4000);claude.use('sample').then(function(s){clearTimeout(t);res(s||null)},function(){clearTimeout(t);res(null)})}catch(e){res(null)}});return sampleP}
function kb(){return 'Company: Safe Walls Company for Trading, Contracting and Landscaping (Safe Walls Qatar, الجدران الآمنة قطر), Doha. A Qatari company established in the State of Qatar in 2023. Founder: Mustapha Ltifi (Tunisian), LinkedIn https://www.linkedin.com/in/mustapha-ltifi-a6390861. Provides construction, expansion, design and building services: preventive maintenance, structural maintenance, building renovation, landscape protection and insulation, finishing work such as painting and decorating.\nContacts: WhatsApp '+C.waTxt+'; Mobile '+C.mobTxt+'; Landline '+C.landTxt+'; Email '+C.em1+' and '+C.em2+'; Office: '+C.addr+'.\nServices:\n'+SV.map(function(s){return '- '+s.k+' ('+s.ar+'): '+(s.l||[]).concat(s.l2||[]).join(', ')+(s.d?'. '+s.d:'')}).join('\n')+'\nPage sections: About us, Services, Before/after results (crack repair, bathroom renovation, joinery, construction and expansion), Projects gallery (folders by service) and clients, Landscape, Our products (Indoor Plants page, Bougainvillea page, Olive Tree page; free delivery in Qatar, prices on request, order on WhatsApp), Brands, Contact form (opens WhatsApp).\nSHOP AND PLANTS:\n'+INDOOR_EN+'\n'+[BOUG,OLIVE].map(function(P){return Object.keys(P).map(function(k){return P[k][0]}).join('\n')}).join('\n')+'\nWATERPROOFING AND DAMPNESS PRODUCTS WE USE (each has an information sheet in its service card; tap it to open):\n'+PRODS.map(function(p){return '- ['+p.sv+' service] '+p.en.replace(/\n/g,' ')}).join('\n')+'\n'+RESULTS[0][0]+'\nPAGE TEXT (visible website content):\n'+pageText()+'\nPrices: free estimate after inspection; never quote prices. Working hours (Doha, Qatar time): Saturday to Wednesday 8:00 AM to 5:00 PM (break 12:00 PM to 1:00 PM); Thursday 8:00 AM to 1:00 PM; Friday closed.'}
function pageText(){var t='';blocks().forEach(function(b){t+=b.text+'\n'});return t.slice(0,40000)}
function webActs(q){if(!q)return;acts([{t:T('Search on Google','ابحث في Google'),href:'https://www.google.com/search?q='+encodeURIComponent(q),icon:'🔎'},{t:T('Ask Google AI Mode','اسأل وضع الذكاء الاصطناعي في Google'),href:'https://www.google.com/search?udm=50&q='+encodeURIComponent(q),cls:'cl',icon:'✨'}])}
function fallback(q){if(q){botMsg(T("I couldn't find that on our website. You can search the web for it, or ask our team directly:","لم أجد ذلك في موقعنا. يمكنك البحث عنه على الإنترنت، أو سؤال فريقنا مباشرة:"));webActs(q);contactActs();return}
 botMsg(T("I'm not sure about that one, but our team can help right away. Reach us here:","لست متأكدًا من الإجابة، لكن فريقنا يستطيع مساعدتك فورًا. تواصل معنا هنا:"));contactActs()}
var busy=false;
function ai(q){getSample().then(function(sample){if(!sample||busy){fallback(q);return}busy=true;var d=document.createElement('div');d.className='m b typing';d.innerHTML='<i></i><i></i><i></i>';ms.appendChild(d);scrollEnd();
 var sys='You are the friendly website assistant of Safe Walls Qatar. Answer ONLY from the facts below. Reply in '+(ar()?'Arabic':'English')+' (or the language of the question), in plain text without markdown, at most 70 words. If the answer is not in the facts, say so briefly and suggest WhatsApp or a call. Never invent prices or services.\n\nFACTS:\n'+kb();
 var msgs=history.slice(-6).filter(function(m,i,a){return !(i==0&&m.role=='assistant')});if(!msgs.length||msgs[msgs.length-1].role!='user')msgs.push({role:'user',content:q});msgs[0]={role:'user',content:sys+'\n\nVisitor: '+msgs[0].content};
 var out=null;sample(msgs,{modelTier:'quick',cache:false,onText:function(e){if(!out){d.classList.remove('typing');d.innerHTML='';out=d}d.textContent=e.text;scrollEnd()}}).then(function(r){busy=false;if(!out){d.classList.remove('typing');d.innerHTML=''}d.textContent=(r&&r.text)||d.textContent;history.push({role:'assistant',content:d.textContent});
   if(/whats|واتس|call|اتصل|phone|هاتف|email|بريد|contact|تواصل/i.test(d.textContent))contactActs()},function(err){busy=false;d.remove();fallback(q)})})}

box.querySelector('form').addEventListener('submit',function(e){e.preventDefault();var q=inp.value.trim();if(!q)return;inp.value='';say(q,true);var it=intent(q);answer(it)});

/* ---------- "Get a free estimate": robot shows the quotation sheet ---------- */
(function(){var h=document.querySelector('#contact h2');if(!h)return;h.classList.add('swq');h.setAttribute('tabindex','0');h.setAttribute('role','button');
 var on=false,ov=null,img=null,tm=null,anim=null,pre=new Image();
 function hand(){var r=bot.getBoundingClientRect();return[r.left+r.width*.73,r.top+r.height*.88]}
 function show(){if(on)return;on=true;if(open)toggle(false);if(bot.classList.contains('mini'))mini(false);tip.classList.remove('on');
  var W=document.documentElement.clientWidth||innerWidth,H=innerHeight,SW=Math.min(W*.9,H*.86*659/904)*.6,SH=SW*904/659,L0=(W-SW)/2,T0=(H-SH)/2;
  ov=document.createElement('div');ov.id='swsheet';ov.setAttribute('role','dialog');ov.setAttribute('aria-label',T('Quotation sheet','نموذج عرض السعر'));document.body.appendChild(ov);
  img=new Image();img.id='swsheetimg';img.alt=T('Competitive price quotation sheet','نموذج عرض سعر تنافسي');img.src=ar()?'img/quote-sheet-ar.webp':'img/quote-sheet.webp';img.style.cssText='width:'+SW+'px;height:'+SH+'px;left:'+L0+'px;top:'+T0+'px';document.body.appendChild(img);
  bot.classList.remove('give');void bot.offsetWidth;bot.classList.add('give');
  var p=hand(),dx=p[0]-(L0+SW/2),dy=p[1]-(T0+SH/2),s0=30/SW,
   inHand='translate('+dx+'px,'+dy+'px) scale('+s0+') rotate(-18deg)',lift='translate('+(dx+8)+'px,'+(dy-26)+'px) scale('+(s0*1.25)+') rotate(-8deg)';
  img._back=[inHand,lift];
  anim=img.animate([{transform:inHand,opacity:0},{transform:inHand,opacity:1,offset:.18},{transform:lift,opacity:1,offset:.38},{transform:'translate(0,0) scale(1.04) rotate(-2deg)',opacity:1,offset:.85},{transform:'translate(0,0) scale(1) rotate(-1deg)',opacity:1}],{duration:still?1:1500,easing:'cubic-bezier(.3,.7,.3,1)',fill:'forwards'});
  setTimeout(function(){if(ov)ov.classList.add('on')},still?0:450);
  ov.addEventListener('click',hide);
  y0=scrollY;tm=setTimeout(function(){y0=scrollY;addEventListener('scroll',onMove,{passive:true});addEventListener('wheel',hide,{passive:true});addEventListener('touchmove',hide,{passive:true})},still?50:900)}
 function onMove(){if(Math.abs(scrollY-y0)>6)hide()}
 var y0=0;
 function hide(){if(!on||!img)return;clearTimeout(tm);removeEventListener('scroll',onMove);removeEventListener('wheel',hide);removeEventListener('touchmove',hide);var i=img,o=ov;img=null;ov=null;
  var p=hand(),r=i.getBoundingClientRect(),SW=parseFloat(i.style.width),SH=parseFloat(i.style.height),dx=p[0]-(parseFloat(i.style.left)+SW/2),dy=p[1]-(parseFloat(i.style.top)+SH/2),s0=30/SW;
  bot.classList.remove('give');void bot.offsetWidth;bot.classList.add('give');
  o.classList.remove('on');
  i.animate([{transform:'translate(0,0) scale(1) rotate(-1deg)',opacity:1},{transform:'translate('+(dx+8)+'px,'+(dy-26)+'px) scale('+(s0*1.25)+') rotate(-8deg)',opacity:1,offset:.7},{transform:'translate('+dx+'px,'+dy+'px) scale('+s0+') rotate(-18deg)',opacity:1,offset:.88},{transform:'translate('+dx+'px,'+dy+'px) scale('+s0+') rotate(-18deg)',opacity:0}],{duration:still?1:1100,easing:'cubic-bezier(.5,0,.4,1)',fill:'forwards'}).onfinish=function(){i.remove();o.remove();on=false;setTimeout(function(){bot.classList.remove('give')},400)}}
 h.addEventListener('click',function(){pre.src=ar()?'img/quote-sheet-ar.webp':'img/quote-sheet.webp';show()});
 h.addEventListener('keydown',function(e){if(e.key=='Enter'||e.key==' '){e.preventDefault();show()}});
 addEventListener('keydown',function(e){if(e.key=='Escape'&&on)hide()});
 if('IntersectionObserver' in window)new IntersectionObserver(function(es){if(es[0].isIntersecting)pre.src=ar()?'img/quote-sheet-ar.webp':'img/quote-sheet.webp'},{rootMargin:'400px'}).observe(h);
})();

/* ---------- Arabic coffee welcome after a long visit ---------- */
(function(){if(still)return;try{if(sessionStorage.getItem('swq-coffee'))return}catch(e){}
 var t=0,done=false,SRC='img/robot-coffee.webp?v=3';
 var iv=setInterval(function(){if(document.hidden||done)return;t++;if(t==28&&window.fetch){fetch(SRC).catch(function(){});if(ar())fetch('audio/coffee-ar.mp3').catch(function(){})}
  if(t>=40&&t%5==0){if(open||bot.classList.contains('mini')||document.getElementById('swsheet'))return;go()}},1000);
 function go(){done=true;clearInterval(iv);tip.classList.remove('on');try{sessionStorage.setItem('swq-coffee','1')}catch(e){}
  var im=new Image();im.id='swcoffee';im.alt=T('The assistant robot pouring Arabic coffee for you','الروبوت المساعد يصب لك القهوة العربية');
  var au=null;if(ar()){au=new Audio('audio/coffee-ar.mp3');au.preload='auto';au.volume=.55}
  im.onload=function(){document.body.appendChild(im);if(POS){var cl=Math.max(2,Math.min(POS[0],(document.documentElement.clientWidth||innerWidth)-im.offsetWidth-2));im.style.left=cl+'px'}if(au){setTimeout(function(){if(!im.parentNode||!ar())return;try{document.querySelectorAll('audio,video').forEach(function(m){if(m!==au&&!m.paused&&!m.muted)m.pause()})}catch(e){}var p=au.play();if(p&&p.catch)p.catch(function(){})},3200)}void im.offsetWidth;setTimeout(function(){im.classList.add('on');bot.classList.add('coffee')},30);
   setTimeout(function(){tip.textContent=T('☕ Arabic coffee for you! Can I help you with anything?','☕ تفضل قهوتك العربية! هل أستطيع مساعدتك في شيء؟');tip.classList.add('cf','on')},9600);
   setTimeout(end,17500)};
  im.onerror=function(){};im.src=SRC;
  im.addEventListener('click',function(){end();toggle(true)});
  function end(){if(!im.parentNode)return;if(au){try{au.pause()}catch(e){}}tip.classList.remove('on');im.classList.remove('on');bot.classList.remove('coffee');setTimeout(function(){im.remove();tip.classList.remove('cf');lbl()},600)}
 }
})();
})();
