/* Safe Walls Qatar – wind of leaves and rose petals when the plant products come into view */
(function(){
if(matchMedia('(prefers-reduced-motion: reduce)').matches||!document.body.animate)return;

var NS='http://www.w3.org/2000/svg',busy=false,last=0;
var LEAF=['#2f7d1e','#3f9a2b','#5bb33a','#7cc24a','#2a6b1a','#8fbf4a'],PET=[['#ffd1dc','#ff7a9c','#c2185b'],['#ffe0e6','#ff8fab','#d81b60'],['#ffc2c7','#f0506e','#a3112e'],['#fff0f3','#ffb3c6','#e05780']];
var defs='<defs>';
LEAF.forEach(function(c,i){defs+='<linearGradient id="wl'+i+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+c+'" stop-opacity=".95"/><stop offset="1" stop-color="#1d4d12"/></linearGradient>'});
PET.forEach(function(c,i){defs+='<radialGradient id="wp'+i+'" cx=".5" cy=".25" r=".85"><stop offset="0" stop-color="'+c[0]+'"/><stop offset=".55" stop-color="'+c[1]+'"/><stop offset="1" stop-color="'+c[2]+'"/></radialGradient>'});
defs+='</defs>';
var css=document.createElement('style');css.textContent='#windfx{position:fixed;inset:0;z-index:9980;pointer-events:none;overflow:hidden;perspective:700px}#windfx .wf{position:absolute;left:0;top:0;will-change:transform}#windfx .wp{position:absolute;left:0;top:0;pointer-events:auto;touch-action:none;cursor:grab;will-change:transform,opacity}#windfx .wi{display:block;will-change:transform}.prod .ph{cursor:pointer}#windfx svg{display:block;overflow:visible;filter:drop-shadow(0 6px 6px rgba(0,0,0,.22))}';
document.head.appendChild(css);
var WORDS='Vitality Nourishing Healing Immunity Energy Freshness Detox Longevity Wellness Nature Photosynthesis Biodiversity Ecosystem Pure Organic Sustainable Botanical Foliage Soil Sunshine Growth Blooming Flourishing Thriving Sprouting Harvest Abundance Fertile Blossoming Rooted Growing Mood Mindfulness Serenity Peaceful Tranquil Harmony Joyful Refreshing Sanctuary Inspiring Calm Mindful Sensory Beauty Vibrant Lush Fragrant Colorful Radiant Breeze Dew Idyllic'.split(' ');
function deck(){var a=WORDS.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function txt(w,leaf){var n=w.length,fs=leaf?Math.min(17,150/n):Math.min(17,128/n),max=leaf?88:70,est=n*fs*.66;
 return '<text x="0" y="0" '+(leaf?'transform="rotate(-90)" ':'transform="translate(0,4)" ')+'text-anchor="middle" dominant-baseline="central" font-family="system-ui,-apple-system,Segoe UI,Roboto,sans-serif" font-weight="700" font-size="'+fs.toFixed(1)+'" fill="#fff" stroke="rgba(0,0,0,.28)" stroke-width="'+(fs*.12).toFixed(2)+'" paint-order="stroke" letter-spacing=".3"'+(est>max?' textLength="'+max+'" lengthAdjust="spacingAndGlyphs"':'')+'>'+w+'</text>'}
function R(a,b){return a+Math.random()*(b-a)}
function shape(i,wd,kd){var s=document.createElementNS(NS,'svg'),leaf=kd===undefined?i%5<3:kd,sz=leaf?R(26,42):R(24,38);s.setAttribute('viewBox','-50 -55 100 110');s.setAttribute('width',sz);s.setAttribute('height',sz*1.1);
 if(leaf){var g=Math.floor(R(0,LEAF.length));s.innerHTML=defs+'<path d="M0,-52 C30,-32 32,18 0,52 C-32,18 -30,-32 0,-52Z" fill="url(#wl'+g+')"/><path d="M0,-46 Q3,0 0,50" stroke="#d9f2c4" stroke-opacity=".55" stroke-width="2.4" fill="none"/><path d="M0,-18 L14,-28 M0,0 L17,-10 M0,18 L15,8 M0,-18 L-14,-28 M0,0 L-17,-10 M0,18 L-15,8" stroke="#d9f2c4" stroke-opacity=".3" stroke-width="1.4" fill="none"/>'+txt(wd,1)}
 else{var p=Math.floor(R(0,PET.length));s.innerHTML=defs+'<path d="M0,-44 C34,-46 46,6 6,44 C2,48 -2,48 -6,44 C-46,6 -34,-46 0,-44Z" fill="url(#wp'+p+')"/><path d="M-14,-30 Q0,-38 14,-30" stroke="#fff" stroke-opacity=".35" stroke-width="3" fill="none"/>'+txt(wd,0)}
 return s}
function blow(o){if(busy)return;busy=true;last=Date.now();
 var W=innerWidth,H=innerHeight,lay=document.createElement('div');lay.id='windfx';document.body.appendChild(lay);
 /* settle into a palm frond: a curved stem (rachis), leaflets fanning on both sides, petals along the stem */
 var port=H>W*1.1,P=port?[[W*.6,H*.88],[W*.6,H*.6],[W*.94,H*.44]]:[[W*.66,H*.93],[W*.72,H*.55],[W*.95,H*.42]];
 function pt(t){var u=1-t;return [u*u*P[0][0]+2*u*t*P[1][0]+t*t*P[2][0],u*u*P[0][1]+2*u*t*P[1][1]+t*t*P[2][1]]}
 function tg(t){return Math.atan2(2*(1-t)*(P[1][1]-P[0][1])+2*t*(P[2][1]-P[1][1]),2*(1-t)*(P[1][0]-P[0][0])+2*t*(P[2][0]-P[1][0]))}
 var stem=document.createElementNS(NS,'svg');stem.setAttribute('width',W);stem.setAttribute('height',H);stem.style.cssText='position:absolute;left:0;top:0;filter:none;overflow:visible';
 stem.innerHTML='<path d="M'+P[0]+' Q'+P[1]+' '+P[2]+'" fill="none" stroke="#3d6b1f" stroke-width="'+(port?3.5:4)+'" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>';lay.appendChild(stem);
 var sp=stem.firstChild,DUR=12500;
 sp.style.strokeDashoffset='0';sp.style.opacity='0';var AN=[];
 var K=port?6:7,PE=port?3:4,Lmax=port?Math.min(W*.22,H*.11):Math.min(W*.09,H*.14),slots=[];
 for(var k=0;k<K;k++){var t=.1+.86*k/(K-1);for(var sd=-1;sd<=1;sd+=2)slots.push({t:t+(sd>0?.025:0),sd:sd,leaf:true})}
 for(k=0;k<PE;k++)slots.push({t:.12+.8*(k+.5)/PE,sd:0,leaf:false});
 slots.forEach(function(q){q.L=q.leaf?Lmax*(.5+.5*Math.sin(Math.PI*Math.min(1,q.t*1.15))):0});
 var N=slots.length,left=N,dk=deck().slice(0,N).sort(function(a,b){return b.length-a.length}),dir=Math.random()<.5?1:-1;
 /* longest words go on the biggest leaflets, shortest on the petals */
 slots.map(function(q,ix){return ix}).sort(function(a,b){return slots[b].L-slots[a].L}).forEach(function(ix,r){slots[ix].w=dk[r]});
 /* show the stem only while every piece sits in the frond: after the last one arrives, until the first one leaves */
 var F={on:false,moved:false,x:0,y:0,t0:0,raf:0};
 (function tick(){if(!stem.isConnected)return;var on=AN.length===N&&!F.on&&!F.moved&&!F.rec;for(var q=0;on&&q<AN.length;q++){var c=AN[q].a.effect.getComputedTiming().progress;if(c==null||c<.32||c>=.8)on=false}sp.style.opacity=on?'.9':'0';requestAnimationFrame(tick)})();
 /* finger / mouse follow: press on a leaf or petal and the whole gust swirls around the pointer */
 function base(){AN.forEach(function(p){if(!p.live)return;var r=p.w.getBoundingClientRect();p.bx=r.left+r.width/2-p.ox;p.by=r.top+r.height/2-p.oy})}
 function step(){var t=(performance.now()-F.t0)/1000,any=false;
  AN.forEach(function(p,j){if(!p.live)return;var dx=0,dy=0;
   if(F.on){var rad=34+(j%7)*20+Math.floor(j/7)*9,sp=(j%2?1:-1)*(.9+(j%5)*.15),an=j*2.399+t*sp;dx=F.x+Math.cos(an)*rad-p.bx;dy=F.y+Math.sin(an)*rad*.8-p.by}
   var e=F.on?.09:.06;p.ox+=(dx-p.ox)*e;p.oy+=(dy-p.oy)*e;if(Math.abs(p.ox)+Math.abs(p.oy)>1.5)any=true;else if(!F.on){p.ox=0;p.oy=0}
   p.f.style.transform=p.ox||p.oy?'translate3d('+p.ox.toFixed(1)+'px,'+p.oy.toFixed(1)+'px,0)':''});
  F.moved=any;
  if(F.on||any)F.raf=requestAnimationFrame(step);else{F.raf=0;AN.forEach(function(p){if(p.live)p.a.play()})}}
 function mv(e){F.x=e.clientX;F.y=e.clientY;e.preventDefault()}
 function up(){if(!F.on)return;F.on=false;removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up)}
 /* double tap / double click on any piece: everything flies back to where it came from */
 var SRC=o||[W/2,H+40],lastTap=0;
 function recall(){if(F.rec)return;F.rec=true;F.on=false;if(F.raf){cancelAnimationFrame(F.raf);F.raf=0}removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);sp.style.opacity='0';
  var n=0;AN.forEach(function(p,j){if(!p.live)return;n++;var m=getComputedStyle(p.w).transform;if(!m||m=='none')m='translate(0,0)';p.a.pause();
   var from='translate('+p.ox.toFixed(1)+'px,'+p.oy.toFixed(1)+'px) '+m;p.f.style.transform='';var sz=p.w.offsetWidth||30;
   var ra=p.w.animate([{transform:from,opacity:1},{transform:'translate('+(SRC[0]-sz/2).toFixed(1)+'px,'+(SRC[1]-sz*.55).toFixed(1)+'px) rotate('+R(-200,200).toFixed(0)+'deg) scale(.15)',opacity:0}],{duration:R(650,950),delay:j*18,easing:'cubic-bezier(.5,0,.2,1)',fill:'forwards'});
   ra.onfinish=function(){p.live=false;p.f.remove();if(--n==0){lay.remove();busy=false}}});
  if(!n){lay.remove();busy=false}}
 lay.addEventListener('dblclick',function(e){if(e.target.closest('.wp'))recall()});
 lay.addEventListener('pointerdown',function(e){if(!e.target.closest('.wp'))return;e.preventDefault();if(F.rec)return;
  var now=Date.now();if(now-lastTap<330){lastTap=0;recall();return}lastTap=now;
  if(!F.raf){AN.forEach(function(p){if(p.live)p.a.pause()});base();F.t0=performance.now()}
  F.on=true;F.moved=true;F.x=e.clientX;F.y=e.clientY;
  addEventListener('pointermove',mv,{passive:false});addEventListener('pointerup',up);addEventListener('pointercancel',up);
  if(!F.raf)F.raf=requestAnimationFrame(step)});

 for(var i=0;i<N;i++)(function(i){
  var sl=slots[i],sv=shape(i,sl.w,sl.leaf),leaf=sl.leaf,sz=+sv.getAttribute('width');
  var w=document.createElement('div');w.className='wp';var inner=document.createElement('div');inner.className='wi';inner.appendChild(sv);w.appendChild(inner);var f=document.createElement('div');f.className='wf';f.appendChild(w);lay.appendChild(f);
  var side=Math.random(),sx,sy;
  if(side<.6){sx=dir>0?R(-160,-60):W+R(60,160);sy=R(-.1,1.1)*H}else if(side<.8){sx=R(0,W);sy=H+R(60,140)}else{sx=R(0,W);sy=R(-140,-60)}
  if(o){sx=o[0]+R(-20,20);sy=o[1]+R(-14,14)}
  var p=pt(sl.t),th=tg(sl.t),cx,cy,big,ang;
  if(leaf){var L=sl.L,phi=th+sl.sd*0.75,gap=3;
   cx=p[0]+Math.cos(phi)*(L/2+gap);cy=p[1]+Math.sin(phi)*(L/2+gap);big=L/(sz*1.05);
   ang=phi*180/Math.PI;if(ang>90)ang-=180;if(ang<=-90)ang+=180;ang+=90}
  else{cx=p[0];cy=p[1];big=(port?44:46)/sz;ang=R(-6,6)}
  var nx=cx-sz/2,ny=cy-sz*.55,base=ang;
  var mx=sx+(nx-sx)*.55+R(-.1,.1)*W,my=sy+(ny-sy)*.55+R(-.1,.1)*H;
  var ex=dir>0?W+R(160,360):R(-360,-160),ey=ny+R(-.25,.25)*H;
  var r0=base+R(-140,140),r1=base+R(-35,35),r3=base+R(-70,70);
  var T=function(x,y,s,r){return 'translate3d('+x.toFixed(1)+'px,'+y.toFixed(1)+'px,0) rotate('+r.toFixed(1)+'deg) scale('+s.toFixed(2)+')'};
  var kf=[{transform:T(sx,sy,.4,r0),opacity:0},{transform:T(mx,my,big*.6,r1),opacity:1,offset:.14},
   {transform:T(nx,ny,big,base),opacity:1,offset:.32,easing:'ease-in-out'},
   {transform:T(nx+R(-3,3),ny+R(-3,3),big,base+R(-2,2)),opacity:1,offset:.56,easing:'ease-in-out'},
   {transform:T(nx,ny,big,base),opacity:1,offset:.8,easing:'cubic-bezier(.5,0,.8,.6)'},
   {transform:T(ex,ey,big*.85,r3),opacity:.85,offset:.98},{transform:T(ex,ey,big*.85,r3),opacity:0}];
  var delay=leaf?sl.t*900+R(0,250):R(300,900),dur=DUR-delay;
  var a=w.animate(kf,{duration:dur,delay:delay,easing:'cubic-bezier(.3,.1,.4,1)',fill:'both'});AN.push({a:a,f:f,w:w,ox:0,oy:0,k:i,live:true});
  /* gentle sway, so the words stay readable */
  var fl=inner.animate([{transform:'rotate3d(1,'+R(-.3,.3).toFixed(2)+',0,-12deg)'},{transform:'rotate3d(1,'+R(-.3,.3).toFixed(2)+',0,12deg)'}],{duration:R(2000,3000),iterations:Infinity,direction:'alternate',easing:'ease-in-out'});
  a.onfinish=function(){fl.cancel();f.remove();AN[i].live=false;if(--left==0){lay.remove();busy=false}};
 })(i)}
document.addEventListener('click',function(e){var ph=e.target.closest&&e.target.closest('.prod .ph');if(ph){var q=ph.getBoundingClientRect();blow([q.left+q.width/2,q.top+q.height*.4]);return}
 var a=e.target.closest&&e.target.closest('.prod .t a');if(!a)return;
 var href=a.href,r=a.getBoundingClientRect();e.preventDefault();blow([r.left+r.width/2,r.top+r.height/2]);
 setTimeout(function(){var w=null;try{w=window.open(href,'_blank');if(w)w.opener=null}catch(x){}if(!w)location.href=href},900)});
window.swqWind=blow;
})();
