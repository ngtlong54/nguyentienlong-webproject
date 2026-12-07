/* tách từ index.html, dòng 4604 */
(function(){
if(window.__chatFx)return;
var DB='https://sky-nohope-default-rtdb.asia-southeast1.firebasedatabase.app';
var EMO=['👍','👎','😂','😭','😡','😎','🤔','😮','🙏','👏','🔥','❤️','💀','🤝','🏳️','🎉','😴','🥶','🤯','😏','😅','🥱','💪','🤡'];
var QUICK=['GG','Hay!','Nhanh lên','Oops','Cảm ơn','Chơi lại?'];
var IMGRE=/^data:image\/(?:jpeg|png|webp|gif);base64,[A-Za-z0-9+\/=]+$/;
var css=''
+'.pbar,.tdavw{position:relative}'
+'.cfxb{flex:none;padding:0 10px!important;background:var(--soft,#eee)!important;color:var(--ink,#111)!important;font-size:18px!important;line-height:1}'
+'.cfxp{display:none;margin-top:6px;padding:8px;border-radius:12px;background:var(--soft,#eee);text-align:left}'
+'.cfxp.on{display:block}'
+'.cfxp .eg{display:grid;grid-template-columns:repeat(8,1fr);gap:4px}'
+'.cfxp .eg button{border:0;background:transparent;font-size:22px;padding:4px 0;border-radius:8px;cursor:pointer}'
+'.cfxp .eg button:hover{background:rgba(128,128,128,.25)}'
+'.cfxp .qk{display:flex;flex-wrap:wrap;gap:5px;margin-top:6px}'
+'.cfxp .qk button{border:0;border-radius:999px;padding:5px 11px;background:var(--bg,#fff);color:var(--ink,#111);font:inherit;font-weight:800;font-size:12.5px;cursor:pointer}'
+'.cfxe{font-size:26px;line-height:1.2;vertical-align:middle}.cfxe.w{font-size:16px;font-weight:900}'
+'.cfxi{display:block;max-width:140px;max-height:140px;margin-top:3px;border-radius:8px;cursor:zoom-in}'
+'.cfxz{position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.82);display:flex;align-items:center;justify-content:center;cursor:zoom-out}'
+'.cfxz img{max-width:92vw;max-height:92vh;border-radius:10px}'
+'.cfxbub{position:absolute;z-index:60;transform:translateY(-50%);max-width:210px;padding:6px 11px;border-radius:14px;background:#fff;color:#111;font-size:13px;font-weight:700;line-height:1.35;box-shadow:0 3px 12px rgba(0,0,0,.35);pointer-events:none;word-break:break-word;animation:cfxin .16s ease-out,cfxout .3s ease-in 1.7s forwards}'
+'.cfxbub:before{content:"";position:absolute;left:-6px;top:50%;margin-top:-6px;border:6px solid transparent;border-left:0;border-right-color:#fff}'
+'.cfxbub img{display:block;max-width:90px;max-height:90px;border-radius:8px}'
+'.cfxbe{font-size:30px;line-height:1.1}.cfxbe.w{font-size:16px;font-weight:900}'
+'@keyframes cfxin{from{opacity:0;transform:translateY(-50%) scale(.6)}to{opacity:1;transform:translateY(-50%) scale(1)}}'
+'@keyframes cfxout{to{opacity:0}}'
+'.tdav{display:none;justify-content:space-between;align-items:center;gap:10px;margin:6px 0}'
+'.tdavw{display:flex;align-items:center;gap:8px;min-width:0;flex:1}'
+'.tdavw[data-seat=O]{flex-direction:row-reverse;text-align:right}'
+'.tdavi{width:38px;height:38px;border-radius:50%;flex:none;background:#888 center/cover no-repeat;color:#fff;font-weight:900;font-size:17px;display:flex;align-items:center;justify-content:center}'
+'.tdavn{font-weight:800;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

function parse(t){
t=String(t==null?'':t);
if(t.indexOf('[img]')===0){var d=t.slice(5);return IMGRE.test(d)?{k:'i',v:d}:{k:'t',v:'[ảnh lỗi]'}}
if(t.indexOf('[e]')===0)return {k:'e',v:t.slice(3,40)};
return {k:'t',v:t};
}
function zoom(src){
var z=document.createElement('div');z.className='cfxz';
var im=document.createElement('img');im.src=src;z.appendChild(im);
z.onclick=function(){z.remove()};document.body.appendChild(z);
}
function body(t){
var s=document.createElement('span'),x=parse(t);
if(x.k==='i'){
s.appendChild(document.createTextNode(': '));
var im=document.createElement('img');im.className='cfxi';im.src=x.v;
im.onclick=function(){zoom(x.v)};s.appendChild(im);
}else if(x.k==='e'){
s.appendChild(document.createTextNode(': '));
var e=document.createElement('span');e.className='cfxe'+(x.v.length>3?' w':'');e.textContent=x.v;s.appendChild(e);
}else s.textContent=': '+x.v;
return s;
}
function cut(t){if(t.indexOf('[img]')===0)return t.length<=60000?t:'[ảnh lỗi]';return t.slice(0,300)}

function pop(a,m){
var p=a&&a.parentNode;if(!p)return;
var old=p.querySelector(':scope > .cfxbub');
if(old){clearTimeout(old._t);old.remove()}
var b=document.createElement('div');b.className='cfxbub';
var x=parse(m.t);
if(x.k==='i'){var im=document.createElement('img');im.src=x.v;b.appendChild(im)}
else if(x.k==='e'){var s=document.createElement('span');s.className='cfxbe'+(x.v.length>3?' w':'');s.textContent=x.v;b.appendChild(s)}
else b.textContent=x.v.length>60?x.v.slice(0,57)+'…':x.v;
b.style.left=(a.offsetLeft+a.offsetWidth+9)+'px';
b.style.top=(a.offsetTop+a.offsetHeight/2)+'px';
p.appendChild(b);
b._t=setTimeout(function(){b.remove()},2000);
}
function track(key,v,resolve){
var S=window.__cfxSeen||(window.__cfxSeen={}),first=!S[key],s=S[key]||(S[key]={});
Object.keys(v||{}).sort().forEach(function(k){
if(s[k])return;s[k]=1;if(first)return;
var m=v[k];if(!m)return;
var a=null;try{a=resolve(m)}catch(e){}
if(a)pop(a,m);
});
}

function compress(file,cb){
var fr=new FileReader();
fr.onload=function(){
var im=new Image();
im.onload=function(){
var sc=Math.min(1,240/Math.max(im.width,im.height)),w=Math.max(1,Math.round(im.width*sc)),h=Math.max(1,Math.round(im.height*sc));
var c=document.createElement('canvas');c.width=w;c.height=h;
var x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,w,h);x.drawImage(im,0,0,w,h);
var q=.7,d=c.toDataURL('image/jpeg',q);
while(d.length>45000&&q>.3){q-=.1;d=c.toDataURL('image/jpeg',q)}
if(d.length>59900){alert('Ảnh quá lớn, hãy chọn ảnh khác.');return}
cb(d);
};
im.onerror=function(){alert('Không đọc được ảnh')};
im.src=fr.result;
};
fr.readAsDataURL(file);
}

function mount(inputId,sendId,send){
var inp=document.getElementById(inputId),btn=document.getElementById(sendId);
if(!inp||!btn||btn.parentNode.querySelector('.cfxb'))return;
var row=btn.parentNode;
function mk(t,title){var b=document.createElement('button');b.type='button';b.className='cfxb';b.textContent=t;b.title=title;return b}
var be=mk('😊','Icon / emote'),bi=mk('🖼','Gửi ảnh');
row.insertBefore(be,btn);row.insertBefore(bi,btn);
var panel=document.createElement('div');panel.className='cfxp';
var eg=document.createElement('div');eg.className='eg';
EMO.forEach(function(e){var b=document.createElement('button');b.type='button';b.textContent=e;b.onclick=function(){send('[e]'+e);panel.classList.remove('on')};eg.appendChild(b)});
var qk=document.createElement('div');qk.className='qk';
QUICK.forEach(function(q){var b=document.createElement('button');b.type='button';b.textContent=q;b.onclick=function(){send('[e]'+q);panel.classList.remove('on')};qk.appendChild(b)});
panel.appendChild(eg);panel.appendChild(qk);
row.parentNode.insertBefore(panel,row.nextSibling);
be.onclick=function(){panel.classList.toggle('on')};
var fi=document.createElement('input');fi.type='file';fi.accept='image/*';fi.style.display='none';document.body.appendChild(fi);
bi.onclick=function(){fi.click()};
fi.onchange=function(){var f=fi.files&&fi.files[0];fi.value='';if(f)compress(f,function(d){send('[img]'+d)})};
inp.addEventListener('paste',function(e){
var it=e.clipboardData&&e.clipboardData.items;if(!it)return;
for(var i=0;i<it.length;i++)if(it[i].type.indexOf('image/')===0){
var f=it[i].getAsFile();if(f){e.preventDefault();compress(f,function(d){send('[img]'+d)})}break}
});
}

function strip(ctx){
var pl=document.getElementById('ogPl');
if(!pl||document.getElementById('tdAv'))return;
var d=document.createElement('div');d.id='tdAv';d.className='tdav';
d.innerHTML=['X','O'].map(function(s){return '<div class="tdavw" data-seat="'+s+'"><div class="tdavi"></div><span class="tdavn"></span></div>'}).join('');
pl.parentNode.insertBefore(d,pl.nextSibling);
var AV={};
function peer(u){
if(!u)return '';
var c=AV[u]||(AV[u]={img:'',t:0});
if(Date.now()-c.t>30000){
c.t=Date.now();
fetch(DB+'/chess_levi_av/'+encodeURIComponent(u)+'.json',{cache:'no-store'}).then(function(r){return r.json()})
.then(function(v){c.img=(v&&typeof v.img==='string'&&/^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/.test(v.img))?v.img:''}).catch(function(){});
}
return c.img;
}
function mine(){try{var v=localStorage.getItem('skynohope_pav')||'';return /^data:image\//.test(v)?v:''}catch(e){return ''}}
function hue(s){var h=0;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return Math.abs(h)%360}
var last={};
setInterval(function(){
var c=null;try{c=ctx()}catch(e){}
d.style.display=(c&&c.on&&c.R)?'flex':'none';
if(!c||!c.on||!c.R)return;
['X','O'].forEach(function(seat){
var p=seat==='X'?c.R.host:c.R.guest,u=p&&p.u,name=(p&&p.n)||(seat==='O'?'Chờ đối thủ…':'?');
var img=u?(u===c.me?mine():peer(u)):'';
var k=name+'|'+img.length+'|'+img.slice(-16);
if(last[seat]===k)return;last[seat]=k;
var w=d.querySelector('[data-seat="'+seat+'"]'),a=w.querySelector('.tdavi');
w.querySelector('.tdavn').textContent=name+(u&&u===c.me?' (bạn)':'');
if(img){a.style.backgroundImage='url("'+img+'")';a.textContent='';a.style.backgroundColor=''}
else{a.style.backgroundImage='';a.textContent=(name.trim().charAt(0)||'?').toUpperCase();a.style.backgroundColor='hsl('+hue(name)+',45%,42%)'}
});
},700);
}

window.__chatFx={parse:parse,body:body,cut:cut,pop:pop,track:track,mount:mount,strip:strip};
})();
