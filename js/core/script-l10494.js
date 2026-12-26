/* tách từ index.html, dòng 10494 */
(function(){
var KEY='skMyBg',GAMES=['jump','sky','deep','caro','chess','xq','uno'];
var $=function(id){return document.getElementById(id)};
var M={};try{M=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(M))}catch(e){}}

/* đổi link trang GitHub thành link file trực tiếp; trả '' nếu không phải GitHub */
function fix(s){
 var u;try{u=new URL(String(s).trim())}catch(e){return ''}
 if(u.protocol!=='https:')return '';
 var h=u.hostname,p=u.pathname;
 if(h==='github.com'){
  var m=p.match(/^\/([^\/]+)\/([^\/]+)\/(?:blob|raw)\/(.+)$/);
  if(m)return 'https://raw.githubusercontent.com/'+m[1]+'/'+m[2]+'/'+m[3];
  return /^\/(user-attachments\/assets\/|[^\/]+\/[^\/]+\/(releases\/download|assets)\/)/.test(p)?u.href:'';
 }
 if(/(^|\.)githubusercontent\.com$/.test(h)||/\.github\.io$/.test(h)||(h==='cdn.jsdelivr.net'&&p.indexOf('/gh/')===0))return u.href;
 return '';
}
function kind(u){
 var p=u.split(/[?#]/)[0].toLowerCase();
 if(/\.(mp4|webm|ogv|mov|m4v)$/.test(p))return 'video';
 if(/\.(jpe?g|png|gif|webp|avif|svg|bmp)$/.test(p))return 'img';
 return '';
}
/* tải thử để chắc link dùng được (link không có đuôi file: thử ảnh rồi video) */
function probe(u,t){
 return new Promise(function(ok,no){
  var done=false,el=document.createElement(t==='video'?'video':'img');
  var tm=setTimeout(function(){end(false)},20000);
  function end(good){if(done)return;done=true;clearTimeout(tm);el.onload=el.onerror=el.onloadeddata=el.onloadedmetadata=null;el.removeAttribute('src');if(good)ok(t);else no(new Error('load'))}
  el.onerror=function(){end(false)};
  if(t==='video'){el.muted=true;el.preload='metadata';el.onloadedmetadata=function(){end(true)}}else el.onload=function(){end(true)};
  el.src=u;
 });
}

/* ---------- lớp hiển thị: một ảnh/video duy nhất, đặt sau màn đang mở ---------- */
var layer=document.createElement('div');layer.id='myBgLayer';layer.setAttribute('aria-hidden','true');
var media=null,curU='';
function target(){
 var ids=['unUI','unPick','cvUI','cvPick','olSpec','olUI','olPick','caroUI'];
 for(var i=0;i<ids.length;i++){var e=$(ids[i]);if(e&&e.classList.contains('on')){
  var k=ids[i].indexOf('un')===0?'uno':ids[i].indexOf('cv')===0?(e.getAttribute('data-gk')||'chess'):'caro';
  return {host:e,k:k,full:true}}}
 var L=window.__gbgLive,k2=L&&L.key;
 return {host:$('gbgLive'),k:k2==='hell'?'jump':k2,full:false};
}
function clear(){if(media&&media.pause)media.pause();layer.remove();layer.textContent='';media=null;curU=''}
function sync(){
 var t=target(),c=t.k&&M[t.k];
 if(!c||!t.host||!fix(c.u)){if(curU)clear();return}
 if(c.u!==curU){
  clear();curU=c.u;
  media=document.createElement(c.t==='video'?'video':'img');
  if(c.t==='video'){media.muted=media.defaultMuted=true;media.loop=true;media.autoplay=true;media.playsInline=true;media.setAttribute('playsinline','');media.setAttribute('muted','')}
  else media.alt='';
  media.src=c.u;layer.appendChild(media);
 }
 layer.classList.toggle('full',t.full);
 if(layer.parentNode!==t.host)t.host.appendChild(layer);
 if(media.tagName==='VIDEO'){
  /*PFB_STATIC_V2*/if(document.hidden||(window.__bgIsStatic&&window.__bgIsStatic()))media.pause();
  else if(media.paused){var p=media.play();if(p&&p.catch)p.catch(function(){})}
 }
}
setInterval(sync,300);
document.addEventListener('visibilitychange',sync);
document.addEventListener('pointerdown',sync,true);

/* ---------- ô nhập link trong màn "Chọn nền" ---------- */
var box=$('bgPick');if(!box)return;
var ui=document.createElement('div');ui.id='myBgBox';
ui.innerHTML='<h3>Nền riêng từ GitHub (ảnh / video)</h3><p>Áp dụng cho mục đang chọn ở trên, chỉ lưu trên máy này. Video phát lặp, không tiếng.</p>'+
 '<input type="url" placeholder="https://github.com/ten/repo/blob/main/nen.mp4" autocomplete="off">'+
 '<button type="button" class="btn good">Dùng link này</button><button type="button" class="btn alt">Bỏ nền riêng</button><p role="status"></p>';
var input=ui.querySelector('input'),btns=ui.querySelectorAll('button'),msg=ui.querySelector('p[role]');
function keys(){var s=box.querySelector('select'),v=s?s.value:'all';return v==='all'?GAMES:[v]}
btns[0].onclick=function(){
 var u=fix(input.value),ks=keys();
 if(!u){msg.textContent='✖ Hãy dán link https của GitHub.';return}
 msg.textContent='Đang kiểm tra link…';
 var t=kind(u);
 (t?probe(u,t):probe(u,'img').catch(function(){return probe(u,'video')})).then(function(type){
  ks.forEach(function(k){M[k]={u:u,t:type}});save();sync();
  msg.textContent='✔ Đã đặt nền '+(type==='video'?'video':'ảnh')+'.';
 }).catch(function(){msg.textContent='✖ Không tải được. Kiểm tra repo có công khai, đúng tên file và định dạng (JPG, PNG, GIF, WebP, MP4, WebM).'});
};
btns[1].onclick=function(){keys().forEach(function(k){delete M[k]});save();sync();msg.textContent='✔ Đã bỏ nền riêng.'};
/* chọn một nền trong thư viện thì bỏ nền riêng của mục đó */
box.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('.bgt')){keys().forEach(function(k){delete M[k]});save();sync()}},true);
function mount(){var b=box.querySelector('.bgb');if(b&&!b.contains(ui))b.insertBefore(ui,b.lastElementChild)}
new MutationObserver(mount).observe(box,{childList:true});
mount();
})();
