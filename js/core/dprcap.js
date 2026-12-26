/* tách từ index.html, dòng 611 */
(()=>{
let W=400,H=640;const GOAL=1000;
const cv=document.getElementById('c'),ctx=cv.getContext('2d');
let dpr=Math.min(window.devicePixelRatio||1,window.__DPRCAP||2);
function fit(){
const wrap=document.getElementById('wrap');
const vw=Math.max(200,document.body.clientWidth||innerWidth),
vh=Math.max(300,Math.min(document.body.clientHeight||innerHeight,innerHeight));
wrap.style.width=vw+'px';wrap.style.height=vh+'px';
const a=vw/vh;
if(a<=.625){W=400;H=Math.round(400/a)}else{H=640;W=Math.round(640*a)}
dpr=Math.min(window.devicePixelRatio||1,window.__DPRCAP||2);const k=Math.min(window.__QK||1.75,Math.max(window.__QMIN||1,vw*dpr/W));
cv.width=Math.round(W*k);cv.height=Math.round(H*k);
ctx.setTransform(k,0,0,k,0,0);
try{clouds.forEach(c=>{c.x=Math.random()*W})}catch(e){}
}
fit();
addEventListener('resize',()=>{try{fit();if(st==='menu'&&P)reset()}catch(e){}});
addEventListener('orientationchange',()=>setTimeout(()=>{try{fit();if(st==='menu'&&P)reset()}catch(e){}},200));
const $=id=>document.getElementById(id);
const D=o=>Object.assign({dvJumpPow:8,dvTrap:1,dvTrapDmg:1,dvKillPts:10,dvStarPts:5,dvSlowSec:6,dvSlowMul:.35,dvSlowW:1,dvStarW:1,dvTrapSpikeW:1,dvTrapSawW:1,dvTrapFireW:1,obs:true,lives:3,mv:1,brk:1,mvSpd:1,rockInt:1,rockSpd:1,monEvery:40,shoot:1,gap:1,allBrk:false,hitMax:5,goal:1000,jump:1,grav:1,bg:'',desc:'',monStart:35,monChance:1,monSpd:1,bulSpd:1,lifeEvery:150,rocketEvery:100,springEvery:50,shieldEvery:40,springSec:5,shieldSec:5,springPow:18.4,rocketSteps:100,lifeGain:1,itemLife:0,brkJumps:2,platW:1,rockStart:0,fsMonEvery:8,fsMaxMon:3,fsMonHp:3,fsItemEvery:6,fsGunSec:10,fsItemLife:6,fsBombEvery:9,fsBombSpd:2.6,fsBombR:70,fsBombDmg:1,fsBombMark:true,fsPSpd:1,fsScoreSec:3,fsKillPts:10,fsItemPts:5,fsGunRate:3.75,fsGunDmg:1,fsJump:true,fsJumpPow:11,fsGrav:1,fsAirJumps:0,fsHeartW:1,fsShieldW:1,fsGunW:1,rockFrom:0,rockTo:0,rockCond:0,rockNum:1,monFrom:0,monTo:0,monCond:0,monNum:1,springFrom:0,springTo:0,springCond:0,springNum:1,shieldFrom:0,shieldTo:0,shieldCond:0,shieldNum:1,rocketFrom:0,rocketTo:0,rocketCond:0,rocketNum:1,lifeFrom:0,lifeTo:0,lifeCond:0,lifeNum:1,bombFrom:0,bombTo:0,bombCond:0,bombNum:1,itemFrom:0,itemTo:0,itemCond:0,itemNum:1},o);
const DIFF={
sd:D({name:'Siêu dễ',desc:'Không có chướng ngại vật, vô hạn mạng, không có bậc di chuyển hoặc bậc vỡ.',obs:false,lives:Infinity,mv:0,brk:0}),
de:D({name:'Dễ',desc:'Ít chướng ngại vật, ít bậc vỡ, ít bậc di chuyển và di chuyển chậm.',mv:.5,brk:.4,mvSpd:.6,rockInt:1.7,rockSpd:.9,monEvery:60}),
bt:D({name:'Bình thường',desc:'Độ khó cân bằng như bản gốc.'}),
kho:D({name:'Khó',desc:'Đá rơi nhanh hơn 5%, nhiều bậc vỡ hơn 10%, quái bắn nhanh hơn 5%.',rockSpd:1.05,brk:1.1,shoot:1.05}),
hell:D({name:'Địa ngục',desc:'',lives:2,rockSpd:1.1,shoot:1.1,gap:.92,allBrk:true})
};
let sens=1.4,dk='bt',cfg;
try{const S=JSON.parse(localStorage.getItem('skyhop_set')||'{}');if(S.sens)sens=S.sens;if(DIFF[S.dk])dk=S.dk}catch(e){}
cfg=DIFF[dk];
function saveSet(){try{localStorage.setItem('skyhop_set',JSON.stringify({sens,dk}))}catch(e){}}
let best=0;function loadBest(){best=0;if(window.__side)window.__side();try{best=+localStorage.getItem('skyhop_best_'+dk)||0}catch(e){}}loadBest();
let st='menu',P,plats,rocks,warns,camY,score,speed,revived,won,inv,spawnT,nextY,last,lastPlat,lives,sp,shT,rk,rkGoal,hits,pid,lastBrk,mons,bul,fx,dir=0,keyL=0,keyR=0,touch=0,clouds=[];
for(let i=0;i<7;i++)clouds.push({x:Math.random()*W,y:Math.random()*H,s:.5+Math.random()});
function show(p){$('ui').style.display=p?'flex':'none';onShow(p);['menu','pause','over','win','settings','name','lb','admin','modes','help','themeBox'].forEach(k=>$(k).classList.toggle('on',k===p))}
const LV=n=>n===Infinity?'∞':n;
function hud(){const t=(TEST?'🧪TEST  ':'')+'❤ '+LV(lives)+(sp>0?'  ⏫'+Math.ceil(sp/60)+'s':'')+(shT>0?'  🛡'+Math.ceil(shT/60)+'s':'')+(rk>0?'  🚀':'')+(gunT>0?'  🔫'+Math.ceil(gunT/60)+'s':'')+(dvSlowT>0?'  ❄'+Math.ceil(dvSlowT/60)+'s':'')+(hits?'  💥'+hits+'/'+cfg.hitMax:'');const e=$('sp');if(e._t!==t){e._t=t;e.textContent=t}}
function refresh(){[['sprTxt','springSec'],['shTxt','shieldSec'],['rkTxt','rocketSteps']].forEach(([i,k])=>{const e=$(i);if(e&&cfg)e.textContent=cfg[k]});const _g=$('goalTxt');if(_g&&cfg)_g.textContent=cfg.goal;const _e=$('hitTxt');if(_e&&cfg)_e.textContent=cfg.hitMax;$('sc').textContent=score|0;$('bs').textContent='Kỷ lục: '+best;hud();$('menuBest').textContent='Điểm cao nhất ('+cfg.name+(cfg.dv?' · Sky Deep':cfg.fs?' · Falling sky':' · Sky Jump')+'): '+best+(bestT(dk)?' · '+fmtS(bestT(dk)):'')}
let lastX=0;
function platX(w){
if(W<=520)return Math.random()*(W-w);
let x=lastX+(Math.random()-.5)*440-w/2;
x=Math.max(0,Math.min(W-w,x));lastX=x+w/2;return x;
}
function addPlat(){
const w=Math.max(50,72-score*.02)*cfg.platW,gap=(Math.min(125,68+score*.05)+Math.random()*14)*cfg.gap;
nextY-=gap;
pid++;
const mv=Math.random()<Math.min(.35,score/1500)*cfg.mv;
const brk=cfg.allBrk||(cfg.brk>0&&!mv&&!lastBrk&&pid>10&&Math.random()<Math.min(.25,.08+score/2500)*cfg.brk);
lastBrk=brk;
const p={x:platX(w),y:nextY,oy:nextY,w,passed:false,mv,brk,jumps:0,dead:false,item:null,vx:mv?(Math.random()<.5?-1:1)*(1+Math.random()*1.2)*cfg.mvSpd:0};
if(!brk||cfg.allBrk){
const hit=(n,o,e)=>n>0&&(((pid-o)%n)+n)%n<Math.min(n,gnum(e))&&gate(e);if(hit(cfg.lifeEvery,90,'life'))p.item='life';
else if(hit(cfg.rocketEvery,55,'rocket'))p.item='rocket';
else if(hit(cfg.springEvery,20,'spring'))p.item='spring';
else if(hit(cfg.shieldEvery,10,'shield'))p.item='shield';
}
plats.push(p);
if(cfg.obs&&cfg.monEvery>0&&pid>=cfg.monStart&&pid%cfg.monEvery===25%cfg.monEvery&&Math.random()<cfg.monChance&&gate('mon'))for(let q=gnum('mon');q-->0;)mons.push({x:W<=520?60+Math.random()*(W-120):Math.max(60,Math.min(W-100,p.x+p.w/2+(Math.random()-.5)*340)),y:nextY+gap/2-19,vx:(Math.random()<.5?-1:1)*(.8+Math.random()*.6)*cfg.monSpd,t:60});
}
function reset(){playT=0;scoreT=0;
score=0;speed=1;won=false;inv=0;spawnT=120;camY=0;rocks=[];warns=[];lives=cfg.lives;sp=0;shT=0;rk=0;rkGoal=0;hits=0;pid=0;lastBrk=false;mons=[];bul=[];fx=[];
plats=[{x:0,y:H-30,w:W,passed:true,mv:false,vx:0}];nextY=H-30;lastX=W/2;lastPlat=plats[0];
while(nextY>-200)addPlat();
P={x:W/2-17,y:H-30-34,vx:0,vy:-13,w:34,h:34};
refresh();
}
function start(){reset();st='play';show(null);$('pauseBtn').style.visibility='visible'}
function die(){try{submitScore()}catch(e){}
st='over';
recT();if(!TEST&&score>best){best=score|0;try{(TEST||localStorage.setItem('skyhop_best_'+dk,best))}catch(e){}}
$('overS').textContent=score|0;$('overB').textContent='Kỷ lục: '+best+(bestT(dk)?' ('+fmtS(bestT(dk))+')':'');$('overTm').textContent='Thời gian: '+fmtS(playT)+' · Đạt điểm cuối lúc '+fmtS(scoreT);
$('reviveBtn').style.display=lives>0?'flex':'none';$('reviveBtn').textContent='💖 Hồi sinh (còn '+LV(lives)+' lần đau khổ)';
$('overT').textContent=lives>0?'Chỉ có thế thôi à =))':'Hết cứu!';
refresh();show('over');
}
function revive(){
let p=lastPlat;if(p.dead){p.dead=false;p.y=p.oy}if(p.y>camY+H*.85||p.y<camY){const c=plats.filter(q=>!q.dead&&q.y>camY+H*.3&&q.y<camY+H*.8);if(c.length)p=c.reduce((a,b)=>a.y>b.y?a:b)}lastPlat=p;p.jumps=0;p.brk=false;p.mv=false;p.vx=0;p.safe=true;if(!plats.includes(p))plats.push(p);lives--;speed=1;hits=0;rk=0;bul=[];mons=mons.filter(m=>Math.abs(m.y-p.y)>200);
P.x=p.x+p.w/2-P.w/2;P.y=p.y-P.h;P.vy=-13;P.vx=0;
camY=Math.min(camY+H*.2,p.y-H*.6);
rocks=[];warns=[];inv=150;spawnT=150;
st='play';show(null);refresh();
}
function pause(){keyL=keyR=0;if(st==='play'){st='pause';show('pause')}}
function resume(){st='play';show(null)}
function boom(x,y){for(let i=0;i<(window.__GFX?window.__GFX.boom:8);i++)fx.push({x,y,vx:(Math.random()-.5)*6,vy:-Math.random()*4,l:25})}
function update(dt){playT+=RT;
const d=(keyR-keyL)||touch;
if(d){tx=null;P.vx+=((d*6.5)-P.vx)*.6*Math.min(dt,1.6)}
else if(tx!==null){P.vx=Math.max(-20,Math.min(20,(tx-(P.x+P.w/2))*.4))}
else P.vx*=.7;
P.x+=P.vx*dt;
if(P.x>W){P.x=-P.w;if(tx!==null)tx-=W+P.w}if(P.x<-P.w){P.x=W;if(tx!==null)tx+=W+P.w}
if(rk>0){P.vy=-22;if(score>=rkGoal){rk=0;P.vy=-10;inv=90}}
const prevB=P.y+P.h;
P.vy+=.5*cfg.grav*dt;P.y+=P.vy*dt;
for(const p of plats){
if(p.mv){p.x+=p.vx*dt;if(p.x<0){p.x=0;p.vx=Math.abs(p.vx)}else if(p.x+p.w>W){p.x=W-p.w;p.vx=-Math.abs(p.vx)}}
if(p.dead)p.y+=7*dt;
if(!p.dead&&P.vy>0&&prevB<=p.y+6&&P.y+P.h>=p.y&&P.x+P.w>p.x+4&&P.x<p.x+p.w-4){P.y=p.y-P.h;P.vy=(sp>0?-cfg.springPow:-13)*cfg.jump;lastPlat=p;if(p.brk){p.jumps++;if(p.jumps>=cfg.brkJumps){p.dead=true;boom(P.x+17,p.y)}}}
if(!p.passed&&p.y>P.y+P.h){p.passed=true;score++;scoreT=playT;refresh();
if(score>=cfg.goal&&!won){won=true;st='win';try{submitScore()}catch(e){}recT();if(!TEST&&score>best){best=score;try{(TEST||localStorage.setItem('skyhop_best_'+dk,best))}catch(e){}}refresh();$('winTm').textContent='Thời gian: '+fmtS(scoreT);winBox();show('win');return}}
}
if(P.y-camY<H*.4)camY=P.y-H*.4;
while(nextY>camY-150)addPlat();
plats=plats.filter(p=>p.y<camY+H+300);mons=mons.filter(m=>m.y<camY+H+300);
if(inv>0)inv-=dt;
spawnT-=dt;
if(spawnT<=0&&cfg.obs&&score>=cfg.rockStart&&gate('rock')){
spawnT=Math.max(28,95-score*.07)*(.8+Math.random()*.4)*cfg.rockInt;
const n=(1+(score>300&&Math.random()<.4?1:0)+(score>700&&Math.random()<.4?1:0))*Math.max(1,Math.round(W/450))*gnum('rock');
for(let i=0;i<n;i++)warns.push({x:20+Math.random()*(W-40),t:45});
}
for(let i=warns.length-1;i>=0;i--){const w=warns[i];w.t-=dt;
if(w.t<=0){rocks.push({x:w.x,y:camY-30,vy:(3+Math.min(3,score/300)+Math.random())*cfg.rockSpd,r:13+Math.random()*5,rot:0});warns.splice(i,1)}}
for(let i=rocks.length-1;i>=0;i--){const r=rocks[i];r.y+=r.vy*dt;r.rot+=.08*dt;
if(r.y-camY>H+40){rocks.splice(i,1);continue}
if(inv<=0){const cx=Math.max(P.x,Math.min(r.x,P.x+P.w)),cy=Math.max(P.y,Math.min(r.y,P.y+P.h));
if((cx-r.x)**2+(cy-r.y)**2<(r.r-2)**2){if(shT>0||rk>0){boom(r.x,r.y);rocks.splice(i,1);continue}
if(P.vy>0&&prevB<=r.y-r.vy*dt+r.r*.6){boom(r.x,r.y);rocks.splice(i,1);P.vy=(sp>0?-cfg.springPow:-13)*cfg.jump;continue}
die();return}}}
if(sp>0)sp-=dt;if(shT>0)shT-=dt;
for(const p of plats){if(!p.item)continue;if(cfg.itemLife>0){if(p.itemT===undefined){if(p.y-camY>-10)p.itemT=cfg.itemLife*60}else{p.itemT-=dt;if(p.itemT<=0){p.item=null;continue}}}const ix=p.x+p.w/2-12,iy=p.y-30;
if(P.x<ix+24&&P.x+P.w>ix&&P.y<iy+24&&P.y+P.h>iy){
if(p.item==='spring')sp=cfg.springSec*60;else if(p.item==='shield')shT=cfg.shieldSec*60;else if(p.item==='rocket'){rk=1;rkGoal=score+cfg.rocketSteps}else lives+=cfg.lifeGain;
p.item=null}}
for(let i=mons.length-1;i>=0;i--){const m=mons[i];m.x+=m.vx*dt;if(m.x<20||m.x>W-58)m.vx*=-1;
if(m.y>camY&&m.y<camY+H*.9){m.t-=dt;if(m.t<=0){m.t=130/cfg.shoot;const dx=P.x+17-(m.x+19),dy=P.y+17-(m.y+19),l=Math.hypot(dx,dy)||1;bul.push({x:m.x+19,y:m.y+19,vx:dx/l*.75*cfg.shoot*cfg.bulSpd,vy:dy/l*.75*cfg.shoot*cfg.bulSpd})}}
if(P.x<m.x+38&&P.x+P.w>m.x&&P.y<m.y+38&&P.y+P.h>m.y&&(rk>0||(P.vy>0&&prevB<=m.y+14))){
boom(m.x+19,m.y+19);mons.splice(i,1);if(rk<=0)P.vy=(sp>0?-cfg.springPow:-13)*cfg.jump}}
for(let i=bul.length-1;i>=0;i--){const b=bul[i];b.x+=b.vx*dt;b.y+=b.vy*dt;
if(b.y-camY>H+40||b.y<camY-200){bul.splice(i,1);continue}
if(inv<=0&&Math.abs(b.x-(P.x+17))<20&&Math.abs(b.y-(P.y+17))<20){
bul.splice(i,1);boom(b.x,b.y);
if(shT<=0&&rk<=0){hits++;if(hits>=cfg.hitMax){hud();die();return}}}}
for(const f of fx){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=.2*dt;f.l-=dt}
fx=fx.filter(f=>f.l>0);
hud();
if(P.y-camY>H)die();
}
function rr(x,y,w,h,r){r=Math.min(r,w/2,h/2);ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
function draw(){
const g=ctx.createLinearGradient(0,0,0,H);
const t=Math.min(1,score/cfg.goal);
g.addColorStop(0,`rgb(${120-90*t|0},${190-120*t|0},${255-100*t|0})`);g.addColorStop(1,'#dff1ff');
if(dk==='hell'){const h=ctx.createLinearGradient(0,0,0,H);h.addColorStop(0,'#12020a');h.addColorStop(.6,'#4a0a0a');h.addColorStop(1,'#b3200a');ctx.fillStyle=h}else ctx.fillStyle=g;
ctx.fillRect(0,0,W,H);drawBg();skMark();
ctx.fillStyle=dk==='hell'?'rgba(255,90,20,.3)':'rgba(255,255,255,.7)';
for(const c of (window.__ULTRA?[]:clouds)){const y=((c.y-(camY||0)*.2*c.s)%(H+60)+(H+60))%(H+60)-30;
if(TX('cloud',c.x-45*c.s,y-22*c.s,100*c.s,40*c.s))continue;ctx.beginPath();ctx.ellipse(c.x,y,40*c.s,14*c.s,0,0,7);ctx.ellipse(c.x+22*c.s,y-8*c.s,24*c.s,13*c.s,0,0,7);ctx.fill()}
if(dk==='hell')lava();
if(!plats)return;
for(const p of plats){const y=p.y-camY;if(y<-20||y>H+20)continue;if(TX(p.brk?'platBrk':p.mv?'platMove':'plat',p.x,y-3,p.w,18)){drawPlatExtra(p,y);continue}
ctx.fillStyle=dk==='hell'?(p.mv?(p.jumps?'#7a1d12':'#a3281c'):(p.jumps?'#4a2418':'#6b3a26')):p.brk?(p.jumps?'#a86a35':'#c98d4e'):p.mv?'#3b82d6':'#4cb86f';rr(p.x,y,p.w,12,6);ctx.fill();
ctx.strokeStyle=dk==='hell'?'#ff7a2a':'rgba(20,38,58,.3)';ctx.lineWidth=1.5;ctx.stroke();drawPlatExtra(p,y)}
drawExtras();
for(const w of warns){const a=.5+.5*Math.sin(w.t*.5);ctx.fillStyle=`rgba(230,50,40,${a})`;
ctx.beginPath();ctx.moveTo(w.x,62);ctx.lineTo(w.x-11,82);ctx.lineTo(w.x+11,82);ctx.closePath();ctx.fill();
ctx.fillStyle='#fff';ctx.font='bold 13px sans-serif';ctx.textAlign='center';ctx.fillText('!',w.x,79)}
for(const r of rocks){const y=r.y-camY;ctx.save();ctx.translate(r.x,y);ctx.rotate(r.rot);if(TX('rock',-r.r*1.15,-r.r*1.15,r.r*2.3,r.r*2.3))ctx.globalAlpha=0;
ctx.fillStyle='#7a7f87';ctx.strokeStyle='#16324a';ctx.lineWidth=2.5;ctx.beginPath();
for(let i=0;i<7;i++){const a=i/7*6.283,rad=r.r*(i%2?.85:1.05);ctx[i?'lineTo':'moveTo'](Math.cos(a)*rad,Math.sin(a)*rad)}
ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#a4a9b0';ctx.beginPath();ctx.arc(-r.r*.3,-r.r*.3,r.r*.25,0,7);ctx.fill();ctx.restore()}
if(P&&!(inv>0&&Math.floor(inv/6)%2)){
const y=P.y-camY;const _pt=TX('player',P.x-4,y-6,P.w+8,P.h+10);if(_pt)ctx.globalAlpha=0;ctx.fillStyle=heroFill(y);ctx.strokeStyle='rgba(20,38,58,.55)';ctx.lineWidth=2;
rr(P.x,y,P.w,P.h,12);ctx.fill();ctx.stroke();
ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(P.x+11,y+13,5,0,7);ctx.arc(P.x+24,y+13,5,0,7);ctx.fill();
ctx.fillStyle='#16324a';const o=P.vx>.5?1.5:P.vx<-.5?-1.5:0;
ctx.beginPath();ctx.arc(P.x+11+o,y+14,2.3,0,7);ctx.arc(P.x+24+o,y+14,2.3,0,7);ctx.fill();
ctx.fillRect(P.x+12,y+24,10,2.5);ctx.globalAlpha=1;
if(sp>0){ctx.strokeStyle='#e0402a';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(P.x+10,y+P.h);for(let i=1;i<=4;i++)ctx.lineTo(P.x+(i%2?24:10),y+P.h+i*3);ctx.stroke()}
if(rk>0){ctx.fillStyle='#ff9d2e';ctx.beginPath();ctx.moveTo(P.x+8,y+P.h);ctx.lineTo(P.x+17,y+P.h+28+Math.random()*10);ctx.lineTo(P.x+26,y+P.h);ctx.fill();if(!TX('rocket',P.x-4,y-36,42,42)){ctx.font='30px serif';ctx.textAlign='center';ctx.fillText('🚀',P.x+17,y-2)}}
if(shT>0&&(shT>60||Math.floor(shT/5)%2)){ctx.strokeStyle='rgba(60,200,255,.9)';ctx.fillStyle='rgba(60,200,255,.2)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(P.x+17,y+17,28,0,7);ctx.fill();ctx.stroke()}}
}
function lava(){const t=performance.now()/500;
ctx.fillStyle='#ffb02e';
for(let i=0;i<22;i++){const x=(i*53+Math.sin(t+i)*14+400)%W,y=H-((t*45*(.6+i%4*.3)+i*67)%H);ctx.fillRect(x,y,2.5,2.5)}
ctx.fillStyle='#d62a0b';ctx.beginPath();ctx.moveTo(0,H);
for(let x=0;x<=W;x+=16)ctx.lineTo(x,H-30+Math.sin(x/28+t*2)*7);
ctx.lineTo(W,H);ctx.fill();
ctx.fillStyle='#ff9a2e';ctx.beginPath();ctx.moveTo(0,H);
for(let x=0;x<=W;x+=16)ctx.lineTo(x,H-14+Math.sin(x/20-t*2.4)*5);
ctx.lineTo(W,H);ctx.fill()}
const ICON={spring:'⏫',rocket:'🚀',shield:'🛡',life:'❤'};
function drawPlatExtra(p,y){
if(p.brk&&p.jumps===1){ctx.strokeStyle='#16324a';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(p.x+p.w*.45,y);ctx.lineTo(p.x+p.w*.5,y+6);ctx.lineTo(p.x+p.w*.42,y+12);ctx.stroke()}
if(p.item&&!(p.itemT<90&&Math.floor(p.itemT/6)%2)){if(!TX(p.item,p.x+p.w/2-14,y-30,28,28)){ctx.font='22px serif';ctx.textAlign='center';ctx.fillText(ICON[p.item],p.x+p.w/2,y-8)}}
}
function drawExtras(){
for(const m of mons){const y=m.y-camY;if(y<-50||y>H+50)continue;ctx.save();if(TX('mon',m.x-5,y-8,48,52))ctx.globalAlpha=0;
ctx.fillStyle='#8a4fd6';ctx.strokeStyle='#16324a';ctx.lineWidth=3;
ctx.beginPath();ctx.arc(m.x+19,y+21,19,0,7);ctx.fill();ctx.stroke();
ctx.beginPath();ctx.moveTo(m.x+6,y+8);ctx.lineTo(m.x+3,y-4);ctx.lineTo(m.x+14,y+4);ctx.moveTo(m.x+32,y+8);ctx.lineTo(m.x+35,y-4);ctx.lineTo(m.x+24,y+4);ctx.stroke();
ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(m.x+12,y+19,5,0,7);ctx.arc(m.x+26,y+19,5,0,7);ctx.fill();
ctx.fillStyle='#c1121f';ctx.beginPath();ctx.arc(m.x+12,y+20,2.5,0,7);ctx.arc(m.x+26,y+20,2.5,0,7);ctx.fill();
ctx.fillStyle='#16324a';ctx.fillRect(m.x+12,y+30,14,3);ctx.restore()}
for(const b of bul){if(TX('bul',b.x-9,b.y-camY-9,18,18))continue;ctx.fillStyle='#ff3b3b';ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.beginPath();ctx.arc(b.x,b.y-camY,6,0,7);ctx.fill();ctx.stroke()}
ctx.fillStyle='#ffd23f';for(const f of fx){ctx.globalAlpha=Math.max(0,Math.min(1,f.l/22));ctx.beginPath();ctx.arc(f.x,f.y-camY,1+3*Math.min(1,f.l/30),0,7);ctx.fill()}ctx.globalAlpha=1;
}
function fmtS(t){t=Math.max(0,+t||0);return Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')+'.'+Math.floor(t*10%10)}
function bestT(k){try{return +localStorage.getItem('skyhop_bt_'+k)||0}catch(e){return 0}}
function recT(){if(TEST)return;try{const k='skyhop_bt_'+dk,o=+localStorage.getItem(k)||0;if(score>0&&(score>best||(score===best&&(!o||scoreT<o))))localStorage.setItem(k,scoreT.toFixed(2))}catch(e){}}
function tickTm(){const e=$('tmv');if(!e)return;const t=fmtS(playT);if(e._t!==t){e._t=t;e.textContent=t}}
function loop(ts){
const raw=(ts-(last||ts))/16.667,dt=Math.min(2.5,raw)*speed;last=ts;RT=Math.min(raw,30)/60;
if(st==='play')(cfg.fs?updateFS:update)(dt);tickTm();
(cfg.fs?drawFS:draw)();requestAnimationFrame(loop);
}
addEventListener('keydown',e=>{if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
if(e.code==='ArrowLeft'||e.code==='KeyA')keyL=1;
if(e.code==='ArrowRight'||e.code==='KeyD')keyR=1;
if(e.code==='KeyP'||e.code==='Escape'){st==='play'?pause():st==='pause'&&resume()}
});
addEventListener('keyup',e=>{
if(e.code==='ArrowLeft'||e.code==='KeyA')keyL=0;
if(e.code==='ArrowRight'||e.code==='KeyD')keyR=0;
});
let tx=null,lx=null;const setTouch=e=>{if(lx===null)return;if(tx===null)tx=P?P.x+P.w/2:W/2;const r=cv.getBoundingClientRect();tx+=(e.clientX-lx)*W/r.width*sens;lx=e.clientX};
cv.addEventListener('pointerdown',e=>{if(e.button!==0)return;lx=e.clientX;tx=P?P.x+P.w/2:W/2;cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointermove',setTouch);
['pointerup','pointercancel'].forEach(n=>cv.addEventListener(n,()=>{touch=0;lx=null;tx=null}));
addEventListener('blur',()=>{keyL=keyR=0;lx=null;tx=null;pause()});
$('pauseBtn').onclick=pause;
$('ui').addEventListener('click',e=>{
const t=e.target.closest&&e.target.closest('[data-a]'),a=t&&t.dataset.a;if(!a)return;
if(a==='play')start();else if(a==='pick')pickPlay();else if(a==='help')openP('help');
else if(a==='resume')resume();
else if(a==='revive')revive();else if(a==='settings')openSet();else if(a==='back')closeSet();
else if(a==='menu'&&TEST){endTest()}else if(a==='menu'){const go=()=>{st='menu';reset();$('pauseBtn').style.visibility='hidden';refresh();show('menu')};st==='play'||st==='pause'?window.__askLeave(go):go()}
});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
let setFrom='menu';
const dgrid=$('diffs');
function paintSet(){
dgrid.querySelectorAll('.dbtn').forEach(b=>b.classList.toggle('sel',b.dataset.k===dk));
$('diffDesc').textContent=cfg.desc;$('diffDesc').style.display=cfg.desc?'block':'none';
$('sens').value=sens;$('sensV').textContent=(+sens).toFixed(1);
const lock=setFrom==='pause';dgrid.classList.toggle('lock',lock);$('lockNote').style.display=lock?'block':'none';
}
function buildDiffs(){dgrid.innerHTML='';for(const k in DIFF){const b=document.createElement('button');b.className='dbtn';b.dataset.k=k;b.textContent=DIFF[k].name;
b.onclick=()=>{if(setFrom==='pause')return;dk=k;cfg=DIFF[k];saveSet();loadBest();reset();paintSet()};dgrid.appendChild(b)}paintSet()}buildDiffs();
$('sens').addEventListener('input',e=>{sens=+e.target.value;saveSet();paintSet()});
function openSet(){setFrom=st==='pause'?'pause':'menu';paintSet();show('settings')}
function closeSet(){show(setFrom)}
window.__openTheme=function(){setFrom='menu';if(window.__gfxBuild)window.__gfxBuild();show('themeBox')};
const FB={db:'https://sky-nohope-default-rtdb.asia-southeast1.firebasedatabase.app',key:'AIzaSyA7DnOWgebkuOn19Ps9KLO80CzWqBY14E0',get admin(){return (function(P,k){var s='';for(var i=0;i<P.length;i++)for(var j=0;j<P[i].length;j++)s+=String.fromCharCode(P[i][j]^k);return s})([[58,63,54,50],[53,27,40,48],[34,53],[52,51,52,43],[62,117],[55,52,56,58],[55]],91)}},FBOK=!!FB.db&&!/YOUR/.test(FB.db);
const SKY=o=>D(Object.assign({fs:true,lives:3,hitMax:5,goal:1000},o));
DIFF.fs_sd=SKY({name:'Siêu dễ',desc:'Không đá, quái, bom; vô hạn mạng. Chỉ việc nhặt vật phẩm.',obs:false,lives:Infinity,hitMax:10});
DIFF.fs_de=SKY({name:'Dễ',desc:'Đá rơi thưa và chậm, ít quái, bom ít và nổ nhỏ.',lives:5,hitMax:7,rockInt:1.7,rockSpd:.85,shoot:.8,bulSpd:.8,monSpd:.8,fsMonEvery:14,fsMaxMon:2,fsMonHp:2,fsItemEvery:4,fsBombEvery:16,fsBombSpd:2,fsBombR:55,fsBombDmg:1});
DIFF.sky=SKY({name:'Bình thường',desc:'Thiên đường: đứng dưới đất, né đá, đạn quái và bom; nhặt giáp, máu, súng từ trời rơi.'});
DIFF.fs_kho=SKY({name:'Khó',desc:'Đá nhanh hơn, quái trâu và bắn nhanh hơn, bom dày hơn.',rockInt:.9,rockSpd:1.05,shoot:1.05,fsMonEvery:6,fsMaxMon:4,fsMonHp:4,fsItemEvery:8,fsBombEvery:6.5,fsBombSpd:3,fsBombR:80});
DIFF.fs_cd=SKY({name:'Cực đoan',desc:'Mưa đá, nhiều quái, bom từng cặp nổ lớn. Chỉ 2 mạng.',lives:2,rockInt:.75,rockSpd:1.2,shoot:1.25,bulSpd:1.2,monSpd:1.2,fsMonEvery:4.5,fsMaxMon:5,fsMonHp:5,fsItemEvery:9,fsItemLife:4,fsGunSec:8,shieldSec:4,fsBombEvery:4.5,fsBombSpd:3.4,fsBombR:90,fsBombDmg:2,bombNum:2});
DIFF.fs_hell=SKY({name:'Địa ngục',desc:'Bầu trời rực lửa: đá, đạn, bom dồn dập. Chỉ 1 mạng, 4 máu.',lives:1,hitMax:4,rockInt:.55,rockSpd:1.4,shoot:1.5,bulSpd:1.4,monSpd:1.4,fsMonEvery:3,fsMaxMon:6,fsMonHp:6,fsItemEvery:12,fsItemLife:3,fsGunSec:6,shieldSec:3,fsBombEvery:3,fsBombSpd:4,fsBombR:100,fsBombDmg:2,bombNum:3});
const BASE={};for(const k in DIFF)BASE[k]=Object.assign({},DIFF[k]);
let RT=0,playT=0,scoreT=0,ret='menu',ADM=null,CF={v:null},LB={v:null},myName='',me='',tab='pl',aMode='bt',eMode='bt',lbM=null;/*MODACC-v1*/const MODMAIL='mod@skynohope.local';window.__isAdm=function(){return !!ADM&&ADM.role==='admin'};window.__isMod=function(){return !!ADM&&ADM.role==='mod'};window.__isStaff=function(){return !!ADM};/*MODPANEL-v1*/window.__modCan=function(k){if(!ADM)return false;if(ADM.role==='admin')return true;const c=CF.v||{};return ADM.role==='mod'&&c.modOff!==true&&!(c.modPerm&&c.modPerm[k]===false)};window.__role=function(){return ADM?ADM.role:''};window.__admTok=function(){return token()};window.__admLogin=function(pw,em){return login(pw,em||undefined)};window.__admOut=function(){ADM=null};
try{myName=localStorage.getItem('skyhop_name')||'';me=localStorage.getItem('skyhop_uid')||''}catch(e){}
if(!me){me='p'+Date.now().toString(36)+Math.random().toString(36).slice(2,8);try{localStorage.setItem('skyhop_uid',me)}catch(e){}}
const h=(t,a,...k)=>{const e=Object.assign(document.createElement(t),a);e.append(...k);return e};
const btn=(t,fn,c)=>h('button',{className:c||'btn',textContent:t,onclick:fn});
const isOn=id=>$(id).classList.contains('on');
const err=e=>alert('Lỗi: '+(e&&e.message||e));
const fmtT=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
const PF=[["obs", "Có chướng ngại (đá/quái)", "b", null, null, null, "Bật: đá rơi và yêu quái hoạt động theo các mục bên dưới. Tắt: không có đá và quái nào (các thông số đá/quái bị bỏ qua); vật phẩm và bậc đặc biệt vẫn có.", "1. Luật chơi chung", "Bật"], ["lives", "Số lần hồi sinh (999 = ∞)", "n", 1, 0, 999, "Số lần bấm Hồi sinh sau khi chết (mỗi lần trừ 1; hồi sinh trên bậc gần nhất, bất tử 2,5 giây). 0 = chết là hết. Nhập 999 trở lên = vô hạn (hiện ∞). Giá trị 100–998 bị ép về 99.", "1. Luật chơi chung", 3], ["goal", "Điểm tối đa của màn", "n", 10, 10, 50000, "Đạt đủ số điểm này (1 điểm = vượt qua 1 bậc) thì hiện thông báo thắng đúng 1 lần mỗi ván và ghi điểm lên bảng. Màu nền trời đậm dần theo điểm ÷ giá trị này. Nếu không bật 'Dừng hẳn' người chơi có thể bấm Chơi tiếp.", "1. Luật chơi chung", 1000], ["jump", "Sức nhảy ×", "n", 0.05, 0.6, 1.8, "Vận tốc bật lên = 13 × giá trị này (khi có lò xo: Lực nảy lò xo × giá trị này). Độ cao nhảy ≈ 169 × jump² ÷ trọng lực (px). Quá thấp thì không với tới bậc kế tiếp (khoảng cách bậc tối đa ≈ 139 × 'Khoảng cách bậc').", "1. Luật chơi chung", 1], ["grav", "Trọng lực ×", "n", 0.05, 0.4, 1.8, "Gia tốc rơi = 0,5 × giá trị này mỗi khung hình. Cao: rơi nhanh, nhảy thấp và ngắn. Thấp: lơ lửng, nhảy cao và lâu. Độ cao nhảy tỉ lệ nghịch với giá trị này.", "1. Luật chơi chung", 1], ["gap", "Khoảng cách bậc ×", "n", 0.01, 0.5, 1.1, "Khoảng cách dọc giữa 2 bậc = (68 + điểm×0,05, tối đa 125, cộng ngẫu nhiên 0–14) × giá trị này (px). Nhỏ = bậc dày, dễ. Lớn = bậc thưa, khó. Tối đa 1,1 vì xa hơn thì với sức nhảy/trọng lực gốc sẽ không nhảy tới.", "2. Bậc đứng", 1], ["platW", "Độ rộng bậc ×", "n", 0.05, 0.5, 2, "Chiều rộng bậc = max(50, 72 − điểm×0,02) px × giá trị này (bậc hẹp dần theo điểm). 0,5 = rất hẹp, 2 = rất rộng.", "2. Bậc đứng", 1], ["mv", "Tỉ lệ bậc di chuyển ×", "n", 0.1, 0, 3, "Hệ số nhân xác suất bậc xanh dương (trượt ngang). Xác suất mỗi bậc = min(35%, điểm÷1500) × giá trị này: ở ×1 bậc di chuyển xuất hiện dần và đạt tối đa 35% sau ~525 điểm; ×3 có thể lên tới 100%. 0 = không có bậc di chuyển.", "2. Bậc đứng", 1], ["mvSpd", "Tốc độ bậc di chuyển ×", "n", 0.1, 0, 3, "Tốc độ trượt ngang = (ngẫu nhiên 1–2,2 px/khung) × giá trị này. Bậc bật vào mép sẽ quay đầu. 0 = đứng yên (vẫn là bậc xanh dương).", "2. Bậc đứng", 1], ["brk", "Tỉ lệ bậc vỡ ×", "n", 0.1, 0, 3, "Hệ số nhân xác suất bậc nâu (vỡ). Xác suất mỗi bậc = min(25%, 8% + điểm÷2500) × giá trị này. Chỉ xét từ bậc thứ 10, không có 2 bậc vỡ liền nhau và không trùng bậc di chuyển. 0 = không có.", "2. Bậc đứng", 1], ["brkJumps", "Số lần nhảy thì bậc vỡ gãy", "n", 1, 1, 10, "Bậc nâu gãy (rơi xuống) sau đúng N lần người chơi nhảy lên nó. Vết nứt hiện sau lần nhảy đầu tiên. 1 = vừa chạm là gãy.", "2. Bậc đứng", 2], ["allBrk", "Mọi bậc đều vỡ", "b", null, null, null, "Bật: mọi bậc sinh ra đều là bậc vỡ (có thể vừa di chuyển vừa vỡ), 'Tỉ lệ bậc vỡ' bị bỏ qua. Bậc dưới chân lúc bắt đầu vẫn an toàn. Vật phẩm vẫn xuất hiện trên các bậc này.", "2. Bậc đứng", "Tắt"], ["rockStart", "Đá rơi bắt đầu từ điểm", "n", 10, 0, 50000, "Chỉ bắt đầu có đá rơi khi điểm >= giá trị này. 0 = có ngay từ đầu (đợt đầu sau ~2 giây).", "3. Đá rơi (cần bật chướng ngại)", 0], ["rockInt", "Giãn cách đá rơi × (lớn = ít đá)", "n", 0.1, 0.3, 5, "Giãn cách giữa 2 đợt đá = max(28, 95 − điểm×0,07) khung (±20% ngẫu nhiên; 60 khung = 1 giây) × giá trị này. Lớn = thưa đá, 0,3 = dồn dập. Mỗi đợt 1 viên; từ 300 điểm có thể thêm 1 viên, từ 700 điểm thêm tiếp (40% mỗi viên thêm).", "3. Đá rơi (cần bật chướng ngại)", 1], ["rockSpd", "Tốc độ đá ×", "n", 0.05, 0.2, 3, "Tốc độ rơi = (3 + min(3, điểm÷300) + ngẫu nhiên 0–1) px/khung × giá trị này. Dấu '!' cảnh báo hiện 0,75 giây trước khi đá rơi. Giẫm lên đá từ trên xuống để bật lên; khiên và rocket phá đá.", "3. Đá rơi (cần bật chướng ngại)", 1], ["monStart", "Quái bắt đầu từ bậc thứ", "n", 1, 0, 5000, "Quái chỉ được sinh ra từ bậc thứ N trở đi (số thứ tự bậc ≈ điểm + 8). Dùng để chừa đoạn đầu êm ả.", "4. Yêu quái (cần bật chướng ngại)", 35], ["monEvery", "Quái mỗi N bậc (0 = tắt quái)", "n", 1, 0, 500, "Cứ N bậc có 1 mốc sinh quái (quái đặt giữa 2 bậc). Càng nhỏ càng nhiều quái. 0 = không có quái. Nếu > 0 thì tối thiểu 5 (giá trị 1–4 bị nâng lên 5). Mốc cố định: bậc chia N dư (25 mod N), ví dụ N=40 → bậc 25, 65, 105… (mốc dưới 'Quái bắt đầu từ bậc' bị bỏ qua).", "4. Yêu quái (cần bật chướng ngại)", 40], ["monChance", "Xác suất sinh quái tại mỗi mốc", "n", 0.05, 0, 1, "Xác suất thật sự sinh quái ở mỗi mốc trên (0,5 = 50%, 1 = luôn sinh, 0 = không bao giờ). Kết hợp với 'Quái mỗi N bậc' để chỉnh mật độ, ví dụ N=10 và 0,3 ≈ trung bình 33 bậc mới có 1 quái.", "4. Yêu quái (cần bật chướng ngại)", 1], ["monSpd", "Tốc độ đi ngang của quái ×", "n", 0.05, 0, 3, "Tốc độ đi ngang = (ngẫu nhiên 0,8–1,4 px/khung) × giá trị này, quay đầu khi chạm mép. 0 = đứng yên. Chỉ áp dụng cho quái sinh ra sau khi lưu.", "4. Yêu quái (cần bật chướng ngại)", 1], ["shoot", "Tốc độ quái bắn ×", "n", 0.05, 0.2, 3, "Quái bắn mỗi 130 ÷ giá trị này khung (gốc ≈ 2,2 giây/viên), chỉ bắn khi đang trong màn hình và nhắm vào người chơi. Giá trị này cũng nhân vào tốc độ đạn (xem dòng dưới).", "4. Yêu quái (cần bật chướng ngại)", 1], ["bulSpd", "Tốc độ đạn ×", "n", 0.05, 0.2, 3, "Hệ số riêng cho tốc độ đạn. Tốc độ đạn = 0,75 × 'Tốc độ quái bắn' × giá trị này (px/khung). Đạn bay thẳng theo hướng đã nhắm, không đuổi theo.", "4. Yêu quái (cần bật chướng ngại)", 1], ["hitMax", "Số đạn trúng thì thua", "n", 1, 1, 50, "Trúng đủ số đạn này là thua. Đạn trúng lúc đang có khiên, đang bay rocket hoặc vừa hồi sinh không tính. Số đạn đã trúng hiện trên HUD. Giẫm lên đầu quái từ trên xuống để diệt.", "4. Yêu quái (cần bật chướng ngại)", 5], ["springEvery", "Lò xo: cứ N bậc có 1 cái (0 = tắt)", "n", 1, 0, 1000, "Mỗi N bậc có 1 lò xo (mốc: bậc chia N dư 20 mod N). 0 = tắt; nếu > 0 thì tối thiểu 5. Vật phẩm chỉ nằm trên bậc đứng thường (không có trên bậc vỡ, trừ khi bật 'Mọi bậc đều vỡ'). Nếu nhiều vật phẩm trùng bậc, thứ tự ưu tiên: Tim > Rocket > Lò xo > Khiên.", "5. Vật phẩm", 50], ["shieldEvery", "Khiên: cứ N bậc có 1 cái (0 = tắt)", "n", 1, 0, 1000, "Mỗi N bậc có 1 khiên (mốc: bậc chia N dư 10 mod N). 0 = tắt; nếu > 0 thì tối thiểu 5.", "5. Vật phẩm", 40], ["rocketEvery", "Rocket: cứ N bậc có 1 cái (0 = tắt)", "n", 1, 0, 1000, "Mỗi N bậc có 1 rocket (mốc: bậc chia N dư 55 mod N). 0 = tắt; nếu > 0 thì tối thiểu 5.", "5. Vật phẩm", 100], ["lifeEvery", "Tim: cứ N bậc có 1 cái (0 = tắt)", "n", 1, 0, 1000, "Mỗi N bậc có 1 tim (mốc: bậc chia N dư 90 mod N). 0 = tắt; nếu > 0 thì tối thiểu 5.", "5. Vật phẩm", 150], ["springSec", "Lò xo: hiệu lực (giây)", "n", 0.5, 0.5, 60, "Thời gian hiệu ứng nhảy cao kéo dài sau khi nhặt lò xo. Nhặt thêm lò xo khi đang có hiệu ứng thì đặt lại về đủ thời gian (không cộng dồn).", "5. Vật phẩm", 5], ["springPow", "Lò xo: lực nảy", "n", 0.5, 13.5, 30, "Vận tốc bật lên khi có lò xo (bình thường là 13). Độ cao nhảy ≈ (giá trị × sức nhảy)² ÷ trọng lực — gốc 18,4 nhảy cao gấp ~2 lần bình thường. Cũng áp dụng khi giẫm quái hoặc đá lúc có lò xo.", "5. Vật phẩm", 18.4], ["shieldSec", "Khiên: hiệu lực (giây)", "n", 0.5, 0.5, 60, "Thời gian khiên chặn đá và đạn (chạm đá thì đá vỡ, đạn bị hủy mà không tính trúng). Nhấp nháy ở 1 giây cuối. Nhặt thêm khiên thì đặt lại về đủ thời gian.", "5. Vật phẩm", 5], ["rocketSteps", "Rocket: số bậc bay lên", "n", 10, 10, 1000, "Rocket bay vút lên tốc độ cố định 22 px/khung, miễn nhiễm đá, đạn, quái, cho tới khi điểm tăng thêm đúng N bậc; rồi hạ cánh nhẹ và bất tử thêm 1,5 giây. Nhiều bậc = bay lâu hơn.", "5. Vật phẩm", 100], ["lifeGain", "Tim: số lần hồi sinh cộng thêm", "n", 1, 1, 10, "Số lần hồi sinh được cộng khi nhặt tim. Không có tác dụng nếu chế độ đang vô hạn lần hồi sinh.", "5. Vật phẩm", 1], ["itemLife", "Vật phẩm tự biến mất sau (giây, 0 = không)", "n", 0.5, 0, 120, "Thời gian vật phẩm tồn tại trên bậc nếu không ai nhặt. Bắt đầu đếm từ lúc bậc chứa nó lộ ra ở mép trên màn hình; 1,5 giây cuối nhấp nháy rồi biến mất. 0 = nằm đó cho tới khi rơi khỏi màn hình. Khác với 'hiệu lực' của lò xo/khiên (thời gian hiệu ứng sau khi nhặt).", "5. Vật phẩm", 0]];
PF.push(
["fs","Kiểu Falling sky (đứng dưới đất)","b",null,null,null,"Bật: chơi kiểu Falling sky - nhân vật đứng dưới đất, né đá rơi và đạn quái, nhặt giáp/máu/súng rơi từ trời. Các thông số về bậc (khoảng cách, bậc di chuyển/vỡ, sức nhảy, trọng lực, vật phẩm theo bậc…) bị bỏ qua. 'Số đạn trúng thì thua' = máu tối đa; 'Điểm tối đa' = mục tiêu thắng; 'Số lần hồi sinh' như thường. Đá dùng nhóm 3, quái/đạn dùng nhóm 4 (tốc độ quái, tốc độ bắn, tốc độ đạn). Điểm = 3/giây sống sót + 10/quái hạ + 5/vật phẩm.","6. Falling sky","Tắt"],
["fsMonEvery","Quái xuất hiện mỗi (giây, 0 = tắt)","n",0.5,0,120,"Cứ khoảng N giây (±20%) có 1 quái bay lên lơ lửng phía trên và bắn xuống người chơi. Quái tự bay đi sau ~18 giây. Chỉ có tác dụng khi bật 'Có chướng ngại'.","6. Falling sky",8],
["fsMaxMon","Số quái tối đa cùng lúc","n",1,0,10,"Giới hạn số quái trên màn hình (nhân thêm theo bề rộng màn hình khi chơi toàn màn hình rộng).","6. Falling sky",3],
["fsMonHp","Máu quái (số phát súng để hạ)","n",1,1,20,"Số phát đạn của người chơi cần để hạ 1 quái. Hạ 1 quái được +10 điểm.","6. Falling sky",3],
["fsItemEvery","Vật phẩm rơi mỗi (giây, 0 = tắt)","n",0.5,0,120,"Cứ khoảng N giây (±30%) có 1 vật phẩm rơi từ trời: tim (+1 máu), khiên, súng với xác suất tương đương. Nhặt 1 vật phẩm được +5 điểm. Khiên dùng thời gian ở mục 'Khiên: hiệu lực'.","6. Falling sky",6],
["fsGunSec","Súng: hiệu lực (giây)","n",0.5,0.5,60,"Thời gian súng hoạt động sau khi nhặt: tự nhắm và bắn quái gần nhất (khoảng 3-4 phát/giây) khi có quái trên màn hình. Nhặt thêm súng thì đặt lại thời gian.","6. Falling sky",10],
["fsItemLife","Vật phẩm nằm đất tối đa (giây)","n",0.5,1,60,"Sau khi rơi xuống đất, vật phẩm còn nằm bao lâu thì biến mất (nhấp nháy ở nhịp cuối).","6. Falling sky",6]
);
PF.push.apply(PF,[["fsBombEvery", "Bom rơi mỗi (giây, 0 = tắt)", "n", 0.5, 0, 120, "Cứ khoảng N giây (±25%) thả 1 đợt bom từ trời (số bom mỗi đợt: mục 7.7). Bom nổ khi chạm đất hoặc chạm người chơi, sát thương lan trong bán kính nổ. Bắn trúng bom làm nổ sớm. Khiên chặn sát thương bom. Cần bật 'Có chướng ngại'.", "6. Falling sky", 9], ["fsBombSpd", "Bom: tốc độ rơi (px/khung)", "n", 0.1, 0.5, 12, "Tốc độ rơi của bom, ngẫu nhiên ±10%.", "6. Falling sky", 2.6], ["fsBombR", "Bom: bán kính nổ (px)", "n", 5, 20, 300, "Người chơi trong vòng bán kính này quanh điểm nổ sẽ mất máu.", "6. Falling sky", 70], ["fsBombDmg", "Bom: sát thương (số máu mất)", "n", 1, 1, 50, "Số máu mất khi dính bom (không có khiên, không bất tử).", "6. Falling sky", 1], ["fsBombMark", "Bom: hiện vòng cảnh báo dưới đất", "b", null, null, null, "Bật: hiện vòng đỏ chỗ bom sắp rơi và tầm nổ.", "6. Falling sky", "Bật"], ["fsPSpd", "Tốc độ di chuyển nhân vật ×", "n", 0.05, 0.4, 2.5, "Nhân tốc độ chạy ngang của nhân vật (cả bàn phím và kéo).", "6. Falling sky", 1], ["fsScoreSec", "Điểm cộng mỗi giây sống sót", "n", 0.5, 0, 50, "Điểm tự tăng theo thời gian sống sót.", "6. Falling sky", 3], ["fsKillPts", "Điểm khi hạ 1 quái", "n", 1, 0, 1000, "Điểm thưởng khi hạ 1 quái.", "6. Falling sky", 10], ["fsItemPts", "Điểm khi nhặt 1 vật phẩm", "n", 1, 0, 1000, "Điểm thưởng khi nhặt tim/khiên/súng.", "6. Falling sky", 5], ["fsGunRate", "Súng: số phát/giây", "n", 0.25, 0.5, 20, "Tốc độ bắn của súng người chơi.", "6. Falling sky", 3.75], ["fsGunDmg", "Súng: sát thương mỗi phát", "n", 1, 1, 20, "Máu quái bị trừ mỗi phát trúng.", "6. Falling sky", 1], ["fsHeartW", "Tỉ lệ rơi: Tim (trọng số)", "n", 0.5, 0, 100, "Xác suất rơi tim = giá trị này ÷ tổng 3 trọng số (tim + khiên + súng).", "6. Falling sky", 1], ["fsShieldW", "Tỉ lệ rơi: Khiên (trọng số)", "n", 0.5, 0, 100, "Trọng số rơi khiên.", "6. Falling sky", 1], ["fsGunW", "Tỉ lệ rơi: Súng (trọng số)", "n", 0.5, 0, 100, "Trọng số rơi súng.", "6. Falling sky", 1], ["rockFrom", "Đá rơi: xuất hiện từ điểm", "n", 1, 0, 50000, "Thời điểm bắt đầu: chỉ xuất hiện khi điểm hiện tại >= giá trị này (1 điểm = 1 bậc ở Sky Jump; ở Falling sky điểm tăng theo thời gian/quái/vật phẩm). 0 = ngay từ đầu. Đá còn bị giới hạn bởi \"Đá rơi bắt đầu từ điểm\" ở mục 3: áp dụng giá trị lớn hơn.", "7.1 Đá rơi", 0], ["rockTo", "Đá rơi: ngừng xuất hiện sau điểm (0 = không)", "n", 1, 0, 50000, "Thời điểm kết thúc: khi điểm vượt giá trị này thì không xuất hiện thêm nữa. 0 = không giới hạn. Phải lớn hơn \"từ điểm\" mới có tác dụng.", "7.1 Đá rơi", 0], ["rockCond", "Đá rơi: điều kiện xuất hiện", "s", ["Luôn luôn", "Khi máu đầy (chưa bị trúng)", "Khi máu thấp (còn ≤ một nửa)", "Khi đang có khiên", "Khi không có khiên", "Khi đang có buff (lò xo/khiên/súng/rocket)"], 0, 5, "Chỉ xuất hiện khi điều kiện đúng ở thời điểm sinh. \"Máu\" = số đạn trúng so với \"Số đạn trúng thì thua\". Kết hợp được với khoảng điểm ở trên.", "7.1 Đá rơi", "Luôn luôn"], ["rockNum", "Đá rơi: số lượng mỗi lần", "n", 1, 1, 20, "Lượng mỗi lần xuất hiện: số viên đá mỗi đợt (nhân với số viên gốc của đợt).", "7.1 Đá rơi", 1], ["monFrom", "Yêu quái: xuất hiện từ điểm", "n", 1, 0, 50000, "Thời điểm bắt đầu: chỉ xuất hiện khi điểm hiện tại >= giá trị này (1 điểm = 1 bậc ở Sky Jump; ở Falling sky điểm tăng theo thời gian/quái/vật phẩm). 0 = ngay từ đầu.", "7.2 Yêu quái", 0], ["monTo", "Yêu quái: ngừng xuất hiện sau điểm (0 = không)", "n", 1, 0, 50000, "Thời điểm kết thúc: khi điểm vượt giá trị này thì không xuất hiện thêm nữa. 0 = không giới hạn. Phải lớn hơn \"từ điểm\" mới có tác dụng.", "7.2 Yêu quái", 0], ["monCond", "Yêu quái: điều kiện xuất hiện", "s", ["Luôn luôn", "Khi máu đầy (chưa bị trúng)", "Khi máu thấp (còn ≤ một nửa)", "Khi đang có khiên", "Khi không có khiên", "Khi đang có buff (lò xo/khiên/súng/rocket)"], 0, 5, "Chỉ xuất hiện khi điều kiện đúng ở thời điểm sinh. \"Máu\" = số đạn trúng so với \"Số đạn trúng thì thua\". Kết hợp được với khoảng điểm ở trên.", "7.2 Yêu quái", "Luôn luôn"], ["monNum", "Yêu quái: số lượng mỗi lần", "n", 1, 1, 20, "Lượng mỗi lần xuất hiện: số quái sinh ra mỗi lần tới mốc sinh (Sky Jump: tại mỗi mốc bậc; Falling sky: mỗi lần quái xuất hiện, vẫn bị giới hạn bởi số quái tối đa).", "7.2 Yêu quái", 1], ["springFrom", "Lò xo: xuất hiện từ điểm", "n", 1, 0, 50000, "Thời điểm bắt đầu: chỉ xuất hiện khi điểm hiện tại >= giá trị này (1 điểm = 1 bậc ở Sky Jump; ở Falling sky điểm tăng theo thời gian/quái/vật phẩm). 0 = ngay từ đầu.", "7.3 Lò xo (Sky Jump)", 0], ["springTo", "Lò xo: ngừng xuất hiện sau điểm (0 = không)", "n", 1, 0, 50000, "Thời điểm kết thúc: khi điểm vượt giá trị này thì không xuất hiện thêm nữa. 0 = không giới hạn. Phải lớn hơn \"từ điểm\" mới có tác dụng.", "7.3 Lò xo (Sky Jump)", 0], ["springCond", "Lò xo: điều kiện xuất hiện", "s", ["Luôn luôn", "Khi máu đầy (chưa bị trúng)", "Khi máu thấp (còn ≤ một nửa)", "Khi đang có khiên", "Khi không có khiên", "Khi đang có buff (lò xo/khiên/súng/rocket)"], 0, 5, "Chỉ xuất hiện khi điều kiện đúng ở thời điểm sinh. \"Máu\" = số đạn trúng so với \"Số đạn trúng thì thua\". Kết hợp được với khoảng điểm ở trên.", "7.3 Lò xo (Sky Jump)", "Luôn luôn"], ["springNum", "Lò xo: số lượng mỗi lần", "n", 1, 1, 20, "Lượng mỗi lần xuất hiện: số bậc LIÊN TIẾP cùng mang lò xo ở mỗi mốc.", "7.3 Lò xo (Sky Jump)", 1], ["shieldFrom", "Khiên: xuất hiện từ điểm", "n", 1, 0, 50000, "Thời điểm bắt đầu: chỉ xuất hiện khi điểm hiện tại >= giá trị này (1 điểm = 1 bậc ở Sky Jump; ở Falling sky điểm tăng theo thời gian/quái/vật phẩm). 0 = ngay từ đầu.", "7.4 Khiên (Sky Jump)", 0], ["shieldTo", "Khiên: ngừng xuất hiện sau điểm (0 = không)", "n", 1, 0, 50000, "Thời điểm kết thúc: khi điểm vượt giá trị này thì không xuất hiện thêm nữa. 0 = không giới hạn. Phải lớn hơn \"từ điểm\" mới có tác dụng.", "7.4 Khiên (Sky Jump)", 0], ["shieldCond", "Khiên: điều kiện xuất hiện", "s", ["Luôn luôn", "Khi máu đầy (chưa bị trúng)", "Khi máu thấp (còn ≤ một nửa)", "Khi đang có khiên", "Khi không có khiên", "Khi đang có buff (lò xo/khiên/súng/rocket)"], 0, 5, "Chỉ xuất hiện khi điều kiện đúng ở thời điểm sinh. \"Máu\" = số đạn trúng so với \"Số đạn trúng thì thua\". Kết hợp được với khoảng điểm ở trên.", "7.4 Khiên (Sky Jump)", "Luôn luôn"], ["shieldNum", "Khiên: số lượng mỗi lần", "n", 1, 1, 20, "Lượng mỗi lần xuất hiện: số bậc LIÊN TIẾP cùng mang khiên ở mỗi mốc.", "7.4 Khiên (Sky Jump)", 1], ["rocketFrom", "Rocket: xuất hiện từ điểm", "n", 1, 0, 50000, "Thời điểm bắt đầu: chỉ xuất hiện khi điểm hiện tại >= giá trị này (1 điểm = 1 bậc ở Sky Jump; ở Falling sky điểm tăng theo thời gian/quái/vật phẩm). 0 = ngay từ đầu.", "7.5 Rocket (Sky Jump)", 0], ["rocketTo", "Rocket: ngừng xuất hiện sau điểm (0 = không)", "n", 1, 0, 50000, "Thời điểm kết thúc: khi điểm vượt giá trị này thì không xuất hiện thêm nữa. 0 = không giới hạn. Phải lớn hơn \"từ điểm\" mới có tác dụng.", "7.5 Rocket (Sky Jump)", 0], ["rocketCond", "Rocket: điều kiện xuất hiện", "s", ["Luôn luôn", "Khi máu đầy (chưa bị trúng)", "Khi máu thấp (còn ≤ một nửa)", "Khi đang có khiên", "Khi không có khiên", "Khi đang có buff (lò xo/khiên/súng/rocket)"], 0, 5, "Chỉ xuất hiện khi điều kiện đúng ở thời điểm sinh. \"Máu\" = số đạn trúng so với \"Số đạn trúng thì thua\". Kết hợp được với khoảng điểm ở trên.", "7.5 Rocket (Sky Jump)", "Luôn luôn"], ["rocketNum", "Rocket: số lượng mỗi lần", "n", 1, 1, 20, "Lượng mỗi lần xuất hiện: số bậc LIÊN TIẾP cùng mang rocket ở mỗi mốc.", "7.5 Rocket (Sky Jump)", 1], ["lifeFrom", "Tim: xuất hiện từ điểm", "n", 1, 0, 50000, "Thời điểm bắt đầu: chỉ xuất hiện khi điểm hiện tại >= giá trị này (1 điểm = 1 bậc ở Sky Jump; ở Falling sky điểm tăng theo thời gian/quái/vật phẩm). 0 = ngay từ đầu.", "7.6 Tim (Sky Jump)", 0], ["lifeTo", "Tim: ngừng xuất hiện sau điểm (0 = không)", "n", 1, 0, 50000, "Thời điểm kết thúc: khi điểm vượt giá trị này thì không xuất hiện thêm nữa. 0 = không giới hạn. Phải lớn hơn \"từ điểm\" mới có tác dụng.", "7.6 Tim (Sky Jump)", 0], ["lifeCond", "Tim: điều kiện xuất hiện", "s", ["Luôn luôn", "Khi máu đầy (chưa bị trúng)", "Khi máu thấp (còn ≤ một nửa)", "Khi đang có khiên", "Khi không có khiên", "Khi đang có buff (lò xo/khiên/súng/rocket)"], 0, 5, "Chỉ xuất hiện khi điều kiện đúng ở thời điểm sinh. \"Máu\" = số đạn trúng so với \"Số đạn trúng thì thua\". Kết hợp được với khoảng điểm ở trên.", "7.6 Tim (Sky Jump)", "Luôn luôn"], ["lifeNum", "Tim: số lượng mỗi lần", "n", 1, 1, 20, "Lượng mỗi lần xuất hiện: số bậc LIÊN TIẾP cùng mang tim ở mỗi mốc.", "7.6 Tim (Sky Jump)", 1], ["bombFrom", "Bom: xuất hiện từ điểm", "n", 1, 0, 50000, "Thời điểm bắt đầu: chỉ xuất hiện khi điểm hiện tại >= giá trị này (1 điểm = 1 bậc ở Sky Jump; ở Falling sky điểm tăng theo thời gian/quái/vật phẩm). 0 = ngay từ đầu.", "7.7 Bom (Falling sky)", 0], ["bombTo", "Bom: ngừng xuất hiện sau điểm (0 = không)", "n", 1, 0, 50000, "Thời điểm kết thúc: khi điểm vượt giá trị này thì không xuất hiện thêm nữa. 0 = không giới hạn. Phải lớn hơn \"từ điểm\" mới có tác dụng.", "7.7 Bom (Falling sky)", 0], ["bombCond", "Bom: điều kiện xuất hiện", "s", ["Luôn luôn", "Khi máu đầy (chưa bị trúng)", "Khi máu thấp (còn ≤ một nửa)", "Khi đang có khiên", "Khi không có khiên", "Khi đang có buff (lò xo/khiên/súng/rocket)"], 0, 5, "Chỉ xuất hiện khi điều kiện đúng ở thời điểm sinh. \"Máu\" = số đạn trúng so với \"Số đạn trúng thì thua\". Kết hợp được với khoảng điểm ở trên.", "7.7 Bom (Falling sky)", "Luôn luôn"], ["bombNum", "Bom: số lượng mỗi lần", "n", 1, 1, 20, "Lượng mỗi lần xuất hiện: số bom thả mỗi đợt.", "7.7 Bom (Falling sky)", 1], ["itemFrom", "Vật phẩm rơi: xuất hiện từ điểm", "n", 1, 0, 50000, "Thời điểm bắt đầu: chỉ xuất hiện khi điểm hiện tại >= giá trị này (1 điểm = 1 bậc ở Sky Jump; ở Falling sky điểm tăng theo thời gian/quái/vật phẩm). 0 = ngay từ đầu.", "7.8 Vật phẩm rơi (Falling sky)", 0], ["itemTo", "Vật phẩm rơi: ngừng xuất hiện sau điểm (0 = không)", "n", 1, 0, 50000, "Thời điểm kết thúc: khi điểm vượt giá trị này thì không xuất hiện thêm nữa. 0 = không giới hạn. Phải lớn hơn \"từ điểm\" mới có tác dụng.", "7.8 Vật phẩm rơi (Falling sky)", 0], ["itemCond", "Vật phẩm rơi: điều kiện xuất hiện", "s", ["Luôn luôn", "Khi máu đầy (chưa bị trúng)", "Khi máu thấp (còn ≤ một nửa)", "Khi đang có khiên", "Khi không có khiên", "Khi đang có buff (lò xo/khiên/súng/rocket)"], 0, 5, "Chỉ xuất hiện khi điều kiện đúng ở thời điểm sinh. \"Máu\" = số đạn trúng so với \"Số đạn trúng thì thua\". Kết hợp được với khoảng điểm ở trên.", "7.8 Vật phẩm rơi (Falling sky)", "Luôn luôn"], ["itemNum", "Vật phẩm rơi: số lượng mỗi lần", "n", 1, 1, 20, "Lượng mỗi lần xuất hiện: số vật phẩm (tim/khiên/súng) rơi mỗi lần.", "7.8 Vật phẩm rơi (Falling sky)", 1]]);
PF.splice(PF.findIndex(function(r){return r[0]==='fsPSpd'})+1,0,
["fsJump","Cho phép nhảy","b",null,null,null,"Bật: nhân vật có thể nhảy lên (↑ / W / Space, hoặc chạm nhanh / vuốt lên trên điện thoại). Tắt: chỉ chạy ngang trên mặt đất như cũ.","6. Falling sky","Bật"],
["fsJumpPow","Lực nhảy (px/khung)","n",0.5,5,25,"Vận tốc bật lên khi nhảy. Độ cao đỉnh nhảy ≈ lực² ÷ trọng lực nhảy (gốc 11 ≈ 120 px). Chỉ có tác dụng khi bật 'Cho phép nhảy'.","6. Falling sky",11],
["fsGrav","Trọng lực khi nhảy ×","n",0.05,0.4,2.5,"Nhân gia tốc rơi khi nhảy (gốc 0,5 px/khung²). Cao: nhảy thấp và rơi nhanh. Thấp: bay lâu hơn.","6. Falling sky",1],
["fsAirJumps","Số lần nhảy thêm trên không","n",1,0,5,"0 = chỉ nhảy được khi đang đứng trên đất. 1 = nhảy đôi, 2 = nhảy ba...","6. Falling sky",0]);
/*WELCOME-v1: lời chào kèm logo khi đăng nhập admin / mod*/
function welcome(role){
const adm=role==='admin',old=document.getElementById('staffHello');if(old)old.remove();
const logo='<svg width="52" height="52" viewBox="0 0 64 64" aria-hidden="true"><path d="M32 3 57 12v18c0 16-11 26-25 31C18 56 7 46 7 30V12z" fill="'+(adm?'#b91c1c':'#1d4ed8')+'" stroke="'+(adm?'#fbbf24':'#bfdbfe')+'" stroke-width="3"/>'+
(adm?'<path d="M17 41l-2-20 10 8 7-13 7 13 10-8-2 20z" fill="#fbbf24"/>':'<path d="M32 15l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#fff"/>')+'</svg>';
const b=h('div',{id:'staffHello',role:'status',innerHTML:logo});
b.style.cssText='position:fixed;top:16px;left:50%;transform:translateX(-50%);z-index:2147483600;display:flex;align-items:center;gap:12px;padding:10px 22px 10px 14px;border-radius:16px;background:#0e1420;color:#fff;border:2px solid '+(adm?'#fbbf24':'#60a5fa')+';box-shadow:0 8px 28px rgba(0,0,0,.45);font:800 18px system-ui,sans-serif;white-space:nowrap;pointer-events:none';
b.append(h('span',{textContent:'Xin chào '+(adm?'Admin':'Mod')+'!'}));
document.body.append(b);setTimeout(()=>b.remove(),3500);
}
async function login(pw,em){
const r=await fetch('https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key='+FB.key,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:em||FB.admin,password:pw,returnSecureToken:true})});
const j=await r.json();if(!r.ok)throw new Error((j&&j.error&&j.error.message)||'login');
const em0=String(j.email||em||FB.admin).trim().toLowerCase(),role=em0===String(FB.admin).toLowerCase()?'admin':em0===MODMAIL?'mod':'';
if(!role)throw new Error('Tài khoản này không có quyền quản trị (chỉ admin hoặc mod).');
/*modOffV1*/if(role==='mod'){let off=false;try{off=(await (await fetch(FB.db+'/config/modOff.json?_='+Date.now(),{cache:'no-store'})).json())===true}catch(e){}if(off)throw new Error('Tài khoản mod đã bị admin vô hiệu hóa.')}
ADM={id:j.idToken,rt:j.refreshToken,exp:Date.now()+(+j.expiresIn-60)*1000,role:role,email:em0};
welcome(role);
}
async function token(){
if(ADM&&Date.now()>ADM.exp){
const r=await fetch('https://securetoken.googleapis.com/v1/token?key='+FB.key,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'grant_type=refresh_token&refresh_token='+encodeURIComponent(ADM.rt)});
const j=await r.json();if(!r.ok){ADM=null;throw new Error('Hết phiên, đăng nhập lại');}
ADM={id:j.id_token,rt:j.refresh_token,exp:Date.now()+(+j.expires_in-60)*1000,role:(ADM&&ADM.role)||'',email:(ADM&&ADM.email)||''};
}
return ADM&&ADM.id;
}
async function api(m,path,body,adm){
let u=FB.db+'/'+path+'.json';if(adm)u+='?auth='+await token();
const r=await fetch(u,{method:m,body:body===undefined?undefined:JSON.stringify(body)});
if(!r.ok){let x='';try{x=(await r.json()).error||''}catch(e){}throw new Error('HTTP '+r.status+(x?' · '+x:'')+(r.status===401?' — bị Rules từ chối: chưa đăng nhập admin, token hết hạn, hoặc Rules chưa cho email admin ghi':''))}
return r.json();
}
function setAt(s,path,val){
const p=path.split('/').filter(Boolean);
if(!p.length){s.v=val;return}
if(!s.v||typeof s.v!=='object')s.v={};
let o=s.v;for(let i=0;i<p.length-1;i++){if(!o[p[i]]||typeof o[p[i]]!=='object')o[p[i]]={};o=o[p[i]]}
if(val===null||val===undefined)delete o[p[p.length-1]];else o[p[p.length-1]]=val;
}
function stream(path,s,cb){
if(!FBOK)return function(){};
const url=FB.db+'/'+path+'.json';
let es=null,seen=Date.now(),busy=0,init=1;
const J=v=>{try{return JSON.stringify(v)}catch(e){return ''}};
const full=()=>{
if(busy)return;busy=1;
return fetch(url+'?_='+Date.now(),{cache:'no-store'})
.then(r=>r.ok?r.json():Promise.reject())
.then(v=>{if(J(v)!==J(s.v)){s.v=v;cb()}})
.catch(()=>{}).then(()=>{busy=0});
};
const apply=(e,patch)=>{
seen=Date.now();const b=J(s.v);
try{const d=JSON.parse(e.data);
if(patch){for(const k in d.data)setAt(s,d.path+'/'+k,d.data[k])}
else setAt(s,d.path,d.data)}catch(x){}
if(init||J(s.v)!==b){init=0;cb()}
};
const open=()=>{
if(!window.EventSource)return;
try{if(es)es.close()}catch(e){}
seen=Date.now();
try{es=new EventSource(url)}catch(e){return}
const me=es;
me.addEventListener('open',()=>{seen=Date.now()});
me.addEventListener('keep-alive',()=>{seen=Date.now()});
me.addEventListener('put',e=>apply(e,0));
me.addEventListener('patch',e=>apply(e,1));
['cancel','auth_revoked'].forEach(n=>me.addEventListener(n,()=>{if(es===me)setTimeout(open,3000)}));
me.onerror=()=>{if(me.readyState===2&&es===me)setTimeout(open,3000)};
};
const wake=()=>{if(document.hidden){try{if(es){es.close();es=null}}catch(e){}}else{open();full()}};
open();
setInterval(()=>{if(!document.hidden&&Date.now()-seen>50000){open();full()}},10000);
if(path==='lb')setInterval(()=>{if(!document.hidden)full()},15000);
document.addEventListener('visibilitychange',wake);
addEventListener('online',wake);
addEventListener('focus',wake);
return full;
}
function clampX(c){
const cl=(v,a,b,d)=>Number.isFinite(+v)?Math.min(b,Math.max(a,+v)):d;
c.monStart=Math.round(cl(c.monStart,0,5000,35));
c.monChance=cl(c.monChance,0,1,1);
c.monSpd=cl(c.monSpd,0,3,1);
c.bulSpd=cl(c.bulSpd,.2,3,1);
[['lifeEvery',150],['rocketEvery',100],['springEvery',50],['shieldEvery',40]].forEach(([k,d])=>{
const v=+c[k];c[k]=!Number.isFinite(v)?d:v<=0?0:Math.round(cl(v,5,1000,d))});
c.springSec=cl(c.springSec,.5,60,5);
c.shieldSec=cl(c.shieldSec,.5,60,5);
c.springPow=cl(c.springPow,13.5,30,18.4);
c.rocketSteps=Math.round(cl(c.rocketSteps,10,1000,100));
c.lifeGain=Math.round(cl(c.lifeGain,1,10,1));
c.itemLife=cl(c.itemLife,0,120,0);
c.brkJumps=Math.round(cl(c.brkJumps,1,10,2));
c.platW=cl(c.platW,.5,2,1);
c.rockStart=Math.round(cl(c.rockStart,0,50000,0));
}
function applyConfig(){DRAFT=null;
const mods=(CF.v&&CF.v.modes)||{};
for(const k of Object.keys(DIFF))if(!BASE[k]&&!mods[k])delete DIFF[k];
for(const k in BASE){const o=mods[k]||{};DIFF[k]=D(Object.assign({},BASE[k],o.p||{},{name:o.name||BASE[k].name,desc:o.desc!==undefined?o.desc:BASE[k].desc,bg:o.bg||'',icon:o.icon||'',tex:o.tex||{},winTitle:o.winTitle||'',winMsg:o.winMsg||'',winImg:o.winImg||'',stop:!!o.stop}))}
for(const k in mods){if(BASE[k])continue;const o=mods[k];DIFF[k]=D(Object.assign({},o.p||{},{name:o.name||k,desc:o.desc||'',bg:o.bg||'',icon:o.icon||'',tex:o.tex||{},winTitle:o.winTitle||'',winMsg:o.winMsg||'',winImg:o.winImg||'',stop:!!o.stop}))}
const cl=(v,a,b,d)=>Number.isFinite(+v)?Math.min(b,Math.max(a,+v)):d;
for(const k in DIFF){const c=DIFF[k];
c.gap=cl(c.gap,.5,1.1,1);c.rockInt=cl(c.rockInt,.3,5,1);c.rockSpd=cl(c.rockSpd,.2,3,1);
c.shoot=cl(c.shoot,.2,3,1);c.mvSpd=cl(c.mvSpd,0,3,1);c.monEvery=+c.monEvery<=0?0:Math.round(cl(c.monEvery,5,500,40));clampX(c);
c.hitMax=Math.round(cl(c.hitMax,1,50,5));c.goal=Math.round(cl(c.goal,10,50000,1000));c.jump=cl(c.jump,.6,1.8,1);c.grav=cl(c.grav,.4,1.8,1);c.mv=cl(c.mv,0,3,1);c.brk=cl(c.brk,0,3,1);
c.lives=c.lives>=999?Infinity:Math.round(cl(c.lives,0,99,3));c.obs=!!c.obs;c.allBrk=!!c.allBrk}
for(const k in DIFF)if(DIFF[k].lives>=999)DIFF[k].lives=Infinity;
if(!DIFF[dk])dk='bt';
if(!TEST)cfg=DIFF[dk];buildDiffs();refresh();
}
const IMG={},BGC={};
function TX(key,x,y,w,h2){
const u=cfg&&cfg.tex&&cfg.tex[key];
if(!u||!/^(https?:|data:image)/.test(u))return false;
let im=IMG[u];if(!im){im=IMG[u]=new Image();im.onerror=()=>{im.bad=1};im.src=u}
if(!im.complete||im.bad||!im.naturalWidth)return false;
ctx.drawImage(im,x,y,w,h2);return true;
}
function drawBg(){
const L=window.__gbgLive;if(!L)return;
const k=st==='menu'?(window.__menuKey||(gtype==='sky'?'sky':gtype==='deep'?'deep':'jump')):(/hell/.test(dk||'')?'hell':cfg&&cfg.dv?'deep':cfg&&cfg.fs?'sky':'jump');
L.show(k);ctx.clearRect(0,0,W,H);
}
const STRONG=[];
const WORD=[];
const LEET={0:'o',1:'i',3:'e',4:'a',5:'s',7:'t',8:'b',9:'g','@':'a','$':'s','!':'i'};
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/[013457989@$!]/g,c=>LEET[c]||c);
function bad(s){
const n=norm(s),tk=n.split(/[^a-z0-9]+/).filter(Boolean),cp=n.replace(/[^a-z0-9]/g,''),cc=cp.replace(/(.)\1+/g,'$1');
const ex=String((CF.v&&CF.v.badwords)||'').split(/[,\n]/).map(w=>norm(w).replace(/[^a-z0-9]/g,'')).filter(w=>w.length>1);
if(STRONG.concat(ex).some(w=>cp.includes(w)||cc.includes(w)))return true;
return tk.concat([cp,cc]).some(t=>WORD.includes(t)||WORD.includes(t.replace(/(.)\1+/g,'$1')));
}
function okName(s){
s=(s||'').normalize('NFC').trim().replace(/\s+/g,' ');
if(s.length<2||s.length>14)return 'Tên dài 2–14 ký tự.';
if(!/^[\p{L}\p{N}][\p{L}\p{N}\p{M} _.\-]*$/u.test(s))return 'Chỉ dùng chữ, số, dấu cách, _ . -';
if(bad(s))return 'Tên không phù hợp, hãy chọn tên khác.';
return '';
}
function rows(m){
const o=(LB.v&&LB.v[m])||{};
return Object.keys(o).map(k=>Object.assign({id:k},o[k])).filter(r=>r&&typeof r.score==='number')
.sort((a,b)=>b.score-a.score||a.time-b.time||(a.ts||0)-(b.ts||0));
}
const RANKSVG=i=>{const C=[['#fbbf24','#b45309'],['#d1d5db','#4b5563'],['#e0925a','#7c3a14']][i];return '<svg viewBox="0 0 24 24" width="24" height="24" aria-label="Hạng '+(i+1)+'" style="display:block;margin:0 auto"><path d="M8 1.5l4 7.5 4-7.5z" fill="#ef4444"/><circle cx="12" cy="15" r="7.5" fill="'+C[0]+'" stroke="'+C[1]+'" stroke-width="1.6"/><text x="12" y="18.6" text-anchor="middle" font-size="10" font-weight="800" fill="'+C[1]+'" font-family="sans-serif">'+(i+1)+'</text></svg>'};
const dn=s=>{s=(s==null?'':String(s));return bad(s)?'Tên đã bị ẩn':s};
let lbSort=null,lbG=null;
function uniqNames(){
const P={};
Object.keys(DIFF).forEach(m=>rows(m).forEach(r=>{
const p=P[r.id]||(P[r.id]={id:r.id,name:r.name,ts:0});
p.name=r.name||p.name;
const t=r.ts||0;p.ts=(p.ts&&t)?Math.min(p.ts,t):(p.ts||t);
}));
const G={};
Object.keys(P).forEach(id=>{
const n=dn(P[id].name),k=n.trim().toLowerCase();
(G[k]||(G[k]=[])).push({id:id,n:n,ts:P[id].ts});
});
const M={};
Object.keys(G).forEach(k=>{
const g=G[k].sort((a,b)=>(a.ts-b.ts)||(a.id<b.id?-1:1));
g.forEach((x,i)=>{M[x.id]=g.length>1?x.n+'<'+(i+1)+'>':x.n});
});
return M;
}
function lbBlur(){const a=document.activeElement;if(a&&a.blur)a.blur()}
function lbPut(m,id,name,s,t,ts){
if(String(s).trim()===''||!Number.isFinite(+s)){alert('Nhập điểm hợp lệ.');return}
const body={
name:String(name).trim().slice(0,14)||'?',
score:Math.min(50000,Math.max(0,Math.floor(+s))),
time:Math.min(86400,Math.max(0,+t||0)),
ts:ts||Date.now()
};
lbBlur();
api('PUT','lb/'+m+'/'+id,body,1).then(()=>{setAt(LB,'/'+m+'/'+id,body);onLB(1)}).catch(err);
}
function lbDelEntry(m,id,name){
if(!confirm('Xóa điểm của '+name+' ở chế độ '+DIFF[m].name+'?'))return;
lbBlur();
api('DELETE','lb/'+m+'/'+id,undefined,1).then(()=>{setAt(LB,'/'+m+'/'+id,null);onLB(1)}).catch(err);
}
function lbDelPlayer(u){
if(!confirm('Xóa '+u.name+' khỏi mọi bảng?'))return;
lbBlur();
Promise.all(Object.keys(u.m).map(m=>api('DELETE','lb/'+m+'/'+u.id,undefined,1).then(()=>setAt(LB,'/'+m+'/'+u.id,null)))).then(()=>onLB(1)).catch(err);
}
function lbRename(u,v){
v=String(v).trim().replace(/\s+/g,' ').slice(0,14);
if(!v||v===u.name){onLB(1);return}
lbBlur();
Promise.all(Object.keys(u.m).map(m=>api('PATCH','lb/'+m+'/'+u.id,{name:v},1).then(()=>setAt(LB,'/'+m+'/'+u.id+'/name',v)))).then(()=>onLB(1)).catch(err);
}
function lbAddForm(ks,key){
const nm=h('input',{className:'in',placeholder:'Tên người mới',maxLength:14});
const sel=h('select',{className:'in'});
ks.forEach(k=>sel.append(h('option',{value:k,textContent:DIFF[k].name,selected:k===key})));
const sc=h('input',{className:'in',type:'number',placeholder:'Điểm'}),
tm=h('input',{className:'in',type:'number',step:'.1',placeholder:'Giây'});
const go=btn('➕ Thêm',()=>{
if(!nm.value.trim()){alert('Nhập tên.');return}
lbPut(sel.value,'a'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),nm.value,sc.value,tm.value===''?0:tm.value);
},'sm');
return h('div',{className:'lbadd'},h('b',{textContent:'➕ Thêm người vào bảng'}),
h('div',{className:'rw'},nm),h('div',{className:'rw'},sel),h('div',{className:'rw'},sc,tm,go));
}
function listInto(box,m,n,edit){
if(!FBOK){box.replaceChildren(h('p',{textContent:'Chưa cấu hình Firebase.'}));return}
const ae=document.activeElement;
if(edit&&box.children.length&&ae&&box.contains(ae)&&/INPUT|SELECT/.test(ae.tagName))return;
const GT=lbGT(),ks=Object.keys(DIFF).filter(k=>GTK(DIFF[k])===GT),key=lbSort&&ks.includes(lbSort)?lbSort:(ks.includes(m)?m:ks[0]),U={};
ks.forEach(k=>rows(k).forEach(r=>{const u=U[r.id]||(U[r.id]={id:r.id,name:r.name,m:{}});u.m[k]=r;u.name=r.name||u.name}));
const tot=u=>ks.reduce((s,k)=>s+(u.m[k]?u.m[k].score:0),0);
const L=Object.keys(U).map(k=>U[k]).sort((a,b)=>{
const x=a.m[key],y=b.m[key];
if(x&&y)return y.score-x.score||x.time-y.time||(x.ts||0)-(y.ts||0);
if(x)return -1;if(y)return 1;
return tot(b)-tot(a)||String(a.name).localeCompare(String(b.name));
});
const UQ=uniqNames();
const old=box.querySelector('.lbw'),sx=old?old.scrollLeft:0,sy=old?old.scrollTop:0;
const add=edit?lbAddForm(ks,key):null;
if(!L.length){box.replaceChildren(h('p',{textContent:'Chưa có ai. Hãy là người đầu tiên!'}),...(add?[add]:[]));return}
const CR=44,CN=edit?132:112,CM=edit?136:74,total=CR+CN+CM*ks.length;
const th=(t,c,x)=>h('th',Object.assign({className:c,textContent:t},x||{}));
const hr=h('tr',{},th('Hạng','c1'),th('Tên','c2'),...ks.map(k=>th(DIFF[k].name+(k===key?' ▾':''),'mh'+(k===key?' on':''),{title:DIFF[k].name+' - xếp theo chế độ này',onclick:()=>{lbSort=k;onLB()}})));
const cg=h('colgroup',{},h('col',{style:'width:'+CR+'px'}),h('col',{style:'width:'+CN+'px'}),...ks.map(()=>h('col',{style:'width:'+CM+'px'})));
const cellView=(u,k)=>{const r=u.m[k];return r?h('td',{},h('b',{textContent:r.score}),h('small',{textContent:fmtT(r.time||0)})):h('td',{className:'no',textContent:'–'})};
const cellEdit=(u,k)=>{
const r=u.m[k];
const sI=h('input',{type:'number',placeholder:'Điểm',value:r?r.score:''}),
tI=h('input',{type:'number',step:'.1',placeholder:'Giây',value:r?r.time:''});
const go=h('button',{className:'mini',textContent:r?'Lưu':'Thêm',onclick:()=>lbPut(k,u.id,u.name,sI.value,tI.value===''?0:tI.value,r&&r.ts)});
const row=[go];
if(r)row.push(h('button',{className:'mini x',textContent:'Xóa',onclick:()=>lbDelEntry(k,u.id,u.name)}));
return h('td',{},h('div',{className:'ed'},sI,tI,h('div',{className:'r2'},...row)));
};
const nameCell=u=>{
if(!edit)return h('td',{className:'c2',textContent:UQ[u.id]||dn(u.name),title:UQ[u.id]||dn(u.name)});
const ni=h('input',{value:u.name,maxLength:14,onchange:()=>lbRename(u,ni.value)});
const kids=[ni];
if(UQ[u.id]&&UQ[u.id]!==u.name)kids.push(h('small',{textContent:'→ '+UQ[u.id]}));
kids.push(h('button',{className:'mini x',textContent:'Xóa người',onclick:()=>lbDelPlayer(u)}));
return h('td',{className:'c2'},h('div',{className:'ed'},...kids));
};
const body=L.slice(0,edit?9999:n).map((u,i)=>h('tr',{className:u.id===me?'me':''},
h('td',{className:'c1',innerHTML:u.m[key]?(i<3?RANKSVG(i):(i+1)):'–'}),
nameCell(u),
...ks.map(k=>edit?cellEdit(u,k):cellView(u,k))));
const tb=h('table',{className:'lbt',style:'width:'+total+'px'},cg,h('thead',{},hr),h('tbody',{},...body));
const w=h('div',{className:'lbw'},tb);
box.replaceChildren(w,...(add?[add]:[]));w.scrollLeft=sx;w.scrollTop=sy;
}
const side=h('aside',{id:'side'});$('wrap').after(side);
function renderSide(){return;const b=h('div');listInto(b,dk,10);side.replaceChildren(h('h3',{textContent:'🏆 Bảng xếp hạng · Top 10'}),b,h('p',{className:'hint',textContent:'Chạm tên chế độ để đổi cách xếp · cập nhật trực tiếp'}))}
window.__side=renderSide;addEventListener('resize',()=>renderSide());
function fillModes(){if(!DIFF[lbM])lbM=dk}
function lbGT(){return lbG||GTK(DIFF[dk])}
function renderLB(){const ed=!!ADM;document.querySelectorAll('#lbGt button').forEach(b=>b.classList.toggle('sel',b.dataset.lg===lbGT()));$('lb').style.maxWidth=ed?'min(96%,900px)':'';listInto($('lbList'),lbM||dk,50,ed)}
function submitScore(){
const s=score|0;if(TEST||!FBOK||s<=0)return;
if(!myName){setTimeout(()=>{if(confirm('Bạn chưa đặt tên nên điểm chưa lên bảng xếp hạng. Đặt tên ngay?')){ret=st==='win'?'win':'over';openName()}},400);return}
const m=dk,t=+scoreT.toFixed(2),body={name:myName,score:s,time:t,ts:Date.now()};
api('GET','lb/'+m+'/'+me).then(cur=>{
if(cur&&typeof cur.score==='number'&&(cur.score>s||(cur.score===s&&cur.time<=t)))return;
return api('PUT','lb/'+m+'/'+me,body).then(()=>{setAt(LB,'/'+m+'/'+me,body);onLB()});
}).catch(()=>{});
}
function onLB(force){
renderSide();if(isOn('lb'))renderLB();
if(isOn('admin')&&tab==='lb'&&(force||!$('admBody').contains(document.activeElement)))renderAdmin();
}
function ckName(){if(myName&&bad(myName)){myName='';try{localStorage.removeItem('skyhop_name')}catch(e){}updNameBtn()}}
function onCF(force){
applyConfig();ckName();renderSide();
if(isOn('lb')){fillModes();renderLB()}
if(isOn('admin')&&(force||!$('admBody').contains(document.activeElement)))renderAdmin();
}
var TEST=null,DRAFT=null;
function clampCfg(c){
const cl=(v,a,b,d)=>Number.isFinite(+v)?Math.min(b,Math.max(a,+v)):d;
c.gap=cl(c.gap,.5,1.1,1);c.rockInt=cl(c.rockInt,.3,5,1);c.rockSpd=cl(c.rockSpd,.2,3,1);
c.shoot=cl(c.shoot,.2,3,1);c.mvSpd=cl(c.mvSpd,0,3,1);c.monEvery=+c.monEvery<=0?0:Math.round(cl(c.monEvery,5,500,40));clampX(c);
c.hitMax=Math.round(cl(c.hitMax,1,50,5));c.goal=Math.round(cl(c.goal,10,50000,1000));
c.jump=cl(c.jump,.6,1.8,1);c.grav=cl(c.grav,.4,1.8,1);c.mv=cl(c.mv,0,3,1);c.brk=cl(c.brk,0,3,1);
c.lives=c.lives>=999?Infinity:Math.round(cl(c.lives,0,99,3));c.obs=!!c.obs;c.allBrk=!!c.allBrk;c.stop=!!c.stop;
return c;
}
function imgToData(f,max,cb){
const im=new Image(),u=URL.createObjectURL(f);
im.onload=()=>{const s=Math.min(1,max/Math.max(im.naturalWidth,im.naturalHeight)),k=document.createElement('canvas');
k.width=Math.round(im.naturalWidth*s);k.height=Math.round(im.naturalHeight*s);
k.getContext('2d').drawImage(im,0,0,k.width,k.height);URL.revokeObjectURL(u);cb(k.toDataURL('image/jpeg',.75))};
im.onerror=()=>alert('Không đọc được ảnh');im.src=u;
}
function winBox(){
const t=$('winT'),p=$('winP'),im=$('winImg'),go=document.querySelector('#win [data-a="resume"]');
if(!p.dataset.d)p.dataset.d=p.innerHTML;
t.textContent=cfg.winTitle||'🎉 Chúc mừng!';
if(cfg.winMsg)p.textContent=cfg.winMsg;
else{p.innerHTML=p.dataset.d;const g=$('goalTxt');if(g)g.textContent=cfg.goal}
const u=cfg.winImg;
if(u&&/^(https?:|data:image)/.test(u)){im.src=u;im.style.display='block'}
else{im.removeAttribute('src');im.style.display='none'}
if(go)go.style.display=cfg.stop?'none':'flex';
}
function testPlay(o,k){
if(!TEST)TEST={dk:dk,cfg:cfg};
const c=clampCfg(D(o));DRAFT={k:k,o:c};
dk=k;cfg=c;start();
}
function endTest(){
if(!TEST)return;
dk=TEST.dk;cfg=TEST.cfg;TEST=null;loadBest();
st='menu';reset();$('pauseBtn').style.visibility='hidden';refresh();
ret='menu';renderAdmin();show('admin');
}
const SV=b=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+b+'</svg>';
const MI={
sd:SV('<path d="M12 21V11" stroke="#15803d" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M12 12C12 8 9 6 5 6c0 4 3 6 7 6z" fill="#4ade80"/><path d="M12 14c0-3 2.5-5 7-5 0 3.5-2.5 5.5-7 5.5z" fill="#22c55e"/>'),
de:SV('<path d="M5 19C5 10 10 5 20 4c0 10-5 15-14 15z" fill="#34d399"/><path d="M5 19l8-8" stroke="#047857" stroke-width="1.8" stroke-linecap="round" fill="none"/>'),
bt:SV('<polygon points="12,2 15.1,8.6 22,9.3 16.8,14 18.2,21 12,17.5 5.8,21 7.2,14 2,9.3 8.9,8.6" fill="#fbbf24" stroke="#d97706" stroke-width="1" stroke-linejoin="round"/>'),
kho:SV('<path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-6 1-10z" fill="#f97316"/><path d="M12 22a3 3 0 0 1-3-3c0-2 2-3 3-5 1 2 3 3 3 5a3 3 0 0 1-3 3z" fill="#fde047"/>'),
hell:SV('<path d="M2 21L8.5 9h7L22 21z" fill="#7c2d12"/><path d="M9 9l1.2-5M15 9l-1.2-6M12 9V3" stroke="#f97316" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M8.5 9h7l-1 2.5h-5z" fill="#ef4444"/>'),
x:SV('<circle cx="12" cy="12" r="9" fill="none" stroke="#2563eb" stroke-width="2"/><circle cx="12" cy="12" r="4.5" fill="none" stroke="#2563eb" stroke-width="2"/><circle cx="12" cy="12" r="1.5" fill="#2563eb"/>')
};
MI.sky=SV('<ellipse cx="12" cy="4" rx="4.2" ry="1.5" fill="none" stroke="#fbbf24" stroke-width="1.7"/><path d="M5.5 19a4.2 4.2 0 0 1 .5-8.4 5.8 5.8 0 0 1 11.2 1.6A3.6 3.6 0 0 1 17.5 19z" fill="#bae6fd" stroke="#0ea5e9" stroke-width="1.4" stroke-linejoin="round"/>');
const ICONS={
sprout:SV('<path d="M12 21V11" stroke="#15803d" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M12 12C12 8 9 6 5 6c0 4 3 6 7 6z" fill="#4ade80"/><path d="M12 14c0-3 2.5-5 7-5 0 3.5-2.5 5.5-7 5.5z" fill="#22c55e"/>'),
leaf:SV('<path d="M5 19C5 10 10 5 20 4c0 10-5 15-14 15z" fill="#34d399"/><path d="M5 19l8-8" stroke="#047857" stroke-width="1.8" stroke-linecap="round" fill="none"/>'),
star:SV('<polygon points="12,2 15.1,8.6 22,9.3 16.8,14 18.2,21 12,17.5 5.8,21 7.2,14 2,9.3 8.9,8.6" fill="#fbbf24" stroke="#d97706" stroke-width="1" stroke-linejoin="round"/>'),
flame:SV('<path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-6 1-10z" fill="#f97316"/><path d="M12 22a3 3 0 0 1-3-3c0-2 2-3 3-5 1 2 3 3 3 5a3 3 0 0 1-3 3z" fill="#fde047"/>'),
volcano:SV('<path d="M2 21L8.5 9h7L22 21z" fill="#7c2d12"/><path d="M9 9l1.2-5M15 9l-1.2-6M12 9V3" stroke="#f97316" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M8.5 9h7l-1 2.5h-5z" fill="#ef4444"/>'),
skull:SV('<path d="M12 2.5c-4.7 0-8 3.2-8 7.5 0 2.6 1.3 4.4 3 5.4V19h10v-3.6c1.7-1 3-2.8 3-5.4 0-4.3-3.3-7.5-8-7.5z" fill="#e5e7eb" stroke="#6b7280" stroke-width="1.4" stroke-linejoin="round"/><circle cx="8.8" cy="10.5" r="2.2" fill="#1f2937"/><circle cx="15.2" cy="10.5" r="2.2" fill="#1f2937"/><path d="M12 13l-1 2h2z" fill="#1f2937"/><path d="M9.5 19v2.5M12 19v2.5M14.5 19v2.5" stroke="#6b7280" stroke-width="1.4" stroke-linecap="round"/>'),
bolt:SV('<path d="M13.5 2L5 13.5h6L9.8 22 19 9.8h-6.2z" fill="#fbbf24" stroke="#d97706" stroke-width="1.3" stroke-linejoin="round"/>'),
snow:SV('<path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7" stroke="#38bdf8" stroke-width="2" stroke-linecap="round"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5" stroke="#38bdf8" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'),
rocket:SV('<path d="M12 1.8c4.2 2.6 5.8 7.4 4.6 12.7H7.4C6.2 9.2 7.8 4.4 12 1.8z" fill="#f1f5f9" stroke="#475569" stroke-width="1.4" stroke-linejoin="round"/><circle cx="12" cy="9" r="2.3" fill="#38bdf8" stroke="#475569" stroke-width="1.2"/><path d="M7.6 12.5L3.8 17.5l4.6-1.3zM16.4 12.5l3.8 5-4.6-1.3z" fill="#ef4444" stroke="#7f1d1d" stroke-width="1" stroke-linejoin="round"/><path d="M9.6 15h4.8L12 22z" fill="#fb923c"/>'),
crown:SV('<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z" fill="#fbbf24" stroke="#d97706" stroke-width="1.4" stroke-linejoin="round"/><circle cx="3" cy="8" r="1.4" fill="#ef4444"/><circle cx="12" cy="5" r="1.4" fill="#ef4444"/><circle cx="21" cy="8" r="1.4" fill="#ef4444"/>'),
bomb:SV('<circle cx="11" cy="14" r="7.5" fill="#1f2937" stroke="#0b1220" stroke-width="1.4"/><rect x="9" y="4.6" width="4.4" height="3.2" rx=".8" fill="#475569"/><path d="M13 5c2-2 4-2 5.5-.5" stroke="#a16207" stroke-width="1.6" fill="none" stroke-linecap="round"/><circle cx="19" cy="3.8" r="1.8" fill="#f97316"/><circle cx="8.4" cy="11.6" r="1.8" fill="#fff" opacity=".35"/>'),
heart:SV('<path d="M12 21.2S3.6 15.8 3.6 9.9a4.6 4.6 0 0 1 8.4-2.6 4.6 4.6 0 0 1 8.4 2.6c0 5.9-8.4 11.3-8.4 11.3z" fill="#ef4444" stroke="#991b1b" stroke-width="1.2" stroke-linejoin="round"/>'),
shield:SV('<path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z" fill="#38bdf8" stroke="#0369a1" stroke-width="1.6" stroke-linejoin="round"/><path d="M12 4.6v15.2c3.2-1.7 5.6-4.7 5.6-8.6V7z" fill="#0ea5e9"/>'),
ghost:SV('<path d="M5 21V11a7 7 0 0 1 14 0v10l-2.3-2-2.4 2-2.3-2-2.3 2-2.4-2z" fill="#f1f5f9" stroke="#64748b" stroke-width="1.4" stroke-linejoin="round"/><circle cx="9.5" cy="11" r="1.6" fill="#1e293b"/><circle cx="14.5" cy="11" r="1.6" fill="#1e293b"/>'),
moon:SV('<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z" fill="#fde68a" stroke="#d97706" stroke-width="1.4" stroke-linejoin="round"/>'),
sun:SV('<circle cx="12" cy="12" r="4.6" fill="#fbbf24" stroke="#d97706" stroke-width="1.3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1" stroke="#f59e0b" stroke-width="2" stroke-linecap="round"/>'),
diamond:SV('<path d="M6 3h12l4 6-10 12L2 9z" fill="#67e8f9" stroke="#0891b2" stroke-width="1.4" stroke-linejoin="round"/><path d="M2 9h20M9 3l-2 6 5 12 5-12-2-6" fill="none" stroke="#0891b2" stroke-width="1.1" stroke-linejoin="round"/>'),
trophy:SV('<path d="M7 3h10v6.2a5 5 0 0 1-10 0z" fill="#fbbf24" stroke="#d97706" stroke-width="1.3" stroke-linejoin="round"/><path d="M7 5H3.6c0 4 1.5 6.1 3.9 6.4M17 5h3.4c0 4-1.5 6.1-3.9 6.4" fill="none" stroke="#d97706" stroke-width="1.8" stroke-linecap="round"/><rect x="10.6" y="14" width="2.8" height="4" fill="#d97706"/><rect x="7.5" y="18" width="9" height="3.2" rx="1.2" fill="#b45309"/>'),
target:SV('<circle cx="12" cy="12" r="9" fill="none" stroke="#2563eb" stroke-width="2"/><circle cx="12" cy="12" r="4.5" fill="none" stroke="#2563eb" stroke-width="2"/><circle cx="12" cy="12" r="1.5" fill="#2563eb"/>'),
cloud:SV('<ellipse cx="12" cy="4" rx="4.2" ry="1.5" fill="none" stroke="#fbbf24" stroke-width="1.7"/><path d="M5.5 19a4.2 4.2 0 0 1 .5-8.4 5.8 5.8 0 0 1 11.2 1.6A3.6 3.6 0 0 1 17.5 19z" fill="#bae6fd" stroke="#0ea5e9" stroke-width="1.4" stroke-linejoin="round"/>'),
comet:SV('<circle cx="16" cy="16" r="5" fill="#f97316" stroke="#9a3412" stroke-width="1.3"/><path d="M12.5 12.5L3 3M10 15L2 9M15 10L9 2" stroke="#fdba74" stroke-width="2" stroke-linecap="round"/>')
};
const SKX='<g stroke-linecap="round"><path d="M4 14.5L20 22M20 14.5L4 22" stroke="#6b7280" stroke-width="4.2" fill="none"/><path d="M4 14.5L20 22M20 14.5L4 22" stroke="#f8fafc" stroke-width="2.6" fill="none"/></g><circle cx="3.6" cy="14.4" r="1.6" fill="#f8fafc" stroke="#6b7280" stroke-width="1"/><circle cx="20.4" cy="14.4" r="1.6" fill="#f8fafc" stroke="#6b7280" stroke-width="1"/><circle cx="3.6" cy="22.2" r="1.6" fill="#f8fafc" stroke="#6b7280" stroke-width="1"/><circle cx="20.4" cy="22.2" r="1.6" fill="#f8fafc" stroke="#6b7280" stroke-width="1"/><g transform="translate(2.64 .3) scale(.78)"><path d="M12 2.5c-4.7 0-8 3.2-8 7.5 0 2.6 1.3 4.4 3 5.4V19h10v-3.6c1.7-1 3-2.8 3-5.4 0-4.3-3.3-7.5-8-7.5z" fill="#f1f5f9" stroke="#475569" stroke-width="1.5" stroke-linejoin="round"/><circle cx="8.8" cy="10.5" r="2.4" fill="#1f2937"/><circle cx="15.2" cy="10.5" r="2.4" fill="#1f2937"/><path d="M12 13l-1.2 2.4h2.4z" fill="#1f2937"/><path d="M9.5 16.5V19M12 16.5V19M14.5 16.5V19" stroke="#6b7280" stroke-width="1.2" stroke-linecap="round"/></g>';
ICONS.skullx=SV(SKX);
var SKM=null;
function skMark(){
if(!(dk==='hell'||dk==='fs_hell'||dk==='fs_cd'))return;
if(!SKM){SKM=new Image();SKM.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="256" height="256">'+SKX+'</svg>')}
if(!SKM.complete||!SKM.naturalWidth)return;
const s=Math.min(W,H)*.62,t=performance.now()/1000;
ctx.save();ctx.globalAlpha=.13+.04*Math.sin(t*1.5);ctx.drawImage(SKM,W/2-s/2,H*.42-s/2,s,s);ctx.restore();
}
const ICONL={sprout:'Mầm cây',leaf:'Chiếc lá',star:'Ngôi sao',flame:'Ngọn lửa',volcano:'Núi lửa',skull:'Đầu lâu',bolt:'Tia sét',snow:'Bông tuyết',rocket:'Tên lửa',crown:'Vương miện',bomb:'Bom',heart:'Trái tim',shield:'Khiên',ghost:'Con ma',moon:'Mặt trăng',sun:'Mặt trời',diamond:'Kim cương',trophy:'Cúp',skullx:'Đầu lâu xương chéo',target:'Bia bắn',cloud:'Đám mây',comet:'Sao chổi'};
MI.fs_sd=ICONS.sun;MI.fs_de=ICONS.snow;MI.fs_kho=ICONS.bolt;MI.fs_cd=ICONS.skullx;MI.hell=ICONS.skullx;MI.fs_hell=ICONS.skull;
function modeIcon(c,k){
const u=c&&c.icon;
if(u&&/^(https?:|data:image)/.test(u))return '<img src="'+String(u).replace(/"/g,'')+'" alt="" style="width:26px;height:26px;object-fit:contain;display:block">';
if(u&&ICONS[u])return ICONS[u];
return MI[k]||MI.x;
}
function texPack(f,max,lim){
return new Promise((ok,no)=>{
const rd=new FileReader();
rd.onerror=()=>no(new Error('Không đọc được file'));
rd.onload=()=>{
const im=new Image();
im.onerror=()=>no(new Error('Định dạng ảnh không hỗ trợ (HEIC/HEIF?). Hãy chọn PNG, WebP hoặc JPG.'));
im.onload=()=>{
let sc=Math.min(1,max/Math.max(im.naturalWidth,im.naturalHeight)),d='';
for(let i=0;i<8;i++){
const k=document.createElement('canvas');
k.width=Math.max(1,Math.round(im.naturalWidth*sc));k.height=Math.max(1,Math.round(im.naturalHeight*sc));
k.getContext('2d').drawImage(im,0,0,k.width,k.height);
d=k.toDataURL('image/webp',.85);
if(d.indexOf('data:image/webp')!==0)d=k.toDataURL('image/png');
if(d.length<=lim)break;
sc*=.8;
}
ok(d);
};
im.src=rd.result;
};
rd.readAsDataURL(f);
});
}
const MEDAL=SV('<path d="M8 2l4 7 4-7z" fill="#ef4444"/><circle cx="12" cy="15" r="6.5" fill="#fbbf24" stroke="#d97706" stroke-width="1.5"/>');
function bestOf(k){try{return +localStorage.getItem('skyhop_best_'+k)||0}catch(e){return 0}}
function buildModes(){
$('modeList').replaceChildren(...Object.keys(DIFF).filter(k=>{const any=Object.keys(DIFF).some(x=>GTK(DIFF[x])===gtype);return !any||GTK(DIFF[k])===gtype}).map(k=>{
const c=DIFF[k],b=bestOf(k);
const x=h('button',{className:'mode'+(k===dk?' cur':'')},
h('span',{className:'mi',innerHTML:modeIcon(c,k)}),
h('span',{className:'mt'},h('b',{textContent:c.name}),...(c.desc?[h('small',{textContent:c.desc})]:[])),
h('span',{className:'mb',innerHTML:b?MEDAL+' '+(+b):''}));
x.onclick=()=>{dk=k;cfg=DIFF[k];lbSort=null;saveSet();loadBest();start()};
return x;
}));
}
$('verBtn').onclick=()=>wr.onclick();
$('ui').insertAdjacentHTML('beforeend',
'<div class="panel" id="name"><h2>Đặt tên</h2><p>Tên hiển thị trên bảng xếp hạng.</p><input class="in" id="nameIn" maxlength="14" autocomplete="off" placeholder="Tên của bạn"><p id="nameErr" style="color:#d62a0b;min-height:18px"></p><button class="btn good" data-b="saveName">✔ Lưu</button><button class="btn alt" data-b="back">Để sau</button></div>'+
'<div class="panel" id="lb"><h2>🏆 Bảng xếp hạng</h2><p class="hint">Chạm tên chế độ để xếp theo chế độ đó. Bằng điểm thì ai nhanh hơn xếp trên.</p><div class="gt" id="lbGt"><button data-lg="classic">Sky Jump</button><button data-lg="sky">Falling sky</button><button data-lg="deep">Sky Deep</button></div><div id="lbList"></div><button class="btn alt" data-b="back">← Quay lại</button></div>'+
'<div class="panel" id="admin"><h2>Quản trị</h2><div id="admBody"></div><button class="btn alt" data-b="back">← Quay lại</button></div>');
const nameBtn=$('nameBtn');
function updNameBtn(){nameBtn.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="8" r="4.2"/><path d="M4 21c0-4.4 3.6-7.5 8-7.5s8 3.1 8 7.5z"/></svg>';nameBtn.append(h('span',{textContent:myName||'Đặt tên'}))}
const wr=h('button',{id:'wrenchBtn',title:'Quản trị',innerHTML:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>'});$('wrap').append(wr);
wr.onclick=()=>{if(!FBOK){alert('Chưa cấu hình Firebase trong file.');return}openP('admin')};
function onShow(p){wr.style.display=p==='admin'?'none':''}
function helpFor(){
const sky=st==='menu'?gtype==='sky':!!(DIFF[dk]&&DIFF[dk].fs);
const c=(DIFF[dk]&&!!DIFF[dk].fs===sky)?DIFF[dk]:(sky?DIFF.sky:DIFF.bt);
const g=(k,d)=>{const v=c[k];return v!=null&&Number.isFinite(+v)?+v:d};
const T=(id,v)=>{const e=$(id);if(e)e.textContent=v};
$('helpJ').style.display=sky?'none':'';
$('helpF').style.display=sky?'':'none';
T('helpT','❓ Hướng dẫn · '+(sky?'Falling sky':'Sky Jump'));
T('helpM','Chế độ: '+c.name);
if(sky){
T('fG',c.goal);T('fSc',g('fsScoreSec',3));T('fKp',g('fsKillPts',10));T('fIp',g('fsItemPts',5));
T('fHp',c.hitMax);T('fLv',LV(c.lives));T('fMh',g('fsMonHp',3));T('fBr',g('fsBombR',70));T('fBd',g('fsBombDmg',1));
T('fSh',c.shieldSec);T('fGs',g('fsGunSec',10));T('fGr',g('fsGunRate',3.75));T('fGd',g('fsGunDmg',1));T('fIl',g('fsItemLife',6));
}else{
T('hitTxt',c.hitMax);T('sprTxt',c.springSec);T('shTxt',c.shieldSec);T('rkTxt',c.rocketSteps);
}
}
function openP(id){
if(st==='play')pause();
ret=st==='pause'?'pause':st==='over'?'over':st==='win'?'win':'menu';
if(id==='lb'){lbM=dk;lbG=(st==='menu')?gtype:GTK(DIFF[dk]);lbSort=null;fillModes();renderLB();window.__lbFull&&window.__lbFull()}
if(id==='admin')renderAdmin();if(id==='modes')buildModes();if(id==='help')helpFor();
show(id);
}
function openName(){$('nameIn').value=myName;$('nameErr').textContent='';show('name');setTimeout(()=>$('nameIn').focus(),50)}
function saveName(){
const v=$('nameIn').value.normalize('NFC').trim().replace(/\s+/g,' '),e=okName(v);
$('nameErr').textContent=e;if(e)return;
myName=v;try{localStorage.setItem('skyhop_name',v)}catch(x){}
if(FBOK&&LB.v)for(const m in LB.v)if(LB.v[m]&&LB.v[m][me])api('PATCH','lb/'+m+'/'+me,{name:v}).catch(()=>{});
updNameBtn();show(ret);
}
$('nameIn').addEventListener('keydown',e=>{if(e.key==='Enter')saveName()});
$('ui').addEventListener('click',e=>{
const b=e.target.closest&&e.target.closest('[data-b]');if(!b)return;
const a=b.dataset.b;
if(a==='lb')openP('lb');else if(a==='name'){ret=st==='pause'?'pause':st==='over'?'over':'menu';openName()}
else if(a==='saveName')saveName();else if(a==='back')show(ret);
});
const mnm=k=>DIFF[k].name+(DIFF[k].dv?' · Sky Deep':DIFF[k].fs?' · Falling sky':' · Sky Jump');
function SEL(o,v){const x=h('select',{className:'in'},...o.map((t,j)=>h('option',{value:j,textContent:t})));x.value=String(+v||0);return x}
function modeSel(cur,fn){const s=h('select',{className:'in'});for(const k in DIFF)s.append(h('option',{value:k,textContent:mnm(k),selected:k===cur}));s.onchange=()=>fn(s.value);return s}
function putEntry(m,id,n,s,t,ts){
const body={name:String(n).trim().slice(0,14)||'?',score:Math.min(50000,Math.max(0,+s|0)),time:Math.min(86400,Math.max(0,+t||0)),ts:ts||Date.now()};
api('PUT','lb/'+m+'/'+id,body,1).then(()=>{setAt(LB,'/'+m+'/'+id,body);onLB(1)}).catch(err);
}
function scanBad(){
const ps=[];Object.keys(DIFF).forEach(m=>rows(m).forEach(r=>{if(bad(r.name))ps.push([m,r])}));
if(!ps.length){alert('Không có tên vi phạm nào trên bảng xếp hạng.');return}
if(!confirm('Tìm thấy '+ps.length+' mục có tên vi phạm:\n'+ps.slice(0,8).map(x=>x[1].name).join(', ')+'\n\nĐổi tất cả thành "Ẩn danh"?'))return;
Promise.all(ps.map(([m,r])=>api('PATCH','lb/'+m+'/'+r.id,{name:'Ẩn danh'},1).then(()=>setAt(LB,'/'+m+'/'+r.id+'/name','Ẩn danh')))).then(()=>onLB(1)).catch(err)}
var openPl={};
function plSave(m,id,name,s,t,ts){
if(String(s).trim()===''||!Number.isFinite(+s)){alert('Nhập điểm hợp lệ.');return}
const body={
name:String(name).trim().slice(0,14)||'?',
score:Math.min(50000,Math.max(0,Math.floor(+s))),
time:Math.min(86400,Math.max(0,+t||0)),
ts:ts||Date.now()
};
api('PUT','lb/'+m+'/'+id,body,1)
.then(()=>{setAt(LB,'/'+m+'/'+id,body);onLB(1);renderAdmin()}).catch(err);
}
function plTab(out){
const U={};
Object.keys(DIFF).forEach(m=>rows(m).forEach(r=>{
const u=U[r.id]||(U[r.id]={id:r.id,name:r.name,ms:[]});u.ms.push(m);u.name=r.name||u.name;
}));
const UQ=uniqNames(),all=Object.keys(DIFF);
out.push(h('p',{textContent:'Mỗi người chơi (theo thiết bị). Bấm "Điểm" để sửa/thêm điểm ở TẤT CẢ chế độ, kể cả chế độ chưa chơi. Đổi tên / xóa áp dụng cho mọi chế độ.'}));
const L=Object.keys(U).map(k=>U[k]).sort((a,b)=>String(UQ[a.id]).localeCompare(String(UQ[b.id])));
if(!L.length)out.push(h('p',{textContent:'Chưa có ai.'}));
L.forEach(u=>{
const n=h('input',{className:'in',value:u.name,maxLength:14});
out.push(h('div',{className:'rw'},n,
btn(openPl[u.id]?'Thu gọn':'Điểm ('+u.ms.length+'/'+all.length+')',()=>{openPl[u.id]=!openPl[u.id];renderAdmin()},'sm'),
btn('Lưu tên',()=>{const v=n.value.trim().slice(0,14);if(!v)return;
Promise.all(u.ms.map(m=>api('PATCH','lb/'+m+'/'+u.id,{name:v},1).then(()=>setAt(LB,'/'+m+'/'+u.id+'/name',v)))).then(()=>{onLB(1);renderAdmin()}).catch(err)},'sm'),
btn('Xóa',()=>{if(confirm('Xóa '+u.name+' khỏi mọi bảng?'))
Promise.all(u.ms.map(m=>api('DELETE','lb/'+m+'/'+u.id,undefined,1).then(()=>setAt(LB,'/'+m+'/'+u.id,null)))).then(()=>{onLB(1);renderAdmin()}).catch(err)},'sm')));
if(UQ[u.id]!==u.name)out.push(h('p',{style:'font-size:11.5px;margin:0 0 4px',textContent:'Hiển thị trên bảng: '+UQ[u.id]}));
if(!openPl[u.id])return;
all.forEach(k=>{
const e=LB.v&&LB.v[k]&&LB.v[k][u.id];
const s=h('input',{className:'in',type:'number',placeholder:'Điểm',value:e?e.score:''}),
t=h('input',{className:'in',type:'number',step:'.1',placeholder:'Giây',value:e?e.time:''});
out.push(h('div',{className:'rw'},
h('label',{style:'flex:1 1 100%',textContent:mnm(k)+(e?'':' (chưa chơi)')}),
s,t,
btn(e?'Lưu':'Thêm',()=>plSave(k,u.id,u.name,s.value,t.value===''?0:t.value,e&&e.ts),'sm'),
...(e?[btn('Xóa',()=>{if(confirm('Xóa điểm '+u.name+' ở chế độ '+DIFF[k].name+'?'))
api('DELETE','lb/'+k+'/'+u.id,undefined,1).then(()=>{setAt(LB,'/'+k+'/'+u.id,null);onLB(1);renderAdmin()}).catch(err)},'sm')]:[])));
});
});
}
var mergeSrc=null;
function idSave(){try{localStorage.setItem('skyhop_uid',me);localStorage.setItem('skyhop_name',myName)}catch(e){}}
function idOrig(){try{return localStorage.getItem('skyhop_uid_orig')||''}catch(e){return ''}}
function idSet(uid,name){
if(uid!==me){
try{if(!localStorage.getItem('skyhop_uid_orig')){localStorage.setItem('skyhop_uid_orig',me);localStorage.setItem('skyhop_name_orig',myName||'')}}catch(e){}
}
me=uid;myName=String(name||'').slice(0,14);idSave();updNameBtn();
try{onLB(1)}catch(e){}
}
function idRestore(){
let u='',n='';
try{u=localStorage.getItem('skyhop_uid_orig')||'';n=localStorage.getItem('skyhop_name_orig')||''}catch(e){}
if(!u)return;
me=u;myName=n;idSave();
try{localStorage.removeItem('skyhop_uid_orig');localStorage.removeItem('skyhop_name_orig')}catch(e){}
updNameBtn();try{onLB(1)}catch(e){}
}
function plBest(a,b){return a.score>b.score||(a.score===b.score&&(+a.time||0)<(+b.time||0))}
function plMerge(src,dst,sn,dnm){
if(!confirm('Gộp "'+sn+'" vào "'+dnm+'"?\nMỗi chế độ giữ kết quả tốt hơn. Tài khoản "'+sn+'" sẽ bị xóa khỏi mọi bảng.'))return;
const jobs=[];
Object.keys(DIFF).forEach(k=>{
const o=(LB.v&&LB.v[k])||{},a=o[src],b=o[dst];
if(!a)return;
if(!b||plBest(a,b)){
const body={name:String(dnm).slice(0,14),score:a.score,time:+a.time||0,ts:(b&&b.ts)||a.ts||Date.now()};
jobs.push(api('PUT','lb/'+k+'/'+dst,body,1).then(()=>setAt(LB,'/'+k+'/'+dst,body)));
}
jobs.push(api('DELETE','lb/'+k+'/'+src,undefined,1).then(()=>setAt(LB,'/'+k+'/'+src,null)));
});
Promise.all(jobs).then(()=>{
if(me===src){me=dst;myName=String(dnm).slice(0,14);idSave();updNameBtn()}
try{if(localStorage.getItem('skyhop_uid_orig')===src){localStorage.setItem('skyhop_uid_orig',dst);localStorage.setItem('skyhop_name_orig',String(dnm).slice(0,14))}}catch(e){}
mergeSrc=null;onLB(1);renderAdmin();alert('Đã gộp xong.');
}).catch(err);
}
function plTab(out){
const U={};
Object.keys(DIFF).forEach(m=>rows(m).forEach(r=>{
const u=U[r.id]||(U[r.id]={id:r.id,name:r.name,ms:[]});u.ms.push(m);u.name=r.name||u.name;
}));
const UQ=uniqNames(),all=Object.keys(DIFF);
out.push(h('p',{textContent:'Mỗi người chơi (theo thiết bị). Bấm "Điểm" để sửa/thêm điểm ở TẤT CẢ chế độ. "Dùng" = thiết bị này chơi bằng tài khoản đó. "Gộp" = nhập 2 tài khoản làm 1. Đổi tên / xóa áp dụng cho mọi chế độ.'}));
if(mergeSrc&&!U[mergeSrc])mergeSrc=null;
if(mergeSrc)out.push(
h('p',{style:'color:var(--acc);font-weight:700',textContent:'Đang gộp "'+U[mergeSrc].name+'" → chọn tài khoản nhận ở bên dưới (nút "Gộp vào đây").'}),
btn('Hủy gộp',()=>{mergeSrc=null;renderAdmin()},'btn alt'));
const L=Object.keys(U).map(k=>U[k]).sort((a,b)=>String(UQ[a.id]).localeCompare(String(UQ[b.id])));
if(!L.length)out.push(h('p',{textContent:'Chưa có ai.'}));
L.forEach(u=>{
const n=h('input',{className:'in',value:u.name,maxLength:14});
const row=[n,
btn(openPl[u.id]?'Thu gọn':'Điểm ('+u.ms.length+'/'+all.length+')',()=>{openPl[u.id]=!openPl[u.id];renderAdmin()},'sm'),
btn('Lưu tên',()=>{const v=n.value.trim().slice(0,14);if(!v)return;
Promise.all(u.ms.map(m=>api('PATCH','lb/'+m+'/'+u.id,{name:v},1).then(()=>setAt(LB,'/'+m+'/'+u.id+'/name',v)))).then(()=>{onLB(1);renderAdmin()}).catch(err)},'sm'),
btn('Xóa',()=>{if(confirm('Xóa '+u.name+' khỏi mọi bảng?'))
Promise.all(u.ms.map(m=>api('DELETE','lb/'+m+'/'+u.id,undefined,1).then(()=>setAt(LB,'/'+m+'/'+u.id,null)))).then(()=>{onLB(1);renderAdmin()}).catch(err)},'sm'),
btn(me===u.id?'✔ Đang dùng':'Dùng',()=>{
if(me===u.id)return;
idSet(u.id,u.name);renderAdmin();
alert('Thiết bị này đang chơi bằng tài khoản "'+u.name+'". Điểm sẽ ghi vào tài khoản đó.\nVào tab "Khác" để quay về tài khoản gốc.');
},'sm')];
if(mergeSrc){
if(mergeSrc===u.id)row.push(btn('Hủy gộp',()=>{mergeSrc=null;renderAdmin()},'sm'));
else row.push(btn('⬇ Gộp vào đây',()=>plMerge(mergeSrc,u.id,U[mergeSrc].name,u.name),'sm'));
}else row.push(btn('Gộp',()=>{mergeSrc=u.id;renderAdmin()},'sm'));
out.push(h('div',{className:'rw'},...row));
out.push(h('p',{style:'font-size:11.5px;margin:0 0 4px;word-break:break-all',textContent:'ID: '+u.id+(UQ[u.id]!==u.name?' · Hiển thị trên bảng: '+UQ[u.id]:'')+(me===u.id?' · (thiết bị này)':'')}));
if(!openPl[u.id])return;
all.forEach(k=>{
const e=LB.v&&LB.v[k]&&LB.v[k][u.id];
const s=h('input',{className:'in',type:'number',placeholder:'Điểm',value:e?e.score:''}),
t=h('input',{className:'in',type:'number',step:'.1',placeholder:'Giây',value:e?e.time:''});
out.push(h('div',{className:'rw'},
h('label',{style:'flex:1 1 100%',textContent:mnm(k)+(e?'':' (chưa chơi)')}),
s,t,
btn(e?'Lưu':'Thêm',()=>plSave(k,u.id,u.name,s.value,t.value===''?0:t.value,e&&e.ts),'sm'),
...(e?[btn('Xóa',()=>{if(confirm('Xóa điểm '+u.name+' ở chế độ '+DIFF[k].name+'?'))
api('DELETE','lb/'+k+'/'+u.id,undefined,1).then(()=>{setAt(LB,'/'+k+'/'+u.id,null);onLB(1);renderAdmin()}).catch(err)},'sm')]:[])));
});
});
}
function idPanel(){
const orig=idOrig();
const inp=h('input',{className:'in',placeholder:'Dán ID tài khoản muốn dùng'}),
nm=h('input',{className:'in',placeholder:'Tên hiển thị (để trống = lấy từ bảng xếp hạng)',maxLength:14});
const copyId=()=>{
const f=()=>prompt('ID tài khoản (sao chép thủ công):',me);
try{navigator.clipboard.writeText(me).then(()=>alert('Đã sao chép ID.')).catch(f)}catch(e){f()}
};
const useId=()=>{
const id=inp.value.trim();
if(!/^[A-Za-z0-9_\-]{3,60}$/.test(id)){alert('ID không hợp lệ (chỉ chữ, số, _ và -).');return}
let name=nm.value.trim();
if(!name){
for(const k of Object.keys(DIFF)){const r=LB.v&&LB.v[k]&&LB.v[k][id];if(r&&r.name){name=r.name;break}}
}
if(!name){alert('Không tìm thấy ID này trên bảng. Hãy nhập tên hiển thị.');return}
idSet(id,name);renderAdmin();alert('Đã chuyển sang tài khoản "'+name+'".');
};
return [
h('h3',{className:'gh',textContent:'Tài khoản đang chơi'}),
h('p',{style:'word-break:break-all',textContent:'Đang dùng: '+(myName||'(chưa đặt tên)')+' · ID: '+me+(orig?' · (đang dùng tài khoản mượn)':'')}),
h('div',{className:'rw'},btn('📋 Sao chép ID',copyId,'sm'),...(orig?[btn('↩ Về tài khoản gốc',()=>{idRestore();renderAdmin()},'sm')]:[])),
h('p',{textContent:'Dùng tài khoản khác để chơi (cho bản thân hoặc người khác). Điểm sẽ ghi vào tài khoản đó:'}),
h('div',{className:'rw'},inp),h('div',{className:'rw'},nm),
h('div',{className:'rw'},btn('Dùng ID này',useId,'sm'))
];
}
function modSwitch(){
const p=h('p',{className:'hp',style:'min-height:16px',textContent:'Đang kiểm tra…'});
const b=btn('Vô hiệu hóa mod',()=>{},'sm');
const paint=off=>{b._off=off;b.textContent=off?'Bật lại mod':'Vô hiệu hóa mod';p.textContent=off?'Mod đang BỊ VÔ HIỆU HÓA: không đăng nhập và không chỉnh sửa được.':'Mod đang hoạt động bình thường.'};
api('GET','config/modOff').then(v=>paint(v===true)).catch(()=>{p.textContent='Không đọc được trạng thái mod.'});
b.onclick=()=>{const off=!b._off;
if(off&&!confirm('Vô hiệu hóa tài khoản mod? Mod đang đăng nhập sẽ bị đăng xuất.'))return;
(off?api('PUT','config/modOff',true,1):api('DELETE','config/modOff',undefined,1)).then(()=>{setAt(CF,'/modOff',off?true:null);paint(off)}).catch(err)};
return h('div',{},p,h('div',{className:'rw'},b));
}
/*MODPANEL-v1: quyền của Mod (admin bật/tắt từng mục), tab người chơi và phòng online*/
const MODPERMS=[['bot','Bot tự đánh (tối đa mức 3.5)'],['board','Xếp bàn và phá luật khi đấu bot'],['mode','Chế độ chơi'],['bg','Nền game và nhạc công khai'],['rooms','Quản lý phòng online'],['players','Quản lý người chơi']];
function modPermBox(){
return h('div',{},h('p',{textContent:'Quyền của Mod (bỏ chọn để tắt):'}),...MODPERMS.map(([k,l])=>{
const i=h('input',{type:'checkbox',checked:!(CF.v&&CF.v.modPerm&&CF.v.modPerm[k]===false)});
i.onchange=()=>{const on=i.checked;i.disabled=true;
(on?api('DELETE','config/modPerm/'+k,undefined,1):api('PUT','config/modPerm/'+k,false,1))
.then(()=>{setAt(CF,'/modPerm/'+k,on?null:false)}).catch(e=>{i.checked=!on;err(e)}).then(()=>{i.disabled=false})};
return h('div',{className:'rw'},h('label',{textContent:l}),i);
}));
}
function modPlTab(out){
const U={};
Object.keys(DIFF).forEach(m=>rows(m).forEach(r=>{const u=U[r.id]||(U[r.id]={id:r.id,name:r.name,ms:[]});u.ms.push(m);u.name=r.name||u.name}));
out.push(h('p',{textContent:'Mod được đổi tên và xóa người chơi khỏi bảng xếp hạng, không được sửa điểm.'}));
const L=Object.keys(U).map(k=>U[k]).sort((a,b)=>String(a.name).localeCompare(String(b.name)));
if(!L.length)out.push(h('p',{textContent:'Chưa có ai.'}));
L.forEach(u=>{
const n=h('input',{className:'in',value:u.name,maxLength:14});
out.push(h('div',{className:'rw'},n,
btn('Lưu tên',()=>{const v=n.value.trim().slice(0,14);if(!v||!window.__modCan('players'))return;
if(bad(v)){alert('Tên này vi phạm từ cấm.');return}
Promise.all(u.ms.map(m=>api('PATCH','lb/'+m+'/'+u.id,{name:v},1).then(()=>setAt(LB,'/'+m+'/'+u.id+'/name',v)))).then(()=>{onLB(1);renderAdmin()}).catch(err)},'sm'),
btn('Xóa',()=>{if(!window.__modCan('players')||!confirm('Xóa '+u.name+' khỏi mọi bảng?'))return;
Promise.all(u.ms.map(m=>api('DELETE','lb/'+m+'/'+u.id,undefined,1).then(()=>setAt(LB,'/'+m+'/'+u.id,null)))).then(()=>{onLB(1);renderAdmin()}).catch(err)},'sm')),
h('p',{textContent:'ID: '+u.id+' · '+u.ms.length+' chế độ'}));
});
}
let ROOMS=null,roomsBusy=false;
const ROOMG=[['caro_rooms','Phòng Caro'],['chess_rooms','Phòng cờ vua / cờ tướng'],['uno_rooms','Phòng UNO']];
function loadRooms(){
if(roomsBusy)return;roomsBusy=true;
Promise.all(ROOMG.map(([p])=>api('GET',p))).then(v=>{ROOMS=v}).catch(e=>{ROOMS=ROOMS||[];err(e)}).then(()=>{roomsBusy=false;if(tab==='rooms'&&ADM)renderAdmin()});
}
function roomNames(R){
const a=[];if(R.host&&R.host.n)a.push(R.host.n+' (chủ)');if(R.guest&&R.guest.n)a.push(R.guest.n);
for(let i=0;i<10;i++){const p=R['p'+i];if(p&&p.n&&!(R.host&&p.u===R.host.u))a.push(p.n)}
return a.join(', ')||'(trống)';
}
function roomsTab(out){
out.push(h('p',{textContent:'Muốn mời từng người ra hoặc đổi ghế: vào xem phòng rồi bấm nút ⚙ ở góc trên bên phải.'}),btn('🔄 Tải lại danh sách',loadRooms,'sm'));
if(!ROOMS){out.push(h('p',{textContent:'Đang tải…'}));loadRooms();return}
ROOMG.forEach(([path,title],gi)=>{
const all=ROOMS[gi]||{},ids=Object.keys(all);
out.push(h('h3',{className:'gh',textContent:title+' ('+ids.length+')'}));
if(!ids.length)out.push(h('p',{textContent:'Không có phòng nào.'}));
ids.forEach(id=>{const R=all[id]||{};
out.push(h('div',{className:'rw'},h('label',{textContent:'#'+id+' · '+(R.status||'?')+' · '+roomNames(R)}),
btn('Xóa phòng',()=>{if(!window.__modCan('rooms')||!confirm('Xóa phòng #'+id+' và kick tất cả mọi người ra?'))return;
api('GET',path+'/'+id).then(r=>{if(ADM&&ADM.role==='mod'&&r&&r.ad)throw new Error('Phòng có admin, Mod không được xóa.');return api('DELETE',path+'/'+id,undefined,1)}).then(loadRooms).catch(err)},'sm')));
});
});
}
function modPanel(){
const pw=h('input',{className:'in',type:'password',placeholder:'Mật khẩu cho tài khoản mod (tối thiểu 6 ký tự)',autocomplete:'new-password'}),
st=h('p',{className:'hp',style:'min-height:16px'});
const mk=async()=>{
if(pw.value.length<6){st.textContent='✖ Mật khẩu tối thiểu 6 ký tự.';return}
st.textContent='Đang tạo…';
try{
const r=await fetch('https://identitytoolkit.googleapis.com/v1/accounts:signUp?key='+FB.key,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:MODMAIL,password:pw.value,returnSecureToken:false})});
const j=await r.json();
if(!r.ok)throw new Error((j&&j.error&&j.error.message)||('HTTP '+r.status));
pw.value='';st.textContent='✔ Đã tạo '+MODMAIL+'. Mod đăng nhập ở bảng Quản trị bằng email này.';
}catch(e){const m=String(e&&e.message||e);
st.textContent='✖ '+(/EMAIL_EXISTS/.test(m)?'Tài khoản mod đã tồn tại (muốn đổi mật khẩu: Firebase Console → Authentication).':/OPERATION_NOT_ALLOWED/.test(m)?'Chưa bật đăng nhập Email/Password hoặc đã tắt đăng ký trong Firebase.':/WEAK_PASSWORD/.test(m)?'Mật khẩu quá yếu.':m)}
};
return [h('h3',{className:'gh',textContent:'Tài khoản MOD'}),modSwitch(),modPermBox(),
h('p',{textContent:'Email: '+MODMAIL+' — Mod dùng Mod Panel với các quyền được bật ở trên. Mod không sửa được điểm, âm thanh game hay cấu hình hệ thống. Nếu tài khoản đã có sẵn trong Firebase Authentication thì không cần bấm tạo.'}),
h('div',{className:'rw'},pw),h('div',{className:'rw'},btn('Tạo tài khoản mod',mk,'sm')),st];
}
function bgPack(f,max,lim){
return new Promise((ok,no)=>{
const rd=new FileReader();
rd.onerror=()=>no(new Error('Không đọc được file'));
rd.onload=()=>{
const im=new Image();
im.onerror=()=>no(new Error('Định dạng ảnh không hỗ trợ (HEIC/HEIF?). Hãy chọn JPG, PNG hoặc WebP.'));
im.onload=()=>{
let sc=Math.min(1,max/Math.max(im.naturalWidth,im.naturalHeight)),q=.8,d='';
for(let i=0;i<8;i++){
const k=document.createElement('canvas');
k.width=Math.max(1,Math.round(im.naturalWidth*sc));
k.height=Math.max(1,Math.round(im.naturalHeight*sc));
const x=k.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,k.width,k.height);
x.drawImage(im,0,0,k.width,k.height);
d=k.toDataURL('image/jpeg',q);
if(d.length<=lim)break;
if(q>.5)q-=.15;else sc*=.8;
}
ok(d);
};
im.src=rd.result;
};
rd.readAsDataURL(f);
});
}
function renderAdmin(){
const B=$('admBody');
/*MODPANEL-v1*/const PT=ADM&&ADM.role==='mod'?'👷 Mod Panel':'Quản trị',h2=$('admin').querySelector('h2'),ft=$('admin').querySelector('.fwBar .t');
if(h2)h2.textContent=PT;if(ft)ft.textContent=ADM&&ADM.role==='mod'?PT:'🛠 Quản trị';
if(!ADM){
const em=h('input',{className:'in',type:'email',value:'',placeholder:'Email admin',autocomplete:'off'}),pw=h('input',{className:'in',type:'password',placeholder:'Mật khẩu admin',autocomplete:'current-password'}),er=h('p',{style:'color:#d62a0b'});
const go=async()=>{if(!em.value.trim()){er.textContent='Nhập email admin.';return}er.textContent='Đang đăng nhập…';try{await login(pw.value,em.value.trim());renderAdmin()}catch(e){const m=String(e&&e.message||e);er.textContent=/EMAIL_NOT_FOUND/.test(m)?'Tài khoản admin KHÔNG tồn tại trong Firebase Authentication (cần tạo lại).':/INVALID_PASSWORD|INVALID_LOGIN_CREDENTIALS/.test(m)?'Sai mật khẩu (hoặc tài khoản đã bị đổi/xóa).':/USER_DISABLED/.test(m)?'Tài khoản admin đang bị vô hiệu hóa.':/OPERATION_NOT_ALLOWED|PASSWORD_LOGIN_DISABLED/.test(m)?'Chưa bật đăng nhập Email/Password trong Firebase.':/API key|API_KEY|referer|blocked|PERMISSION_DENIED/i.test(m)?'API key bị chặn/hạn chế: '+m:/TOO_MANY_ATTEMPTS/.test(m)?'Thử sai quá nhiều lần, đợi vài phút rồi thử lại.':/Failed to fetch|NetworkError|Load failed/i.test(m)?'Lỗi mạng.':'Lỗi: '+m}};
pw.onkeydown=e=>{if(e.key==='Enter')go()};
B.replaceChildren(h('p',{textContent:'Đăng nhập bằng tài khoản Firebase của admin hoặc mod.'}),em,pw,er,btn('Đăng nhập',go,'btn good'));
return;
}
const MODR=ADM.role==='mod';
const MODTAB={pl:'players',rooms:'rooms',mode:'mode',gbg:'bg'};
const TABS=[['pl','Người chơi'],['rooms','Phòng online'],['mode','Chế độ'],['snd','Âm thanh'],['gbg','Nền game'],['cfg','Khác']].filter(([k])=>!MODR||(MODTAB[k]&&window.__modCan(MODTAB[k])));
if(!TABS.length){B.replaceChildren(h('p',{textContent:'Công cụ trong ván đấu (nếu được bật) nằm ngay trong màn chơi. Hiện không có mục quản lý nào được bật cho Mod.'}),btn('Đăng xuất',()=>{ADM=null;renderAdmin()},'btn alt'));return}
if(!TABS.some(([k])=>k===tab))tab=TABS[0][0];
const tb=h('div',{className:'tabs'},...TABS.map(([k,t])=>{const x=btn(t,()=>{tab=k;if(k==='rooms')ROOMS=null;renderAdmin()},'sm');if(k===tab)x.style.outline='3px solid var(--ink)';return x}));
const out=[tb];
if(window.__onlBtn&&!MODR)out.push(window.__onlBtn());
if(tab==='lb'){
if(!DIFF[aMode])aMode=dk;
out.push(modeSel(aMode,v=>{aMode=v;renderAdmin()}));
out.push(h('p',{textContent:'Tên · Điểm · Thời gian (giây)'}));
rows(aMode).forEach(r=>{
const n=h('input',{className:'in',value:r.name,maxLength:14}),s=h('input',{className:'in',type:'number',value:r.score}),t=h('input',{className:'in',type:'number',step:'.1',value:r.time});
out.push(h('div',{className:'rw'},n,s,t,
btn('Lưu',()=>putEntry(aMode,r.id,n.value,s.value,t.value,r.ts),'sm'),
btn('Xóa',()=>{if(confirm('Xóa '+r.name+'?'))api('DELETE','lb/'+aMode+'/'+r.id,undefined,1).then(()=>{setAt(LB,'/'+aMode+'/'+r.id,null);onLB(1)}).catch(err)},'sm')));
});
const n=h('input',{className:'in',placeholder:'Tên mới',maxLength:14}),s=h('input',{className:'in',type:'number',placeholder:'Điểm'}),t=h('input',{className:'in',type:'number',placeholder:'Giây'});
out.push(h('p',{textContent:'Thêm người vào bảng'}),h('div',{className:'rw'},n,s,t,btn('Thêm',()=>putEntry(aMode,'a'+Date.now().toString(36),n.value,s.value,t.value),'sm')));
out.push(btn('Xóa TOÀN BỘ bảng chế độ này',()=>{if(confirm('Xóa hết bảng xếp hạng của chế độ này?'))api('DELETE','lb/'+aMode,undefined,1).then(()=>{setAt(LB,'/'+aMode,null);onLB(1)}).catch(err)},'btn alt'));
}else if(tab==='pl'){if(MODR)modPlTab(out);else plTab(out);}else if(tab==='rooms'){roomsTab(out);}else if(tab==='gbg'){if(window.__gbgTab)window.__gbgTab(out,h,btn);}else if(tab==='snd'){sndTab(out);}else if(tab==='mode'){
if(!DIFF[eMode])eMode=Object.keys(DIFF)[0];
if(!eType)eType=ET(DIFF[eMode]);
if(ET(DIFF[eMode])!==eType){const f0=Object.keys(DIFF).find(k=>ET(DIFF[k])===eType);if(f0)eMode=f0}
const c=(DRAFT&&DRAFT.k===eMode)?DRAFT.o:DIFF[eMode];
out.push(h('div',{className:'tabs'},...[['jump','Sky Jump'],['sky','Falling sky'],['deep','Sky Deep']].map(([k,t])=>{const x=btn(t,()=>{eType=k;renderAdmin()},'sm');if(k===eType)x.style.outline='3px solid var(--ink)';return x})));
out.push(h('h3',{className:'gh',textContent:({sky:'Cài đặt Falling sky',deep:'Cài đặt Sky Deep'}[eType]||'Cài đặt Sky Jump')}));
out.push(modeSelT(eMode,v=>{eMode=v;renderAdmin()},eType));
if(MODR&&BASE[eMode])out.push(h('p',{className:'hp',style:'color:var(--acc);font-weight:700',textContent:'🔒 Đây là chế độ gốc: chỉ admin được sửa. Mod hãy bấm "Tạo chế độ mới" để sao chép rồi chỉnh thoải mái.'}));
const nm=h('input',{className:'in',value:c.name,maxLength:24,placeholder:'Tên chế độ'}),ds=h('input',{className:'in',value:c.desc||'',placeholder:'Mô tả'}),bg=h('input',{className:'in',value:c.bg||'',placeholder:'Link ảnh nền (https://...)'});
const bgInfo=h('p',{style:'font-size:12px;margin:4px 0;color:var(--mut)',textContent:c.bg?('Đang có ảnh nền ('+(String(c.bg).slice(0,5)==='data:'?Math.round(String(c.bg).length/1024)+' KB':'link')+')'):'Chưa có ảnh nền'}),
bgPrev=h('img',{alt:'',style:'display:'+(c.bg?'block':'none')+';max-width:100%;max-height:120px;border-radius:10px;margin:4px auto'});
if(c.bg)bgPrev.src=c.bg;
const bgSave=val=>{
bgInfo.textContent='Đang lưu…';
return api('PATCH','config/modes/'+eMode,{bg:val},1).then(()=>{
setAt(CF,'/modes/'+eMode+'/bg',val);applyConfig();
bgInfo.textContent=val?('✔ Đã lưu ảnh nền ('+Math.round(val.length/1024)+' KB)'):'✔ Đã xóa ảnh nền';
}).catch(e=>{
const m='Lưu ảnh nền thất bại: '+(e&&e.message||e)+(val?' (ảnh '+Math.round(val.length/1024)+' KB)':'');
bgInfo.textContent='✖ '+m;alert(m);
});
};
const fi=h('input',{type:'file',accept:'image/*',className:'in',onchange:()=>{
const f=fi.files&&fi.files[0];if(!f)return;
bgInfo.textContent='Đang xử lý ảnh…';
bgPack(f,1280,200*1024).then(d=>{bg.value=d;bgPrev.src=d;bgPrev.style.display='block';return bgSave(d)})
.catch(e=>{const m='Lỗi ảnh nền: '+(e&&e.message||e);bgInfo.textContent='✖ '+m;alert(m)});
}});
const bgBtns=h('div',{className:'rw'},
btn('💾 Lưu ảnh nền ngay',()=>{const v=bg.value.trim();if(!v){alert('Chưa có ảnh hoặc link.');return}if(!/^(https?:|data:image)/.test(v)){alert('Link phải bắt đầu bằng http:// hoặc https://');return}bgPrev.src=v;bgPrev.style.display='block';bgSave(v)},'sm'),
btn('🗑 Xóa ảnh nền',()=>{bg.value='';bgPrev.style.display='none';bgSave('')},'sm'));
out.push(h('div',{className:'rw'},nm),h('div',{className:'rw'},ds),h('div',{className:'rw'},bg),
h('div',{className:'rw'},h('label',{textContent:'Hoặc tải ảnh nền từ máy (tự nén, tự lưu)'}),fi),bgInfo,bgPrev,bgBtns);
const ins={};
out.push(h('p',{textContent:'Mỗi chế độ là một bộ thông số. Thông số dạng "×" là hệ số nhân lên giá trị gốc của game (×1 = như chế độ Bình thường). Thời gian "khung" = 1/60 giây. Giá trị ngoài khoảng Min–Max sẽ tự bị ép về trong khoảng khi lưu/chơi thử. "Bậc" = 1 điểm. Quái, đá và vật phẩm được tính theo số thứ tự bậc.'}));
out.push(btn('Ẩn / hiện mô tả chi tiết',()=>document.body.classList.toggle('nohp'),'btn alt'));
let lastG='';
PF.forEach(([k,l,ty,stp,mn,mx,ds,gr,df])=>{
const i=ty==='b'?h('input',{type:'checkbox',checked:!!c[k]}):ty==='s'?SEL(stp,c[k]):h('input',{className:'in',type:'number',step:stp,min:mn,max:mx,value:c[k]===Infinity?999:c[k]});
ins[k]=i;if(k==='fs')i.checked=(eType==='sky');if(k==='dv')i.checked=(eType==='deep');if(!fldOK(k))return;if(gr&&gr!==lastG){lastG=gr;out.push(h('h3',{className:'gh',textContent:gr}))}out.push(h('div',{className:'rw'},h('label',{textContent:l}),i));
if(ds)out.push(h('p',{className:'hp',textContent:(ty==='b'?'Công tắc':ty==='s'?'Lựa chọn':'Min '+mn+' · Max '+mx)+' · Gốc '+df+' — '+ds}));
});
const wt=h('input',{className:'in',value:c.winTitle||'',maxLength:40,placeholder:'Tiêu đề thông báo (vd: 🎉 Chúc mừng!)'}),
wm=h('textarea',{className:'in',rows:3,value:c.winMsg||'',maxLength:500,placeholder:'Nội dung thông báo khi đạt điểm tối đa (để trống = mặc định)'}),
wi=h('input',{className:'in',value:c.winImg||'',placeholder:'Link ảnh thông báo (tuỳ chọn, để trống = không ảnh)'}),
wStop=h('input',{type:'checkbox',checked:!!c.stop}),
wf=h('input',{type:'file',accept:'image/*',className:'in',onchange:()=>{
const f=wf.files&&wf.files[0];if(!f)return;
imgToData(f,480,d=>{wi.value=d;alert('Đã nạp ảnh ('+Math.round(d.length/1024)+' KB). Nhớ bấm Lưu chế độ.')})}});
out.push(h('p',{textContent:'📣 Thông báo khi đạt điểm tối đa'}),
h('div',{className:'rw'},wt),h('div',{className:'rw'},wm),h('div',{className:'rw'},wi),
h('div',{className:'rw'},h('label',{textContent:'Hoặc tải ảnh từ máy (tự nén)'}),wf),
h('div',{className:'rw'},h('label',{textContent:'Dừng hẳn khi đạt tối đa (ẩn nút Chơi tiếp)'}),wStop));
const TEXL=[['player','Nhân vật'],['plat','Bậc thường (Sky Jump)'],['platMove','Bậc di chuyển (Sky Jump)'],['platBrk','Bậc vỡ (Sky Jump)'],['ground','Mặt đất (Falling sky)'],['rock','Đá rơi'],['mon','Yêu quái'],['bul','Đạn của quái'],['pbul','Đạn của người chơi (Falling sky)'],['bomb','Bom (Falling sky)'],['boom','Vụ nổ bom (Falling sky)'],['spring','Lò xo (Sky Jump)'],['shield','Khiên'],['rocket','Rocket (Sky Jump)'],['life','Tim'],['gun','Súng (Falling sky)'],['cloud','Mây trang trí'],['sun','Mặt trời (Falling sky)']];
const TEXD=Object.assign({},c.tex||{});
let ICV=c.icon||'';
const ICP=h('span',{className:'icp'});
const icPaint=()=>{ICP.innerHTML=modeIcon({icon:ICV},eMode)};
const icSel=h('select',{className:'in',onchange:()=>{ICV=icSel.value;icUrl.value='';icPaint()}},h('option',{value:'',textContent:'(Icon mặc định của chế độ)'}),...Object.keys(ICONS).map(k=>h('option',{value:k,textContent:ICONL[k]||k})));
const icUrl=h('input',{className:'in',placeholder:'Hoặc dán link ảnh icon (https://...)',value:/^https?:/.test(ICV)?ICV:'',onchange:()=>{const v=icUrl.value.trim();if(v&&!/^https?:/.test(v)){alert('Link phải bắt đầu bằng http:// hoặc https://');return}ICV=v;if(v)icSel.value='';icPaint()}});
const icFile=h('input',{type:'file',accept:'image/*',className:'in',onchange:()=>{const f=icFile.files&&icFile.files[0];if(!f)return;texPack(f,96,30*1024).then(d=>{ICV=d;icSel.value='';icUrl.value='';icPaint()}).catch(e=>alert('Lỗi icon: '+(e&&e.message||e)))}});
icSel.value=ICONS[ICV]?ICV:'';icPaint();
out.push(h('h3',{className:'gh',textContent:'8. Icon & texture của chế độ'}),
h('p',{className:'hp',textContent:'Icon hiện ở danh sách chọn chế độ. Texture thay hình mặc định của từng thứ (nên dùng PNG/WebP nền trong suốt; ảnh tự nén nhỏ, tối đa ~40 KB mỗi ảnh). Để trống = dùng hình mặc định. Nhớ bấm "Lưu chế độ" (hoặc "Chơi thử" để xem ngay).'}),
h('div',{className:'rw'},h('label',{textContent:'Icon chế độ (xem trước)'}),ICP),
h('div',{className:'rw'},icSel),h('div',{className:'rw'},icUrl),
h('div',{className:'rw'},h('label',{textContent:'Hoặc tải icon từ máy'}),icFile));
TEXL.forEach(([k,l])=>{if(!texOK(k))return;
const pv=h('img',{alt:'',className:'texp'}),stt=h('span',{className:'texs'});
const paint=()=>{const v=TEXD[k];if(v){pv.src=v;pv.style.display='block';stt.textContent=String(v).slice(0,5)==='data:'?Math.round(v.length/1024)+' KB':'link'}else{pv.removeAttribute('src');pv.style.display='none';stt.textContent='mặc định'}};
const lk=h('input',{className:'in',placeholder:'hoặc link ảnh',value:/^https?:/.test(TEXD[k]||'')?TEXD[k]:'',onchange:()=>{const v=lk.value.trim();if(!v){delete TEXD[k];paint();return}if(!/^https?:/.test(v)){alert('Link phải bắt đầu bằng http:// hoặc https://');return}TEXD[k]=v;paint()}});
const fi=h('input',{type:'file',accept:'image/*',className:'in',onchange:()=>{const f=fi.files&&fi.files[0];if(!f)return;stt.textContent='đang xử lý…';texPack(f,128,40*1024).then(d=>{TEXD[k]=d;lk.value='';paint()}).catch(e=>{paint();alert('Lỗi texture: '+(e&&e.message||e))})}});
out.push(h('div',{className:'rw texr'},h('label',{textContent:l}),pv,stt,btn('Xóa',()=>{delete TEXD[k];lk.value='';fi.value='';paint()},'sm')),h('div',{className:'rw'},fi,lk));
paint();
});
const winData=()=>({winTitle:wt.value.trim().slice(0,40),winMsg:wm.value.slice(0,500),winImg:wi.value.trim(),stop:wStop.checked,icon:ICV,tex:Object.assign({},TEXD)});
out.push(btn('🧪 Chơi thử (không lưu điểm, dùng giá trị đang nhập)',()=>{
const p={};PF.forEach(([k,l,ty])=>{p[k]=ty==='b'?ins[k].checked:+ins[k].value});
testPlay(Object.assign({},p,{name:nm.value.trim()||eMode,desc:ds.value,bg:bg.value.trim()},winData()),eMode);
},'btn alt'));
if(!(MODR&&BASE[eMode]))out.push(btn('Lưu chế độ',()=>{
const p={};PF.forEach(([k,l,ty])=>{p[k]=ty==='b'?ins[k].checked:+ins[k].value});
const body=Object.assign({name:nm.value.trim().slice(0,24)||eMode,desc:ds.value,bg:bg.value.trim(),custom:!BASE[eMode],p},winData());
api('PUT','config/modes/'+eMode,body,1).then(()=>{setAt(CF,'/modes/'+eMode,body);onCF(1)}).catch(err);
},'btn good'));
out.push(btn('Tạo chế độ mới (sao chép chế độ này)',()=>{
const name=prompt('Tên chế độ mới?');if(!name)return;
const p={};PF.forEach(([k,l,ty])=>{p[k]=ty==='b'?!!c[k]:(c[k]===Infinity?999:c[k])});const g=Math.round(+prompt('Điểm tối đa của màn này (10–50000)?',c.goal));if(g>=10)p.goal=Math.min(50000,g);
const key='c'+Date.now().toString(36),body={name:name.slice(0,24),desc:c.desc||'',bg:c.bg||'',icon:c.icon||'',tex:Object.assign({},c.tex||{}),custom:true,p,winTitle:c.winTitle||'',winMsg:c.winMsg||'',winImg:c.winImg||'',stop:!!c.stop};
api('PUT','config/modes/'+key,body,1).then(()=>{setAt(CF,'/modes/'+key,body);eMode=key;onCF(1)}).catch(err);
},'btn alt'));
if(!(MODR&&BASE[eMode]))out.push(btn(BASE[eMode]?'Khôi phục mặc định':'Xóa chế độ này',()=>{
if(!confirm('Chắc chắn?'))return;
api('DELETE','config/modes/'+eMode,undefined,1).then(()=>{setAt(CF,'/modes/'+eMode,null);if(!BASE[eMode])eMode='bt';onCF(1)}).catch(err);
},'btn alt'));
}else{
const ta=h('textarea',{className:'in',rows:4,value:(CF.v&&CF.v.badwords)||'',placeholder:'Từ cấm bổ sung, cách nhau bằng dấu phẩy'});
out.push(h('p',{textContent:'Từ cấm bổ sung khi đặt tên (đã có sẵn danh sách mặc định):'}),ta,
btn('Lưu từ cấm',()=>api('PUT','config/badwords',ta.value,1).then(()=>{setAt(CF,'/badwords',ta.value)}).catch(err),'btn good'),
btn('Quét & đổi tên vi phạm trên bảng',scanBad,'btn alt'),btn('Đăng xuất admin',()=>{ADM=null;renderAdmin()},'btn alt'));out.push(...idPanel());out.push(...modPanel());
}
B.replaceChildren(...out);
}
window.__lbFull=stream('lb',LB,onLB);stream('config',CF,onCF);
updNameBtn();
var gtype='classic',gunT=0,fsIt=[],fsPb=[],fsSpawn=0,fsMonT=0,fsItT=0,fsFire=0,fsBonus=0,fsOK=false,fsBm=[],fsEx=[],fsBmT=0;
try{gtype=localStorage.getItem('skyhop_gt')||'classic';if(!/^(sky|deep)$/.test(gtype))gtype='classic'}catch(e){}
const fsv=(k,d)=>{const v=cfg&&cfg[k];return v!=null&&Number.isFinite(+v)?+v:d};
function fsc(k,d,a,b){const v=cfg&&cfg[k];return v!=null&&Number.isFinite(+v)?Math.min(b,Math.max(a,+v)):d}
function gnum(e){return Math.max(1,Math.min(20,Math.round(+(cfg&&cfg[e+'Num'])||1)))}
function gate(e){
const fr=+cfg[e+'From']||0,to=+cfg[e+'To']||0;
if(score<fr)return false;
if(to>0&&to>=fr&&score>to)return false;
switch(+cfg[e+'Cond']||0){
case 1:return hits===0;
case 2:return (cfg.hitMax-hits)<=cfg.hitMax/2;
case 3:return shT>0;
case 4:return !(shT>0);
case 5:return sp>0||shT>0||rk>0||gunT>0;
}
return true;
}
const GT_DESC={classic:'Nhảy lên cao, tránh đá rơi.',sky:'Đứng dưới đất, né đá, đạn và bom; nhặt giáp, máu, súng từ trời rơi.'};
function paintGt(){
document.querySelectorAll('#gtype button').forEach(b=>b.classList.toggle('sel',b.dataset.g===gtype));
const e=$('gtDesc');if(e)e.textContent=GT_DESC[gtype];
}
paintGt();
$('ui').addEventListener('click',e=>{
const b=e.target.closest&&e.target.closest('[data-g]');if(!b)return;
gtype=/^(sky|deep)$/.test(b.dataset.g)?b.dataset.g:'classic';
try{localStorage.setItem('skyhop_gt',gtype)}catch(x){}
paintGt();
});
$('ui').addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-lg]');if(!b)return;lbG=/^(sky|deep)$/.test(b.dataset.lg)?b.dataset.lg:'classic';lbSort=null;lbM=null;renderLB()});
function pickPlay(){
const fk=Object.keys(DIFF).filter(k=>DIFF[k].fs);
if(gtype==='sky'&&fk.length===1){dk=fk[0];cfg=DIFF[dk];lbSort=null;saveSet();loadBest();start();return}
openP('modes');
}
var fsJumpReq=0,fsAir=0,eType=null;
function fsJumpOK(){return !!(cfg&&cfg.fs&&cfg.fsJump!==false)}
addEventListener('keydown',function(e){
if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
if(e.code==='ArrowUp'||e.code==='KeyW'||e.code==='Space'){
if(st==='play'&&fsJumpOK()){fsJumpReq=1;e.preventDefault()}
}
});
(function(){
var g=null;
cv.addEventListener('pointerdown',function(e){if(e.button!==0)return;g={x:e.clientX,y:e.clientY,t:performance.now(),j:0}});
cv.addEventListener('pointermove',function(e){
if(!g||g.j||st!=='play'||!fsJumpOK())return;
var dx=e.clientX-g.x,dy=g.y-e.clientY;
if(dy>50&&dy>Math.abs(dx)){fsJumpReq=1;g.j=1}
});
var up=function(e){
if(!g)return;var q=g;g=null;
if(q.j||st!=='play'||!fsJumpOK()||e.type==='pointercancel')return;
if(performance.now()-q.t<250&&Math.hypot(e.clientX-q.x,e.clientY-q.y)<10)fsJumpReq=1;
};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
})();
var JUMP_ONLY=['jump','grav','gap','platW','mv','mvSpd','brk','brkJumps','allBrk','monStart','monEvery','monChance','springEvery','shieldEvery','rocketEvery','lifeEvery','springSec','springPow','rocketSteps','lifeGain','itemLife'];
function fldType(k){
if(k==='fs')return 'none';
if(/^(spring|shield|rocket|life)(From|To|Cond|Num)$/.test(k))return 'jump';
if(JUMP_ONLY.indexOf(k)>=0)return 'jump';
if(/^fs[A-Z]/.test(k)||/^(bomb|item)(From|To|Cond|Num)$/.test(k))return 'sky';
return 'both';
}
function fldOK(k){var t=fldType(k);if(t==='none')return false;if(t==='both')return true;return t===(eType==='sky'?'sky':'jump')}
var TEX_JUMP=['plat','platMove','platBrk','spring','rocket'],TEX_SKY=['ground','pbul','bomb','boom','gun','sun'];
function texOK(k){return eType==='sky'?TEX_JUMP.indexOf(k)<0:TEX_SKY.indexOf(k)<0}
function modeSelT(cur,fn,type){
const s=h('select',{className:'in'});
for(const k in DIFF)if(!!DIFF[k].fs===(type==='sky'))s.append(h('option',{value:k,textContent:DIFF[k].name,selected:k===cur}));
s.onchange=()=>fn(s.value);return s;
}
function fsInit(){
fsOK=true;camY=0;gunT=0;fsJumpReq=0;fsAir=0;fsIt=[];fsPb=[];fsBonus=0;fsFire=0;fsBm=[];fsEx=[];fsBmT=fsc('fsBombEvery',9,0,120)*60*.8;
rocks=[];warns=[];bul=[];mons=[];fx=[];
fsSpawn=100;fsMonT=fsv('fsMonEvery',8)*60;fsItT=fsv('fsItemEvery',6)*30;
P={x:W/2-17,y:H-64,vx:0,vy:0,w:34,h:34};inv=60;
refresh();
}
const _reset0=reset;
reset=function(){_reset0();fsOK=false;gunT=0;if(cfg&&cfg.fs)fsInit()};
function fsRevive(){
lives--;hits=0;rocks=[];warns=[];bul=[];fsPb=[];mons=[];fsBm=[];fsEx=[];
inv=150;fsSpawn=90;P.x=W/2-17;P.vx=0;P.y=H-64;P.vy=0;fsJumpReq=0;fsAir=0;
st='play';show(null);refresh();
}
const _revive0=revive;
revive=function(){if(cfg.fs)fsRevive();else _revive0()};
function fsHit(x,y,n){
boom(x,y);
if(shT>0)return false;
hits+=(n||1);inv=40;
if(hits>=cfg.hitMax){hud();die();return true}
return false;
}
function fsBlast(x,y,R){
fsEx.push({x:x,y:y,r:R,l:0});
for(let i=0;i<(window.__ULTRA?0:22);i++){const a=Math.random()*6.283,sp3=2+Math.random()*5;fx.push({x:x,y:y,vx:Math.cos(a)*sp3,vy:Math.sin(a)*sp3-2,l:30})}
if(inv<=0&&Math.hypot(P.x+17-x,P.y+17-y)<R+12)return fsHit(x,y,Math.round(fsc('fsBombDmg',1,1,50)));
return false;
}
function updateFS(dt){const ps=fsc('fsPSpd',1,.4,2.5);
if(!fsOK)fsInit();
playT+=RT;
const d=(keyR-keyL)||touch;
if(d){tx=null;P.vx+=((d*6.5*ps)-P.vx)*.6*Math.min(dt,1.6)}
else if(tx!==null){P.vx=Math.max(-20*ps,Math.min(20*ps,(tx-(P.x+P.w/2))*.4))}
else P.vx*=.7;
P.x+=P.vx*dt;
if(P.x>W){P.x=-P.w;if(tx!==null)tx-=W+P.w}if(P.x<-P.w){P.x=W;if(tx!==null)tx+=W+P.w}
if(inv>0)inv-=dt;if(shT>0)shT-=dt;if(gunT>0)gunT-=dt;
{const gr0=H-30-P.h;
if(cfg.fsJump!==false){
const jp=fsc('fsJumpPow',11,5,25),gv=.5*fsc('fsGrav',1,.4,2.5),air=Math.round(fsc('fsAirJumps',0,0,5));
if(fsJumpReq){fsJumpReq=0;
if(P.y>=gr0-.5){P.vy=-jp;fsAir=0}
else if(fsAir<air){P.vy=-jp;fsAir++}}
P.vy+=gv*dt;P.y+=P.vy*dt;
if(P.y>=gr0){P.y=gr0;P.vy=0;fsAir=0}
}else{fsJumpReq=0;P.y=gr0;P.vy=0}}
const ns=Math.floor(playT*fsc('fsScoreSec',3,0,50)+fsBonus);
if(ns>score){
score=ns;scoreT=playT;refresh();
if(score>=cfg.goal&&!won){
won=true;st='win';try{submitScore()}catch(e){}recT();
if(!TEST&&score>best){best=score;try{(TEST||localStorage.setItem('skyhop_best_'+dk,best))}catch(e){}}
refresh();$('winTm').textContent='Thời gian: '+fmtS(scoreT);winBox();show('win');return;
}
}
if(cfg.obs){
fsSpawn-=dt;
if(fsSpawn<=0&&score>=(+cfg.rockStart||0)&&gate('rock')){
fsSpawn=Math.max(22,70-playT*.25)*(.8+Math.random()*.4)*cfg.rockInt;
let n=1+(playT>60&&Math.random()<.4?1:0)+(playT>150&&Math.random()<.4?1:0);
n*=Math.max(1,Math.round(W/450))*gnum('rock');
for(let i=0;i<n;i++)warns.push({x:20+Math.random()*(W-40),t:45});
}
const ev=fsv('fsMonEvery',8);
if(ev>0){
fsMonT-=dt;
if(fsMonT<=0){
fsMonT=ev*60*(.8+Math.random()*.4);
const cap=Math.round(fsv('fsMaxMon',3))*Math.max(1,Math.round(W/450));
for(let q=gnum('mon');q-->0&&mons.length<cap&&gate('mon');){
const hp=Math.max(1,Math.round(fsv('fsMonHp',3)));
mons.push({x:60+Math.random()*(W-120),y:30+Math.random()*Math.min(160,H*.25),
vx:(Math.random()<.5?-1:1)*(.8+Math.random()*.6)*cfg.monSpd,t:60,hp:hp,mh:hp,life:60*18,ph:Math.random()*6});
}
}
}
}
for(let i=warns.length-1;i>=0;i--){
const w=warns[i];w.t-=dt;
if(w.t<=0){rocks.push({x:w.x,y:-30,vy:(3+Math.min(3,playT/60)+Math.random())*cfg.rockSpd,r:13+Math.random()*5,rot:0});warns.splice(i,1)}
}
for(let i=rocks.length-1;i>=0;i--){
const r=rocks[i];r.y+=r.vy*dt;r.rot+=.08*dt;
if(r.y+r.r>=H-30){boom(r.x,H-30);rocks.splice(i,1);continue}
if(inv<=0){
const cx=Math.max(P.x,Math.min(r.x,P.x+P.w)),cy=Math.max(P.y,Math.min(r.y,P.y+P.h));
if((cx-r.x)**2+(cy-r.y)**2<(r.r-2)**2){rocks.splice(i,1);if(fsHit(r.x,r.y))return}
}
}
for(let i=mons.length-1;i>=0;i--){
const m=mons[i];m.x+=m.vx*dt;if(m.x<20||m.x>W-58)m.vx*=-1;
m.life-=dt;m.ph+=.05*dt;
if(m.life<=0){mons.splice(i,1);continue}
m.t-=dt;
if(m.t<=0){
m.t=130/cfg.shoot;
const dx=P.x+17-(m.x+19),dy=P.y+17-(m.y+21),l=Math.hypot(dx,dy)||1,sp2=2.2*cfg.shoot*cfg.bulSpd;
bul.push({x:m.x+19,y:m.y+21,vx:dx/l*sp2,vy:dy/l*sp2});
}
}
for(let i=bul.length-1;i>=0;i--){
const b=bul[i];b.x+=b.vx*dt;b.y+=b.vy*dt;
if(b.y>H||b.y<-60||b.x<-60||b.x>W+60){bul.splice(i,1);continue}
if(inv<=0&&Math.abs(b.x-(P.x+17))<20&&Math.abs(b.y-(P.y+17))<20){bul.splice(i,1);if(fsHit(b.x,b.y))return}
}
if(gunT>0&&mons.length){
fsFire-=dt;
if(fsFire<=0){
fsFire=60/fsc('fsGunRate',3.75,.5,20);
const sx=P.x+17,sy=P.y;let tm=null,bd=1e9;
for(const m of mons){const dd=Math.hypot(m.x+19-sx,m.y+21-sy);if(dd<bd){bd=dd;tm=m}}
if(tm){const dx=tm.x+19-sx,dy=tm.y+21-sy,l=Math.hypot(dx,dy)||1;fsPb.push({x:sx,y:sy,vx:dx/l*9,vy:dy/l*9})}
}
}
for(let i=fsPb.length-1;i>=0;i--){
const b=fsPb[i];b.x+=b.vx*dt;b.y+=b.vy*dt;
if(b.x<-30||b.x>W+30||b.y<-30||b.y>H){fsPb.splice(i,1);continue}
let hit=false;
for(let j=mons.length-1;j>=0;j--){
const m=mons[j];
if(Math.abs(b.x-(m.x+19))<22&&Math.abs(b.y-(m.y+21))<22){
hit=true;m.hp-=fsc('fsGunDmg',1,1,20);boom(b.x,b.y);
if(m.hp<=0){boom(m.x+19,m.y+21);boom(m.x+19,m.y+21);mons.splice(j,1);fsBonus+=fsc('fsKillPts',10,0,1000)}
break;
}
}
if(!hit){for(let j=fsBm.length-1;j>=0;j--){const q=fsBm[j];if(Math.hypot(b.x-q.x,b.y-q.y)<18){hit=true;fsBm.splice(j,1);if(fsBlast(q.x,q.y,fsc('fsBombR',70,20,300)))return;break}}}
if(hit)fsPb.splice(i,1);
}
{
const be=fsc('fsBombEvery',9,0,120),GY=H-30,BR=fsc('fsBombR',70,20,300);
if(cfg.obs&&be>0&&gate('bomb')){
fsBmT-=dt;
if(fsBmT<=0){
fsBmT=be*60*(.75+Math.random()*.5);
const n=gnum('bomb')*Math.max(1,Math.round(W/450)),bs=fsc('fsBombSpd',2.6,.5,12);
for(let i=0;i<n;i++)fsBm.push({x:24+Math.random()*(W-48),y:-30-i*45,vy:bs*(.9+Math.random()*.2)});
}
}
for(let i=fsBm.length-1;i>=0;i--){
const b=fsBm[i];b.y+=b.vy*dt;
if(b.y+12>=GY||Math.hypot(b.x-(P.x+17),b.y-(P.y+17))<26){
fsBm.splice(i,1);
if(fsBlast(b.x,Math.min(b.y,GY),BR))return;
}
}
for(let i=fsEx.length-1;i>=0;i--){fsEx[i].l+=dt;if(fsEx[i].l>24)fsEx.splice(i,1)}
}
const ie=fsv('fsItemEvery',6);
if(ie>0){
fsItT-=dt;
if(fsItT<=0&&gate('item')){
fsItT=ie*60*(.7+Math.random()*.6);
for(let q=gnum('item');q-->0;){const wh=fsc('fsHeartW',1,0,100),ws=fsc('fsShieldW',1,0,100),wg=fsc('fsGunW',1,0,100),tw=(wh+ws+wg)||1,r=Math.random()*tw,type=r<wh?'heart':r<wh+ws?'shield':'gun';
fsIt.push({x:30+Math.random()*(W-60),y:-24,vy:1.6+Math.random()*.8,type:type,ph:Math.random()*6,land:0});}
}
}
const gy=H-30-24;
for(let i=fsIt.length-1;i>=0;i--){
const it=fsIt[i];
if(!it.land){it.y+=it.vy*dt;it.ph+=.06*dt;if(it.y>=gy){it.y=gy;it.land=fsv('fsItemLife',6)*60}}
else{it.land-=dt;if(it.land<=0){fsIt.splice(i,1);continue}}
const ix=it.x+(it.land?0:Math.sin(it.ph)*8);
if(P.x<ix+12&&P.x+P.w>ix-12&&P.y<it.y+24&&P.y+P.h>it.y){
if(it.type==='heart')hits=Math.max(0,hits-1);
else if(it.type==='shield')shT=cfg.shieldSec*60;
else gunT=fsv('fsGunSec',10)*60;
fsBonus+=fsc('fsItemPts',5,0,1000);boom(ix,it.y+12);fsIt.splice(i,1);hud();
}
}
for(const f of fx){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=.2*dt;f.l-=dt}
fx=fx.filter(f=>f.l>0);
hud();
}
function fsGun(x,y,s){
ctx.fillStyle='#334155';rr(x+2*s,y+10*s,5*s,9*s,2*s);ctx.fill();
ctx.fillStyle='#475569';rr(x-10*s,y+3*s,20*s,9*s,3*s);ctx.fill();
ctx.fillStyle='#94a3b8';ctx.fillRect(x+6*s,y+5*s,10*s,4*s);
ctx.fillStyle='#fbbf24';ctx.fillRect(x-7*s,y+5*s,5*s,2*s);
}
function drawFS(){
if(!fsOK)fsInit();
const t=performance.now()/1000;
const g=ctx.createLinearGradient(0,0,0,H);
const th=dk==='fs_hell'?['#12020a','#4a0a0a','#b3200a']:dk==='fs_cd'?['#3b1d6e','#c2410c','#fcd34d']:['#7cc8ff','#dff3ff','#fff3c9'];g.addColorStop(0,th[0]);g.addColorStop(.6,th[1]);g.addColorStop(1,th[2]);
ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
drawBg();
skMark();
const sx=W*.82,sy=80,rg=ctx.createRadialGradient(sx,sy,6,sx,sy,170);
rg.addColorStop(0,'rgba(255,248,200,.95)');rg.addColorStop(1,'rgba(255,248,200,0)');
if(!window.__ULTRA){ctx.fillStyle=rg;ctx.fillRect(sx-180,sy-180,360,360)}
ctx.fillStyle='rgba(255,246,190,.16)';
for(let i=0;i<10;i++){
if(window.__BGS())continue;ctx.save();ctx.translate(sx,sy);ctx.rotate(t*.06+i*Math.PI/5);
ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-22,-520);ctx.lineTo(22,-520);ctx.closePath();ctx.fill();ctx.restore();
}
TX('sun',W*.82-60,20,120,120);
ctx.fillStyle='rgba(255,255,255,.85)';
const reps=Math.max(1,Math.round(W/450));
for(let rp=0;rp<reps;rp++)for(const c of (window.__BGS()?[]:clouds)){
const x=((c.x+rp*W/reps+t*7*c.s)%(W+120)+W+120)%(W+120)-60,y=(c.y*H/640)%H;
if(TX('cloud',x-45*c.s,y-22*c.s,100*c.s,40*c.s))continue;ctx.beginPath();ctx.ellipse(x,y,40*c.s,14*c.s,0,0,7);ctx.ellipse(x+22*c.s,y-8*c.s,24*c.s,13*c.s,0,0,7);ctx.fill();
}
ctx.fillStyle='#ffd23f';
for(let i=0;i<26;i++){
const x=(i*61+17)%W,y=(i*97+31)%(H-60);
if(!window.__BGS()){ctx.globalAlpha=.25+.5*Math.abs(Math.sin(t*1.6+i));ctx.fillRect(x,y,2.5,2.5)}
}
ctx.globalAlpha=1;
const gy=H-30;const _gt=TX('ground',0,gy-8,W,H-gy+8);if(_gt)ctx.globalAlpha=0;
ctx.fillStyle='#ffffff';
for(let x=-10;x<W+40;x+=34){ctx.beginPath();ctx.arc(x,gy+4,20,Math.PI,0);ctx.fill()}
ctx.fillStyle='#fffaf0';ctx.fillRect(0,gy+2,W,40);
ctx.strokeStyle='rgba(250,200,70,.9)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,gy+2);ctx.lineTo(W,gy+2);ctx.stroke();ctx.globalAlpha=1;
ctx.textAlign='center';
for(const it of fsIt){
if(it.land&&it.land<90&&Math.floor(it.land/6)%2)continue;
const ix=it.x+(it.land?0:Math.sin(it.ph)*8);
const gl=ctx.createRadialGradient(ix,it.y+12,2,ix,it.y+12,24);
gl.addColorStop(0,'rgba(255,255,255,.9)');gl.addColorStop(1,'rgba(255,255,255,0)');
if(!window.__ULTRA){ctx.fillStyle=gl;ctx.fillRect(ix-26,it.y-14,52,52)}
if(TX(it.type==='heart'?'life':it.type,ix-15,it.y-3,30,30)){}else if(it.type==='gun')fsGun(ix,it.y+1,1);
else{ctx.font='24px serif';ctx.fillText(it.type==='heart'?'❤':'🛡',ix,it.y+22)}
}
if(cfg.fsBombMark!==false)for(const b of fsBm){
const R=fsc('fsBombR',70,20,300),a=.25+.25*Math.sin(t*10);
ctx.strokeStyle='rgba(230,50,40,'+(a+.25)+')';ctx.fillStyle='rgba(230,50,40,'+(a*.4)+')';ctx.lineWidth=2;
ctx.beginPath();ctx.ellipse(b.x,H-30,R,R*.22,0,0,7);ctx.fill();ctx.stroke();
}
for(const b of fsBm){
ctx.save();ctx.translate(b.x,b.y);if(TX('bomb',-16,-24,32,38))ctx.globalAlpha=0;
ctx.fillStyle='#1f2937';ctx.strokeStyle='#0b1220';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,12,0,7);ctx.fill();ctx.stroke();
ctx.fillStyle='#374151';ctx.fillRect(-4,-17,8,6);
ctx.strokeStyle='#a16207';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,-17);ctx.quadraticCurveTo(5,-22,9,-20);ctx.stroke();
ctx.fillStyle=Math.floor(t*12)%2?'#fde047':'#f97316';ctx.beginPath();ctx.arc(9,-20,3.2,0,7);ctx.fill();
ctx.fillStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.arc(-4,-4,3,0,7);ctx.fill();
ctx.restore();
}
for(const e of fsEx){
const k=e.l/24,q=Math.min(1,k*2.2);
ctx.globalAlpha=Math.max(0,1-k);if(TX('boom',e.x-e.r*(.3+.7*q),e.y-e.r*(.3+.7*q),2*e.r*(.3+.7*q),2*e.r*(.3+.7*q))){ctx.globalAlpha=1;continue}ctx.fillStyle='#fde047';ctx.beginPath();ctx.arc(e.x,e.y,e.r*(.3+.7*q),0,7);ctx.fill();
ctx.strokeStyle='#f97316';ctx.lineWidth=4;ctx.beginPath();ctx.arc(e.x,e.y,e.r*Math.min(1,q+.15),0,7);ctx.stroke();ctx.globalAlpha=1;
}
for(const w of warns){
const a=.5+.5*Math.sin(w.t*.5);ctx.fillStyle='rgba(230,50,40,'+a+')';
ctx.beginPath();ctx.moveTo(w.x,62);ctx.lineTo(w.x-11,82);ctx.lineTo(w.x+11,82);ctx.closePath();ctx.fill();
ctx.fillStyle='#fff';ctx.font='bold 13px sans-serif';ctx.textAlign='center';ctx.fillText('!',w.x,79);
}
for(const r of rocks){
ctx.save();ctx.translate(r.x,r.y);ctx.rotate(r.rot);if(TX('rock',-r.r*1.15,-r.r*1.15,r.r*2.3,r.r*2.3))ctx.globalAlpha=0;
ctx.fillStyle='#7a7f87';ctx.strokeStyle='#16324a';ctx.lineWidth=2.5;ctx.beginPath();
for(let i=0;i<7;i++){const a=i/7*6.283,rad=r.r*(i%2?.85:1.05);ctx[i?'lineTo':'moveTo'](Math.cos(a)*rad,Math.sin(a)*rad)}
ctx.closePath();ctx.fill();ctx.stroke();
ctx.fillStyle='#a4a9b0';ctx.beginPath();ctx.arc(-r.r*.3,-r.r*.3,r.r*.25,0,7);ctx.fill();ctx.restore();
}
for(const m of mons){
const y=m.y+Math.sin(m.ph)*6;ctx.save();if(TX('mon',m.x-5,y-14,48,58))ctx.globalAlpha=0;
ctx.strokeStyle='#fbbf24';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(m.x+19,y-8,11,4,0,0,7);ctx.stroke();
ctx.fillStyle='#8a4fd6';ctx.strokeStyle='#16324a';ctx.lineWidth=3;
ctx.beginPath();ctx.arc(m.x+19,y+21,19,0,7);ctx.fill();ctx.stroke();
ctx.beginPath();ctx.moveTo(m.x+6,y+8);ctx.lineTo(m.x+3,y-4);ctx.lineTo(m.x+14,y+4);ctx.moveTo(m.x+32,y+8);ctx.lineTo(m.x+35,y-4);ctx.lineTo(m.x+24,y+4);ctx.stroke();
ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(m.x+12,y+19,5,0,7);ctx.arc(m.x+26,y+19,5,0,7);ctx.fill();
ctx.fillStyle='#c1121f';ctx.beginPath();ctx.arc(m.x+12,y+20,2.5,0,7);ctx.arc(m.x+26,y+20,2.5,0,7);ctx.fill();
ctx.fillStyle='#16324a';ctx.fillRect(m.x+12,y+30,14,3);
ctx.restore();ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(m.x,y+44,38,4);
ctx.fillStyle='#ef4444';ctx.fillRect(m.x,y+44,38*Math.max(0,m.hp/m.mh),4);
}
for(const b of bul){if(TX('bul',b.x-9,b.y-9,18,18))continue;ctx.fillStyle='#ff3b3b';ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.beginPath();ctx.arc(b.x,b.y,6,0,7);ctx.fill();ctx.stroke()}
for(const b of fsPb){if(TX('pbul',b.x-9,b.y-9,18,18))continue;
ctx.fillStyle='rgba(255,210,63,.35)';ctx.beginPath();ctx.arc(b.x,b.y,8,0,7);ctx.fill();
ctx.fillStyle='#ffd23f';ctx.strokeStyle='#b45309';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(b.x,b.y,4,0,7);ctx.fill();ctx.stroke();
}
if(P&&!(inv>0&&Math.floor(inv/6)%2)){
{const sh=Math.max(0,Math.min(1,(H-64-P.y)/140));ctx.fillStyle='rgba(60,70,90,'+(.22*(1-sh*.6))+')';ctx.beginPath();ctx.ellipse(P.x+17,H-28,16*(1-sh*.4),4*(1-sh*.4),0,0,7);ctx.fill()}
const y=P.y;const _pt=TX('player',P.x-4,y-12,P.w+8,P.h+16);if(_pt)ctx.globalAlpha=0;
ctx.strokeStyle='#ffd23f';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(P.x+17,y-6,11,4,0,0,7);ctx.stroke();
ctx.fillStyle=heroFill(y);ctx.strokeStyle='rgba(20,38,58,.55)';ctx.lineWidth=2;
rr(P.x,y,P.w,P.h,12);ctx.fill();ctx.stroke();
ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(P.x+11,y+13,5,0,7);ctx.arc(P.x+24,y+13,5,0,7);ctx.fill();
ctx.fillStyle='#16324a';const o=P.vx>.5?1.5:P.vx<-.5?-1.5:0;
ctx.beginPath();ctx.arc(P.x+11+o,y+14,2.3,0,7);ctx.arc(P.x+24+o,y+14,2.3,0,7);ctx.fill();
ctx.fillRect(P.x+12,y+24,10,2.5);ctx.globalAlpha=1;
if(gunT>0&&(gunT>60||Math.floor(gunT/5)%2)&&!TX('gun',P.x+P.w-4,y+2,26,22))fsGun(P.x+P.w+2,y+8,.8);
if(shT>0&&(shT>60||Math.floor(shT/5)%2)){
ctx.strokeStyle='rgba(60,200,255,.9)';ctx.fillStyle='rgba(60,200,255,.2)';ctx.lineWidth=3;
ctx.beginPath();ctx.arc(P.x+17,y+17,28,0,7);ctx.fill();ctx.stroke();
}
}
ctx.fillStyle='#ffd23f';for(const f of fx){ctx.globalAlpha=Math.max(0,Math.min(1,f.l/22));ctx.beginPath();ctx.arc(f.x,f.y,1+3*Math.min(1,f.l/30),0,7);ctx.fill()}ctx.globalAlpha=1;
const mx=Math.round(cfg.hitMax),left=Math.max(0,mx-hits);
ctx.textAlign='center';
if(mx<=10){
const sz=mx>6?15:19,gp=sz+4,x0=W/2-(mx*gp)/2+gp/2;
ctx.font=sz+'px serif';
for(let i=0;i<mx;i++){ctx.globalAlpha=i<left?1:.22;ctx.fillText('❤',x0+i*gp,26)}
ctx.globalAlpha=1;
}else{
ctx.font='bold 16px sans-serif';ctx.fillStyle='#e11d48';ctx.fillText('♥ '+left+'/'+mx,W/2,26);
}
}
const SND_MAX=1024*1024;
const SND_MAX_MUS=3*1024*1024;
function sndMax(k){return (k&&String(k).indexOf('music')===0)?SND_MAX_MUS:SND_MAX}
function fixUrl(u){
if(!u||typeof u!=='string')return u;
u=u.trim();
if(u.indexOf('data:')===0)return u;
let m=u.match(/^https?:\/\/(?:www\.)?github\.com\/([^\/?#]+)\/([^\/?#]+)\/(?:blob|raw)\/([^?#]+)/i);
if(m)return 'https://raw.githubusercontent.com/'+m[1]+'/'+m[2]+'/'+m[3];
m=u.match(/^https?:\/\/(?:www\.)?dropbox\.com\/(s|scl)\/([^?#]+)/i);
if(m)return 'https://dl.dropboxusercontent.com/'+m[1]+'/'+m[2];
m=u.match(/^https?:\/\/drive\.google\.com\/file\/d\/([^\/?#]+)/i)||u.match(/^https?:\/\/drive\.google\.com\/(?:open|uc)\?(?:[^#]*&)?id=([^&#]+)/i);
if(m)return 'https://drive.google.com/uc?export=download&id='+m[1];
return u;
}
const SNDOK=/^(https?:\/\/|data:audio\/|[A-Za-z0-9_.\-\/]+\.(mp3|ogg|wav|m4a|aac|opus|webm|flac)(\?.*)?$)/i;
const SNDEV=[
['Nhạc nền',[['musicMenu','Nhạc nền menu (chỉ dùng cài đặt chung)'],['music','Nhạc nền khi chơi (lặp lại)']]],
['Giao diện & kết quả',[['click','Bấm nút'],['win','Thắng / đạt điểm tối đa'],['die','Thua (hết lượt)'],['revive','Hồi sinh']]],
['Nhân vật',[['jump','Nhảy / nảy lên bậc'],['hurt','Bị trúng (mất máu)'],['block','Khiên chặn sát thương (Falling sky)']]],
['Vật phẩm',[['spring','Nhặt lò xo (Sky Jump)'],['shield','Nhặt khiên'],['rocket','Nhặt rocket (Sky Jump)'],['life','Nhặt tim'],['gun','Nhặt súng (Falling sky)'],['brk','Bậc nâu gãy (Sky Jump)']]],
['Đá, quái, bom, súng',[['warn','Cảnh báo đá sắp rơi'],['rock','Đá vỡ / chạm đất'],['monShoot','Quái bắn đạn'],['monDie','Hạ quái'],['gunShoot','Súng của người chơi bắn'],['bombDrop','Bom xuất hiện'],['bomb','Bom nổ']]]
];
const SNDK=[];SNDEV.forEach(g=>g[1].forEach(e=>SNDK.push(e[0])));
const isMus=k=>k.indexOf('music')===0;
let PV={m:.7,s:.8,on:true,se:true};
try{const x=JSON.parse(localStorage.getItem('skyhop_snd')||'{}');
if(x.m!=null&&isFinite(+x.m))PV.m=Math.max(0,Math.min(1,+x.m));
if(x.s!=null&&isFinite(+x.s))PV.s=Math.max(0,Math.min(1,+x.s));PV.on=x.on!==false;PV.se=x.se!==false}catch(e){}
let AC=null;
function ac(){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}return AC}
function acResume(){const A=ac();if(A&&A.state!=='running'&&A.state!=='closed'){try{const p=A.resume();if(p&&p.catch)p.catch(()=>{})}catch(e){}}}
function tone(f,d,ty,v,f2,dl){const A=ac();if(!A)return;const t=A.currentTime+(dl||0),o=A.createOscillator(),g=A.createGain();
o.type=ty||'sine';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(Math.max(1,f2),t+d);
g.gain.setValueAtTime(Math.max(.0001,v),t);g.gain.exponentialRampToValueAtTime(.0001,t+d);
o.connect(g);g.connect(A.destination);o.start(t);o.stop(t+d+.02)}
function noise(d,v,fc,dl){const A=ac();if(!A)return;const n=Math.max(1,Math.floor(A.sampleRate*d)),b=A.createBuffer(1,n,A.sampleRate),a=b.getChannelData(0);
for(let i=0;i<n;i++)a[i]=Math.random()*2-1;
const s=A.createBufferSource(),f=A.createBiquadFilter(),g=A.createGain(),t=A.currentTime+(dl||0);
s.buffer=b;f.type='lowpass';f.frequency.value=fc||1500;
g.gain.setValueAtTime(Math.max(.0001,v),t);g.gain.exponentialRampToValueAtTime(.0001,t+d);
s.connect(f);f.connect(g);g.connect(A.destination);s.start(t)}
const SYN={};
SYN.click=v=>tone(660,.05,'square',.12*v);
SYN.jump=v=>tone(320,.14,'sine',.3*v,640);
SYN.brk=v=>noise(.2,.35*v,1400);
SYN.spring=v=>tone(380,.22,'triangle',.35*v,1300);
SYN.shield=v=>{tone(520,.12,'sine',.3*v,780);tone(880,.16,'sine',.3*v,1100,.1)};
SYN.rocket=v=>{noise(.45,.3*v,2600);tone(180,.45,'sawtooth',.2*v,700)};
SYN.life=v=>{tone(660,.1,'sine',.3*v);tone(990,.18,'sine',.3*v,null,.1)};
SYN.gun=v=>{tone(520,.08,'square',.2*v,1040);tone(1040,.14,'square',.2*v,null,.08)};
SYN.warn=v=>tone(900,.09,'square',.12*v);
SYN.rock=v=>noise(.18,.35*v,900);
SYN.monShoot=v=>tone(520,.12,'sawtooth',.14*v,200);
SYN.monDie=v=>{tone(420,.28,'square',.2*v,70);noise(.2,.2*v,1800)};
SYN.gunShoot=v=>{tone(1300,.06,'square',.1*v,400);noise(.05,.1*v,3000)};
SYN.bombDrop=v=>tone(900,.4,'sine',.1*v,260);
SYN.bomb=v=>{noise(.55,.6*v,700);tone(100,.5,'sine',.5*v,30)};
SYN.hurt=v=>tone(220,.22,'sawtooth',.3*v,80);
SYN.block=v=>tone(1100,.09,'triangle',.28*v,700);
SYN.die=v=>tone(440,.6,'sawtooth',.3*v,60);
SYN.revive=v=>{[392,523,659].forEach((f,i)=>tone(f,.14,'triangle',.3*v,null,i*.1))};
SYN.win=v=>{[523,659,784,1047].forEach((f,i)=>tone(f,.2,'triangle',.3*v,null,i*.13))};
function res(key){
const S=(CF.v&&CF.v.sounds)||{};
if(S.enabled===false)return {off:1};
const M=key==='musicMenu'?{}:((S.m&&S.m[dk])||{});
if(M.__off)return {off:1};
const g=(S.g&&S.g[key])||{},m=M[key]||{};
if(m.off)return {off:1};
let u=m.u||'';
if(!u){if(g.off)return {off:1};u=g.u||''}
const raw=(m.v!=null&&m.v!=='')?+m.v:((g.v!=null&&g.v!=='')?+g.v:100);
return {u:fixUrl(u),vol:Math.max(0,Math.min(100,isFinite(raw)?raw:100))/100,syn:S.synth!==false};
}
const CACHE={};
function load(u){
let c=CACHE[u];if(c)return c;c=CACHE[u]={};
const A=ac();
const fb=()=>{c.bad=1;try{const a=new Audio();a.preload='auto';a.src=u;c.el=a}catch(e){}};
if(!A){fb();return c}
try{
fetch(u).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()})
.then(b=>new Promise((ok,no)=>{const p=A.decodeAudioData(b,ok,no);if(p&&p.catch)p.catch(no)}))
.then(b=>{c.buf=b}).catch(fb);
}catch(e){fb()}
return c;
}
function prefetch(){
try{
const S=(CF.v&&CF.v.sounds)||{};if(S.enabled===false)return;
const M=(S.m&&S.m[dk])||{};
SNDK.forEach(k=>{if(isMus(k))return;[S.g&&S.g[k],M[k]].forEach(e=>{if(e&&e.u&&!e.off)load(fixUrl(e.u))})});
}catch(e){}
}
const LAST={},CDM={jump:60,brk:80,warn:120,rock:60,monShoot:80,gunShoot:70,hurt:150,bomb:100,bombDrop:100,click:30};
function sfx(key){
try{
const now=performance.now();if(now-(LAST[key]||0)<(CDM[key]||40))return;LAST[key]=now;
const r=res(key);if(r.off||PV.s<=0||PV.se===false)return;
const vol=r.vol*PV.s;if(vol<=0)return;
if(r.u){
const c=load(r.u);
if(c.buf&&AC){acResume();const s=AC.createBufferSource(),g=AC.createGain();s.buffer=c.buf;g.gain.value=Math.min(1,vol);s.connect(g);g.connect(AC.destination);s.start(0)}
else if(c.el){const e=c.el.cloneNode(true);e.volume=Math.min(1,vol);const p=e.play();if(p&&p.catch)p.catch(()=>{})}
return;
}
if(r.syn&&SYN[key]){acResume();SYN[key](vol)}
}catch(e){}
}
const MEL=new Audio();MEL.loop=true;MEL.preload='auto';
let MKEY='',MURL='';
const FADE_IN=1.5,FADE_OUT=1.5,FADE_SW=.6;
let mG=0,mT=0,mBase=0,mPend=null,mClr=false,mLast=performance.now();
function musicStop(){mT=0;mPend=null;mClr=true}
function mSet(u,k){try{MEL.pause()}catch(e){}MEL.src=u;MURL=u;MKEY=k;mG=0;try{MEL.currentTime=0}catch(e){}}
function want(){if(window.__thinkMode)return null;return st==='menu'?'musicMenu':(st==='play'||st==='pause'||st==='over'||st==='win')?'music':null}
function musicTick(){
const a=want();
if(!a||PV.on===false){musicStop();return}
const r=res(a);
if(r.off||!r.u){musicStop();return}
mClr=false;
mBase=Math.max(0,Math.min(1,r.vol*PV.m));
const hold=st==='pause'||st==='over'||st==='win'||document.hidden||PV.m<=0;
if(hold){
mPend=null;mT=0;
if(document.hidden||PV.m<=0){mG=0;if(!MEL.paused)MEL.pause()}
return;
}
if(MURL!==r.u){
if(!MURL||MEL.paused||mG<=.001){mPend=null;mSet(r.u,a)}
else{mPend={u:r.u,k:a};mT=0;return}
}
mPend=null;MKEY=a;mT=1;
if(MEL.paused){const p=MEL.play();if(p&&p.catch)p.catch(()=>{})}
}
function mFrame(){
const now=performance.now(),dt=Math.min(.25,Math.max(0,(now-mLast)/1000));mLast=now;
if(mT>mG)mG=Math.min(mT,mG+dt/FADE_IN);
else if(mT<mG)mG=Math.max(mT,mG-dt/(mPend?FADE_SW:FADE_OUT));
if(mT===0&&mG<=.001){
mG=0;
if(!MEL.paused)MEL.pause();
if(mClr&&MURL){MEL.removeAttribute('src');MURL='';MKEY=''}
}
let e=1;const d=MEL.duration;
if(isFinite(d)&&d>FADE_IN+FADE_OUT+1&&!MEL.paused){
const c=MEL.currentTime;
e=Math.max(0,Math.min(1,c/FADE_IN,(d-c)/FADE_OUT));
}
MEL.volume=Math.max(0,Math.min(1,mBase*mG*e));
}
setInterval(mFrame,40);
let PVA=null;
function sndPreview(key,u,v){
try{
if(PVA){PVA.pause();PVA=null}
const vol=Math.max(0,Math.min(100,isFinite(+v)&&v!==''&&v!=null?+v:100))/100;
if(u){
u=fixUrl(u);
const a=new Audio(u);a.volume=vol;PVA=a;
const p=a.play();if(p&&p.catch)p.catch(()=>alert('Không phát được file này (sai link / không hỗ trợ định dạng).\nLink đang dùng: '+(u.length>120?u.slice(0,120)+'...':u)+'\nVới GitHub hãy dùng link raw.githubusercontent.com/... hoặc link dạng .../blob/... (game tự đổi).'));
setTimeout(()=>{if(PVA===a){a.pause();PVA=null}},isMus(key)?15000:6000);
}else if(SYN[key]){acResume();SYN[key](vol||.7)}
else alert('Mục này chưa có file nên không có gì để nghe thử.');
}catch(e){}
}
const AUS={o:null,pvy:0,prk:0};
function auPre(){AUS.pvy=P?P.vy:0;AUS.prk=rk}
function auPost(){
if(!P)return;
const fs=!!cfg.fs;
const cur={rocks:rocks.slice(),mons:mons.slice(),it:fsIt.slice(),bul:bul.length,pb:fsPb.length,bm:fsBm.length,wn:warns.length,
hits:hits,lives:lives,sp:sp,sh:shT,rk:rk,dead:fs?0:plats.reduce((n,p)=>n+(p.dead?1:0),0)};
const o=AUS.o;AUS.o=cur;if(!o)return;
if(P.vy<AUS.pvy-4&&rk<=0&&AUS.prk<=0)sfx('jump');
if(cur.bul>o.bul)sfx('monShoot');
if(fs&&cur.pb>o.pb)sfx('gunShoot');
if(cur.bm>o.bm)sfx('bombDrop');
if(cur.wn>o.wn)sfx('warn');
for(const r of o.rocks){if(cur.rocks.indexOf(r)<0&&(fs||r.y-camY<H+10)){sfx('rock');break}}
for(const m of o.mons){if(cur.mons.indexOf(m)<0&&(fs?m.hp<=0:(m.y-camY<H+40))){sfx('monDie');break}}
if(fs){
for(const it of o.it){if(cur.it.indexOf(it)<0&&!(it.land<0))sfx(it.type==='heart'?'life':it.type)}
}else{
if(cur.sp>o.sp+1)sfx('spring');
if(cur.sh>o.sh+1)sfx('shield');
if(cur.rk>0&&o.rk<=0)sfx('rocket');
if(cur.lives>o.lives)sfx('life');
if(cur.dead>o.dead)sfx('brk');
}
if(st==='play'&&cur.hits>o.hits)sfx('hurt');
}
const _au_u=update;update=function(){auPre();const r=_au_u.apply(this,arguments);try{auPost()}catch(e){}return r};
const _au_f=updateFS;updateFS=function(){auPre();const r=_au_f.apply(this,arguments);try{auPost()}catch(e){}return r};
const _au_r=reset;reset=function(){AUS.o=null;return _au_r.apply(this,arguments)};
const _au_v=revive;revive=function(){AUS.o=null;sfx('revive');return _au_v.apply(this,arguments)};
const _au_d=die;die=function(){sfx('die');return _au_d.apply(this,arguments)};
const _au_w=winBox;winBox=function(){sfx('win');return _au_w.apply(this,arguments)};
const _au_b=fsBlast;fsBlast=function(){sfx('bomb');return _au_b.apply(this,arguments)};
const _au_h=fsHit;fsHit=function(){const bl=shT>0;const r=_au_h.apply(this,arguments);if(bl)sfx('block');return r};
const _au_s=start;start=function(){try{if(MURL&&MKEY==='music')MEL.currentTime=0}catch(e){}return _au_s.apply(this,arguments)};
['pointerdown','keydown','touchstart'].forEach(n=>addEventListener(n,()=>{ac();acResume();musicTick()},true));
$('ui').addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(b&&!b.closest('#admin'))sfx('click')});
setInterval(()=>{try{musicTick()}catch(e){}},300);
setInterval(prefetch,2000);prefetch();
(function(){
const vm=$('vm'),vs=$('vs');if(!vm||!vs)return;
const paint=()=>{vm.value=Math.round(PV.m*100);vs.value=Math.round(PV.s*100);$('vmV').textContent=vm.value;$('vsV').textContent=vs.value};
const save=()=>{try{localStorage.setItem('skyhop_snd',JSON.stringify(PV))}catch(e){}};
vm.addEventListener('input',()=>{PV.m=+vm.value/100;paint();save();musicTick()});
vs.addEventListener('input',()=>{PV.s=+vs.value/100;paint();save()});
vs.addEventListener('change',()=>sfx('gun'));
paint();
})();
let sScope='_g',sDraft=null;
function sndCopy(scope){
const S=(CF.v&&CF.v.sounds)||{};
const src=scope==='_g'?(S.g||{}):((S.m&&S.m[scope])||{});
return JSON.parse(JSON.stringify(src));
}
function sndTab(out){
const S=(CF.v&&CF.v.sounds)||{};
if(sScope!=='_g'&&!DIFF[sScope])sScope='_g';
if(!sDraft||sDraft.scope!==sScope)sDraft={scope:sScope,d:sndCopy(sScope),en:S.enabled!==false,sy:S.synth!==false};
const DD=sDraft.d,G=sScope==='_g',SG=S.g||{};
const sel=h('select',{className:'in'},
h('option',{value:'_g',textContent:'Chung (áp dụng mọi chế độ)',selected:G}),
...Object.keys(DIFF).map(k=>h('option',{value:k,textContent:'Riêng: '+mnm(k),selected:k===sScope})));
sel.onchange=()=>{sScope=sel.value;sDraft=null;renderAdmin()};
out.push(h('p',{textContent:'Chọn phạm vi cấu hình. "Chung" áp dụng cho mọi chế độ; chọn một chế độ để ghi đè âm thanh riêng cho màn đó (ô để trống = dùng âm chung). File dán link/đường dẫn nhẹ hơn tải trực tiếp (tải trực tiếp tối đa '+Math.round(SND_MAX/1024)+' KB hiệu ứng, '+Math.round(SND_MAX_MUS/1024)+' KB nhạc nền). Nên bỏ file vào thư mục game rồi nhập đường dẫn, ví dụ sounds/bgm.mp3.'}),sel);
if(G){
const en=h('input',{type:'checkbox',checked:sDraft.en,onchange:()=>{sDraft.en=en.checked}});
const sy=h('input',{type:'checkbox',checked:sDraft.sy,onchange:()=>{sDraft.sy=sy.checked}});
out.push(h('div',{className:'rw'},h('label',{textContent:'Bật âm thanh trong game'}),en),
h('div',{className:'rw'},h('label',{textContent:'Dùng âm tổng hợp mặc định khi chưa có file'}),sy));
}else{
const off=h('input',{type:'checkbox',checked:!!DD.__off,onchange:()=>{if(off.checked)DD.__off=true;else delete DD.__off}});
out.push(h('div',{className:'rw'},h('label',{textContent:'Tắt TOÀN BỘ âm thanh ở chế độ này'}),off));
}
SNDEV.forEach(([gn,list])=>{
out.push(h('h3',{className:'gh',textContent:gn}));
list.forEach(([k,label])=>{
if(k==='musicMenu'&&!G)return;
const e=DD[k]||(DD[k]={});
const gg=SG[k]||{};
const info=h('span',{className:'texs'});
const paint=()=>{info.textContent=e.u?(e.u.indexOf('data:')===0?'file '+Math.round(e.u.length*.75/1024)+' KB':'link'):(G?'mặc định':'theo âm chung')};
const url=h('input',{className:'in',placeholder:'Link hoặc đường dẫn (vd: sounds/bgm.mp3)',value:(e.u&&e.u.indexOf('data:')!==0)?e.u:'',
onchange:()=>{const v=url.value.trim();if(v&&!SNDOK.test(v)){alert('Chỉ nhận link http(s)://... hoặc đường dẫn file .mp3/.ogg/.wav/.m4a/.aac/.opus/.webm/.flac');url.value='';return}if(v){const fx=fixUrl(v);e.u=fx;url.value=fx}else delete e.u;paint()}});
const fi=h('input',{type:'file',accept:'audio/*',className:'in',onchange:()=>{
const f=fi.files&&fi.files[0];if(!f)return;
if(f.size>sndMax(k)){alert('File quá nặng ('+Math.round(f.size/1024)+' KB). Tải trực tiếp tối đa '+Math.round(sndMax(k)/1024)+' KB. Hãy nén nhỏ lại, hoặc đưa file lên GitHub rồi dán link (không giới hạn).');fi.value='';return}
const rd=new FileReader();
rd.onerror=()=>alert('Không đọc được file.');
rd.onload=()=>{
let d=String(rd.result);
d=d.replace(/^data:[^;,]*/,'data:'+((f.type&&f.type.indexOf('audio')===0)?f.type:'audio/mpeg'));
e.u=d;url.value='';paint();
};
rd.readAsDataURL(f);
}});
const vol=h('input',{className:'in',type:'number',min:0,max:100,step:5,placeholder:'Âm lượng %',value:e.v!=null?e.v:'',
oninput:()=>{if(vol.value==='')delete e.v;else e.v=Math.max(0,Math.min(100,+vol.value||0))}});
const mu=h('input',{type:'checkbox',checked:!!e.off,onchange:()=>{if(mu.checked)e.off=true;else delete e.off}});
out.push(
h('div',{className:'rw'},h('label',{style:'flex:1 1 100%',textContent:label})),
h('div',{className:'rw'},url),
h('div',{className:'rw'},fi,info),
h('div',{className:'rw'},vol,h('label',{style:'flex:0 0 auto',textContent:'Tắt'}),mu,
btn('▶ Nghe thử',()=>sndPreview(k,e.u||(G?'':gg.u),e.v!=null?e.v:(G?100:gg.v)),'sm'),
btn('Xóa',()=>{delete DD[k];renderAdmin()},'sm')));
paint();
});
});
out.push(btn('Lưu âm thanh ('+(G?'chung':mnm(sScope))+')',sndSave,'btn good'));
}
function sndSave(){
const d=sDraft;if(!d)return;
const D2={};
for(const k of Object.keys(d.d)){
if(k==='__off'){if(d.d[k])D2.__off=true;continue}
if(SNDK.indexOf(k)<0)continue;
const e=d.d[k]||{},o={};
if(e.u){
if(!SNDOK.test(e.u)){alert('Link/đường dẫn không hợp lệ ở mục "'+k+'".');return}
o.u=fixUrl(e.u);
}
if(e.v!=null&&isFinite(+e.v))o.v=Math.round(+e.v);
if(e.off)o.off=true;
if(Object.keys(o).length)D2[k]=o;
}
const G=d.scope==='_g',sub=G?'g':'m/'+d.scope,path='config/sounds/'+sub,has=Object.keys(D2).length>0;
const reqs=[has?api('PUT',path,D2,1):api('DELETE',path,undefined,1)];
if(G)reqs.push(api('PATCH','config/sounds',{enabled:!!d.en,synth:!!d.sy},1));
Promise.all(reqs).then(()=>{
setAt(CF,'/sounds/'+sub,has?D2:null);
if(G){setAt(CF,'/sounds/enabled',!!d.en);setAt(CF,'/sounds/synth',!!d.sy)}
sDraft=null;prefetch();alert('Đã lưu âm thanh.');renderAdmin();
}).catch(err);
}
(function(){
try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
let primed=false;
function unlock(){
const A=ac();if(!A)return;
if(A.state!=='running'&&A.state!=='closed'){try{const p=A.resume();if(p&&p.catch)p.catch(()=>{})}catch(e){}}
if(!primed){
try{const b=A.createBuffer(1,1,22050),s=A.createBufferSource();s.buffer=b;s.connect(A.destination);s.start(0)}catch(e){}
primed=true;
}
try{musicTick()}catch(e){}
}
['touchend','pointerup','click','keydown','mousedown'].forEach(n=>addEventListener(n,unlock,{capture:true,passive:true}));
const wake=()=>{if(!document.hidden&&AC&&AC.state!=='running'&&AC.state!=='closed'){try{const p=AC.resume();if(p&&p.catch)p.catch(()=>{})}catch(e){}}};
document.addEventListener('visibilitychange',wake);
addEventListener('pageshow',wake);addEventListener('focus',wake);
})();
(function(){
const g=id=>document.getElementById(id);
const save=()=>{try{localStorage.setItem('skyhop_snd',JSON.stringify(PV))}catch(e){}};
const NOTE='<path d="M9 18V5l11-2v13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="6.5" cy="18" r="2.6" fill="currentColor"/><circle cx="17.5" cy="16" r="2.6" fill="currentColor"/>';
const SPK='<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>';
const WAVE='<path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>';
const SLASH='<path d="M3 3l18 18" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round"/>';
const SVG=b=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+b+'</svg>';
function paintMain(){
const b=g('mtMusic');if(!b)return;
const on=PV.on!==false;
b.classList.toggle('off',!on);
b.setAttribute('aria-pressed',on?'true':'false');
b.title='Nhạc: '+(on?'đang bật':'đang tắt');
b.innerHTML=SVG(NOTE+(on?'':SLASH))+'<span>Nhạc</span>';
}
function paintBtn(id,on,label){
const b=g(id);if(!b)return;
b.classList.toggle('off',!on);
b.setAttribute('aria-pressed',on?'true':'false');
b.title=label+(on?': đang bật':': đang tắt');
b.innerHTML=SVG(SPK+(on?WAVE:SLASH));
}
function paintAll(){
paintMain();
paintBtn('vmT',PV.on!==false,'Nhạc nền');
paintBtn('vsT',PV.se!==false,'Hiệu ứng');
const vm=g('vm'),vs=g('vs');
if(vm)vm.classList.toggle('vdim',PV.on===false);
if(vs)vs.classList.toggle('vdim',PV.se===false);
}
function syncSlider(id,valId,v){
const e=g(id),t=g(valId);if(!e)return;
e.value=Math.round(v*100);if(t)t.textContent=e.value;
}
function setMusic(on){
PV.on=!!on;
if(PV.on&&PV.m<=0){PV.m=.7;syncSlider('vm','vmV',PV.m)}
save();paintAll();try{musicTick()}catch(e){}
}
function setSfx(on){
PV.se=!!on;
if(PV.se&&PV.s<=0){PV.s=.8;syncSlider('vs','vsV',PV.s)}
save();paintAll();
if(PV.se){try{sfx('gun')}catch(e){}}
}
const bm=g('mtMusic');if(bm)bm.addEventListener('click',()=>setMusic(PV.on===false));
const tm=g('vmT');if(tm)tm.addEventListener('click',()=>setMusic(PV.on===false));
const ts=g('vsT');if(ts)ts.addEventListener('click',()=>setSfx(PV.se===false));
const vm=g('vm'),vs=g('vs');
if(vm)vm.addEventListener('input',()=>{if(PV.on===false&&+vm.value>0)setMusic(true);else paintAll()});
if(vs)vs.addEventListener('input',()=>{if(PV.se===false&&+vs.value>0){PV.se=true;save();paintAll()}else paintAll()});
paintAll();
})();
function GTK(c){return c&&c.dv?'deep':c&&c.fs?'sky':'classic'}
function ET(c){return c&&c.dv?'deep':c&&c.fs?'sky':'jump'}
const DV=o=>D(Object.assign({dv:true,fs:false,lives:3,hitMax:5,goal:500,obs:true,
dvScroll:.45,dvScrollGrow:.0025,dvScrollMax:2.2,dvMonStart:8,dvMonBase:.05,dvMonGrow:.0015,dvMonMax:8,
dvSpike:1,dvBrkSec:1.2,dvItemEvery:12,dvCeilDmg:1,fsMonHp:2,fsGunSec:8},o));
const DVN={
dv_de:DV({name:'Dễ',desc:'Trần trượt chậm, ít quái, ít đá bay ngang, bậc vỡ đứng được lâu.',lives:5,hitMax:7,dvScroll:.3,dvScrollMax:1.4,dvMonBase:.02,dvMonGrow:.0008,dvMonMax:4,dvSpike:.4,dvBrkSec:2,rockInt:1.8,rockSpd:.8,brk:.5,mv:.5,dvItemEvery:8}),
dv_bt:DV({name:'Bình thường',desc:'Đi dần từ trời xuống: càng sâu càng nhiều quái, đá bay ngang, bậc gai và bậc vỡ.'}),
dv_kho:DV({name:'Khó',desc:'Trần đuổi nhanh, quái dày, đá bay nhanh, nhiều bậc gai.',dvScroll:.6,dvScrollMax:2.8,dvMonBase:.08,dvMonGrow:.002,dvMonMax:10,dvSpike:1.4,dvBrkSec:.9,rockInt:.8,rockSpd:1.15,shoot:1.15,dvItemEvery:15}),
dv_hell:DV({name:'Địa ngục',desc:'Vực lửa: trần lao xuống, quái và đá dồn dập. 1 mạng, 4 máu.',lives:1,hitMax:4,dvScroll:.8,dvScrollGrow:.004,dvScrollMax:3.4,dvMonBase:.12,dvMonGrow:.003,dvMonMax:14,dvSpike:2,dvBrkSec:.6,rockInt:.6,rockSpd:1.35,shoot:1.35,bulSpd:1.2,dvItemEvery:18,dvCeilDmg:2})
};
for(const k in DVN){DIFF[k]=DVN[k];BASE[k]=Object.assign({},DVN[k])}
MI.dv_de=ICONS.leaf;MI.dv_bt=ICONS.comet;MI.dv_kho=ICONS.bolt;MI.dv_hell=ICONS.skullx;
try{const S=JSON.parse(localStorage.getItem('skyhop_set')||'{}');if(DVN[S.dk]){dk=S.dk;cfg=DIFF[dk];loadBest()}}catch(e){}
GT_DESC.deep='Đi dần từ trời xuống, bước ra mép bậc để xuống, nhảy để né bẫy. Đừng để trần gai đuổi kịp!';
paintGt();
PF.push(
["dv","Kiểu Sky Deep (đi xuống)","b",null,null,null,"Bật: chơi kiểu Sky Deep.","9. Sky Deep","Tắt"],
["dvScroll","Tốc độ trần trượt xuống ban đầu (px/khung)","n",0.05,0,10,"Trần gai tự trượt xuống với tốc độ này lúc mới vào. 0 = trần chỉ đi theo người chơi.","9. Sky Deep",0.45],
["dvScrollGrow","Trần nhanh thêm mỗi điểm","n",0.0005,0,0.1,"Tốc độ trần = ban đầu + điểm × giá trị này.","9. Sky Deep",0.0025],
["dvScrollMax","Tốc độ trần tối đa (px/khung)","n",0.1,0,10,"Giới hạn tốc độ trượt của trần.","9. Sky Deep",2.2],
["dvCeilDmg","Trần gai: số máu mất","n",1,1,50,"Chạm trần gai thì mất số máu này và bị đẩy rơi khỏi bậc. Khiên chặn sát thương nhưng vẫn bị đẩy.","9. Sky Deep",1],
["dvMonStart","Quái bắt đầu từ bậc thứ","n",1,0,5000,"Đoạn đầu êm ả trước khi có quái.","9. Sky Deep",8],
["dvMonBase","Xác suất quái mỗi bậc (ban đầu)","n",0.01,0,1,"Xác suất sinh quái ở mỗi bậc mới khi vừa vào.","9. Sky Deep",0.05],
["dvMonGrow","Xác suất quái tăng thêm mỗi điểm","n",0.0005,0,0.1,"Xác suất = ban đầu + điểm × giá trị này (tối đa 90%). Càng sâu càng nhiều quái.","9. Sky Deep",0.0015],
["dvMonMax","Số quái tối đa cùng lúc","n",1,0,50,"Giới hạn số quái (nhân theo bề rộng màn hình).","9. Sky Deep",8],
["dvSpike","Tỉ lệ bậc gai ×","n",0.1,0,5,"Bậc gai đỏ: đáp xuống là mất 1 máu và rơi xuyên qua. Xác suất = min(22%, điểm÷1500) × giá trị này.","9. Sky Deep",1],
["dvBrkSec","Bậc vỡ: đứng được (giây)","n",0.1,0.2,10,"Bậc nâu gãy sau khi đứng trên nó quá số giây này.","9. Sky Deep",1.2],
["dvItemEvery","Vật phẩm: cứ N bậc có 1 cái (0 = tắt)","n",1,0,500,"Vật phẩm (tim/khiên/súng, theo trọng số mục 6) nằm trên bậc. Tim hồi 1 máu (đầy máu thì +1 hồi sinh).","9. Sky Deep",12]
);
const DV_OK=['gap','platW','mv','mvSpd','brk','allBrk','grav','lifeGain','fsGunSec','fsGunRate','fsGunDmg','fsMonHp','fsHeartW','fsShieldW','fsGunW','itemFrom','itemTo','itemCond','itemNum'];
const _dvFld=fldOK;fldOK=function(k){if(k==='dv')return false;if(/^dv[A-Z]/.test(k))return eType==='deep';if(eType==='deep')return fldType(k)==='both'||DV_OK.indexOf(k)>=0;return _dvFld(k)};
const _dvTex=texOK;texOK=function(k){if(eType==='deep')return ['spring','rocket','ground','bomb','boom','sun'].indexOf(k)<0;return _dvTex(k)};
modeSelT=function(cur,fn,type){const s=h('select',{className:'in'});for(const k in DIFF)if(ET(DIFF[k])===type)s.append(h('option',{value:k,textContent:DIFF[k].name,selected:k===cur}));s.onchange=()=>fn(s.value);return s};
$('helpF').insertAdjacentHTML('afterend','<div class="its" id="helpD" style="display:none">'+
'<div class="it"><span>🎯</span><p><b>Mục tiêu.</b> Đi từ trên trời xuống càng sâu càng tốt. Mỗi bậc vượt xuống được 1 điểm; đạt <b id="dG"></b> điểm là thắng.</p></div>'+
'<div class="it"><span>🕹️</span><p><b>Điều khiển.</b> ← → / A D hoặc kéo ngang để đi. <b>↑ / W / Space, chạm nhanh, vuốt lên hoặc nút mũi tên</b> để nhảy (né bẫy; nhảy thấp nên không lên được bậc trên). Muốn xuống thì bước ra mép bậc.</p></div>'+
'<div class="it"><span>💥</span><p><b>Trần gai</b> trượt xuống, nhanh dần. Chạm trần là mất máu và bị đẩy rơi.</p></div>'+
'<div class="it"><span>🪨</span><p><b>Đá bay ngang</b> từ hai bên, có dấu ! báo trước ở mép màn hình.</p></div>'+
'<div class="it"><span>👾</span><p><b>Yêu quái</b> càng xuống sâu càng nhiều, bắn đạn và chạm vào là mất máu. Rơi trúng đầu quái để diệt.</p></div>'+
'<div class="it"><span>🟫</span><p><b>Bậc:</b> xanh lá đứng yên, xanh dương trượt ngang, nâu gãy nếu đứng lâu, <b>đỏ có gai</b> đáp vào là mất máu.</p></div>'+
'<div class="it"><span>❤</span><p><b>Vật phẩm trên bậc:</b> tim hồi máu, khiên chặn sát thương, súng tự bắn quái.</p></div>'+
'<div class="it"><span>🎮</span><p><b>Thông số chế độ này.</b> Máu <b id="dHp"></b> · Hồi sinh <b id="dLv"></b> lần.</p></div></div>');
const _dvHelp=helpFor;helpFor=function(){_dvHelp();const deep=st==='menu'?gtype==='deep':!!(cfg&&cfg.dv),hd=$('helpD');
hd.style.display=deep?'':'none';if(!deep)return;
$('helpJ').style.display='none';$('helpF').style.display='none';
const c=(DIFF[dk]&&DIFF[dk].dv)?DIFF[dk]:DIFF.dv_bt;
$('helpT').textContent='❓ Hướng dẫn · Sky Deep';$('helpM').textContent='Chế độ: '+c.name;
$('dG').textContent=c.goal;$('dHp').textContent=c.hitMax;$('dLv').textContent=LV(c.lives)};
const dg=(k,d,a,b)=>fsc(k,d,a,b);
let dvOK=false,dvOn=null,dvThru=null,dvDropReq=0,dvRockT=0,dvDelay=0;
function dvItem(){const wh=dg('fsHeartW',1,0,100),ws=dg('fsShieldW',1,0,100),wg=dg('fsGunW',1,0,100),r=Math.random()*((wh+ws+wg)||1);return r<wh?'life':r<wh+ws?'shield':'gun'}
function dvAdd(){
const gap=(Math.min(125,72+score*.04)+Math.random()*28)*cfg.gap;
nextY+=gap;pid++;
const w=Math.max(56,92-score*.03)*cfg.platW;
const mv=pid>3&&Math.random()<Math.min(.35,.05+score/900)*cfg.mv;
const brk=pid>3&&(cfg.allBrk||(!mv&&Math.random()<Math.min(.3,.06+score/1600)*cfg.brk));
const spike=pid>5&&!brk&&cfg.obs&&Math.random()<Math.min(.22,score/1500)*dg('dvSpike',1,0,5);
const p={x:platX(w),y:nextY,oy:nextY,w,passed:false,mv,brk,spike,t:0,dead:false,item:null,vx:mv?(Math.random()<.5?-1:1)*(.8+Math.random()*1.1)*cfg.mvSpd:0};
const ie=Math.round(dg('dvItemEvery',12,0,500));
if(ie>0&&!spike&&pid%ie===0&&gate('item'))p.item=dvItem();
plats.push(p);
if(cfg.obs&&pid>=dg('dvMonStart',8,0,5000)&&gate('mon')){
const ch=Math.min(.9,(dg('dvMonBase',.05,0,1)+score*dg('dvMonGrow',.0015,0,.1))*cfg.monChance);
const cap=Math.round(dg('dvMonMax',8,0,50))*Math.max(1,Math.round(W/450));
for(let q=gnum('mon');q-->0;)if(mons.length<cap&&Math.random()<ch){
const hp=Math.max(1,Math.round(dg('fsMonHp',2,1,20)));
mons.push({x:60+Math.random()*(W-120),y:nextY-gap/2-19,vx:(Math.random()<.5?-1:1)*(.8+Math.random()*.6)*cfg.monSpd,t:60,hp,mh:hp});
}
}
}
function dvInit(){
dvOK=true;plats=[];rocks=[];warns=[];mons=[];bul=[];fx=[];fsPb=[];gunT=0;sp=0;rk=0;shT=0;hits=0;
camY=0;pid=0;lastX=W/2;dvOn=null;dvThru=null;dvDropReq=0;dvRockT=150;dvDelay=150;fsFire=0;
const y0=Math.round(H*.4);
plats.push({x:W/2-70,y:y0,oy:y0,w:140,passed:true,mv:false,brk:false,spike:false,t:0,dead:false,item:null,vx:0});
nextY=y0;while(nextY<camY+H+250)dvAdd();
P={x:W/2-17,y:y0-34,vx:0,vy:0,w:34,h:34};dvOn=plats[0];inv=60;refresh();
}
const _dvReset=reset;reset=function(){dvOK=false;const r=_dvReset.apply(this,arguments);if(cfg&&cfg.dv)dvInit();return r};
const _dvRev=revive;revive=function(){
if(!cfg.dv)return _dvRev.apply(this,arguments);
AUS.o=null;sfx('revive');
lives--;hits=0;rocks=[];warns=[];bul=[];fsPb=[];
mons=mons.filter(m=>Math.abs(m.y-(camY+H*.5))>220);
const c=plats.filter(p=>!p.dead&&!p.spike&&p.y>camY+H*.3&&p.y<camY+H*.85);
let p=c.length?c.reduce((a,b)=>Math.abs(a.y-camY-H*.5)<Math.abs(b.y-camY-H*.5)?a:b):null;
if(!p){const y=camY+H*.5;p={x:W/2-60,y,oy:y,w:120,passed:true,mv:false,brk:false,spike:false,t:0,dead:false,item:null,vx:0};plats.push(p)}
p.brk=false;p.mv=false;p.vx=0;p.spike=false;p.t=0;
P.x=p.x+p.w/2-17;P.y=p.y-34;P.vy=0;P.vx=0;dvOn=p;dvThru=null;inv=150;dvDelay=120;
st='play';show(null);refresh();
};
function dvHit(x,y,n){boom(x,y);if(shT>0||rk>0||inv>0)return false;hits+=(n||1);inv=50;if(hits>=cfg.hitMax){hud();die();return true}return false}
function dvWin(){
if(score>=cfg.goal&&!won){won=true;st='win';try{submitScore()}catch(e){}recT();
if(!TEST&&score>best){best=score;try{localStorage.setItem('skyhop_best_'+dk,best)}catch(e){}}
refresh();$('winTm').textContent='Thời gian: '+fmtS(scoreT);winBox();show('win');return true}
return false;
}
function updateDV(dt){
if(!dvOK)dvInit();
playT+=RT;
const d=(keyR-keyL)||touch;
if(d){tx=null;P.vx+=((d*6.5)-P.vx)*.6*Math.min(dt,1.6)}
else if(tx!==null){P.vx=Math.max(-20,Math.min(20,(tx-(P.x+P.w/2))*.4))}
else P.vx*=.7;
P.x+=P.vx*dt;
if(P.x>W){P.x=-P.w;if(tx!==null)tx-=W+P.w}if(P.x<-P.w){P.x=W;if(tx!==null)tx+=W+P.w}
if(inv>0)inv-=dt;if(shT>0)shT-=dt;if(gunT>0)gunT-=dt;
for(const p of plats){
if(p.mv&&!p.dead){p.x+=p.vx*dt;if(p.x<0){p.x=0;p.vx=Math.abs(p.vx)}else if(p.x+p.w>W){p.x=W-p.w;p.vx=-Math.abs(p.vx)}}
if(p.dead)p.y+=7*dt;
}
dvDropReq=0;
if(dvJumpReq>0){if(dvOn&&!dvOn.dead){P.vy=-dg('dvJumpPow',8,4,14);dvOn=null;dvJumpReq=0}else dvJumpReq-=dt}
if(dvOn&&(dvOn.dead||P.x+P.w<dvOn.x+4||P.x>dvOn.x+dvOn.w-4))dvOn=null;
const prevB=P.y+P.h;
if(dvOn){
P.vy=0;P.y=dvOn.y-P.h;if(dvOn.mv)P.x+=dvOn.vx*dt;
if(dvOn.brk){dvOn.t+=dt;if(dvOn.t>=dg('dvBrkSec',1.2,.2,10)*60){dvOn.dead=true;boom(P.x+17,dvOn.y);dvOn=null}}
}else{P.vy=Math.min(13,P.vy+.5*cfg.grav*dt);P.y+=P.vy*dt}
if(dvThru&&(dvThru.dead||P.y>dvThru.y+4))dvThru=null;
if(!dvOn&&P.vy>=0)for(const p of plats){
if(p.dead||p===dvThru)continue;
if(prevB<=p.y+6&&P.y+P.h>=p.y&&P.x+P.w>p.x+4&&P.x<p.x+p.w-4){
if(p.spike){dvThru=p;P.vy=2;if(dvHit(P.x+17,p.y,1))return;break}
P.y=p.y-P.h;P.vy=0;dvOn=p;lastPlat=p;if(!p.passed){p.passed=true;score++;scoreT=playT;refresh();if(dvWin())return}break;
}
}
if(dvWinChk){dvWinChk=0;if(dvWin())return}
if(dvDelay>0)dvDelay-=dt;
else camY+=Math.min(dg('dvScrollMax',2.2,0,10),dg('dvScroll',.45,0,10)+score*dg('dvScrollGrow',.0025,0,.1))*dt*(dvSlowT>0?dg('dvSlowMul',.35,0,1):1);
if(P.y-camY>H*.55)camY=P.y-H*.55;
if(P.y<camY+22){
P.y=camY+22;if(dvOn){dvThru=dvOn;dvOn=null}P.vy=Math.max(P.vy,4);
if(dvHit(P.x+17,camY+22,Math.round(dg('dvCeilDmg',1,1,50))))return;
}
while(nextY<camY+H+250)dvAdd();
plats=plats.filter(p=>p.y>camY-120&&p.y<camY+H+400);
mons=mons.filter(m=>{if(m.y<camY-120){m.y=1e9;return false}return true});
if(cfg.obs){
dvRockT-=dt;
if(dvRockT<=0&&score>=(+cfg.rockStart||0)&&gate('rock')){
dvRockT=Math.max(30,120-score*.12)*(.8+Math.random()*.4)*cfg.rockInt;
const n=(1+(score>150&&Math.random()<.4?1:0)+(score>400&&Math.random()<.4?1:0))*gnum('rock');
for(let i=0;i<n;i++)warns.push({s:Math.random()<.5?-1:1,sy:H*(.2+Math.random()*.7),t:50});
}
}
for(let i=warns.length-1;i>=0;i--){const w=warns[i];w.t-=dt;
if(w.t<=0){rocks.push({x:w.s<0?-25:W+25,y:camY+w.sy,vx:-w.s*(3+Math.min(3,score/250)+Math.random())*cfg.rockSpd,vy:0,r:13+Math.random()*5,rot:0});warns.splice(i,1)}}
for(let i=rocks.length-1;i>=0;i--){const r=rocks[i];r.x+=r.vx*dt;r.rot+=.1*Math.sign(r.vx)*dt;
if(r.x<-60||r.x>W+60||r.y<camY-80){r.y=1e9;rocks.splice(i,1);continue}
if(inv<=0){const cx=Math.max(P.x,Math.min(r.x,P.x+P.w)),cy=Math.max(P.y,Math.min(r.y,P.y+P.h));
if((cx-r.x)**2+(cy-r.y)**2<(r.r-2)**2){rocks.splice(i,1);if(P.vy>0&&prevB<=r.y-r.r*.3){boom(r.x,r.y);boom(r.x,r.y);P.vy=-dg('dvJumpPow',8,4,14)*1.1;dvOn=null}else if(dvHit(r.x,r.y))return}}}
for(let i=mons.length-1;i>=0;i--){const m=mons[i];m.x+=m.vx*dt;if(m.x<20||m.x>W-58)m.vx*=-1;
const sy=m.y-camY;
if(sy>0&&sy<H){m.t-=dt;if(m.t<=0){m.t=130/cfg.shoot;
const dx=P.x+17-(m.x+19),dy=P.y+17-(m.y+19),l=Math.hypot(dx,dy)||1,s2=1.6*cfg.shoot*cfg.bulSpd;
bul.push({x:m.x+19,y:m.y+19,vx:dx/l*s2,vy:dy/l*s2})}}
if(P.x<m.x+38&&P.x+P.w>m.x&&P.y<m.y+38&&P.y+P.h>m.y){
if(P.vy>0&&prevB<=m.y+14){boom(m.x+19,m.y+19);mons.splice(i,1);dvKill();P.vy=-5;dvOn=null;continue}
if(inv<=0&&dvHit(m.x+19,m.y+19))return;
}}
for(let i=bul.length-1;i>=0;i--){const b=bul[i];b.x+=b.vx*dt;b.y+=b.vy*dt;
if(b.y-camY>H+40||b.y-camY<-60||b.x<-40||b.x>W+40){bul.splice(i,1);continue}
if(inv<=0&&Math.abs(b.x-(P.x+17))<20&&Math.abs(b.y-(P.y+17))<20){bul.splice(i,1);if(dvHit(b.x,b.y))return}}
if(gunT>0){fsFire-=dt;if(fsFire<=0){const on=mons.filter(m=>m.y-camY>-20&&m.y-camY<H);
if(on.length){fsFire=60/dg('fsGunRate',3.75,.5,20);const sx=P.x+17,sy=P.y+17;let tm=on[0],bd=1e9;
for(const m of on){const dd=Math.hypot(m.x+19-sx,m.y+19-sy);if(dd<bd){bd=dd;tm=m}}
const dx=tm.x+19-sx,dy=tm.y+19-sy,l=Math.hypot(dx,dy)||1;fsPb.push({x:sx,y:sy,vx:dx/l*9,vy:dy/l*9})}}}
for(let i=fsPb.length-1;i>=0;i--){const b=fsPb[i];b.x+=b.vx*dt;b.y+=b.vy*dt;
if(b.x<-30||b.x>W+30||b.y-camY<-30||b.y-camY>H+30){fsPb.splice(i,1);continue}
for(let j=mons.length-1;j>=0;j--){const m=mons[j];
if(Math.abs(b.x-(m.x+19))<22&&Math.abs(b.y-(m.y+19))<22){m.hp-=dg('fsGunDmg',1,1,20);boom(b.x,b.y);
if(m.hp<=0){boom(m.x+19,m.y+19);mons.splice(j,1);dvKill()}fsPb.splice(i,1);break}}}
if(dvTrapStep(dt))return;
for(const p of plats){if(!p.item||p.dead)continue;const ix=p.x+p.w/2-12,iy=p.y-30;
if(P.x<ix+24&&P.x+P.w>ix&&P.y<iy+24&&P.y+P.h>iy){
if(p.item==='shield')shT=cfg.shieldSec*60;
else if(p.item==='gun')gunT=dg('fsGunSec',8,.5,60)*60;else if(p.item==='slow')dvSlowT=dg('dvSlowSec',6,.5,60)*60;else if(p.item==='star')dvAddScore(Math.round(dg('dvStarPts',5,0,1000)));
else if(hits>0)hits--;else if(lives!==Infinity)lives+=cfg.lifeGain;
boom(ix+12,iy+12);p.item=null;hud()}}
for(const f of fx){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=.2*dt;f.l-=dt}
fx=fx.filter(f=>f.l>0);
hud();
}
function drawDV(){
if(!dvOK||!plats)return;
const t=Math.min(1,score/Math.max(1,cfg.goal)),hell=dk==='dv_hell';
const g=ctx.createLinearGradient(0,0,0,H);
if(hell){g.addColorStop(0,'#12020a');g.addColorStop(.6,'#4a0a0a');g.addColorStop(1,'#b3200a')}
else{g.addColorStop(0,`rgb(${150-130*t|0},${210-185*t|0},${255-180*t|0})`);g.addColorStop(1,`rgb(${223-195*t|0},${241-210*t|0},${255-190*t|0})`)}
ctx.fillStyle=g;ctx.fillRect(0,0,W,H);drawBg();
ctx.fillStyle=hell?'rgba(255,90,20,.3)':`rgba(255,255,255,${.7-.55*t})`;
for(const c of (window.__ULTRA?[]:clouds)){const y=((c.y-(camY||0)*.2*c.s)%(H+60)+(H+60))%(H+60)-30;
if(TX('cloud',c.x-45*c.s,y-22*c.s,100*c.s,40*c.s))continue;
ctx.beginPath();ctx.ellipse(c.x,y,40*c.s,14*c.s,0,0,7);ctx.ellipse(c.x+22*c.s,y-8*c.s,24*c.s,13*c.s,0,0,7);ctx.fill()}
for(const p of plats){const y=p.y-camY;if(y<-30||y>H+30)continue;
if(!TX(p.brk?'platBrk':p.mv?'platMove':'plat',p.x,y-3,p.w,18)){
ctx.fillStyle=p.spike?'#7f1d1d':p.brk?(p.t>0?'#a86a35':'#c98d4e'):p.mv?'#3b82d6':'#4cb86f';
rr(p.x,y,p.w,12,6);ctx.fill();ctx.strokeStyle='rgba(20,38,58,.35)';ctx.lineWidth=1.5;ctx.stroke()}
if(p.spike){ctx.fillStyle='#ef4444';ctx.strokeStyle='#450a0a';ctx.lineWidth=1;
for(let x=p.x+3;x<p.x+p.w-8;x+=10){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+5,y-9);ctx.lineTo(x+10,y);ctx.closePath();ctx.fill();ctx.stroke()}}
if(p.brk&&p.t>dg('dvBrkSec',1.2,.2,10)*30){ctx.strokeStyle='#16324a';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(p.x+p.w*.45,y);ctx.lineTo(p.x+p.w*.5,y+6);ctx.lineTo(p.x+p.w*.42,y+12);ctx.stroke()}
if(p.item&&!TX(p.item,p.x+p.w/2-14,y-30,28,28)){
if(p.item==='gun')fsGun(p.x+p.w/2,y-22,1);
else{ctx.font='22px serif';ctx.textAlign='center';ctx.fillText(ICON[p.item],p.x+p.w/2,y-8)}}
}
drawExtras();
for(const b of fsPb){if(TX('pbul',b.x-9,b.y-camY-9,18,18))continue;
ctx.fillStyle='#ffd23f';ctx.strokeStyle='#b45309';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(b.x,b.y-camY,4,0,7);ctx.fill();ctx.stroke()}
dvDrawTraps();
for(const w of warns){const a=.5+.5*Math.sin(w.t*.5),x=w.s<0?6:W-6,d=w.s<0?1:-1;
ctx.fillStyle=`rgba(230,50,40,${a})`;ctx.beginPath();ctx.moveTo(x,w.sy-11);ctx.lineTo(x+d*20,w.sy);ctx.lineTo(x,w.sy+11);ctx.closePath();ctx.fill();
ctx.fillStyle='#fff';ctx.font='bold 12px sans-serif';ctx.textAlign='center';ctx.fillText('!',x+d*7,w.sy+4)}
for(const r of rocks){const y=r.y-camY;ctx.save();ctx.translate(r.x,y);ctx.rotate(r.rot);
if(TX('rock',-r.r*1.15,-r.r*1.15,r.r*2.3,r.r*2.3))ctx.globalAlpha=0;
ctx.fillStyle='#7a7f87';ctx.strokeStyle='#16324a';ctx.lineWidth=2.5;ctx.beginPath();
for(let i=0;i<7;i++){const a=i/7*6.283,rad=r.r*(i%2?.85:1.05);ctx[i?'lineTo':'moveTo'](Math.cos(a)*rad,Math.sin(a)*rad)}
ctx.closePath();ctx.fill();ctx.stroke();ctx.restore()}
if(P&&!(inv>0&&Math.floor(inv/6)%2)){const y=P.y-camY;
const _pt=TX('player',P.x-4,y-6,P.w+8,P.h+10);if(_pt)ctx.globalAlpha=0;
ctx.fillStyle=heroFill(y);ctx.strokeStyle='rgba(20,38,58,.55)';ctx.lineWidth=2;rr(P.x,y,P.w,P.h,12);ctx.fill();ctx.stroke();
ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(P.x+11,y+15,5,0,7);ctx.arc(P.x+24,y+15,5,0,7);ctx.fill();
ctx.fillStyle='#16324a';const o=P.vx>.5?1.5:P.vx<-.5?-1.5:0;
ctx.beginPath();ctx.arc(P.x+11+o,y+17,2.3,0,7);ctx.arc(P.x+24+o,y+17,2.3,0,7);ctx.fill();
ctx.fillRect(P.x+12,y+25,10,2.5);ctx.globalAlpha=1;
if(gunT>0&&(gunT>60||Math.floor(gunT/5)%2)&&!TX('gun',P.x+P.w-4,y+2,26,22))fsGun(P.x+P.w+2,y+8,.8);
if(shT>0&&(shT>60||Math.floor(shT/5)%2)){ctx.strokeStyle='rgba(60,200,255,.9)';ctx.fillStyle='rgba(60,200,255,.2)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(P.x+17,y+17,28,0,7);ctx.fill();ctx.stroke()}}
ctx.fillStyle=hell?'#2a0505':'#334155';ctx.fillRect(0,0,W,8);
ctx.fillStyle=hell?'#f97316':'#dc2626';
for(let x=0;x<W;x+=16){ctx.beginPath();ctx.moveTo(x,8);ctx.lineTo(x+8,22);ctx.lineTo(x+16,8);ctx.closePath();ctx.fill()}
const mx=Math.round(cfg.hitMax),left=Math.max(0,mx-hits);ctx.textAlign='center';
if(mx<=10){const sz=mx>6?15:19,gp=sz+4,x0=W/2-(mx*gp)/2+gp/2;ctx.font=sz+'px serif';
for(let i=0;i<mx;i++){ctx.globalAlpha=i<left?1:.22;ctx.fillText('❤',x0+i*gp,44)}ctx.globalAlpha=1}
else{ctx.font='bold 16px sans-serif';ctx.fillStyle='#e11d48';ctx.fillText('♥ '+left+'/'+mx,W/2,44)}
}
addEventListener('keydown',e=>{if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
if((e.code==='ArrowUp'||e.code==='KeyW'||e.code==='Space')&&st==='play'&&cfg.dv){dvJumpReq=8;e.preventDefault()}});
(function(){let g=null;
cv.addEventListener('pointerdown',e=>{g={x:e.clientX,y:e.clientY,j:0}});
cv.addEventListener('pointermove',e=>{if(!g||g.j||st!=='play'||!cfg.dv)return;
const dx=e.clientX-g.x,dy=e.clientY-g.y;if(-dy>40&&-dy>Math.abs(dx)*1.2){dvJumpReq=8;g.j=1}});
['pointerup','pointercancel'].forEach(n=>cv.addEventListener(n,()=>{g=null}));
})();
const dvBtn=h('button',{id:'dvDown',title:'Nhảy',innerHTML:'<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20V5M5.5 11.5L12 5l6.5 6.5"/></svg>'});
$('wrap').append(dvBtn);
dvBtn.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(st==='play'&&cfg.dv)dvJumpReq=8});
let dvBtnOn=null;
let qSum=0,qN=0;
function autoQ(ms){if(ms>100||window.__GFX_NOAUTOQ)return;qSum+=ms;if(++qN<90)return;const avg=qSum/qN;qSum=qN=0;
const q=window.__QK||1.75;if(avg>21&&q>1){window.__QK=Math.max(1,q-.25);
const k=Math.min(window.__QK,Math.max(1,(parseFloat(cv.parentNode.style.width)||W)*dpr/W));
cv.width=Math.round(W*k);cv.height=Math.round(H*k);ctx.setTransform(k,0,0,k,0,0)}}
loop=function(ts){
if(last&&ts>last&&ts-last<10.5){requestAnimationFrame(loop);return}/* màn 120Hz+: bỏ khung thừa */
if(st!=='play'&&last&&ts-last<0){requestAnimationFrame(loop);return}
if(st==='play'&&last)autoQ(ts-last);
const raw=(ts-(last||ts))/16.667,dt=Math.min(2.5,raw)*speed;last=ts;RT=Math.min(raw,30)/60;
if(st==='play'){if(cfg.dv){auPre();updateDV(dt);try{auPost()}catch(e){}}else(cfg.fs?updateFS:update)(dt)}
tickTm();
if(st==='menu'&&window.__menuKey){ctx.fillStyle='#10131c';ctx.fillRect(0,0,W,H);drawBg()}else{(cfg.dv?drawDV:cfg.fs?drawFS:draw)();try{gfxPost()}catch(e){}}
const on=st==='play'&&!!cfg.dv;if(on!==dvBtnOn){dvBtnOn=on;dvBtn.style.display=on?'flex':'none'}
requestAnimationFrame(loop);
};
var dvJumpReq=0,dvSlowT=0,dvWinChk=0;
ICON.slow=' ';ICON.star=' ';
function dvMinGap(){const v=dg('dvJumpPow',8,4,14),g=.5*Math.max(.4,cfg.grav||1);return v*v/(2*g)+v+26}
function dvX(w,pv){
const pc=pv?pv.x+pv.w/2:W/2,span=Math.min(W*.42,150);
let c=pc+(Math.random()*2-1)*span;
c=Math.max(w/2,Math.min(W-w/2,c));
return c-w/2;
}
function dvAddScore(n){if(n>0){score+=n;scoreT=playT;refresh();dvWinChk=1}}
function dvKill(){dvAddScore(Math.round(dg('dvKillPts',10,0,1000)))}
dvItem=function(){
const w=[['life',dg('fsHeartW',1,0,100)],['shield',dg('fsShieldW',1,0,100)],['gun',dg('fsGunW',1,0,100)],
['slow',dg('dvSlowW',1,0,100)],['star',dg('dvStarW',1,0,100)]];
let tot=0;w.forEach(a=>{tot+=a[1]});if(tot<=0)return 'life';
let r=Math.random()*tot;for(const a of w){if((r-=a[1])<0)return a[0]}return 'life';
};
dvAdd=function(){
const mg=dvMinGap();
const gap=Math.max(mg,(mg+6+Math.min(30,score*.04)+Math.random()*22)*cfg.gap);
nextY+=gap;pid++;
const w=Math.max(56,92-score*.03)*cfg.platW;
const mv=pid>3&&Math.random()<Math.min(.35,.05+score/900)*cfg.mv;
const brk=pid>3&&(cfg.allBrk||(!mv&&Math.random()<Math.min(.3,.06+score/1600)*cfg.brk));
const spike=pid>5&&!brk&&cfg.obs&&Math.random()<Math.min(.22,score/1500)*dg('dvSpike',1,0,5);
const pv=plats[plats.length-1];
const p={x:dvX(w,pv),y:nextY,oy:nextY,w,passed:false,mv,brk,spike,t:0,dead:false,item:null,trap:null,
vx:mv?(Math.random()<.5?-1:1)*(.8+Math.random()*1.1)*cfg.mvSpd:0};
const ie=Math.round(dg('dvItemEvery',12,0,500));
if(ie>0&&!spike&&pid%ie===0&&gate('item'))p.item=dvItem();
if(cfg.obs&&!p.item&&!spike&&!brk&&pid>4){
const ch=Math.min(.6,.2+score/700)*dg('dvTrap',1,0,5);
if(Math.random()<ch){
const ws=dg('dvTrapSpikeW',1,0,100),wa=w>=60?dg('dvTrapSawW',1,0,100):0,wf=dg('dvTrapFireW',1,0,100),tot=ws+wa+wf;
if(tot>0){
let r=Math.random()*tot;
if((r-=ws)<0){const tw=Math.max(24,Math.min(w*.5,40));p.trap={k:'spike',x:Math.max(0,4+Math.random()*(w-tw-8)),w:tw,ph:0}}
else if((r-=wa)<0)p.trap={k:'saw',ph:Math.random()*6,sp:.035+Math.random()*.03};
else{const tw=Math.max(24,Math.min(w*.45,34));p.trap={k:'fire',x:Math.max(0,4+Math.random()*(w-tw-8)),w:tw,ph:0,off:Math.random()*200,cyc:200,act:70,wr:45}}
}
}
}
plats.push(p);
if(cfg.obs&&pid>=dg('dvMonStart',8,0,5000)&&gate('mon')){
const ch=Math.min(.9,(dg('dvMonBase',.05,0,1)+score*dg('dvMonGrow',.0015,0,.1))*cfg.monChance);
const cap=Math.round(dg('dvMonMax',8,0,50))*Math.max(1,Math.round(W/450));
for(let q=gnum('mon');q-->0;)if(mons.length<cap&&Math.random()<ch){
const hp=Math.max(1,Math.round(dg('fsMonHp',2,1,20)));
mons.push({x:60+Math.random()*(W-120),y:nextY-gap/2-19,vx:(Math.random()<.5?-1:1)*(.8+Math.random()*.6)*cfg.monSpd,t:60,hp,mh:hp});
}
}
};
const _dvInit2=dvInit;
dvInit=function(){const r=_dvInit2.apply(this,arguments);dvJumpReq=0;dvSlowT=0;dvWinChk=0;return r};
function dvFire(T){const c=(T.ph+T.off)%T.cyc;return c>=T.cyc-T.act?2:c>=T.cyc-T.act-T.wr?1:0}
function dvTrapStep(dt){
if(dvSlowT>0)dvSlowT-=dt;
const dmg=Math.round(dg('dvTrapDmg',1,1,50));
for(const p of plats){
const T=p.trap;if(!T||p.dead)continue;
T.ph+=dt;
let hx,hy,hw,hh;
if(T.k==='spike'){hx=p.x+T.x;hw=T.w;hy=p.y-12;hh=14}
else if(T.k==='saw'){hx=p.x+8+(p.w-16)*(.5+.5*Math.sin(T.ph*T.sp))-10;hw=20;hy=p.y-20;hh=20}
else{if(dvFire(T)!==2)continue;hx=p.x+T.x;hw=T.w;hy=p.y-34;hh=36}
if(inv>0||shT>0||rk>0)continue;
if(P.x+P.w-7>hx&&P.x+7<hx+hw&&P.y+P.h>hy&&P.y<hy+hh){
if(dvHit(hx+hw/2,hy+hh/2,dmg))return true;
P.vy=-5;dvOn=null;break;
}
}
return false;
}
function dvDrawTraps(){
if(!plats)return;
const t=performance.now()/1000;
for(const p of plats){
if(p.dead)continue;
const y=p.y-camY;if(y<-60||y>H+40)continue;
const T=p.trap;
if(T){
if(T.k==='spike'){
ctx.fillStyle='#374151';ctx.fillRect(p.x+T.x-1,y-2,T.w+2,4);
ctx.fillStyle='#e5e7eb';ctx.strokeStyle='#4b5563';ctx.lineWidth=1;
const n=Math.max(2,Math.round(T.w/9)),sw=T.w/n;
for(let i=0;i<n;i++){const x=p.x+T.x+i*sw;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+sw/2,y-13);ctx.lineTo(x+sw,y);ctx.closePath();ctx.fill();ctx.stroke()}
}else if(T.k==='saw'){
const cx=p.x+8+(p.w-16)*(.5+.5*Math.sin(T.ph*T.sp)),cy=y-10;
ctx.strokeStyle='rgba(55,65,81,.6)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(p.x+6,cy);ctx.lineTo(p.x+p.w-6,cy);ctx.stroke();
ctx.save();ctx.translate(cx,cy);ctx.rotate(T.ph*.35);
ctx.fillStyle='#cbd5e1';ctx.strokeStyle='#334155';ctx.lineWidth=1.5;ctx.beginPath();
for(let i=0;i<16;i++){const a=i/16*6.283,r=i%2?7:10.5;ctx[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}
ctx.closePath();ctx.fill();ctx.stroke();
ctx.fillStyle='#475569';ctx.beginPath();ctx.arc(0,0,2.6,0,7);ctx.fill();ctx.restore();
}else{
const s=dvFire(T),x0=p.x+T.x;
ctx.fillStyle='#1f2937';ctx.fillRect(x0-1,y-4,T.w+2,5);
ctx.fillStyle='#f97316';for(let i=0;i<3;i++)ctx.fillRect(x0+3+i*(T.w-9)/2,y-5,3,2);
if(s===1){
ctx.fillStyle='rgba(249,115,22,'+(.45+.35*Math.sin(t*30))+')';
ctx.beginPath();ctx.moveTo(x0+4,y-4);ctx.lineTo(x0+T.w/2,y-14);ctx.lineTo(x0+T.w-4,y-4);ctx.closePath();ctx.fill();
}else if(s===2){
for(let i=0;i<3;i++){
const fx=x0+T.w*(.2+.3*i),hh=32*(.75+.25*Math.sin(t*25+i*2));
ctx.fillStyle=i===1?'#fde047':'#f97316';
ctx.beginPath();ctx.moveTo(fx-T.w*.2,y-4);ctx.quadraticCurveTo(fx,y-4-hh*1.3,fx+T.w*.2,y-4);ctx.closePath();ctx.fill();
}
}
}
}
const cx=p.x+p.w/2;
if(p.item==='slow'){
ctx.save();ctx.translate(cx,y-18);
ctx.fillStyle='rgba(56,189,248,.25)';ctx.beginPath();ctx.arc(0,0,13,0,7);ctx.fill();
ctx.strokeStyle='#38bdf8';ctx.lineWidth=2.4;ctx.lineCap='round';ctx.beginPath();
for(let i=0;i<3;i++){const a=i*Math.PI/3;ctx.moveTo(Math.cos(a)*10,Math.sin(a)*10);ctx.lineTo(-Math.cos(a)*10,-Math.sin(a)*10)}
ctx.stroke();ctx.restore();
}else if(p.item==='star'){
ctx.save();ctx.translate(cx,y-18+Math.sin(t*4+p.x)*2);
ctx.fillStyle='#fbbf24';ctx.strokeStyle='#d97706';ctx.lineWidth=1.4;ctx.beginPath();
for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?5:11;ctx[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}
ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();
}
}
}
PF.push(
["dvJumpPow","Lực nhảy (px/khung)","n",0.5,4,14,"Vận tốc bật lên khi nhảy. Độ cao nhảy ≈ lực² ÷ (2 × 0,5 × trọng lực). Khoảng cách giữa các bậc LUÔN được ép lớn hơn độ cao nhảy + 26px nên người chơi không thể nhảy lên bậc trên, chỉ nhảy để né bẫy.","9. Sky Deep",8],
["dvTrap","Tỉ lệ bậc có bẫy ×","n",0.1,0,5,"Xác suất mỗi bậc có bẫy = min(60%, 20% + điểm÷700) × giá trị này. 0 = không có bẫy. Cần bật 'Có chướng ngại'. Bẫy không nằm chung bậc với vật phẩm.","9. Sky Deep",1],
["dvTrapDmg","Bẫy: số máu mất","n",1,1,50,"Số máu mất khi chạm gai / lưỡi cưa / lửa. Khiên và rocket miễn nhiễm. Sau khi trúng bị hất nhẹ lên và bất tử ~0,8 giây.","9. Sky Deep",1],
["dvTrapSpikeW","Bẫy: trọng số Gai trên bậc","n",0.5,0,100,"Gai tĩnh trên một đoạn bậc: nhảy qua để né.","9. Sky Deep",1],
["dvTrapSawW","Bẫy: trọng số Lưỡi cưa trượt","n",0.5,0,100,"Lưỡi cưa chạy qua lại trên bậc (chỉ xuất hiện ở bậc đủ rộng).","9. Sky Deep",1],
["dvTrapFireW","Bẫy: trọng số Vòi lửa","n",0.5,0,100,"Vòi lửa phun theo chu kỳ ~3,3 giây, có nhấp nháy cảnh báo trước khi phun.","9. Sky Deep",1],
["dvKillPts","Điểm khi hạ 1 quái","n",1,0,1000,"Điểm cộng khi hạ quái (bằng súng hoặc giẫm lên đầu). Gốc 10.","9. Sky Deep",10],
["dvStarPts","Sao: điểm cộng khi nhặt","n",1,0,1000,"Điểm cộng khi nhặt sao vàng.","9. Sky Deep",5],
["dvSlowSec","Băng: thời gian làm chậm trần (giây)","n",0.5,0.5,60,"Thời gian trần gai bị làm chậm sau khi nhặt băng.","9. Sky Deep",6],
["dvSlowMul","Băng: tốc độ trần còn lại ×","n",0.05,0,1,"Tốc độ trần khi đang có băng = tốc độ thường × giá trị này. 0 = trần đứng yên.","9. Sky Deep",0.35],
["dvSlowW","Tỉ lệ rơi: Băng (trọng số)","n",0.5,0,100,"Trọng số vật phẩm băng, so với tim / khiên / súng / sao.","9. Sky Deep",1],
["dvStarW","Tỉ lệ rơi: Sao (trọng số)","n",0.5,0,100,"Trọng số vật phẩm sao.","9. Sky Deep",1]
);
(function(){
let g=null;
cv.addEventListener('pointerdown',e=>{if(e.button!==0)return;g={x:e.clientX,y:e.clientY,t:performance.now()}});
const up=e=>{
if(!g)return;const q=g;g=null;
if(e.type==='pointercancel'||st!=='play'||!cfg.dv)return;
if(performance.now()-q.t<250&&Math.hypot(e.clientX-q.x,e.clientY-q.y)<10)dvJumpReq=8;
};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
})();
$('helpD').insertAdjacentHTML('beforeend',
'<div class="it"><span>💥</span><p><b>Bẫy trên bậc:</b> gai, lưỡi cưa trượt và vòi lửa. Nhảy qua để né; chạm là mất máu.</p></div>'+
'<div class="it"><span>🎯</span><p><b>Vật phẩm mới:</b> ❄ làm chậm trần gai, ★ cộng điểm. Hạ quái được <b id="dKp"></b> điểm.</p></div>');
const _dvHelp2=helpFor;
helpFor=function(){
_dvHelp2.apply(this,arguments);
const deep=st==='menu'?gtype==='deep':!!(cfg&&cfg.dv),e=$('dKp');
if(!deep||!e)return;
const c=(DIFF[dk]&&DIFF[dk].dv)?DIFF[dk]:DIFF.dv_bt;
e.textContent=c.dvKillPts;
};
(function(){
var $=function(id){return document.getElementById(id)},help=$('help'),m=$('helpM');
if(!help||!m)return;
var seg=document.createElement('div');seg.className='chseg';
[['classic','Sky Jump'],['sky','Falling Sky'],['deep','Sky Deep']].forEach(function(g){
 var b=document.createElement('button');b.type='button';b.textContent=g[1];b.setAttribute('data-h',g[0]);
 b.onclick=function(e){e.stopPropagation();var old=gtype;gtype=g[0];try{helpFor()}finally{gtype=old}mark(g[0]);help.scrollTop=0};
 seg.appendChild(b);
});
m.parentNode.insertBefore(seg,m);
function mark(k){[].forEach.call(seg.children,function(b){b.classList.toggle('on',b.getAttribute('data-h')===k)})}
var base=helpFor;
helpFor=function(){
 base.apply(this,arguments);
 $('helpT').textContent='Hướng dẫn · Game Kĩ Năng';
 seg.style.display=st==='menu'?'':'none';
 mark($('helpD')&&$('helpD').style.display!=='none'?'deep':$('helpF').style.display!=='none'?'sky':'classic');
};
})();
(function(){
const TW={dv_de:{dvTrap:.6},dv_bt:{dvTrap:1},dv_kho:{dvTrap:1.35},dv_hell:{dvTrap:1.8,dvSlowSec:4}};
for(const k in TW){if(DIFF[k])Object.assign(DIFF[k],TW[k]);if(BASE[k])Object.assign(BASE[k],TW[k])}
})();
function heroFill(y){var g=ctx.createLinearGradient(0,y,0,y+34);g.addColorStop(0,'#ffd978');g.addColorStop(1,'#ff9f1a');return g}
var GFX={tr:[],v:null,vk:''};
function gfxVig(){
var hot=/hell|_cd/.test(dk),k=W+'x'+H+(hot?'h':'');
if(GFX.vk!==k){
var c=document.createElement('canvas');c.width=Math.max(2,W>>1);c.height=Math.max(2,H>>1);
var x=c.getContext('2d'),m=Math.min(c.width,c.height),M=Math.max(c.width,c.height),
g=x.createRadialGradient(c.width/2,c.height/2,m*.35,c.width/2,c.height/2,M*.75);
g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,hot?'rgba(60,0,0,.5)':'rgba(10,30,70,.28)');
x.fillStyle=g;x.fillRect(0,0,c.width,c.height);GFX.v=c;GFX.vk=k;
}
return GFX.v;
}
function gfxPost(){
var t=performance.now()/1000,hot=/hell|_cd/.test(dk),i,p,y;
ctx.save();
if(!cfg.fs&&plats&&(!window.__GFX||window.__GFX.shine!==false)&&!(cfg.tex&&(cfg.tex.plat||cfg.tex.platMove||cfg.tex.platBrk))){
for(i=0;i<plats.length;i++){
p=plats[i];if(p.dead||p.spike)continue;
y=p.y-(camY||0);if(y<-20||y>H+20)continue;
ctx.globalAlpha=.32;ctx.fillStyle='#fff';rr(p.x+3,y+1.5,Math.max(4,p.w-6),3.2,1.6);ctx.fill();
ctx.globalAlpha=.16;ctx.fillStyle='#000';rr(p.x+4,y+8,Math.max(4,p.w-8),3,1.5);ctx.fill();
}
}
for(i=0;i<(window.__GFX?window.__GFX.dust:16);i++){var sd=i*37.7,mx=((sd*13+Math.sin(t*.4+sd)*18)%W+W)%W,my=H-((t*(10+i%5*4)+sd*29)%(H+20));
ctx.globalAlpha=Math.max(0,.18+.18*Math.sin(t*2+sd));
ctx.fillStyle=hot?'#ffb02e':'#ffffff';
ctx.beginPath();ctx.arc(mx,my,1+(i%3)*.7,0,7);ctx.fill();
}
if(P&&(st==='play'||st==='pause')&&(!window.__GFX||window.__GFX.trail!==false)){var px=P.x+P.w/2,py=P.y-(camY||0)+P.h/2,L=GFX.tr,q=L[L.length-1],k;
if(st==='play'){
if(q&&Math.hypot(q.x-px,q.y-py)>160)L.length=0;
L.push({x:px,y:py});if(L.length>7)L.shift();
}
for(k=0;k<L.length-1;k++){
var f=(k+1)/L.length;
ctx.globalAlpha=.16*f;ctx.fillStyle=hot?'#ff8a3d':'#ffd36b';
ctx.beginPath();ctx.arc(L[k].x,L[k].y,P.w*.42*f,0,7);ctx.fill();
}
ctx.globalCompositeOperation='lighter';ctx.globalAlpha=1;
var gr=ctx.createRadialGradient(px,py,2,px,py,34);
gr.addColorStop(0,'rgba(255,200,90,.22)');gr.addColorStop(1,'rgba(255,200,90,0)');
ctx.fillStyle=gr;ctx.fillRect(px-36,py-36,72,72);
ctx.globalCompositeOperation='source-over';
}else GFX.tr.length=0;
ctx.globalAlpha=1;if(!window.__GFX||window.__GFX.vig!==false)ctx.drawImage(gfxVig(),0,0,W,H);
ctx.restore();
}
(function(){
var e=document.getElementById('sc');if(!e||!window.MutationObserver)return;
new MutationObserver(function(){if(e.animate)e.animate([{transform:'scale(1)'},{transform:'scale(1.28)',offset:.4},{transform:'scale(1)'}],{duration:280,easing:'ease-out'})})
.observe(e,{childList:true,characterData:true,subtree:true});
})();

(function(){
var building=false,fullReset=reset,fullStart=start,fullLoop=loop;
/* Ở sảnh: chỉ dọn sạch map cũ và cập nhật chữ trên giao diện, không sinh gì mới */
function clearWorld(){
  plats=[];rocks=[];warns=[];mons=[];bul=[];fx=[];fsIt=[];fsPb=[];fsBm=[];fsEx=[];
  P=null;lastPlat=null;dvOn=null;dvThru=null;fsOK=false;dvOK=false;GFX.tr.length=0;
  playT=0;scoreT=0;score=0;speed=1;won=false;camY=0;sp=0;shT=0;rk=0;gunT=0;hits=0;lives=cfg.lives;
  refresh();
}
/* map chỉ được tạo khi reset() được gọi từ start() */
reset=function(){
  if(building)return fullReset.apply(this,arguments);
  AUS.o=null;clearWorld();
};
start=function(){
  building=true;
  try{return fullStart.apply(this,arguments)}finally{building=false}
};
/* Ở sảnh: bỏ qua vật lý và vẽ map, chỉ giữ hình nền */
loop=function(ts){
  if(st!=='menu')return fullLoop(ts);
  if(!last||ts-last>=200){
    last=ts;
    ctx.clearRect(0,0,W,H);
    try{drawBg()}catch(e){}
    if(dvBtnOn!==false){dvBtnOn=false;dvBtn.style.display='none'}
  }
  requestAnimationFrame(loop);
};
})();
reset();$('pauseBtn').style.visibility='hidden';show('menu');
if(myName&&bad(myName)){myName='';try{localStorage.removeItem('skyhop_name')}catch(e){}updNameBtn()}if(!myName){ret='menu';openName()}

(function(){
'use strict';
if(window.__BGMPUB)return;window.__BGMPUB=1;
/* Lưu chung nhánh config/gbg (khóa bgm_*, giá trị "tên\nlink") để dùng lại quyền ghi của admin/mod */
var LS='skyhop_bgm',MAX=30,pick='',busy=false,sig='';
try{pick=localStorage.getItem(LS)||''}catch(e){}

function lib(){
  var S=(CF.v&&CF.v.gbg)||{};
  return Object.keys(S).sort().map(function(id){
    var v=S[id];if(!/^bgm_/.test(id)||typeof v!=='string')return null;
    var i=v.indexOf('\n'),u=v.slice(i+1);
    return i>=0&&SNDOK.test(u)?{id:id,name:v.slice(0,i)||'Nhạc',url:u}:null;
  }).filter(Boolean);
}
function find(id){return lib().filter(function(t){return t.id===id})[0]||null}

/* Bài người chơi chọn thay cho nhạc menu và nhạc khi chơi. Bài bị xóa -> tự về mặc định. */
var oldRes=res;
res=function(key){
  if(isMus(key)&&pick){
    var S=(CF.v&&CF.v.sounds)||{},t=find(pick);
    if(t&&S.enabled!==false)return {u:fixUrl(t.url),vol:1,syn:false};
  }
  return oldRes.apply(this,arguments);
};

var box=h('div',{id:'bgmBox'}),
    sel=h('select',{className:'in'}),
    list=h('div',{}),
    nameIn=h('input',{className:'in',placeholder:'Tên bài nhạc',maxLength:40}),
    linkIn=h('input',{className:'in',placeholder:'Link hoặc đường dẫn (vd: sounds/bgm.mp3)'}),
    msg=h('p',{}),
    addBtn=btn('Thêm cho mọi người',add,'btn good'),
    staffBox=h('div',{},h('div',{className:'row'},h('span',{textContent:'Quản lý nhạc công khai (admin / mod)'})),list,nameIn,linkIn,addBtn,msg);
sel.setAttribute('aria-label','Chọn nhạc nền');
box.append(h('div',{className:'row'},h('span',{textContent:'Chọn nhạc nền'})),sel,staffBox);
var panel=$('settings'),done=panel.querySelector('[data-a="back"]');
panel.insertBefore(box,done);
/* không cho phím gõ trong ô nhập lọt xuống điều khiển game */
box.addEventListener('keydown',function(e){e.stopPropagation()});

sel.onchange=function(){
  pick=sel.value;
  try{if(pick)localStorage.setItem(LS,pick);else localStorage.removeItem(LS)}catch(e){}
  musicTick();
};

function staff(){return !!(window.__isStaff&&window.__isStaff())}
function draw(){
  var L=lib(),s=staff(),k=JSON.stringify([L,s,pick]);
  if(k===sig)return;sig=k;
  sel.replaceChildren(h('option',{value:'',textContent:'Mặc định của game'}),
    ...L.map(function(t){return h('option',{value:t.id,textContent:t.name})}));
  sel.value=find(pick)?pick:'';
  staffBox.hidden=!s;
  list.replaceChildren(...L.map(function(t){
    return h('div',{className:'bgmrow'},h('span',{textContent:t.name}),
      btn('Nghe',function(){sndPreview('music',t.url,100)},'sm'),
      btn('Xóa',function(){remove(t)},'sm'));
  }));
}

/* mod bị admin vô hiệu hóa thì không được ghi tiếp */
async function guard(){
  if(!staff())throw new Error('Chưa đăng nhập admin / mod');
  if(window.__isMod()&&await api('GET','config/modOff')===true)throw new Error('Tài khoản mod đã bị admin vô hiệu hóa.');
  if(window.__isMod()&&!window.__modCan('bg'))throw new Error('Admin đã tắt quyền nền game / nhạc của Mod.');
}
async function add(){
  if(busy)return;
  try{
    var u=linkIn.value.trim(),n=nameIn.value.replace(/\s+/g,' ').trim();
    if(!n)throw new Error('Nhập tên bài nhạc');
    if(/^data:/i.test(u)||!SNDOK.test(u))throw new Error('Nhập link http(s) hoặc đường dẫn file .mp3/.ogg/.wav/.m4a...');
    if(lib().length>=MAX)throw new Error('Tối đa '+MAX+' bài, hãy xóa bớt');
    busy=true;msg.textContent='Đang lưu…';
    await guard();
    var id='bgm_'+Date.now().toString(36),val=n+'\n'+fixUrl(u);
    await api('PUT','config/gbg/'+id,val,1);
    setAt(CF,'/gbg/'+id,val);
    nameIn.value=linkIn.value='';msg.textContent='✔ Đã thêm. Mọi người đều chọn được.';
    draw();
  }catch(e){msg.textContent='✖ '+((e&&e.message)||e)}
  busy=false;
}
async function remove(t){
  if(busy||!confirm('Xóa bài "'+t.name+'" của mọi người?'))return;
  try{
    busy=true;
    await guard();
    await api('DELETE','config/gbg/'+t.id,undefined,1);
    setAt(CF,'/gbg/'+t.id,null);
    msg.textContent='✔ Đã xóa.';
    draw();musicTick();
  }catch(e){msg.textContent='✖ '+((e&&e.message)||e)}
  busy=false;
}

setInterval(function(){if(panel.classList.contains('on'))draw()},500);
new MutationObserver(function(){if(panel.classList.contains('on'))draw()}).observe(panel,{attributes:true,attributeFilter:['class']});
draw();
})();
requestAnimationFrame(loop);
})();
