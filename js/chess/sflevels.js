/*CUSTOMBOARD-v1*/
/* tách từ index.html, dòng 11667 */
(function(){
'use strict';
if(window.__SFDF)return;window.__SFDF=1;
var $=function(id){return document.getElementById(id)};

/* ========== 1) ĐỘ KHÓ STOCKFISH ========== */
/* skill: Skill Level của engine (0-20) · d: giới hạn độ sâu · mt: thời gian nghĩ tối đa (ms) */
var LV={
 sf1:{n:'Lite Dễ',skill:3, d:3, mt:200},
 sf2:{n:'Lite Trung bình',skill:10,d:8, mt:500},
 sf3:{n:'Lite Khó',skill:20,d:20,mt:2000},
 sf4:{n:'MAX',max:1,skill:20,d:20,mt:3000}
};
function isXq(){try{var i=window.__SFI;return !!(i&&i.XV())}catch(e){return false}}
window.__dfLbl=function(d){return LV[d]?('Stockfish '+LV[d].n):(d==='hard'?'Khó':'Dễ')};

/* trả về Promise<move|null>; null = engine lỗi/hết giờ -> chess UI dùng Bot "Khó" cũ */
window.__SFBOT=function(s,diff,xq){
 return new Promise(function(res){
  var L=LV[diff];if(!L){res(null);return}
  if(L.max&&!xq&&window.__SFMAX){
   window.__SFMAX.best(s,L.mt).then(function(u){var m=null;try{if(u)m=window.__SF._t.uciToMove(s,u)}catch(e){}res(m||null)});
   return;
  }
  var api=xq?window.__XF:window.__SF,done=false;
  if(!api||!api.analyze||!api._t||!api._t.uciToMove){res(null);return}
  var tm=setTimeout(function(){if(!done){done=true;res(null)}},35000);
  var p;try{p=api.analyze(s,{d:L.d,mt:L.mt,skill:L.skill,mpv:1,prio:3,nocache:true})}catch(e){clearTimeout(tm);res(null);return}
  p.then(function(r){
   if(done)return;done=true;clearTimeout(tm);
   var m=null;
   if(r&&r.best&&!r.fb){try{m=api._t.uciToMove(s,r.best)}catch(e){m=null}}
   res(m||null);
  },function(){if(done)return;done=true;clearTimeout(tm);res(null)});
 });
};
window.__sfBotWarn=function(f){
 var n=$('sfBotNote');if(!n)return;
 n.style.display=f?'block':'none';
 if(f)n.textContent='⚠ Không chạy được '+(isXq()?'Fairy-Stockfish':'Stockfish')+' — nước này Bot dùng mức Khó thay thế.';
};
/* tải sẵn engine ngay khi người chơi chọn cấp Stockfish, đỡ phải chờ ở nước đầu */
function warm(xq){
 try{
  var api=xq?window.__XF:window.__SF,E=xq?window.__XQE:window.__CVE;
  if(api&&E&&api.analyze)api.analyze(E.start(),{d:1,mt:30,mpv:1,skill:20,prio:0});
 }catch(e){}
}
function savedDiff(){try{return (JSON.parse(localStorage.getItem('skynohope_chess')||'{}')||{}).diff||''}catch(e){return ''}}
var pick=$('cvPick'),ui=$('cvUI'),st=$('cvSt');
if(pick){
 pick.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('button');if(!b)return;
  var d=b.getAttribute('data-d');
  if(d&&LV[d]){if(LV[d].max&&!isXq()&&window.__SFMAX)window.__SFMAX.load();else warm(isXq())}
  else if(b.getAttribute('data-op')==='bot'&&LV[savedDiff()])warm(isXq());
 },true);
}
if(st&&st.parentNode&&!$('sfBotNote')){
 var note=document.createElement('div');note.id='sfBotNote';
 st.parentNode.insertBefore(note,st.nextSibling);
}
function syncPick(){
 var xq=isXq(),l=$('sfDiffLbl'),h=$('sfDiffHint');
 var mx=document.querySelector('#cvDiff2 [data-d="sf4"]');if(mx)mx.style.display=xq?'none':'';
 if(l){var t=xq?'🐉 Độ khó Fairy-Stockfish (cờ tướng)':'🐟 Độ khó Stockfish';if(l.textContent!==t)l.textContent=t}
 if(h){
  var t2=(xq&&!window.crossOriginIsolated)
   ?'⚠ Cờ tướng cần trình duyệt bật cross-origin isolation (tải lại trang 1–2 lần). Nếu engine không chạy, Bot sẽ tự dùng mức Khó.'
   :'Engine chạy ngay trên máy bạn và được tải ở lần đầu (bản MAX nặng ~99 MB, nên dùng Wi-Fi). Nếu lỗi engine, Bot sẽ tự dùng mức Khó.';
  if(h.textContent!==t2)h.textContent=t2;
 }
 if(ui&&!ui.classList.contains('on')){var n=$('sfBotNote');if(n&&n.style.display!=='none')n.style.display='none'}
}
setInterval(syncPick,500);syncPick();

/* ========== 2) THANH ĐÁNH GIÁ DỌC CẠNH BÀN CỜ ========== */
var cv=$('cvCv');
if(cv&&cv.parentNode&&ui&&!$('cvBw')){
 var wrap=document.createElement('div');wrap.id='cvBw';
 var bar=document.createElement('div');bar.id='cvEv';bar.className='off';
 bar.innerHTML='<div id="cvEvF" class="bt"></div><div id="cvEvM"></div><span id="cvEvT"></span>';
 cv.parentNode.insertBefore(wrap,cv);wrap.appendChild(bar);wrap.appendChild(cv);

 /* chừa chỗ cho thanh dọc khi tính cỡ bàn cờ */
 var EVW=32,of=window.__fitW;
 if(typeof of==='function'){
  window.__fitW=function(u,w){var r=of(u,w);return (u&&u.id==='cvUI')?r-EVW:r};
 }
 var F=$('cvEvF'),T=$('cvEvT'),last='';
 function upd(){
  if(!ui.classList.contains('on'))return;
  var i=window.__SFI,xq=false,V=null;
  try{xq=i.XV();V=i.view()}catch(e){}
  var mx=false;try{mx=i.vk()==='mx'}catch(e){}
  /* cờ lai: phe Cờ Vua là "trắng", màu thanh như cờ vua */
  var p=mx?'mx':xq?'xf':'sf',api=mx?window.__MXG:xq?window.__XF:window.__SF,red=xq&&!mx;
  var stE=$(p+'St'),err=!!(stE&&/⚠/.test(stE.textContent||''));
  var rate=!!(api&&api.cfg&&api.cfg.rate!==false)&&!err;
  var bw=$(p+'BarW'),ev=$(p+'Ev'),b0=$(p+'Bar');
  var has=rate&&bw&&ev&&b0&&b0.style.display!=='none';
  var pct=has?(parseFloat(bw.style.width)||50):50;
  pct=Math.max(0,Math.min(100,pct));
  var txt=has?String(ev.textContent||''):(rate?'0.0':'–');
  txt=txt.replace(/^[+\-−]/,'');if(/Kết/.test(txt))txt='Hết';
  var flip=!!(V&&V.flip),lead=pct>=50?'w':'b';
  var key=[p,flip?1:0,pct.toFixed(1),txt,rate?1:0,has?1:0].join('|');
  if(key===last)return;last=key;
  bar.style.setProperty('--ew',red?'#d6453a':'#f5f5f0');
  bar.style.setProperty('--eb',red?'#1f1f1f':'#2b2926');
  bar.className=rate?'':'off';
  bar.title=has?('Thanh đánh giá — '+(mx?'Cờ Vua':xq?'Đỏ':'Trắng')+' '+pct.toFixed(0)+'%'):'Thanh đánh giá (cần bật chấm nước đi)';
  F.className=flip?'tp':'bt';F.style.height=pct+'%';
  T.textContent=txt;
  /* số nằm ở chân phần màu của bên đang hơn */
  var atBottom=(lead==='w')?!flip:flip;
  T.style.top=atBottom?'auto':'0';T.style.bottom=atBottom?'0':'auto';
  T.style.color=(lead==='w')?(red?'#fff':'#222'):'#eee';
 }
 setInterval(upd,300);upd();
 try{window.dispatchEvent(new Event('resize'))}catch(e){}
}

/* ========== 3) ADMAUTO-v1: TỰ ĐÁNH CHỈ ADMIN · 8 BẬC · LITE / MAX ========== */
/* skill: Skill Level 0-20 · d: độ sâu · mt: ms nghĩ · mx: [độ sâu, nhiễu] cho bot Cờ lai */
var AL=[
 {n:'Bậc 1 · Tập sự',  skill:0, d:1, mt:60,  mx:[1,220]},
 {n:'Bậc 2 · Dễ',      skill:3, d:2, mt:120, mx:[1,120]},
 {n:'Bậc 3 · Nhẹ',     skill:6, d:4, mt:250, mx:[2,70]},
 {n:'Bậc 4 · Vừa',     skill:9, d:7, mt:450, mx:[2,30]},
 {n:'Bậc 5 · Khá',     skill:12,d:10,mt:800, mx:[3,14]},
 {n:'Bậc 6 · Khó',     skill:15,d:13,mt:1300,mx:[3,6]},
 {n:'Bậc 7 · Rất khó', skill:18,d:17,mt:2200,mx:[3,0]},
 {n:'Bậc 8 · Tối đa',  skill:20,d:22,mt:4000,mx:[4,0]}
];
var AKEY='skynohope_adm_auto';
function admOK(){/*MODAUTO-v1: Admin hoặc Mod*/try{return !!(window.__MODAUTO&&window.__MODAUTO.role())}catch(e){return false}}
function aGet(){var o={};try{o=JSON.parse(localStorage.getItem(AKEY)||'{}')||{}}catch(e){}
 var lv=(o.lv|0)||8;if(lv<1)lv=1;if(lv>8)lv=8;
 return {eng:o.eng==='max'?'max':'lite',lv:lv}}
function aSet(c){try{localStorage.setItem(AKEY,JSON.stringify({eng:c.eng==='max'?'max':'lite',lv:c.lv|0}))}catch(e){}}
window.__ADMLV=AL;
window.__ADMAUTO=window.__MODAUTO||{get:aGet,set:aSet,LV:AL};

/* Promise<move|null> — chỉ cho cờ vua chuẩn và cờ tướng. Cờ lai do chessui gọi E.best(). */
window.__ADMBOT=function(s,xq){
 return new Promise(function(res){
  if(!admOK()){res(null);return}
  var MA=window.__MODAUTO,C=MA?MA.get():aGet(),L=MA?MA.params(C.lv):AL[C.lv-1];
  function lite(){
   return new Promise(function(ok){
    var api=xq?window.__XF:window.__SF,done=false;
    if(!api||!api.analyze||!api._t||!api._t.uciToMove){ok(null);return}
    var tm=setTimeout(function(){if(!done){done=true;ok(null)}},L.mt+35000);
    var p;try{p=api.analyze(s,{d:L.d,mt:L.mt,skill:L.skill,mpv:1,prio:3,nocache:true})}catch(e){clearTimeout(tm);ok(null);return}
    p.then(function(r){
     if(done)return;done=true;clearTimeout(tm);
     var m=null;if(r&&r.best&&!r.fb){try{m=api._t.uciToMove(s,r.best)}catch(e){m=null}}
     ok(m||null);
    },function(){if(done)return;done=true;clearTimeout(tm);ok(null)});
   });
  }
  if(!xq&&C.eng==='max'&&window.__SFMAX){
   window.__SFMAX.best(s,L.mt,{skill:L.skill,d:L.d}).then(function(u){
    var m=null;try{if(u)m=window.__SF._t.uciToMove(s,u)}catch(e){}
    if(m)res(m);else lite().then(res);   /* MAX lỗi/chưa tải được -> tự lùi về Lite */
   });
   return;
  }
  lite().then(res);
 });
};
/* tải sẵn MAX khi admin chọn engine MAX */
window.__ADMWARM=function(){try{var c=window.__MODAUTO?window.__MODAUTO.get():aGet();if(c.eng==='max'&&window.__SFMAX)window.__SFMAX.load()}catch(e){}};

})();
