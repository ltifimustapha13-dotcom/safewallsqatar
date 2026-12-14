/* Safe Walls Qatar: language entry page. A 3D switch with the logo as its knob; slide it to EN or AR (click sound), and after a short pause the site opens in that language. Once per visit. */
(function(){
var H=document.documentElement;
function bye(){H.classList.remove('swi-on')}
if(!H.classList.contains('swi-on'))return;
window.__swi=1;
var q=(location.search.match(/[?&]lang=(en|ar)/)||[])[1];if(q){bye();return}
var WAIT=2200;
var gc=document.createElement('style');gc.textContent=[
'#swg{position:fixed;inset:0;z-index:2147483002;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;background:#e6e6e6;color:#7b7b7b;font-family:"Titillium Web",Cairo,system-ui,sans-serif;transition:opacity .5s ease;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}',
'#swg.out{opacity:0;pointer-events:none}',
'#swg .pill{--h:max(60px,min(26vw,15vh,132px));--k:calc(var(--h) - 10px);--w:calc(var(--k) * 2.55 + 10px);position:relative;width:var(--w);height:var(--h);border-radius:999px;cursor:grab;touch-action:none;outline:none;',
' background:#e6e6e6;box-shadow:inset 7px 7px 14px #bdbdbd,inset -7px -7px 14px #ffffff,0 0 0 1px rgba(0,0,0,.03)}',
'#swg .pill:active{cursor:grabbing}',
'#swg .pill:focus-visible{box-shadow:inset 7px 7px 14px #bdbdbd,inset -7px -7px 14px #fff,0 0 0 3px #4CAF0088}',
'#swg .well{position:absolute;inset:0;border-radius:999px;box-shadow:inset 2px 2px 3px rgba(0,0,0,.08),inset -1px -1px 2px rgba(255,255,255,.8)}',
'#swg .lbl{position:absolute;top:0;bottom:0;width:calc((var(--w) - var(--k)) / 2 - 5px);display:grid;place-items:center;font:600 calc(var(--h)*.27)/1 "Titillium Web",system-ui,sans-serif;letter-spacing:.08em;color:#9c9c9c;text-shadow:none;transition:opacity .3s,color .3s,text-shadow .3s,left .35s cubic-bezier(.3,1.2,.5,1),right .35s cubic-bezier(.3,1.2,.5,1);pointer-events:none}',
'#swg .lbl.lit{color:#5cc400;text-shadow:none;animation:swgLit .7s ease-out}',
'@keyframes swgLit{0%{opacity:0}100%{opacity:1}}',
'#swg .l-ar{left:5px}#swg .l-en{right:5px}',
'#swg .l-ar::before{content:"AR"}#swg .l-en::before{content:"EN"}',
'#swg .knob{position:absolute;top:5px;left:5px;width:var(--k);height:var(--k);border-radius:50%;will-change:transform;',
' background:radial-gradient(circle at 35% 28%,#fff,#efefef 60%,#d6d6d6);box-shadow:5px 6px 12px rgba(0,0,0,.22),-3px -3px 8px rgba(255,255,255,.9),inset 0 0 0 2px #fff,inset 0 -3px 6px rgba(0,0,0,.1)}',
'#swg .knob.anim{transition:transform .32s cubic-bezier(.3,1.4,.5,1)}',
'#swg .knob i{position:absolute;inset:6%;border-radius:50%;background:url(img/logo-round-en.png) center/cover no-repeat;pointer-events:none}',
'#swg .knob::after{content:"";position:absolute;inset:0;border-radius:50%;background:linear-gradient(160deg,rgba(255,255,255,.55),transparent 40%);pointer-events:none}',
'#swg .hint{font-size:clamp(14px,1.3vw,17px);letter-spacing:.02em;text-align:center;line-height:1.5;min-height:3em}',
'#swg .hint b{display:block;font-family:Cairo,Tahoma,sans-serif;font-weight:600}',
'#swg .bar{width:clamp(120px,12vw,170px);height:4px;border-radius:4px;background:#e6e6e6;box-shadow:inset 1px 1px 2px #bdbdbd,inset -1px -1px 2px #fff;overflow:hidden;opacity:0;transition:opacity .2s}',
'#swg .bar i{display:block;height:100%;width:100%;background:#4CAF00;transform:scaleX(0);transform-origin:left center}',
'#swg.wait .bar{opacity:1}#swg.wait .bar i{transition:transform '+WAIT+'ms linear;transform:scaleX(1)}',
'@media (prefers-reduced-motion:reduce){#swg .knob.anim{transition:none}}'].join('\n');document.head.appendChild(gc);
var g=document.createElement('div');g.id='swg';g.setAttribute('role','dialog');g.setAttribute('aria-label','Choose your language / اختر اللغة');
g.innerHTML='<div class="pill" role="slider" tabindex="0" aria-label="Language / اللغة" aria-valuetext="Choose"><div class="well"></div><span class="lbl l-ar"></span><span class="lbl l-en"></span><div class="knob"><i></i></div></div><div class="hint"></div><div class="bar"><i></i></div>';
document.body.appendChild(g);
var pill=g.querySelector('.pill'),knob=g.querySelector('.knob'),hint=g.querySelector('.hint'),lang=null,done=false,travel=0,timer=0;
/* AR on the left, EN on the right: the knob sits on the side of the language it selects; it starts in the middle */
function measure(){travel=pill.clientWidth-knob.offsetWidth-10}
function xOf(l){return l=='ar'?0:l=='en'?travel:travel/2}
function pos(x){knob.style.transform='translate3d('+x+'px,0,0)'}
function hintFor(l){if(!l)return'Slide to EN or AR<b dir="rtl">اسحب إلى EN أو AR</b>';return l=='en'?'Opening in English…<b style="font-family:inherit;font-weight:400">Slide back to change</b>':'<span dir="rtl" style="display:block;font-family:Cairo,Tahoma,sans-serif">جارٍ الفتح بالعربية…</span><b dir="rtl" style="font-weight:400">اسحب للتغيير</b>'}
function show(l,anim){knob.classList.toggle('anim',!!anim);pos(xOf(l));
 var A=g.querySelector('.l-ar'),E=g.querySelector('.l-en'),fw='calc(var(--w) - var(--k) - 10px)';
 /* the chosen language lights up in the space the knob left; the other one fades out */
 A.style.opacity=l=='en'?0:1;E.style.opacity=l=='ar'?0:1;
 A.style.left=l=='ar'?'calc(var(--k) + 10px)':'5px';E.style.right=l=='en'?'calc(var(--k) + 10px)':'5px';
 A.style.width=E.style.width=l?fw:'';
 if(l=='ar'){A.classList.remove('lit');void A.offsetWidth;A.classList.add('lit')}else A.classList.remove('lit');
 if(l=='en'){E.classList.remove('lit');void E.offsetWidth;E.classList.add('lit')}else E.classList.remove('lit');
 hint.innerHTML=hintFor(l);pill.setAttribute('aria-valuetext',l=='ar'?'Arabic':l=='en'?'English':'Choose')}
measure();show(null,false);addEventListener('resize',function(){if(!done){measure();show(lang,false)}});
/* click sound, synthesized (no file): a short bright tick plus a soft low thump */
var ac=null;function click(){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state=='suspended')ac.resume();var t=ac.currentTime,
 n=ac.createBuffer(1,Math.floor(ac.sampleRate*.03),ac.sampleRate),dd=n.getChannelData(0);for(var i=0;i<dd.length;i++)dd[i]=(Math.random()*2-1)*Math.pow(1-i/dd.length,6);
 var src=ac.createBufferSource();src.buffer=n;var bp=ac.createBiquadFilter();bp.type='bandpass';bp.frequency.value=3200;bp.Q.value=1.2;var gn=ac.createGain();gn.gain.value=.9;src.connect(bp).connect(gn).connect(ac.destination);src.start(t);
 var o=ac.createOscillator(),og=ac.createGain();o.frequency.setValueAtTime(190,t);o.frequency.exponentialRampToValueAtTime(70,t+.07);og.gain.setValueAtTime(.35,t);og.gain.exponentialRampToValueAtTime(.001,t+.09);o.connect(og).connect(ac.destination);o.start(t);o.stop(t+.1)}catch(e){}
 try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}}
function enter(){if(done||!lang)return;done=true;
 var b=document.querySelector('#langsw button[data-l="'+lang+'"]');if(b&&b.getAttribute('aria-pressed')!='true')b.click();else try{localStorage.setItem('swq-lang',lang)}catch(e){}
 try{sessionStorage.setItem('swq-intro','1')}catch(e){}
 g.classList.add('out');bye();setTimeout(function(){g.remove();gc.remove()},550)}
function arm(){clearTimeout(timer);g.classList.remove('wait');void g.offsetWidth;g.classList.add('wait');timer=setTimeout(enter,WAIT)}
function choose(l){if(done)return;var ch=l!=lang;lang=l;show(l,true);if(ch)click();arm()}
/* dragging (mouse and touch); a tap goes to the side that was tapped */
var drag=null;
pill.addEventListener('pointerdown',function(e){if(done)return;measure();clearTimeout(timer);g.classList.remove('wait');drag={x:e.clientX,start:xOf(lang),moved:false,id:e.pointerId};knob.classList.remove('anim');try{pill.setPointerCapture(e.pointerId)}catch(_){}});
pill.addEventListener('pointermove',function(e){if(!drag||e.pointerId!=drag.id)return;var dx=e.clientX-drag.x;if(Math.abs(dx)>4)drag.moved=true;if(drag.moved)pos(Math.max(0,Math.min(travel,drag.start+dx)))});
pill.addEventListener('pointerup',function(e){if(!drag||e.pointerId!=drag.id)return;var d0=drag;drag=null;var x;
 if(!d0.moved){var r=pill.getBoundingClientRect(),kx=r.left+5+d0.start+knob.offsetWidth/2;
  if(Math.abs(e.clientX-kx)<knob.offsetWidth/2&&lang){choose(lang=='ar'?'en':'ar');return}/* tapping the knob flips it */
  choose(e.clientX<r.left+r.width/2?'ar':'en');return}
 x=Math.max(0,Math.min(travel,d0.start+e.clientX-d0.x));
 if(Math.abs(x-travel/2)<travel*.12&&!lang){show(null,true);return}/* let go near the middle: no choice yet */
 choose(x<travel/2?'ar':'en')});
pill.addEventListener('pointercancel',function(){if(drag){drag=null;show(lang,true);if(lang)arm()}});
pill.addEventListener('keydown',function(e){if(e.key=='ArrowLeft')choose('ar');else if(e.key=='ArrowRight')choose('en');else if((e.key=='Enter'||e.key==' ')&&lang){e.preventDefault();clearTimeout(timer);enter()}});
})();
