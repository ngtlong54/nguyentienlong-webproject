/* tách từ index.html, dòng 6523 */
(function(){
if(window.__LEVI2)return;
var $=function(id){return document.getElementById(id)};
var wrap=$('wrap'),ui=$('cvUI'),cv=$('cvCv'),adm=$('cvAdm');
if(!wrap||!ui||!cv||!adm)return;
window.__LEVI2=1;
var DB='https://sky-nohope-default-rtdb.asia-southeast1.firebasedatabase.app',KEY='skynohope_levi',AVS=60,MAXSND=300*1024;
var DEF='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#2a3340"/><path d="M6 100c2-20 18-30 44-30s42 10 44 30z" fill="#c0392b"/><rect x="42" y="62" width="16" height="12" fill="#d9ab86"/><ellipse cx="50" cy="42" rx="26" ry="30" fill="#e8bf9a"/><path d="M24 38c-1-22 12-30 26-30s27 8 26 30c-4-11-12-15-26-15s-22 4-26 15z" fill="#3b2a20"/><path d="M29 54c4 18 12 25 21 25s17-7 21-25c-6 9-12 11-21 11s-15-2-21-11z" fill="#3b2a20"/><circle cx="38" cy="40" r="8.5" fill="#fff" fill-opacity=".85" stroke="#222" stroke-width="2"/><circle cx="62" cy="40" r="8.5" fill="#fff" fill-opacity=".85" stroke="#222" stroke-width="2"/><path d="M46.5 40h7" stroke="#222" stroke-width="2"/><circle cx="38" cy="40" r="2.8" fill="#222"/><circle cx="62" cy="40" r="2.8" fill="#222"/><path d="M42 60q8 5 16 0" stroke="#8a3b2a" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>');
var C={on:false,snd:true,auto:false,ey:40,es:24,img:'',v:0,pub:0,sd:'',sv:0,spub:0,sn:'',ts:0,dl:170,dc:340,am:260,vol:100,rn:1,keep:0,ds:380,pre:100,so:-100,vd:0};
try{var o=JSON.parse(localStorage.getItem(KEY)||'{}');for(var k in C)if(k in o)C[k]=o[k]}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(C))}catch(e){}}
function isAdm(){try{return !!(window.__isAdm&&window.__isAdm())}catch(e){return false}}
function uid(){var u='';try{u=localStorage.getItem('skyhop_uid')||''}catch(e){}if(!u){u='p'+Date.now().toString(36)+Math.random().toString(36).slice(2,8);try{localStorage.setItem('skyhop_uid',u)}catch(e){}}return u}
var st=document.createElement('style');st.id='leviCss';
st.textContent='#leviAv{position:absolute;z-index:75;width:'+AVS+'px;height:'+AVS+'px;border-radius:14px;overflow:hidden;display:none;border:2px solid #fff;background:#222;box-shadow:0 4px 14px rgba(0,0,0,.5);pointer-events:none}'+
'html.lv-av #cvUI .pbar.me.adm{min-height:66px;padding-left:72px}html.lv-av #cvUI .pbar.me.adm img{visibility:hidden}'+
'#leviAv.on{display:block}#leviAv.adm{pointer-events:auto;cursor:pointer;border-color:#7cf;box-shadow:0 0 12px #6af,0 4px 14px rgba(0,0,0,.5)}'+
'#leviAv img{width:100%;height:100%;object-fit:cover;display:block;-webkit-user-drag:none}'+
'#leviAv.pop{animation:lvpop .35s ease-out}@keyframes lvpop{0%{transform:scale(.3);opacity:0}100%{transform:scale(1);opacity:1}}'+
'#leviFx,#leviSx{position:absolute;left:0;top:0;pointer-events:none;display:none}#leviFx{z-index:80}#leviSx{z-index:79}'+
'#lvBox{margin-top:10px;padding-top:8px;border-top:1px dashed var(--line)}'+
'#lvBox input[type=range]{width:130px;touch-action:none}#lvBox .lvrow{display:flex;gap:10px;align-items:center;margin:6px 0;flex-wrap:wrap}'+
'#lvBox .lvpv{position:relative;width:84px;height:84px;border-radius:12px;overflow:hidden;flex:none;background:#222}'+
'#lvBox .lvpv img{width:100%;height:100%;object-fit:cover;display:block}'+
'#lvBox .lvpv i{position:absolute;width:9px;height:9px;margin:-4.5px 0 0 -4.5px;border-radius:50%;background:#f33;box-shadow:0 0 6px #f00}'+
'#lvBox button{padding:7px 10px;border-radius:9px;border:1px solid var(--line);background:var(--panel);color:var(--ink);font-weight:700;font-size:13px;cursor:pointer;margin:2px 4px 2px 0}'+
'#lvBox button.go{background:#2563eb;color:#fff;border-color:#2563eb}';
document.head.appendChild(st);
var avEl=document.createElement('div');avEl.id='leviAv';avEl.innerHTML='<img alt="">';var avImg=avEl.firstChild;
var fx=document.createElement('canvas');fx.id='leviFx';
var sx=document.createElement('canvas');sx.id='leviSx';
wrap.appendChild(avEl);wrap.appendChild(sx);wrap.appendChild(fx);
avEl.addEventListener('click',function(e){e.stopPropagation();if(avEl.classList.contains('adm'))strike()});
var actx=null,sndCache={},lastSnd=0;
function ac(){if(!actx){try{actx=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}
if(actx&&actx.state==='suspended'){try{actx.resume().catch(function(){})}catch(e){}}return actx}
function noise(a,dur){var n=Math.floor(a.sampleRate*dur),b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(var i=0;i<n;i++)d[i]=Math.random()*2-1;return b}
function zap(){var a=ac();if(!a||!C.snd)return;try{var t=a.currentTime,o=a.createOscillator(),g=a.createGain();
o.type='sawtooth';o.frequency.setValueAtTime(1500,t);o.frequency.exponentialRampToValueAtTime(160,t+.75);
g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.1,t+.05);g.gain.exponentialRampToValueAtTime(.0001,t+.8);
o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+.85)}catch(e){}}
function thunder(){var a=ac();if(!a||!C.snd)return;try{var t=a.currentTime,cp=a.createDynamicsCompressor(),mg=a.createGain();mg.gain.value=Math.max(0,kv('vol',100)/100);cp.connect(mg);mg.connect(a.destination);
var s1=a.createBufferSource();s1.buffer=noise(a,.5);var hp=a.createBiquadFilter();hp.type='highpass';hp.frequency.value=1200;var g1=a.createGain();
g1.gain.setValueAtTime(1,t);g1.gain.exponentialRampToValueAtTime(.001,t+.35);s1.connect(hp);hp.connect(g1);g1.connect(cp);s1.start(t);
var s2=a.createBufferSource();s2.buffer=noise(a,3);var lp=a.createBiquadFilter();lp.type='lowpass';
lp.frequency.setValueAtTime(900,t);lp.frequency.exponentialRampToValueAtTime(90,t+2.2);var g2=a.createGain();
g2.gain.setValueAtTime(.0001,t);g2.gain.exponentialRampToValueAtTime(1.8,t+.03);g2.gain.exponentialRampToValueAtTime(.001,t+2.8);
s2.connect(lp);lp.connect(g2);g2.connect(cp);s2.start(t);
var o=a.createOscillator(),g3=a.createGain();o.type='sine';o.frequency.setValueAtTime(120,t);o.frequency.exponentialRampToValueAtTime(35,t+.6);
g3.gain.setValueAtTime(1,t);g3.gain.exponentialRampToValueAtTime(.001,t+.9);o.connect(g3);g3.connect(cp);o.start(t);o.stop(t+1)}catch(e){}}
function b64buf(d){var i=d.indexOf(','),bin=atob(d.slice(i+1)),n=bin.length,u=new Uint8Array(n);for(var q=0;q<n;q++)u[q]=bin.charCodeAt(q);return u.buffer}
function loadSnd(key,data,cb){
if(sndCache[key]){cb(sndCache[key]);return}
var a=ac();if(!a||!data){cb(null);return}
try{a.decodeAudioData(b64buf(data),function(buf){sndCache[key]=buf;cb(buf)},function(){cb(null)})}catch(e){cb(null)}}
function playBuf(buf){var a=ac();if(!a)return;try{var s=a.createBufferSource(),g=a.createGain();s.buffer=buf;g.gain.value=Math.max(0,kv('vol',100)/100);s.connect(g);g.connect(a.destination);s.start()}catch(e){}}
function playSnd(sn){
var now=performance.now();if(now-lastSnd<Math.min(180,Math.max(30,kv('dl',170)-10)))return;lastSnd=now;if(!C.snd)return;
if(sn&&sn.data)loadSnd(sn.key,sn.data,function(buf){if(buf)playBuf(buf);else thunder()});else thunder()}
function mySnd(){return C.sd?{key:'l'+C.sv,data:C.sd}:null}
function R(){return {w:wrap.getBoundingClientRect(),b:cv.getBoundingClientRect()}}
function mk(x0,y0,x1,y1,off,out,br){
if(off<2.5||Math.hypot(x1-x0,y1-y0)<6){out.push([x0,y0,x1,y1,br]);return}
var mx=(x0+x1)/2+(Math.random()-.5)*off,my=(y0+y1)/2+(Math.random()-.5)*off*.6;
mk(x0,y0,mx,my,off/2,out,br);mk(mx,my,x1,y1,off/2,out,br);
if(br<2&&Math.random()<.16)mk(mx,my,mx+(Math.random()-.5)*off*3,my+Math.random()*off*2,off/2,out,br+1)}
function drawBolt(c,segs,al,k){
k=k||1;c.save();c.lineCap='round';c.lineJoin='round';
[['rgba(90,160,255,.5)',17,30],['#9fd0ff',7.5,14],['#ffffff',3.2,0]].forEach(function(p){
c.strokeStyle=p[0];c.shadowColor='#6aa8ff';c.shadowBlur=((window.__FX==='low'||window.__ULTRA)?0:p[2]*k);c.globalAlpha=al;
segs.forEach(function(s){c.lineWidth=(s[4]?p[1]*.45:p[1])*k;c.beginPath();c.moveTo(s[0],s[1]);c.lineTo(s[2],s[3]);c.stroke()})});
c.restore()}
function fire(c,X,Y,Rm,age,len){
var k=Math.min(1,age/(len*.45)),rad=Rm*(1-Math.pow(1-k,3)),al=Math.max(0,1-age/len);
if(rad<1||al<=0)return;
var g=c.createRadialGradient(X,Y,0,X,Y,rad);
g.addColorStop(0,'rgba(255,245,190,'+al+')');g.addColorStop(.35,'rgba(255,150,30,'+(al*.9)+')');
g.addColorStop(.7,'rgba(200,50,10,'+(al*.55)+')');g.addColorStop(1,'rgba(120,20,0,0)');
c.fillStyle=g;c.beginPath();c.arc(X,Y,rad,0,6.283);c.fill()}
function spark(parts,x,y,sp,life,col,g){var a=Math.random()*6.283,v=sp*(.3+Math.random());
parts.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-sp*.25,l:life*(.5+Math.random()),m:life,c:col,g:g,r:1+Math.random()*2.2})}
function stepParts(c,parts,dt){
var alive=[];parts.forEach(function(p){p.l-=dt;if(p.l<=0)return;p.vy+=p.g*dt/1000;p.x+=p.vx*dt/1000;p.y+=p.vy*dt/1000;
c.globalAlpha=Math.min(1,p.l/p.m*1.5);c.fillStyle=p.c;c.beginPath();c.arc(p.x,p.y,p.r,0,6.283);c.fill();alive.push(p)});
c.globalAlpha=1;return alive}
function setup(cn){var r=R(),w=r.w,b=r.b,W=w.width,H=w.height,dpr=Math.min(window.__DPRCAP||2,window.devicePixelRatio||1);
cn.width=Math.round(W*dpr);cn.height=Math.round(H*dpr);cn.style.width=W+'px';cn.style.height=H+'px';cn.style.display='block';
var c=cn.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);
return {c:c,W:W,H:H,bl:b.left-w.left,bt:b.top-w.top,bw:b.width,bh:b.height,cell:b.width/8}}
function sr(n){var x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)}
function scorch(c,X,Y,cell,age,life){
if(age<0||age>=life)return;
var a=Math.min(1,age/80)*(age>life-600?Math.max(0,(life-age)/600):1);
if(a<=0)return;
var r=cell*.78,sd=X*.173+Y*.311,i,n=16,ang,rad,glow=Math.max(0,1-age/1100);
c.save();c.globalAlpha=a;
var g=c.createRadialGradient(X,Y,0,X,Y,r*1.35);
g.addColorStop(0,'rgba(4,3,2,.97)');g.addColorStop(.5,'rgba(14,9,6,.85)');g.addColorStop(1,'rgba(30,20,12,0)');
c.fillStyle=g;c.beginPath();
for(i=0;i<n;i++){ang=i/n*6.2832;rad=r*(.75+.5*sr(sd+i));
var px=X+Math.cos(ang)*rad,py=Y+Math.sin(ang)*rad*.9;if(i)c.lineTo(px,py);else c.moveTo(px,py)}
c.closePath();c.fill();
c.lineCap='round';c.lineJoin='round';
for(i=0;i<9;i++){
ang=sr(sd+30+i)*6.2832;var len=r*(.9+1.1*sr(sd+60+i)),
mx=X+Math.cos(ang+.35*(sr(sd+90+i)-.5))*len*.55,my=Y+Math.sin(ang+.35*(sr(sd+90+i)-.5))*len*.55,
ex=X+Math.cos(ang)*len,ey=Y+Math.sin(ang)*len;
c.strokeStyle='rgba(0,0,0,.75)';c.lineWidth=2.2;
c.beginPath();c.moveTo(X,Y);c.lineTo(mx,my);c.lineTo(ex,ey);c.stroke();
if(glow>0){
c.strokeStyle='rgba(255,'+((110+60*glow)|0)+',30,'+(.8*glow*(.6+.4*Math.sin(age*.03+i)))+')';c.lineWidth=1.2;
c.beginPath();c.moveTo(X,Y);c.lineTo(mx,my);c.lineTo(ex,ey);c.stroke()}
}
if(glow>0){
var g2=c.createRadialGradient(X,Y,0,X,Y,r*.7);
g2.addColorStop(0,'rgba(255,170,60,'+(.6*glow)+')');g2.addColorStop(1,'rgba(255,80,0,0)');
c.fillStyle=g2;c.beginPath();c.arc(X,Y,r*.7,0,6.2832);c.fill()}
c.restore()}
var running=false;
function play(av,tx,ty,remote,snd){
if(running||!ui.classList.contains('on'))return;
running=true;
var S=setup(fx),c=S.c,W=S.W,H=S.H,cell=S.cell,X=S.bl+tx*S.bw,Y=S.bt+ty*S.bh;
var ax=Math.max(2,S.bl),ay=remote?Math.max(2,S.bt-AVS-2):Math.min(H-AVS-2,S.bt+S.bh+2);
var ey=(av.ey||40)/100,es=(av.es||24)/100;
var eyes=[[ax+AVS*(.5-es/2),ay+AVS*ey],[ax+AVS*(.5+es/2),ay+AVS*ey]];
avImg.src=av.img||DEF;avEl.style.left=ax+'px';avEl.style.top=ay+'px';
avEl.classList.remove('pop');void avEl.offsetWidth;avEl.classList.add('on','pop');
var T0=performance.now(),last=T0,parts=[],bolt=null,boltT=0,zapped=0,boomed=0;
function end(){ui.style.transform='';c.clearRect(0,0,W,H);fx.style.display='none';running=false;avEl.classList.remove('pop');syncAv()}
function frame(now){
var t=now-T0,dt=Math.min(50,now-last);last=now;
if(t>3150){end();return}
c.clearRect(0,0,W,H);
var dim=t<250?t/250*.45:(t>2500?.45*Math.max(0,1-(t-2500)/500):.45);
c.fillStyle='rgba(4,8,22,'+dim+')';c.fillRect(0,0,W,H);
if(t>=1100&&!boomed){boomed=1;playSnd(snd);for(var i=0;i<46;i++)spark(parts,X,Y,260,1300,(Math.random()<.5?'#ffb030':'#ff6a1a'),380)}
if(t>=1100&&t<1500){c.fillStyle='rgba(255,255,255,'+(.8*(1-(t-1100)/400))+')';c.fillRect(0,0,W,H)}
if(t>=1100){scorch(c,X,Y,cell,t-1100,2000);fire(c,X,Y,cell*2.4,t-1100,1700)}
if(t>=1100&&t<1750){
if(now-boltT>45||!bolt){boltT=now;bolt=[];eyes.forEach(function(e){mk(e[0],e[1],X,Y,Math.max(30,Math.hypot(X-e[0],Y-e[1])*.15),bolt,0)})}
drawBolt(c,bolt,Math.max(0,1-Math.max(0,t-1400)/350)*(Math.random()<.12?.7:1))}
var cg=t<500?t/500:1,fd=t>2000?Math.max(0,1-(t-2000)/400):1;
if(fd>0)eyes.forEach(function(e){var rr=4+11*cg,g=c.createRadialGradient(e[0],e[1],0,e[0],e[1],rr);
g.addColorStop(0,'rgba(255,255,255,'+(.95*fd)+')');g.addColorStop(.3,'rgba(255,60,60,'+(.9*fd)+')');g.addColorStop(1,'rgba(255,0,0,0)');
c.fillStyle=g;c.beginPath();c.arc(e[0],e[1],rr,0,6.283);c.fill()});
if(t>=500&&t<1750){
if(!zapped){zapped=1;zap()}
var ba=Math.min(1,(t-500)/120)*(t>1550?Math.max(0,1-(t-1550)/200):1);
eyes.forEach(function(e){c.save();c.globalAlpha=ba;c.lineCap='round';c.shadowColor='#ff2a2a';c.shadowBlur=((window.__FX==='low'||window.__ULTRA)?0:16);
c.strokeStyle='rgba(255,40,40,.85)';c.lineWidth=5+Math.random()*3;c.beginPath();c.moveTo(e[0],e[1]);c.lineTo(X,Y);c.stroke();
c.shadowBlur=0;c.strokeStyle='#ffe6e6';c.lineWidth=1.6+Math.random();c.beginPath();c.moveTo(e[0],e[1]);c.lineTo(X,Y);c.stroke();c.restore()});
var ig=c.createRadialGradient(X,Y,0,X,Y,cell*(.55+Math.random()*.2));
ig.addColorStop(0,'rgba(255,255,255,'+ba+')');ig.addColorStop(.4,'rgba(255,60,40,'+(ba*.7)+')');ig.addColorStop(1,'rgba(255,0,0,0)');
c.fillStyle=ig;c.beginPath();c.arc(X,Y,cell*.8,0,6.283);c.fill();
for(var j=0;j<3;j++)spark(parts,X,Y,140,420,'#ffd24a',200)}
parts=stepParts(c,parts,dt);
if(t>=1100&&t<1900){var am=10*(1-(t-1100)/800);ui.style.transform='translate('+((Math.random()-.5)*am)+'px,'+((Math.random()-.5)*am)+'px)'}else ui.style.transform='';
requestAnimationFrame(frame)}
requestAnimationFrame(frame)}
var SET=null;
function kv(k,d){var s=(SET&&SET[k]!=null)?SET[k]:C[k];s=+s;return isFinite(s)?s:d}
function rumble(){var a=ac();if(!a||!C.snd)return;try{var t=a.currentTime,s=a.createBufferSource();s.buffer=noise(a,1.6);
var lp=a.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(500,t);lp.frequency.exponentialRampToValueAtTime(60,t+1.4);
var g=a.createGain(),v=Math.max(.0002,kv('vol',100)/100*.5);
g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.04);g.gain.exponentialRampToValueAtTime(.0001,t+1.5);
s.connect(lp);lp.connect(g);g.connect(a.destination);s.start(t)}catch(e){}}
function ambStep(S,c,t,dt,W,H,fade){
var iv=kv('am',260);
if(iv>0&&fade>=1&&t>=S.nx){
S.nx=t+iv*(.5+Math.random());
var x=Math.random()*W,sg=[];
mk(x,-10,x+(Math.random()-.5)*W*.35,H*(.45+Math.random()*.55),Math.max(40,H*.12),sg,0);
S.b.push({s:sg,t:t});S.fl=t;S.fs=.3+Math.random()*.35;
if(kv('rn',1))rumble();
}
var f=S.fs*Math.max(0,1-(t-S.fl)/260);
if(f>.01){c.fillStyle='rgba(235,242,255,'+Math.min(.9,f)+')';c.fillRect(0,0,W,H)}
S.b=S.b.filter(function(o){return t-o.t<260});
S.b.forEach(function(o){drawBolt(c,o.s,(1-(t-o.t)/260)*fade*(Math.random()<.2?.6:1),.7)});
}
var storm=null;
function startStorm(pts,remote,snd,av,ck,cbs){if(window.__ULTRA)return;
if(!ui.classList.contains('on'))return;
if(storm){storm.add(pts,snd,ck,cbs);return}
av=av||{img:C.img||'',ey:C.ey,es:C.es};
var S=setup(sx),c=S.c,W=S.W,H=S.H,cell=S.cell,bl=S.bl,bt=S.bt,bw=S.bw,bh=S.bh;
var ax=Math.max(2,bl),ay=remote?Math.max(2,bt-AVS-2):Math.min(H-AVS-2,bt+bh+2);
var ey=(+av.ey||40)/100,es=(+av.es||24)/100;
var eyes=[[ax+AVS*(.5-es/2),ay+AVS*ey],[ax+AVS*(.5+es/2),ay+AVS*ey]];
avImg.src=av.img||DEF;avImg.setAttribute('data-s','');
avEl.style.left=ax+'px';avEl.style.top=ay+'px';
avEl.classList.remove('pop');avEl.classList.add('on');
var T0=performance.now(),last=T0,bolts=[],parts=[],drops=[],endAt=0,flT=-9999,flS=0,cur=snd,egl=0,i;
var ambS={b:[],nx:700,fl:-9999,fs:0};
function add(pl,sn,ck,cbs){
if(sn)cur=sn;
var now=performance.now()-T0,first=bolts.length===0;
pl.slice(0,10).forEach(function(p,j){
var at,ps=0,cb=(cbs&&cbs[j])||null;
if(ck!=null&&!remote){
var s0=Math.max(now,(ck-T0)+j*kv('dl',170));
at=s0+Math.max(0,kv('pre',100));
}else at=now+(first&&remote?kv('dc',340)+410:kv('dc',340))+j*kv('dl',170);
ps=1;(function(a,so){setTimeout(function(){playSnd(cur)},Math.max(0,a+so-now))})(at,kv('so',-100));
bolts.push({x:bl+p[0]*bw,y:bt+p[1]*bh,at:at,done:0,segs:null,segT:0,ps:ps,cb:cb});
endAt=Math.max(endAt,at+2000)})}
function end(){
ui.style.transform='';c.clearRect(0,0,W,H);sx.style.display='none';storm=null;
if(remote)avEl.classList.remove('on','pop');
syncAv()}
storm={add:add,rem:remote};add(pts,snd,ck,cbs);
function frame(now){
var t=now-T0,dt=Math.min(50,now-last);last=now;
if(t>endAt+500){end();return}
var fade=t>endAt?Math.max(0,1-(t-endAt)/500):1;
c.clearRect(0,0,W,H);
if(remote){
c.fillStyle='rgba(3,6,18,'+(.62*Math.min(1,t/500)*fade)+')';c.fillRect(0,0,W,H);
ambStep(ambS,c,t,dt,W,H,fade);}
var fl=flS*Math.max(0,1-(t-flT)/320);
if(fl>0){c.fillStyle='rgba(235,242,255,'+fl+')';c.fillRect(0,0,W,H)}
var shake=0,charge=0,hot=0;
bolts.forEach(function(bo){var age=t-bo.at;if(age>=0)scorch(c,bo.x,bo.y,cell,age,2000)});
bolts.forEach(function(bo){
var age=t-bo.at;
if(age<-320)return;
if(age<0){charge=Math.max(charge,1+age/320);return}
if(!bo.done){
bo.done=1;flT=t;flS=remote?.95:.7;if(!bo.ps)playSnd(cur);if(bo.cb){try{bo.cb()}catch(e){}}
for(var q=0;q<46;q++)spark(parts,bo.x,bo.y,300,1200,(Math.random()<.5?'#ffb030':'#ff6a1a'),380)}
if(age<260)hot=1;
if(age<900&&Math.random()<.35)spark(parts,bo.x+(Math.random()-.5)*cell*.8,bo.y,50,1100,'#ff9a2e',-70);
fire(c,bo.x,bo.y,cell*2,age,1400);
if(age<520){
var k=age/520,e3=1-Math.pow(1-k,3);
c.strokeStyle='rgba(255,225,170,'+(.8*(1-k))+')';c.lineWidth=7*(1-k)+1;
c.beginPath();c.arc(bo.x,bo.y,cell*2.4*e3,0,6.2832);c.stroke()}
if(age<430){
if(!bo.segs||t-bo.segT>45){
bo.segT=t;bo.segs=[];
eyes.forEach(function(e){mk(e[0],e[1],bo.x,bo.y,Math.max(28,Math.hypot(bo.x-e[0],bo.y-e[1])*.15),bo.segs,0)})}
drawBolt(c,bo.segs,(age<280?1:1-(age-280)/150)*fade*(Math.random()<.1?.75:1))}
if(age<500)shake=Math.max(shake,(remote?16:12)*(1-age/500))});
egl=Math.max(charge,hot,egl-dt/320);
if(egl>.02)eyes.forEach(function(e){
var rr=6+22*egl,g=c.createRadialGradient(e[0],e[1],0,e[0],e[1],rr);
g.addColorStop(0,'rgba(255,255,255,'+egl+')');g.addColorStop(.35,'rgba(140,200,255,'+(.85*egl)+')');g.addColorStop(1,'rgba(60,120,255,0)');
c.fillStyle=g;c.beginPath();c.arc(e[0],e[1],rr,0,6.2832);c.fill()});
if(charge>.05)eyes.forEach(function(e){
var sg=[],an=Math.random()*6.2832,ln=14+26*charge;
mk(e[0],e[1],e[0]+Math.cos(an)*ln,e[1]+Math.sin(an)*ln,ln*.7,sg,1);drawBolt(c,sg,.9*charge,.35)});
parts=stepParts(c,parts,dt);
ui.style.transform=shake>.3?'translate('+((Math.random()-.5)*shake)+'px,'+((Math.random()-.5)*shake)+'px)':'';
requestAnimationFrame(frame)}
requestAnimationFrame(frame)}
var pend=[],pendT=0,lastDel=0,clickT=0;
window.__leviActive=function(){return !!(C.on&&isAdm())};
window.__leviDel=function(sq,flip,cb){
var done=0,f=function(){if(done)return;done=1;lastDel=Date.now();if(cb)cb()};
if(!C.on||!isAdm()){f();return}
var D=window.__cvDim||{c:8,r:8},r=Math.floor(sq/D.c),q=sq%D.c;if(flip){r=D.r-1-r;q=D.c-1-q}
if(!pend.length)clickT=performance.now();lastDel=Date.now();
pend.push({p:[Math.round((q+.5)/D.c*1000)/1000,Math.round((r+.5)/D.r*1000)/1000],cb:f});
setTimeout(f,Math.max(2500,kv('pre',100)+10*kv('dl',170)+1500));
if(!pendT)pendT=setTimeout(flushDel,40)};
function flushDel(){
pendT=0;var q=pend;pend=[];if(!q.length)return;
if(q.length>10)q.sort(function(){return Math.random()-.5});
var sh=q.slice(0,10),ex=q.slice(10);
var pts=sh.map(function(e){return e.p}),cbs=sh.map(function(e){return e.cb});
if(ex.length){var lc=cbs[cbs.length-1];cbs[cbs.length-1]=function(){if(lc)lc();ex.forEach(function(e){e.cb()})}}
if(!ui.classList.contains('on')){cbs.forEach(function(f){f()});return}
SET=null;startStorm(pts,false,mySnd(),null,clickT,cbs);
sendEvent({k:'d',p:pts,g:ex.map(function(e){return e.p})},true)}
var _f=window.fetch,rid='',ridT=0,lastT={},avCache={},snCache={};
function onRoom(id,v){
if(!v||!v.levi)return;var l=v.levi,t=+l.t||0;if(!t)return;
var prev=lastT[id];lastT[id]=t;
if(prev===undefined){if(Date.now()-t>15000)return}else if(t<=prev)return;
if(l.u&&l.u===uid())return;
if(l.k==='d')remoteDel(l);else remote(l)}
function getRec(path,cache,u,ver){
var key=u+'|'+ver;if(cache[key])return Promise.resolve(cache[key]);
return _f.call(window,DB+'/'+path+'/'+encodeURIComponent(u)+'.json',{cache:'no-store'}).then(function(r){return r.json()})
.then(function(v){if(v)cache[key]=v;return v||null}).catch(function(){return null})}
function sndOf(l,cb){
if(l.sv&&l.u){getRec('chess_levi_snd',snCache,l.u,l.sv).then(function(a){cb(a&&a.d?{key:l.u+'|'+l.sv,data:a.d}:null)})}else cb(null)}
function remote(l){
if(!ui.classList.contains('on'))return;
getRec('chess_levi_av',avCache,l.u||'',l.v||0).then(function(a){sndOf(l,function(sn){
play({img:(a&&a.img)||'',ey:a?a.ey:40,es:a?a.es:24},1-(+l.x||.5),1-(+l.y||.25),true,sn)})})}
function remoteDel(l){
if(!ui.classList.contains('on'))return;
var pts=[];(l.p||[]).forEach(function(p){if(p)pts.push([1-(+p[0]||0),1-(+p[1]||0)])});
if(!pts.length)return;
var GH=window.__cvGhost,cbs=[];
function gk(p){if(!GH)return null;
var D=window.__cvDim||{c:8,r:8},q=Math.max(0,Math.min(D.c-1,Math.floor(p[0]*D.c))),r=Math.max(0,Math.min(D.r-1,Math.floor(p[1]*D.r)));
try{return GH.add(q,r)}catch(e){return null}}
function rl(k){return function(){if(k!=null&&GH){try{GH.rel(k)}catch(e){}}}}
var exk=[];(l.g||[]).forEach(function(p){if(p)exk.push(gk([1-(+p[0]||0),1-(+p[1]||0)]))});
var np=Math.min(pts.length,10),jj;
for(jj=0;jj<np;jj++)cbs[jj]=rl(gk(pts[jj]));
var lcb=cbs[np-1];cbs[np-1]=function(){lcb();exk.forEach(function(k){rl(k)()})};
getRec('chess_levi_av',avCache,l.u||'',l.v||0).then(function(a){sndOf(l,function(sn){SET={dl:l.dl,dc:l.dc,am:l.am,vol:l.vol,rn:l.rn,so:l.so,vd:l.vd};startStorm(pts,true,sn,{img:(a&&a.img)||'',ey:a?a.ey:40,es:a?a.es:24},null,cbs)})})}
if(typeof _f==='function')window.fetch=function(u,opt){
var p=_f.apply(this,arguments);
try{
var url=typeof u==='string'?u:((u&&u.url)||''),m=/\/chess_rooms\/([^\/.?]+)\.json/.exec(url);
if(m&&url.indexOf(DB)===0){
var meth=String((opt&&opt.method)||'GET').toUpperCase();rid=m[1];ridT=Date.now();
if(meth==='GET'){p.then(function(r){return r.clone().json()}).then(function(v){onRoom(m[1],v)}).catch(function(){})}
else if(meth==='PATCH'&&C.on&&C.auto&&isAdm()&&opt&&typeof opt.body==='string'&&opt.body.indexOf('"fen"')>0){
setTimeout(function(){if(Date.now()-lastDel>900)strike()},250)}}
}catch(e){}
return p};
function publishAv(){
if(C.pub===C.v&&C.pub)return Promise.resolve();
if(!C.v){C.v=Date.now();save()}
var ver=C.v;
return _f.call(window,DB+'/chess_levi_av/'+encodeURIComponent(uid())+'.json',{method:'PUT',cache:'no-store',body:JSON.stringify({img:(C.img&&C.img.length<=130000&&/^(data:image\/|https:\/\/)/.test(C.img))?C.img:'',ey:C.ey,es:C.es,v:ver})})
.then(function(r){if(r.ok){C.pub=ver;save()}}).catch(function(){})}
function publishSnd(){
if(!C.sd||!C.sv||C.spub===C.sv||C.sd.length>450000||!/^data:audio\//.test(C.sd))return Promise.resolve();
var ver=C.sv;
return _f.call(window,DB+'/chess_levi_snd/'+encodeURIComponent(uid())+'.json',{method:'PUT',cache:'no-store',body:JSON.stringify({d:C.sd,v:ver})})
.then(function(r){if(r.ok){C.spub=ver;save()}}).catch(function(){})}
function sendEvent(ev,needAv){
if(!(rid&&Date.now()-ridT<6000))return;var id=rid,ps=[publishSnd()];if(needAv)ps.push(publishAv());
Promise.all(ps).then(function(){ev.t=Date.now();ev.u=uid();ev.v=C.v;ev.sv=C.sv||0;ev.dl=C.dl;ev.dc=C.dc;ev.am=C.am;ev.vol=C.vol;ev.rn=C.rn;ev.so=C.so;ev.vd=C.vd;
return _f.call(window,DB+'/chess_rooms/'+id+'.json',{method:'PATCH',cache:'no-store',body:JSON.stringify({levi:ev})})}).catch(function(){})}
function strike(){
if(running||!isAdm()||!ui.classList.contains('on'))return;
var x=(Math.floor(Math.random()*8)+.5)/8,y=(Math.floor(Math.random()*4)+.5)/8;
play({img:C.img||'',ey:C.ey,es:C.es},x,y,false,mySnd());
sendEvent({k:'l',x:x,y:y},true)}
window.__leviStrike=strike;
window.__lv={C:function(){return C},publish:function(){publishAv();publishSnd()},
rec:function(u,v,sv,onAv,onSnd){var me=u===uid();
if(!me)getRec('chess_levi_av',avCache,u,v).then(onAv);
var go=function(sn){onSnd(function(){ac();playSnd(sn)})};
if(me)go(mySnd());else sndOf({u:u,sv:sv},go)}};
window.__leviPeek=function(r){try{if(r&&(rid||r.id))onRoom(rid||r.id,r)}catch(e){}};
function syncAv(){
if(running||(storm&&storm.rem))return;
var show=C.on&&isAdm()&&ui.classList.contains('on');
document.documentElement.classList.toggle('lv-av',!!show);
if(!show){avEl.classList.remove('on','adm','pop');return}
var r=R(),bl=r.b.left-r.w.left,bt=r.b.top-r.w.top;
if(avImg.getAttribute('data-s')!==(C.img||'d')){avImg.src=C.img||DEF;avImg.setAttribute('data-s',C.img||'d')}
avEl.style.left=Math.max(2,bl)+'px';avEl.style.top=Math.min(r.w.height-AVS-2,bt+r.b.height+2)+'px';
avEl.classList.add('on','adm')}
setInterval(syncAv,500);addEventListener('resize',syncAv);
(function(){
var cs=document.createElement('style');cs.id='leviFaceCss';
cs.textContent='.lvface{position:absolute;pointer-events:none;mix-blend-mode:screen;z-index:3}.pbar{position:relative}';
document.head.appendChild(cs);
var dpr=Math.min(window.__DPRCAP||2,window.devicePixelRatio||1);
function face(c,W,H){
c.clearRect(0,0,W,H);
c.fillStyle='rgba(70,130,255,'+(.1+.12*Math.random())+')';c.fillRect(0,0,W,H);
if(Math.random()<.12){c.fillStyle='rgba(220,235,255,.3)';c.fillRect(0,0,W,H)}
var n=2+(Math.random()*3|0),k=W/420,i;
for(i=0;i<n;i++){
var s=Math.random()*4|0,x0,y0;
if(s===0){x0=Math.random()*W;y0=0}else if(s===1){x0=W;y0=Math.random()*H}
else if(s===2){x0=Math.random()*W;y0=H}else{x0=0;y0=Math.random()*H}
var x1=W*(.2+Math.random()*.6),y1=H*(.2+Math.random()*.6),sg=[];
mk(x0,y0,x1,y1,Math.max(8,Math.hypot(x1-x0,y1-y0)*.4),sg,0);
drawBolt(c,sg,.6+Math.random()*.4,k)}
}
function ensure(host,img){
var cn=null,ch=host.children,i;
for(i=0;i<ch.length;i++)if(ch[i].className==='lvface'){cn=ch[i];break}
var W,H,L=0,T=0;
if(img){W=img.offsetWidth;H=img.offsetHeight;L=img.offsetLeft;T=img.offsetTop}
else{W=host.clientWidth;H=host.clientHeight}
if(!W||!H)return null;
if(!cn){cn=document.createElement('canvas');cn.className='lvface';host.appendChild(cn)}
if(cn.__w!==W||cn.__h!==H){cn.__w=W;cn.__h=H;cn.width=Math.round(W*dpr);cn.height=Math.round(H*dpr);
cn.style.width=W+'px';cn.style.height=H+'px'}
cn.style.left=L+'px';cn.style.top=T+'px';cn.style.borderRadius=img?'5px':'inherit';
var c=cn.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);return {c:c,W:W,H:H}
}
function tick(){
var want=[],i,j,q;
try{if(C.on&&isAdm()){
if(avEl.classList.contains('on'))want.push([avEl,null]);
var bs=document.querySelectorAll('.pbar.adm');
for(i=0;i<bs.length;i++)if(bs[i].style.display!=='none')want.push([bs[i],bs[i].querySelector('img')]);
}}catch(e){}
var all=document.querySelectorAll('canvas.lvface');
for(j=0;j<all.length;j++){var keep=false;
for(q=0;q<want.length;q++)if(want[q][0]===all[j].parentNode){keep=true;break}
if(!keep)all[j].parentNode.removeChild(all[j])}
want.forEach(function(w){if(!w[1]&&w[0]!==avEl)return;var o=ensure(w[0],w[1]);if(o)face(o.c,o.W,o.H)})
}
setInterval(tick,80);
})();
adm.insertAdjacentHTML('beforeend','<div id="lvBox"><b>\u26A1 LEVI MODE (troll b\u1EA1n b\u00E8)</b>'+
'<label><input type="checkbox" id="lvOn"> B\u1EADt LEVI MODE</label>'+
'<div style="font-size:12px;color:var(--mut);margin:2px 0 6px">Khi b\u1EADt: m\u1ED7i l\u1EA7n x\u00F3a qu\u00E2n (C\u1EE5c t\u1EA9y / X\u00F3a qu\u00E2n) s\u1EBD c\u00F3 s\u00E9t \u0111\u00E1nh th\u1EB3ng v\u00E0o \u00F4 \u0111\u00F3 + ti\u1EBFng s\u00E9t; m\u00E0n h\u00ECnh \u0111\u1ED1i th\u1EE7 t\u1ED1i l\u1EA1i, m\u01B0a d\u00F4ng. Ch\u1EA1m \u1EA3nh c\u1EE7a b\u1EA1n d\u01B0\u1EDBi b\u00E0n c\u1EDD \u0111\u1EC3 b\u1EAFn laser m\u1EAFt.</div>'+
'<div class="lvrow"><div class="lvpv"><img id="lvPrev" alt=""><i id="lvE1"></i><i id="lvE2"></i></div>'+
'<div><button type="button" id="lvUp">T\u1EA3i \u1EA3nh l\u00EAn</button><button type="button" id="lvRst">\u1EA2nh m\u1EB7c \u0111\u1ECBnh</button>'+
'<input type="file" id="lvFile" accept="image/*" style="display:none"></div></div>'+
'<label>Cao m\u1EAFt <input type="range" id="lvEy" min="10" max="80"></label>'+
'<label>Kho\u1EA3ng c\u00E1ch 2 m\u1EAFt <input type="range" id="lvEs" min="8" max="60"></label>'+
'<div class="lvrow"><button type="button" id="lvSup">T\u1EA3i \u00E2m s\u00E9t l\u00EAn</button><button type="button" id="lvSrst">\u00C2m m\u1EB7c \u0111\u1ECBnh</button><button type="button" id="lvStest">Nghe th\u1EED</button>'+
'<input type="file" id="lvSfile" accept="audio/*" style="display:none"></div>'+
'<div id="lvSname" style="font-size:12px;color:var(--mut)"></div>'+
'<label><input type="checkbox" id="lvAuto"> T\u1EF1 b\u1EAFn laser sau m\u1ED7i n\u01B0\u1EDBc \u0111i c\u1EE7a t\u00F4i (online)</label>'+
'<label><input type="checkbox" id="lvSnd"> B\u1EADt \u00E2m thanh</label>'+
'<button type="button" class="go" id="lvGo">\u26A1 B\u1EAFn laser ngay</button></div>');
var box=$('lvBox');
(function(){
var TM=[['pre','Sét đánh sau khi ấn',0,1500],
['so','Âm thanh lệch so với lúc sét đánh (âm = sớm hơn)',-1500,1500],
['dl','Cách nhau giữa các tia (xóa nhiều quân)',0,600],
['dc','Độ trễ sét trên máy đối thủ',0,1500]];
var DEFV={pre:100,so:-100,dl:170,dc:340};
var d=document.createElement('div');d.id='lvTim';
d.style.cssText='margin:6px 0;padding:6px;border:1px solid rgba(255,255,255,.18);border-radius:8px';
var hd=document.createElement('b');hd.style.fontSize='12px';hd.textContent='⏱ Chỉnh độ trễ (ms)';d.appendChild(hd);
var ins=[];
TM.forEach(function(t){
var l=document.createElement('label');l.style.cssText='display:block;font-size:12px;margin-top:4px';
var v=document.createElement('b');v.style.marginLeft='6px';
var i=document.createElement('input');i.type='range';i.min=t[2];i.max=t[3];i.step=10;i.style.width='100%';
function cur(){var n=+C[t[0]];return isFinite(n)?n:DEFV[t[0]]}
function show(){v.textContent=cur()+' ms'}
i.value=cur();show();
i.oninput=function(){C[t[0]]=+this.value;save();show()};
l.appendChild(document.createTextNode(t[1]));l.appendChild(v);l.appendChild(i);d.appendChild(l);
ins.push([t[0],i,show]);
});
var rb=document.createElement('button');rb.type='button';rb.textContent='Độ trễ mặc định';rb.style.marginTop='6px';
rb.onclick=function(){ins.forEach(function(x){C[x[0]]=DEFV[x[0]];x[1].value=DEFV[x[0]];x[2]()});save()};
d.appendChild(rb);
box.insertBefore(d,$('lvGo'));
window.__lvTimRefresh=function(){ins.forEach(function(x){x[1].value=C[x[0]];x[2]()})};
})();
['click','change','input','keydown','keyup'].forEach(function(ev){box.addEventListener(ev,function(e){e.stopPropagation()})});
function prev(){$('lvPrev').src=C.img||DEF;
$('lvE1').style.left=(50-C.es/2)+'%';$('lvE2').style.left=(50+C.es/2)+'%';$('lvE1').style.top=$('lvE2').style.top=C.ey+'%'}
function sname(){$('lvSname').textContent=C.sd?('\u00C2m s\u00E9t: '+(C.sn||'\u0111\u00E3 t\u1EA3i l\u00EAn')):'\u00C2m s\u00E9t: m\u1EB7c \u0111\u1ECBnh (t\u1ED5ng h\u1EE3p). T\u1ED1i \u0111a 300KB, n\u00EAn d\u00F9ng \u0111o\u1EA1n ng\u1EAFn.'}
function touch(){C.v=Date.now();C.ts=C.v;save();prev();syncAv();cloudPush()}
$('lvOn').checked=C.on;$('lvAuto').checked=C.auto;$('lvSnd').checked=C.snd;$('lvEy').value=C.ey;$('lvEs').value=C.es;prev();sname();
$('lvOn').onchange=function(){C.on=this.checked;save();syncAv()};
$('lvAuto').onchange=function(){C.auto=this.checked;save()};
$('lvSnd').onchange=function(){C.snd=this.checked;save()};
$('lvEy').oninput=function(){C.ey=+this.value;touch()};
$('lvEs').oninput=function(){C.es=+this.value;touch()};
$('lvGo').onclick=function(){ac();strike()};
$('lvRst').onclick=function(){C.img='';touch()};
$('lvUp').onclick=function(){$('lvFile').click()};
$('lvFile').onchange=function(){
var f=this.files&&this.files[0];if(!f)return;var fr=new FileReader();
fr.onload=function(){var im=new Image();im.onload=function(){
var s=160,cn=document.createElement('canvas');cn.width=cn.height=s;var x=cn.getContext('2d'),m=Math.min(im.width,im.height);
x.drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,s,s);
try{C.img=cn.toDataURL('image/jpeg',.82)}catch(e){return}touch()};im.src=fr.result};
fr.readAsDataURL(f);this.value=''};
$('lvStest').onclick=function(){ac();lastSnd=0;playSnd(mySnd())};
$('lvSrst').onclick=function(){C.sd='';C.sn='';C.sv=0;C.spub=0;C.ts=Date.now();save();sname();cloudPush()};
$('lvSup').onclick=function(){$('lvSfile').click()};
$('lvSfile').onchange=function(){
var f=this.files&&this.files[0];this.value='';if(!f)return;
if(f.size>MAXSND){alert('File \u00E2m thanh qu\u00E1 l\u1EDBn (t\u1ED1i \u0111a 300KB). H\u00E3y ch\u1ECDn \u0111o\u1EA1n ng\u1EAFn h\u01A1n.');return}
var fr=new FileReader();
fr.onload=function(){C.sd=String(fr.result);C.sn=f.name;C.sv=Date.now();C.ts=C.sv;C.spub=0;sndCache={};save();cloudPush();sname();ac();lastSnd=0;playSnd(mySnd())};
fr.readAsDataURL(f)};
var CLOUD=DB+'/chess_levi_cfg/admin.json',cpT=0,cpBusy=0,cpWas=false;
function cmsg(t){var e=document.getElementById('lvCmsg');if(e)e.textContent=t}
function tokP(){
try{return Promise.resolve(window.__admTok&&window.__admTok()).then(function(t){return t||''}).catch(function(){return ''})}
catch(e){return Promise.resolve('')}}
var LV_NUM=['pre','vd','so','dl','dc','am','vol','rn','keep'],LV_BOOL=['on','auto','snd'];
function lvSig(){return LV_NUM.concat(LV_BOOL).map(function(k){return String(C[k])}).join('|')}
var lvLast=lvSig();
function lvSetOut(b){
LV_NUM.forEach(function(k){var n=+C[k];b[k]=isFinite(n)?n:0});
LV_BOOL.forEach(function(k){b[k]=!!C[k]})}
function lvSetIn(v){
LV_NUM.forEach(function(k){if(v[k]!=null&&isFinite(+v[k]))C[k]=+v[k]});
LV_BOOL.forEach(function(k){if(v[k]!=null)C[k]=!!v[k]});
save();
var m={lvPre:'pre',lvDl:'dl',lvDc:'dc',lvAm:'am',lvVol:'vol'};
for(var id in m){var e=$(id);if(e)e.value=C[m[id]]}
[['lvOn','on'],['lvAuto','auto'],['lvSnd','snd'],['lvKeep','keep'],['lvRn','rn']].forEach(function(p){var e=$(p[0]);if(e)e.checked=!!C[p[1]]});
try{if(window.__lvTimRefresh)window.__lvTimRefresh()}catch(e){}
lvLast=lvSig();syncAv()}
setInterval(function(){var s=lvSig();if(s===lvLast)return;lvLast=s;if(!isAdm())return;C.ts=Date.now();save();cloudPush()},700);
function cloudPush(){clearTimeout(cpT);cpT=setTimeout(doPush,900)}
function doPush(){
if(!isAdm())return;
if(!C.ts){C.ts=Date.now();save()}
var body={img:C.img||'',ey:C.ey,es:C.es,sd:C.sd||'',sn:C.sn||'',v:C.v||0,sv:C.sv||0,ts:C.ts};lvSetOut(body);
cmsg('Đang đồng bộ lên cloud…');
tokP().then(function(t){
return _f.call(window,CLOUD+(t?'?auth='+encodeURIComponent(t):''),{method:'PUT',cache:'no-store',body:JSON.stringify(body)})})
.then(function(r){cmsg(r.ok?'☁ Đã đồng bộ lên cloud ✔':'✖ Lỗi đồng bộ (HTTP '+r.status+') — kiểm tra Rules Firebase cho nhánh chess_levi_cfg')})
.catch(function(e){cmsg('✖ Lỗi đồng bộ: '+(e&&e.message||e))})}
function cloudPull(force){
if(cpBusy||!isAdm())return;cpBusy=1;cmsg('Đang kiểm tra cloud…');
tokP().then(function(t){
return _f.call(window,CLOUD+(t?'?auth='+encodeURIComponent(t):''),{cache:'no-store'})})
.then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.json()})
.then(function(v){
if(!v){
if(C.img||C.sd){doPush();cmsg('Cloud chưa có dữ liệu — đang đẩy cài đặt máy này lên…')}
else cmsg('Cloud chưa có dữ liệu.');
return}
var rt=+v.ts||0,lt=C.ts||0;
if(rt>lt||(force&&rt)){
C.img=v.img||'';C.ey=+v.ey||40;C.es=+v.es||24;C.sd=v.sd||'';C.sn=v.sn||'';
C.v=+v.v||Date.now();C.sv=+v.sv||0;C.ts=rt;C.pub=0;C.spub=0;sndCache={};save();
$('lvEy').value=C.ey;$('lvEs').value=C.es;prev();sname();syncAv();
lvSetIn(v);cmsg('☁ Đã tải ảnh, âm thanh + cài đặt từ cloud ✔');if(v.dl==null)doPush()}
else if(lt>rt){doPush()}
else if(v.dl==null){doPush()}else cmsg('☁ Đã khớp với cloud ✔')})
.catch(function(e){cmsg('✖ Không tải được từ cloud: '+(e&&e.message||e)+' — kiểm tra Rules Firebase cho nhánh chess_levi_cfg')})
.then(function(){cpBusy=0})}
box.insertAdjacentHTML('beforeend',
'<div class="lvrow"><button type="button" id="lvCpull">☁ Tải từ cloud</button><button type="button" id="lvCpush">☁ Đẩy lên cloud</button></div>'+
'<div id="lvCmsg" style="font-size:12px;color:var(--mut)"></div>');
box.insertAdjacentHTML('beforeend','<b style="display:block;margin-top:10px">⛈ Mưa sấm sét</b>'+
'<div class="lvrow"><label>⚡ Âm thanh phát trước tia sét (ms) — quân chỉ biến mất khi sét đánh <input type="number" id="lvPre" min="0" max="3000" step="10"></label></div>'+
'<div class="lvrow"><label>Delay giữa các tia (ms) <input type="number" id="lvDl" min="30" max="3000" step="10"></label></div>'+
'<div class="lvrow"><label>Delay tích điện trước tia đầu (ms) <input type="number" id="lvDc" min="0" max="3000" step="10"></label></div>'+
'<div class="lvrow"><label>Mưa sét: trung bình mỗi (ms, 0 = tắt) <input type="number" id="lvAm" min="0" max="3000" step="10"></label></div>'+
'<div class="lvrow"><label>Âm lượng sấm (%) <input type="number" id="lvVol" min="0" max="100" step="5"></label></div>'+
'<label><input type="checkbox" id="lvKeep"> ☔ Duy trì mưa sét khi ở admin mode</label><br>'+
'<label><input type="checkbox" id="lvRn"> Tiếng rền khi mưa sét</label>'+
'<div class="lvrow"><button type="button" id="lvStorm">⛈ Thử cơn bão</button></div>');
function lvNum(id,k,mn,mx){var e=$(id);e.value=C[k];e.onchange=function(){var v=+e.value;if(!isFinite(v))v=C[k];v=Math.max(mn,Math.min(mx,v));C[k]=v;e.value=v;save()}}
lvNum('lvDl','dl',30,3000);lvNum('lvPre','pre',0,3000);lvNum('lvDc','dc',0,3000);lvNum('lvAm','am',0,3000);lvNum('lvVol','vol',0,100);
$('lvRn').checked=!!C.rn;$('lvRn').onchange=function(){C.rn=this.checked?1:0;save()};
$('lvStorm').onclick=function(){ac();SET=null;startStorm([[.3,.3],[.55,.55],[.75,.35],[.4,.7]],true,mySnd())};
var rnC=document.createElement('canvas');rnC.id='leviRn';
rnC.style.cssText='position:absolute;left:0;top:0;pointer-events:none;display:none;z-index:78';wrap.appendChild(rnC);
var rnS={b:[],nx:0,fl:-9999,fs:0},rnK='',rnT0=0,rnLast=0,rnOn=false,rnCtx=null,rnW=0,rnH=0,rnRum=0;
function rnFrame(now){
requestAnimationFrame(rnFrame);
var want=!window.__ULTRA&&!!(C.keep&&isAdm()&&ui.classList.contains('on'));
if(!want){if(rnOn){rnOn=false;rnC.style.display='none';rnS.b=[]}return}
if(storm&&storm.rem){if(rnCtx&&rnOn)rnCtx.clearRect(0,0,rnW,rnH);rnLast=now;return}
var wr=wrap.getBoundingClientRect(),k=Math.round(wr.width)+'|'+Math.round(wr.height)+'|'+(window.devicePixelRatio||1);
if(!rnOn||k!==rnK){var S=setup(rnC);rnCtx=S.c;rnW=S.W;rnH=S.H;rnK=k}
if(!rnOn){rnOn=true;rnT0=now;rnLast=now;rnS.nx=0}
var t=now-rnT0,c=rnCtx;rnLast=now;
c.clearRect(0,0,rnW,rnH);
c.fillStyle='rgba(3,6,18,'+(.4*Math.min(1,t/600))+')';c.fillRect(0,0,rnW,rnH);
var iv=+C.am;
if(iv>0&&t>=rnS.nx){
rnS.nx=t+iv*(.5+Math.random());
var x=Math.random()*rnW,sg=[];
mk(x,-10,x+(Math.random()-.5)*rnW*.35,rnH*(.45+Math.random()*.55),Math.max(40,rnH*.12),sg,0);
rnS.b.push({s:sg,t:t});rnS.fl=t;rnS.fs=.3+Math.random()*.35;
if(C.rn&&now-rnRum>1200){rnRum=now;SET=null;rumble()}
}
var f=rnS.fs*Math.max(0,1-(t-rnS.fl)/260);
if(f>.01){c.fillStyle='rgba(235,242,255,'+Math.min(.9,f)+')';c.fillRect(0,0,rnW,rnH)}
rnS.b=rnS.b.filter(function(o){return t-o.t<260});
rnS.b.forEach(function(o){drawBolt(c,o.s,(1-(t-o.t)/260)*(Math.random()<.2?.6:1),.7)});
}
requestAnimationFrame(rnFrame);
$('lvKeep').checked=!!C.keep;
$('lvKeep').onchange=function(){C.keep=this.checked?1:0;save();if(C.keep)ac()};
$('lvCpull').onclick=function(){cloudPull(true)};
$('lvCpush').onclick=function(){C.ts=Date.now();save();doPush()};
setInterval(function(){var a=isAdm();if(a&&!cpWas)cloudPull(false);cpWas=a},1000);
})();
