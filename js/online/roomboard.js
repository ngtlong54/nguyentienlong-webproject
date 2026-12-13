/* tách từ index.html, dòng 9539 */
(function(){
var DB='https://sky-nohope-default-rtdb.asia-southeast1.firebasedatabase.app';
var menu=document.getElementById('menu');if(!menu)return;
var box=document.createElement('div');box.id='rbBoard';
var data={},busy=0;
function el(t,x){var e=document.createElement(t);if(x!=null)e.textContent=x;return e}
function visible(){return menu.classList.contains('on')&&menu.classList.contains('tt')&&!document.querySelector('.olov.on')&&menu.offsetParent!==null}
function place(){
 if(!visible()){box.classList.remove('on');return false}
 var m=menu.getBoundingClientRect(),side=innerWidth>=800&&innerWidth-m.right>=324;
 if(side){if(box.parentNode!==document.body)document.body.appendChild(box);
  box.style.left=(m.right+12)+'px';box.style.top=Math.max(8,m.top)+'px';box.style.maxHeight=Math.min(innerHeight-16,Math.max(m.height,360))+'px'}
 else{if(box.parentNode!==menu)menu.appendChild(box);box.style.left=box.style.top=box.style.maxHeight=''}
 box.classList.toggle('side',side);box.classList.toggle('under',!side);box.classList.add('on');return true}
function players(g,r){if(g==='uno')return [0,1,2,3,4,5,6,7,8,9].map(function(i){return r['p'+i]&&r['p'+i].n}).filter(Boolean);return [r.host&&r.host.n,r.guest&&r.guest.n].filter(Boolean)}
function alive(r){return Date.now()-Math.max(r.hbX||0,r.hbO||0,r.hb0||0,r.hb1||0,r.hb2||0,r.hb3||0,r.hb4||0,r.hb5||0,r.hb6||0,r.hb7||0,r.hb8||0,r.hb9||0,r.ts||0)<120000}
function canJoin(g,r){return r.status==='wait'&&(g==='uno'?players(g,r).length<(r.mx||2):!r.guest&&!r.left)}
function go(g,r,watch){
 if(g==='caro'){if(watch)window.__SPEC.watch(r.id);else window.__OL.join(r.id)}
 else if(g==='chess'){if(watch)window.__CVR.watch(r.id);else window.__CVR.join(r.id)}
 else{if(watch)window.__UNOR.watch(r.id);else window.__UNOR.join(r.id)}}
function draw(){
 var kids=[el('h3','🏠 Các phòng')],n=0;
 ['caro','chess','uno'].forEach(function(g){var v=data[g]||{};Object.keys(v).forEach(function(k){
  var r=v[k];if(!r||!r.id||!alive(r))return;n++;
  var name=g==='caro'?'Caro '+(r.n===15?'15×15':'3×3'):g==='chess'?(r.gm==='mx'?'Cờ Tướng × Cờ Vua':r.gm==='xq'?'Cờ tướng':'Cờ vua'):'UNO';
  var row=el('div');row.className='r';
  row.appendChild(el('span',name+' #'+r.id+' · '+players(g,r).join(', ')+(r.pwh?' 🔒':'')));
  if(canJoin(g,r)){var j=el('button','Vào');j.type='button';j.onclick=function(){go(g,r,false)};row.appendChild(j)}
  var w=el('button','👁 Xem');w.type='button';w.onclick=function(){go(g,r,true)};row.appendChild(w);
  kids.push(row)})});
 if(!n)kids.push(el('div','Chưa có phòng nào.'));
 box.replaceChildren.apply(box,kids)}
function load(){
 if(!place()||busy)return;busy=1;
 Promise.all(['caro','chess','uno'].map(function(g){return fetch(DB+'/'+g+'_rooms.json',{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(v){data[g]=v||{}}).catch(function(){})})).then(function(){busy=0;draw()})}
document.body.appendChild(box);draw();
setInterval(place,300);setInterval(load,3000);addEventListener('resize',place);load();
})();
