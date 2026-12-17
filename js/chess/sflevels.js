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
   if(r&&r.best){try{m=api._t.uciToMove(s,r.best)}catch(e){m=null}}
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
  var p=xq?'xf':'sf',api=xq?window.__XF:window.__SF;
  var stE=$(p+'St'),err=!!(stE&&/⚠/.test(stE.textContent||''));
  var rate=!!(api&&api.cfg&&api.cfg.rate!==false)&&!err;
  var bw=$(p+'BarW'),ev=$(p+'Ev'),b0=$(p+'Bar');
  var has=rate&&bw&&ev&&b0&&b0.style.display!=='none';
  var pct=has?(parseFloat(bw.style.width)||50):50;
  pct=Math.max(0,Math.min(100,pct));
  var txt=has?String(ev.textContent||''):(rate?'0.0':'–');
  txt=txt.replace(/^[+\-−]/,'');if(/Kết/.test(txt))txt='Hết';
  var flip=!!(V&&V.flip),lead=pct>=50?'w':'b';
  var key=[xq?1:0,flip?1:0,pct.toFixed(1),txt,rate?1:0,has?1:0].join('|');
  if(key===last)return;last=key;
  bar.style.setProperty('--ew',xq?'#d6453a':'#f5f5f0');
  bar.style.setProperty('--eb',xq?'#1f1f1f':'#2b2926');
  bar.className=rate?'':'off';
  bar.title=has?('Thanh đánh giá — '+(xq?'Đỏ':'Trắng')+' '+pct.toFixed(0)+'%'):'Thanh đánh giá (cần bật chấm nước đi)';
  F.className=flip?'tp':'bt';F.style.height=pct+'%';
  T.textContent=txt;
  /* số nằm ở chân phần màu của bên đang hơn */
  var atBottom=(lead==='w')?!flip:flip;
  T.style.top=atBottom?'auto':'0';T.style.bottom=atBottom?'0':'auto';
  T.style.color=(lead==='w')?(xq?'#fff':'#222'):'#eee';
 }
 setInterval(upd,300);upd();
 try{window.dispatchEvent(new Event('resize'))}catch(e){}
}
})();
