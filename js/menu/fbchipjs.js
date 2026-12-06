/* tách từ index.html, dòng 12266 */
(function(){
'use strict';
if(window.__FBCHK)return;window.__FBCHK=1;
var DB='https://sky-nohope-default-rtdb.asia-southeast1.firebasedatabase.app',KEY='AIzaSyA7DnOWgebkuOn19Ps9KLO80CzWqBY14E0',SLOW=1500,EVERY=20000;
/*fbChipFixV1*/var FLAME='<svg viewBox="0 0 24 24" width="16" height="16" style="vertical-align:-3px" aria-hidden="true"><path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-6 1-10z" fill="#f97316"/><path d="M12 22a3 3 0 0 1-3-3c0-2 2-3 3-5 1 2 3 3 3 5a3 3 0 0 1-3 3z" fill="#fde047"/></svg>';
var st={net:navigator.onLine,ok:null,ms:0,code:0,err:'',t:0,hist:[],auth:null};
var busy=false;
/*fbPatchV2*/function fbHidden(){try{return localStorage.getItem('fbChipHide')==='1'}catch(e){return false}}
function isStaff(){try{return !!((window.__isAdm&&window.__isAdm())||(window.__isMod&&window.__isMod()))}catch(e){return false}}
function quality(){var m=st.ms;return m<=300?['Mạnh','g']:m<=SLOW?['Trung bình','y']:['Yếu','r']}
window.__fbSync=function(){sync()};

function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
var chip=el('button','','');chip.id='fbChip';chip.type='button';
chip.setAttribute('aria-label','Trạng thái kết nối Firebase');
var dot=el('span','fbd'),lab=el('span','','Firebase…');chip.append(dot,lab);
var pop=el('div','gone');pop.id='fbPop';pop.setAttribute('role','dialog');
document.body.append(chip,pop);

function level(){
  if(!st.net)return 'bad';
  if(st.ok===null)return '';
  if(!st.ok)return 'bad';
  return st.ms>SLOW?'slow':'ok';
}
function paint(){
  var l=level();
  chip.className=(l||'')+(chip.classList.contains('top')?' top':'')+(chip.classList.contains('gone')?' gone':'')+(chip.classList.contains('open')?' open':'');
  lab.textContent=!st.net?'Mất mạng':st.ok===null?'Firebase…':st.ok?('Firebase '+st.ms+'ms'+(l==='slow'?' · chậm':'')):'Firebase lỗi';
  if(!pop.classList.contains('gone'))drawPop();
}
function avg(){if(!st.hist.length)return 0;var s=0;st.hist.forEach(function(v){s+=v});return Math.round(s/st.hist.length)}
function role(){
  if(window.__isAdm&&window.__isAdm())return 'Admin';
  if(window.__isMod&&window.__isMod())return 'Mod';
  return 'Khách (người chơi)';
}
function clock(t){if(!t)return '—';var d=new Date(t),p=function(n){return String(n).padStart(2,'0')};return p(d.getHours())+':'+p(d.getMinutes())+':'+p(d.getSeconds())}
function row(k,v,cls){var r=el('div','fbr'),a=el('span','',k),b=el('b',cls||'',v);r.append(a,b);return r}

function drawPop(){
  var l=level(),full=isStaff();
  pop.replaceChildren();
  var h4=el('h4','','');h4.innerHTML=FLAME+' Kết nối Firebase';pop.append(h4);
  pop.append(row('Mạng thiết bị',st.net?'Đang online':'Offline',st.net?'g':'r'));
  pop.append(row('Realtime Database',
    st.ok===null?'Đang kiểm tra…':st.ok?(l==='slow'?'Kết nối chậm':'Kết nối tốt'):('Lỗi'+(full&&st.code?' (HTTP '+st.code+')':'')),
    st.ok===null?'':st.ok?(l==='slow'?'y':'g'):'r'));
  if(st.ok){
    var q=quality();
    pop.append(row('Độ mạnh tín hiệu',q[0],q[1]));
    pop.append(row('Độ trễ',full?(st.ms+' ms (TB '+avg()+' ms)'):(st.ms+' ms'),l==='slow'?'y':'g'));
  }
  if(full){
    if(st.err&&!st.ok)pop.append(row('Chi tiết',st.err,'r'));
    pop.append(row('Máy chủ',DB.replace(/^https?:\/\//,'').split('.')[0]));
    pop.append(row('Đăng nhập quản trị',role()));
    if(st.auth)pop.append(row('Xác thực (Auth)',st.auth.ok?('Truy cập được · '+st.auth.ms+' ms'):('Lỗi: '+st.auth.err),st.auth.ok?'g':'r'));
    pop.append(row('Kiểm tra lần cuối',clock(st.t)));
  }
  var bb=el('div','fbb'),re=el('button','','Kiểm tra lại'),cl=el('button','alt','Đóng');
  re.type=cl.type='button';
  re.onclick=function(){run(true)};
  cl.onclick=closePop;
  bb.append(re,cl);pop.append(bb);
  place();
}
function place(){
  var r=chip.getBoundingClientRect(),w=pop.offsetWidth||300,x=Math.max(8,Math.min(r.left,innerWidth-w-8));
  pop.style.left=x+'px';
  if(r.top<innerHeight/2){pop.style.top=(r.bottom+8)+'px';pop.style.bottom='auto'}
  else{pop.style.bottom=(innerHeight-r.top+8)+'px';pop.style.top='auto'}
}
function openPop(){pop.classList.remove('gone');chip.classList.add('open');drawPop();run(true)}
function closePop(){pop.classList.add('gone');chip.classList.remove('open')}
chip.onclick=function(e){e.stopPropagation();pop.classList.contains('gone')?openPop():closePop()};
document.addEventListener('click',function(e){
  if(!pop.classList.contains('gone')&&!pop.contains(e.target)&&e.target!==chip&&!chip.contains(e.target))closePop();
});
addEventListener('resize',function(){if(!pop.classList.contains('gone'))place()});

/* --- kiểm tra thật --- */
function timed(url,opt){
  var t0=performance.now(),ac=window.AbortController?new AbortController():null,tm;
  if(ac){opt=Object.assign({},opt,{signal:ac.signal});tm=setTimeout(function(){ac.abort()},15000)}
  return fetch(url,opt).then(function(r){clearTimeout(tm);return {r:r,ms:Math.round(performance.now()-t0)}},
    function(e){clearTimeout(tm);throw e});
}
function checkDb(){
  return timed(DB+'/config/onlineOff.json?_='+Date.now(),{cache:'no-store'}).then(function(x){
    st.t=Date.now();st.code=x.r.status;
    if(!x.r.ok){st.ok=false;st.err=x.r.status===401||x.r.status===403?'Rules từ chối đọc':'Máy chủ trả lỗi '+x.r.status;return}
    st.ok=true;st.fail=0;st.err='';st.ms=x.ms;st.hist.push(x.ms);if(st.hist.length>6)st.hist.shift();
  }).catch(function(e){
    st.t=Date.now();st.fail=(st.fail||0)+1;if(st.fail>=2||st.ok===null)st.ok=false;st.code=0;
    st.err=(e&&e.name==='AbortError')?'Quá thời gian chờ (15 giây)':'Không kết nối được máy chủ';
  });
}
function checkAuth(){
  return timed('https://identitytoolkit.googleapis.com/v1/accounts:lookup?key='+KEY,
    {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({idToken:'ping'})}).then(function(x){
    st.auth={ok:x.r.status<500,ms:x.ms,err:'HTTP '+x.r.status};
  }).catch(function(e){st.auth={ok:false,ms:0,err:(e&&e.name==='AbortError')?'quá thời gian chờ':'không kết nối được'}});
}
function run(full){
  st.net=navigator.onLine;
  if(!st.net){st.ok=false;st.err='Thiết bị đang offline';st.t=Date.now();paint();return Promise.resolve()}
  if(busy)return Promise.resolve();
  busy=true;
  var jobs=[checkDb()];if(full)jobs.push(checkAuth());
  return Promise.all(jobs).then(function(){busy=false;paint()});
}
window.__fbCheck=function(){return run(true)};

addEventListener('online',function(){run(false)});
addEventListener('offline',function(){st.net=false;st.ok=false;paint()});
document.addEventListener('visibilitychange',function(){if(!document.hidden)run(false)});
setInterval(function(){if(!document.hidden)run(false)},EVERY);

/* ẩn khi đang chơi (không che nút điều khiển); chuyển lên góc trên khi mở bảng Quản trị */
var OV=['unUI','unPick','cvUI','cvPick','olSpec','olUI','olPick','caroUI'];
function sync(){
  var ui=document.getElementById('ui'),playing=false;
  if(ui&&getComputedStyle(ui).display==='none'){
    playing=!OV.some(function(id){var e=document.getElementById(id);return e&&e.classList.contains('on')});
  }
  chip.classList.toggle('gone',playing||fbHidden());
  if(playing||fbHidden())closePop();
  var ad=document.getElementById('admin');
  chip.classList.remove('top');
  if(!pop.classList.contains('gone'))place();
}
setInterval(sync,600);
sync();paint();run(false);
})();
