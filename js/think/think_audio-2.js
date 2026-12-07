/* tách từ index.html, dòng 4387 */
(function(){
if(window.__THINK_AUDIO)return;window.__THINK_AUDIO=1;
var FILES={};
var $=function(id){return document.getElementById(id)};
var AC=null,SG=null,MG=null,unlocked=false,BUF={},LASTP={};
function ac(){
if(!AC){
try{
AC=new(window.AudioContext||window.webkitAudioContext)();
SG=AC.createGain();SG.connect(AC.destination);
MG=AC.createGain();MG.gain.value=0;MG.connect(AC.destination);
}catch(e){}
}
return AC;
}
function resume(){var A=ac();if(A&&A.state==='suspended'){try{var p=A.resume();if(p&&p.catch)p.catch(function(){})}catch(e){}}}
function pv(){
var o={m:.7,s:.8,on:true,se:true};
try{
var x=JSON.parse(localStorage.getItem('skyhop_snd')||'{}');
if(x.m!=null&&isFinite(+x.m))o.m=Math.max(0,Math.min(1,+x.m));
if(x.s!=null&&isFinite(+x.s))o.s=Math.max(0,Math.min(1,+x.s));
o.on=x.on!==false;o.se=x.se!==false;
}catch(e){}
return o;
}
function env(f,d,ty,v,att,dl,f2,dest){
var A=ac();if(!A)return;
var t=A.currentTime+(dl||0),o=A.createOscillator(),g=A.createGain();
o.type=ty||'sine';o.frequency.setValueAtTime(f,t);
if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);
g.gain.setValueAtTime(.0001,t);
g.gain.linearRampToValueAtTime(Math.max(.0002,v),t+att);
g.gain.exponentialRampToValueAtTime(.0001,t+d);
o.connect(g);g.connect(dest||SG);o.start(t);o.stop(t+d+.05);
}
function tn(f,d,ty,v,dl,f2){env(f,d,ty,v,.006,dl,f2,SG)}
function nz(d,v,fc,dl){
var A=ac();if(!A)return;
var n=Math.max(1,Math.floor(A.sampleRate*d)),b=A.createBuffer(1,n,A.sampleRate),a=b.getChannelData(0),i;
for(i=0;i<n;i++)a[i]=Math.random()*2-1;
var s=A.createBufferSource(),f=A.createBiquadFilter(),g=A.createGain(),t=A.currentTime+(dl||0);
s.buffer=b;f.type='lowpass';f.frequency.value=fc||1500;
g.gain.setValueAtTime(Math.max(.0002,v),t);g.gain.exponentialRampToValueAtTime(.0001,t+d);
s.connect(f);f.connect(g);g.connect(SG);s.start(t);
}
var SYN={
click:function(){tn(1250,.04,'sine',.07)},
placeX:function(){tn(210,.13,'sine',.4,0,115);nz(.05,.16,1300)},
placeO:function(){tn(720,.22,'triangle',.24,0,560);tn(1440,.14,'sine',.07)},
win:function(){[523.25,659.25,783.99,1046.5].forEach(function(f,i){tn(f,.5,'triangle',.2,i*.11);tn(f*2,.55,'sine',.05,i*.11)})},
lose:function(){[392,329.63,261.63].forEach(function(f,i){tn(f,.55,'sine',.2,i*.2)})},
draw:function(){tn(440,.3,'sine',.18);tn(440,.34,'sine',.14,.2)},
join:function(){tn(659.25,.2,'sine',.2);tn(880,.3,'sine',.2,.14)},
ready:function(){tn(740,.18,'triangle',.2);tn(988,.2,'sine',.1,.06)},
start:function(){tn(523.25,.3,'triangle',.2);tn(783.99,.4,'triangle',.18,.1)},
leave:function(){tn(330,.4,'sine',.2,0,196)}
};
function loadFile(u){
var A=ac();if(!A||BUF[u])return;
var b=BUF[u]={};
try{
fetch(u).then(function(r){if(!r.ok)throw 0;return r.arrayBuffer()})
.then(function(ab){return new Promise(function(ok,no){var p=A.decodeAudioData(ab,ok,no);if(p&&p.catch)p.catch(no)})})
.then(function(x){b.buf=x}).catch(function(){b.bad=1});
}catch(e){b.bad=1}
}
function playFile(u,vol,dl){
var b=BUF[u];
if(!b){loadFile(u);return false}
if(!b.buf)return false;
var s=AC.createBufferSource(),g=AC.createGain();
s.buffer=b.buf;g.gain.value=Math.min(1,vol);s.connect(g);g.connect(AC.destination);
s.start(AC.currentTime+(dl||0));return true;
}
function sfx(k,dl){
try{
var P=pv();if(!P.se||P.s<=0)return;
var A=ac();if(!A)return;resume();
var now=performance.now();if(now-(LASTP[k]||0)<40)return;LASTP[k]=now;
SG.gain.value=Math.min(1,P.s);
var u=FILES[k];
if(u&&k!=='music'&&playFile(u,P.s,dl))return;
var f=SYN[k];if(!f)return;
if(dl)setTimeout(f,dl*1000);else f();
}catch(e){}
}
window.__tsfx=sfx;
var SCALE=[261.63,293.66,329.63,392,440,523.25,587.33];
var CH=[[110,164.81,261.63],[87.31,130.81,261.63],[98,146.83,246.94],[130.81,196,329.63]];
var nextN=0,nextP=0,MEL=null;
function ctxThink(){
if(document.querySelector('#caroUI.on,#olPick.on,#olUI.on,#olSpec.on,#caroHelp.on'))return true;
var m=$('menu');return !!(m&&m.classList.contains('tt'));
}
function musicFile(want,lvl){
if(!MEL){MEL=new Audio(FILES.music);MEL.loop=true;MEL.preload='auto';MEL.volume=0}
var v=MEL.volume,tg=want?lvl:0;
v+=(tg-v)*.25;if(Math.abs(tg-v)<.01)v=tg;
MEL.volume=Math.max(0,Math.min(1,v));
if(want&&unlocked&&MEL.paused){var p=MEL.play();if(p&&p.catch)p.catch(function(){})}
if(!want&&v<=.001&&!MEL.paused)MEL.pause();
}
function tick(){
var c=ctxThink();window.__thinkMode=c;
var P=pv(),want=c&&!document.hidden&&P.on&&P.m>0,lvl=want?P.m*.55:0;
if(FILES.music){musicFile(want,lvl);return}
if(!AC||!MG)return;
var now=AC.currentTime;
MG.gain.setTargetAtTime(lvl,now,want?.8:.25);
if(want&&AC.state==='running'){
if(now>=nextN){
env(SCALE[Math.floor(Math.random()*SCALE.length)],4.2,'sine',.07,.5,0,null,MG);
nextN=now+2.8+Math.random()*3.2;
}
if(now>=nextP){
var ch=CH[Math.floor(Math.random()*CH.length)];
ch.forEach(function(f){env(f,10,'triangle',.03,2,0,null,MG)});
nextP=now+11+Math.random()*5;
}
}
}
setInterval(tick,250);
new MutationObserver(function(){window.__thinkMode=ctxThink()}).observe(document.body,{attributes:true,subtree:true,attributeFilter:['class']});
window.__thinkMode=ctxThink();
['pointerup','touchend','click','keydown'].forEach(function(n){
addEventListener(n,function(){unlocked=true;ac();resume();Object.keys(FILES).forEach(function(k){if(k!=='music')loadFile(FILES[k])})},{capture:true,passive:true});
});
document.addEventListener('click',function(e){
var b=e.target.closest&&e.target.closest('#caroUI button,#olPick button,#olUI button,#caroHelp button,#olSpec button');
if(b)sfx('click');
},true);
var prev=null,h0=window.__olHook;
window.__olHook=function(R,role){
if(h0)h0(R,role);
try{track(R,role)}catch(e){}
};
function track(R,role){
var cur={
key:R.id+'|'+role,st:R.status,
filled:(R.board||'').replace(/\./g,'').length,
guest:!!R.guest,gr:!!R.gr,left:R.left||''
};
var p=prev;prev=cur;
if(!p||p.key!==cur.key)return;
if(cur.filled>p.filled&&R.last>=0){
sfx(R.board.charAt(R.last)==='X'?'placeX':'placeO');
}
if(cur.guest&&!p.guest&&role==='X')sfx('join');
if(cur.gr!==p.gr&&cur.guest&&R.status!=='play')sfx('ready');
if(cur.st==='play'&&p.st!=='play')sfx('start');
if(cur.left&&!p.left&&cur.left!==role){
sfx('leave');
if(R.winner===role)sfx('win',.35);
}else if(cur.st==='done'&&p.st!=='done'){
sfx(R.winner==='D'?'draw':(R.winner===role?'win':'lose'),.22);
}
}
})();
