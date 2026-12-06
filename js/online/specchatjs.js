/* tách từ index.html, dòng 12726 */
(function(){
if(window.__SPCHAT)return;window.__SPCHAT=1;
var DB='https://sky-nohope-default-rtdb.asia-southeast1.firebasedatabase.app';
var NODE={chess:'chess_chat',caro:'caro_chat',uno:'uno_chat'};
var $=function(id){return document.getElementById(id)};
function ls(k){try{return localStorage.getItem(k)||''}catch(e){return ''}}
function uid(){return ls('skyhop_uid')}
function pname(){var n=ls('skyhop_name');return (n||('Khách'+uid().slice(-3))).slice(0,14)}
function api(m,p,b,q){return fetch(DB+'/'+p+'.json'+(q?'?'+q:''),{method:m,body:b===undefined?undefined:JSON.stringify(b),cache:'no-store'})
 .then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.json()})}
/* đang xem phòng nào? (null nếu không xem) */
function ctx(){
 try{var c=window.__CVR;if(c&&c.M==='spec'&&c.rid&&$('cvUI')&&$('cvUI').classList.contains('on'))return {k:'chess',id:c.rid}}catch(e){}
 try{var s=window.__SPEC;if(s&&s.on&&s.id)return {k:'caro',id:s.id}}catch(e){}
 try{var u=window.__UNOR;if(u&&u.M==='on'&&u.spec&&u.rid&&$('unUI')&&$('unUI').classList.contains('on'))return {k:'uno',id:u.rid}}catch(e){}
 return null}
/* ----- khung chat riêng cho người xem (UNO đã có sẵn khung chat nên chỉ cần thông báo) ----- */
var box=document.createElement('div');box.id='spcBox';
box.innerHTML='<button type="button" class="h"><span>\uD83D\uDCAC Chat phòng (đang xem)</span><i></i></button>'
 +'<div class="b"><div class="l"></div><div class="i"><input maxlength="300" placeholder="Nhắn tin…" autocomplete="off"><button type="button">Gửi</button></div></div>';
document.body.appendChild(box);
var hd=box.querySelector('.h'),badge=box.querySelector('.h i'),list=box.querySelector('.l'),inp=box.querySelector('.i input'),sendB=box.querySelector('.i button');
['keydown','keyup','keypress'].forEach(function(ev){inp.addEventListener(ev,function(e){e.stopPropagation()})});
['pointerdown','touchstart','wheel'].forEach(function(ev){box.addEventListener(ev,function(e){e.stopPropagation()})});
var S={key:'',sig:'',seen:0,last:0,busy:0,cnt:0};
hd.onclick=function(){box.classList.toggle('open');if(box.classList.contains('open')){S.seen=S.cnt;badge.classList.remove('on');list.scrollTop=list.scrollHeight;inp.focus()}};
function fmt(ts){var d=new Date(ts||Date.now());return ('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2)}
function msgEl(m,mine){
 var d=document.createElement('div');d.className='m'+(mine?' me':'')+(m.n==='\uD83D\uDCE2'?' sy':'');
 var b=document.createElement('b');b.textContent=m.n||'?';d.appendChild(b);
 var body=(window.__chatFx&&window.__chatFx.body)?window.__chatFx.body(m.t):document.createTextNode(': '+(m.t||''));
 d.appendChild(body);var i=document.createElement('i');i.textContent=fmt(m.ts);d.appendChild(i);return d}
function poll(){
 var c=ctx();
 if(!c||c.k==='uno'){box.classList.remove('on');if(!c)S.key='';return}
 box.classList.add('on');
 var key=c.k+'|'+c.id;
 if(S.key!==key){S.key=key;S.sig='';S.cnt=0;S.seen=0;list.textContent='';badge.classList.remove('on')}
 if(S.busy)return;S.busy=1;
 api('GET',NODE[c.k]+'/'+c.id,undefined,'orderBy='+encodeURIComponent('"$key"')+'&limitToLast=80').then(function(v){
  if(S.key!==key)return;v=v||{};var ks=Object.keys(v).sort(),sig=ks.join('|');
  if(sig===S.sig)return;S.sig=sig;S.cnt=ks.length;
  var near=list.scrollHeight-list.scrollTop-list.clientHeight<40,me=uid();list.textContent='';
  if(!ks.length){var h=document.createElement('div');h.className='hn';h.textContent='Chưa có tin nhắn.';list.appendChild(h)}
  ks.forEach(function(k){list.appendChild(msgEl(v[k],v[k].u===me))});
  if(near||list.childNodes.length<3)list.scrollTop=list.scrollHeight;
  if(box.classList.contains('open'))S.seen=S.cnt;
  else if(S.cnt>S.seen){badge.textContent=S.cnt-S.seen>9?'9+':String(S.cnt-S.seen);badge.classList.add('on')}
 }).catch(function(e){
  if(S.key===key&&!S.sig){S.sig='err';list.innerHTML='';var h=document.createElement('div');h.className='hn';
   h.textContent='Không tải được chat ('+e.message+'). Kiểm tra mạng hoặc Rules Firebase của nhánh '+NODE[c.k]+'.';list.appendChild(h)}
 }).then(function(){S.busy=0})}
function send(){
 var c=ctx();if(!c||c.k==='uno')return;var t=inp.value.trim();
 if(!t||Date.now()-S.last<700)return;S.last=Date.now();inp.value='';
 var cut=(window.__chatFx&&window.__chatFx.cut)?window.__chatFx.cut(t):t.slice(0,300);
 api('POST',NODE[c.k]+'/'+c.id,{u:uid(),n:pname(),t:cut,ts:Date.now()}).then(function(){S.sig='';poll()})
  .catch(function(e){alert('Không gửi được tin nhắn: '+e.message)})}
sendB.onclick=send;
inp.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();send()}});
setInterval(poll,1500);
/* ----- thông báo trong chat khi có người vào xem ----- */
var NK='';
function notice(){
 var c=ctx();
 if(!c){NK='';return}
 var key=c.k+'|'+c.id;if(key===NK)return;NK=key;
 setTimeout(function(){
  var c2=ctx();if(!c2||c2.k+'|'+c2.id!==key)return;
  api('POST',NODE[c2.k]+'/'+c2.id,{u:uid(),n:'\uD83D\uDCE2',t:'\uD83D\uDC41 '+pname()+' vào xem phòng',ts:Date.now()}).catch(function(){})},800)}
setInterval(notice,700);
})();
