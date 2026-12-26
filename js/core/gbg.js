/* tách từ index.html, dòng 10278 */
(function(){
if(window.__GBG)return;window.__GBG=1;
var DB='https://sky-nohope-default-rtdb.asia-southeast1.firebasedatabase.app';
var $=function(id){return document.getElementById(id)};
var OK=/^(https?:\/\/|data:image\/)/,MAXLIB=12;
var GAMES=[['jump','Sky Jump'],['sky','Falling Sky'],['deep','Sky Deep'],['caro','Cờ caro'],['chess','Cờ vua'],['xq','Cờ tướng'],['uno','UNO']];
var BUILTIN=GAMES.concat([['hell','Địa ngục']]);
var S={},P={};
try{P=JSON.parse(localStorage.getItem('gbgPick')||'{}')||{}}catch(e){}
function anim(k){return window.__gbgAnimUrl?window.__gbgAnimUrl(k):''}
function isBuiltin(id){return BUILTIN.some(function(g){return g[0]===id})}
function libItem(id){
 var v=S[id];if(!/^lib_/.test(id)||typeof v!=='string')return null;
 var i=v.indexOf('\n'),u=v.slice(i+1);
 return i>=0&&OK.test(u)?{id:id,name:v.slice(0,i)||'Nền',url:u}:null;
}
function libList(){return Object.keys(S).sort().map(libItem).filter(Boolean)}
/* thứ tự ưu tiên: lựa chọn của người chơi > nền admin đặt cho game > nền chủ đề */
function resolve(k){
 var id=P[k]||(k==='hell'?P.jump:'');
 if(id){if(isBuiltin(id))return anim(id);var it=libItem(id);if(it)return it.url}
 var v=S[k];
 if(v==='none')return '';
 if(typeof v==='string'&&OK.test(v))return v;
 return anim(k);
}
window.__gbgResolve=resolve;

/* ---------- 4 game bảng: nền bằng CSS ---------- */
var SEL={caro:'html #caroUI,html #olPick,html #olUI,html #olSpec',
 chess:'html #cvPick[data-gk="chess"],html #cvUI[data-gk="chess"]',
 xq:'html #cvPick[data-gk="xq"],html #cvUI[data-gk="xq"]',
 uno:'html #unPick,html #unUI'},SCRIM={caro:.06,chess:.18,xq:.12,uno:.1};
var st=document.createElement('style');st.id='gbgDyn';document.head.appendChild(st);
var last='';
function cssUrl(u){return u.replace(/["\\\n\r<>]/g,function(c){return encodeURIComponent(c)})}
function apply(){
 var c=Object.keys(SEL).map(function(k){
  var u=resolve(k),a=SCRIM[k];
  return SEL[k]+'{background-image:'+(u?'linear-gradient(rgba(0,0,0,'+a+'),rgba(0,0,0,'+a+')),url("'+cssUrl(u)+'")':'none')+'!important;background-size:cover!important;background-position:center!important;background-repeat:no-repeat!important}';
 }).join('\n');
 if(c!==last){last=c;st.textContent=c}
 if(window.__gbgLive&&window.__gbgLive.key)window.__gbgLive.refresh();
}
function tagCv(){
 var u=$('cvUI'),p=$('cvPick');
 var lab=((u&&u.getAttribute('aria-label'))||'')+' '+((p&&p.getAttribute('aria-label'))||'');
 var k=/tướng/i.test(lab)?'xq':'chess';
 [u,p].forEach(function(e){if(e&&e.getAttribute('data-gk')!==k)e.setAttribute('data-gk',k)});
}
tagCv();
['cvUI','cvPick'].forEach(function(id){var e=$(id);if(e)new MutationObserver(tagCv).observe(e,{attributes:true,attributeFilter:['aria-label']})});

/* ---------- đồng bộ Firebase ---------- */
function changed(){apply();if(box.classList.contains('on'))draw()}
function setPath(p,v){
 p=String(p||'/').replace(/^\/+|\/+$/g,'');
 if(!p){S=(v&&typeof v==='object')?v:{};return}
 var k=p.split('/')[0];
 if(v==null)delete S[k];else S[k]=v;
}
function pull(){
 fetch(DB+'/config/gbg.json?_='+Date.now(),{cache:'no-store'})
  .then(function(r){if(!r.ok)throw 0;return r.json()})
  .then(function(v){var n=v||{};if(JSON.stringify(n)!==JSON.stringify(S)){S=n;changed()}})
  .catch(function(){});
}
function stream(){
 if(!window.EventSource)return;
 var es;try{es=new EventSource(DB+'/config/gbg.json')}catch(e){return}
 es.addEventListener('put',function(e){try{var d=JSON.parse(e.data);setPath(d.path,d.data);changed()}catch(x){}});
 es.addEventListener('patch',function(e){try{var d=JSON.parse(e.data),base=(d.path==='/'?'':d.path);for(var k in d.data)setPath(base+'/'+k,d.data[k]);changed()}catch(x){}});
}
async function save(k,val){
 var t=window.__admTok&&await window.__admTok();
 if(!t)throw new Error('Chưa đăng nhập admin');
 var r=await fetch(DB+'/config/gbg/'+k+'.json?auth='+encodeURIComponent(t),{method:val?'PUT':'DELETE',body:val?JSON.stringify(val):undefined});
 if(!r.ok)throw new Error('HTTP '+r.status+(r.status===401?' - Firebase Rules từ chối':''));
 if(val)S[k]=val;else delete S[k];
 changed();
}
function pack(f,max,lim){
 return new Promise(function(ok,no){
  var rd=new FileReader();
  rd.onerror=function(){no(new Error('Không đọc được file'))};
  rd.onload=function(){
   var im=new Image();
   im.onerror=function(){no(new Error('Định dạng ảnh không hỗ trợ. Hãy chọn JPG, PNG hoặc WebP.'))};
   im.onload=function(){
    var sc=Math.min(1,max/Math.max(im.naturalWidth,im.naturalHeight)),q=.82,d='';
    for(var i=0;i<12;i++){
     var c=document.createElement('canvas');
     c.width=Math.max(1,Math.round(im.naturalWidth*sc));c.height=Math.max(1,Math.round(im.naturalHeight*sc));
     var x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);
     d=c.toDataURL('image/jpeg',q);
     if(d.length<=lim)break;
     if(q>.5)q-=.12;else sc*=.8;
    }
    if(d.length>lim)return no(new Error('Ảnh quá lớn, hãy chọn ảnh khác'));
    ok(d);
   };
   im.src=rd.result;
  };
  rd.readAsDataURL(f);
 });
}

/* ---------- màn chọn nền ---------- */
function el(tag,props){var e=Object.assign(document.createElement(tag),props||{});for(var i=2;i<arguments.length;i++)if(arguments[i])e.append(arguments[i]);return e}
var box=el('div',{id:'bgPick'});box.setAttribute('role','dialog');box.setAttribute('aria-label','Chọn nền');
($('wrap')||document.body).appendChild(box);
box.addEventListener('keydown',function(e){e.stopPropagation();if(e.key==='Escape')close()});
var cur='all',msg='';
function close(){box.classList.remove('on')}
function chosen(){
 if(cur!=='all')return P[cur]||'';
 var a=P[GAMES[0][0]]||'';
 return GAMES.every(function(g){return (P[g[0]]||'')===a})?a:null;
}
function choose(id){try{window.__skLock&&window.__skLock(id)}catch(e){}
 (cur==='all'?GAMES.map(function(g){return g[0]}):[cur]).forEach(function(k){if(id)P[k]=id;else delete P[k]});
 try{localStorage.setItem('gbgPick',JSON.stringify(P))}catch(e){}
 changed();
}
function tile(id,name,url,admin){
 var th=el('i');if(url)th.style.backgroundImage='url("'+cssUrl(url)+'")';
 var b=el('button',{type:'button',className:'bgt'+(chosen()===id?' on':''),onclick:function(){choose(id)}},th,el('span',{textContent:name}));
 var w=el('div',{className:'bgi'},b);
 if(admin)w.append(el('button',{type:'button',className:'bgdel',textContent:'Xóa',onclick:function(){
  if(confirm('Xóa nền "'+name+'" của mọi người?'))save(id,null).catch(function(e){alert(e.message)});
 }}));
 return w;
}
var nameIn=el('input',{placeholder:'Tên nền',maxLength:24}),linkIn=el('input',{placeholder:'Dán link ảnh (https://...)'}),fileIn=el('input',{type:'file',accept:'image/*'}),stEl=el('p');
var busy=false;
async function add(){
 if(busy)return;
 try{
  if(libList().length>=MAXLIB)throw new Error('Thư viện tối đa '+MAXLIB+' nền, hãy xóa bớt');
  var f=fileIn.files&&fileIn.files[0],u=linkIn.value.trim();
  if(!f&&!/^https?:\/\//.test(u))throw new Error('Chọn ảnh từ máy hoặc dán link http(s)');
  busy=true;stEl.textContent='Đang lưu…';
  if(f)u=await pack(f,1280,150*1024);
  var n=nameIn.value.replace(/\s+/g,' ').trim()||'Nền mới';
  await save('lib_'+Date.now().toString(36),n+'\n'+u);
  nameIn.value=linkIn.value=fileIn.value='';stEl.textContent='✔ Đã thêm. Mọi người đều chọn được nền này.';
 }catch(e){stEl.textContent='✖ '+((e&&e.message)||e)}
 busy=false;
}
function draw(){
 var top=box.scrollTop,admin=!!(window.__modCan&&window.__modCan('bg'));/*MODPANEL-v1*/
 var sel=el('select',{onchange:function(){cur=sel.value;draw()}});
 [['all','Tất cả game']].concat(GAMES).forEach(function(g){sel.append(el('option',{value:g[0],textContent:'Áp dụng cho: '+g[1]}))});
 sel.value=cur;
 var grid=el('div',{className:'bgg'});
 grid.append(tile('','Mặc định',cur==='all'?'':(typeof S[cur]==='string'&&OK.test(S[cur])?S[cur]:S[cur]==='none'?'':anim(cur))));
 BUILTIN.forEach(function(g){grid.append(tile(g[0],g[1],anim(g[0])))});
 var lib=el('div',{className:'bgg'});
 libList().forEach(function(it){lib.append(tile(it.id,it.name,it.url,admin))});
 var inner=el('div',{className:'bgb'},el('h2',{textContent:'Chọn nền'}),sel,
  el('p',{textContent:'Lựa chọn của bạn chỉ lưu trên máy này.'}),el('h3',{textContent:'Nền có sẵn'}),grid,
  el('h3',{textContent:'Nền công khai (admin / mod thêm)'}),libList().length?lib:el('p',{textContent:'Chưa có nền nào.'}));
 if(admin)inner.append(el('h3',{textContent:'Thêm nền công khai cho mọi người'}),nameIn,linkIn,fileIn,
  el('button',{type:'button',className:'btn good',textContent:'Thêm vào thư viện',onclick:add}),stEl);
 inner.append(el('button',{type:'button',className:'btn alt',textContent:'← Quay lại',onclick:close}));
 box.replaceChildren(inner);box.scrollTop=top;
}
window.__bgOpen=function(){draw();box.classList.add('on');box.scrollTop=0;pull()};

/* ---------- tab admin "Nền game": nền mặc định cho từng game ---------- */
window.__gbgTab=function(out,h,btn){
 out.push(h('h3',{className:'gh',textContent:(window.__isAdm&&window.__isAdm())?'🖼 Nền mặc định từng game':'🖼 Nền công khai'}));
 out.push(h('p',{className:'hp',textContent:(window.__isAdm&&window.__isAdm())?'Áp dụng cho người chơi chưa tự chọn nền.':'Nền bạn thêm vào thư viện sẽ hiện cho TẤT CẢ người chơi chọn.'}));
 out.push(btn('Mở thư viện nền (thêm / xóa)',window.__bgOpen,'btn good'));
 GAMES.forEach(function(g){
  if(!(window.__isAdm&&window.__isAdm()))return;var k=g[0],info=h('p',{className:'hp'}),sel=h('select',{className:'in'});
  [['','Theo chủ đề'],['none','Tắt nền']].concat(libList().map(function(i){return [i.url,i.name]})).forEach(function(o){sel.append(h('option',{value:o[0],textContent:o[1]}))});
  var v=S[k]||'';
  if(v&&![].some.call(sel.options,function(o){return o.value===v}))sel.append(h('option',{value:v,textContent:'Nền riêng đang dùng'}));
  sel.value=v;
  sel.onchange=function(){info.textContent='Đang lưu…';save(k,sel.value||null).then(function(){info.textContent='✔ Đã lưu'}).catch(function(e){info.textContent='✖ '+e.message;sel.value=S[k]||''})};
  out.push(h('h4',{textContent:g[1]}),h('div',{className:'rw'},sel),info);
 });
};
/*fixConnV1*/apply();pull();
setInterval(function(){if(!document.hidden)pull()},60000);
document.addEventListener('visibilitychange',function(){if(!document.hidden)pull()});
})();
