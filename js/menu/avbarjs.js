/* tách từ index.html, dòng 7108 */
(function(){
if(window.__AVBAR)return;window.__AVBAR=1;
var $=function(id){return document.getElementById(id)};
var DB='https://sky-nohope-default-rtdb.asia-southeast1.firebasedatabase.app';
var cv=$('cvCv');if(!cv||!$('cvUI'))return;
var LAST=null,pubK='';
function uid(){var u='';try{u=localStorage.getItem('skyhop_uid')||''}catch(e){}if(!u){u='p'+Date.now().toString(36)+Math.random().toString(36).slice(2,8);try{localStorage.setItem('skyhop_uid',u)}catch(e){}}return u}
function uname(){try{return localStorage.getItem('skyhop_name')||''}catch(e){return ''}}
function isAdm(){try{return !!(window.__isAdm&&window.__isAdm())}catch(e){return false}}
function lev(){try{return JSON.parse(localStorage.getItem('skynohope_levi')||'{}')||{}}catch(e){return {}}}
function custom(){try{return localStorage.getItem('skynohope_pav')||''}catch(e){return ''}}
function okImg(u){return typeof u==='string'&&/^(data:image\/|https:\/\/)/.test(u)&&u.length<=130000}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function letter(name,seed){
var h=0,s=String(seed||name||'?'),i;for(i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;
var ch=(String(name||'?').trim().charAt(0)||'?').toUpperCase();
return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="hsl('+(Math.abs(h)%360)+',45%,42%)"/><text x="32" y="44" text-anchor="middle" font-size="34" font-weight="700" fill="#fff" font-family="Arial,sans-serif">'+esc(ch)+'</text></svg>');
}
var BOT='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#37506b"/><rect x="14" y="20" width="36" height="28" rx="6" fill="#cfd8e3"/><rect x="29" y="10" width="6" height="10" fill="#cfd8e3"/><circle cx="32" cy="9" r="4" fill="#f59e0b"/><circle cx="24" cy="33" r="5" fill="#222"/><circle cx="40" cy="33" r="5" fill="#222"/><circle cx="24" cy="33" r="2" fill="#6cf"/><circle cx="40" cy="33" r="2" fill="#6cf"/><rect x="24" y="42" width="16" height="3" rx="1.5" fill="#222"/></svg>');
function myAv(){return isAdm()?(okImg(lev().img)?lev().img:''):(okImg(custom())?custom():'')}
var AVC={};
function peer(u){
if(!u)return '';
var c=AVC[u];if(!c)c=AVC[u]={img:'',t:0,busy:0};
if(!c.busy&&Date.now()-c.t>20000){
c.busy=1;c.t=Date.now();
fetch(DB+'/chess_levi_av/'+encodeURIComponent(u)+'.json',{cache:'no-store'}).then(function(r){return r.json()})
.then(function(v){c.img=(v&&okImg(v.img))?v.img:''}).catch(function(){})
.then(function(){c.busy=0;if(LAST)draw(LAST)});
}
return c.img;
}
function publish(st){
if(st.M!=='on'||!st.R)return;
var adm=isAdm(),img=myAv();if(!img||img.length>130000||!/^(data:image\/|https:\/\/)/.test(img))return;
var L=lev(),k=st.R.id+'|'+adm+'|'+img.length+'|'+img.slice(-24);
if(k===pubK)return;pubK=k;
fetch(DB+'/chess_levi_av/'+encodeURIComponent(uid())+'.json',{method:'PUT',cache:'no-store',
body:JSON.stringify({img:img,ey:adm?(L.ey||40):40,es:adm?(L.es||24):24,v:adm?(L.v||Date.now()):Date.now()})}).catch(function(){pubK=''});
}
function mkBar(id){
var d=document.createElement('div');d.id=id;d.className='pbar';d.style.display='none';
d.innerHTML='<img alt=""><div class="pm"><span class="pn"></span><span class="pt"></span></div><span class="pc"></span><button type="button" class="px" title="Xóa ảnh">✕</button>';
return d;
}
var top=mkBar('cvBarT'),bot=mkBar('cvBarB');
cv.parentNode.insertBefore(top,cv);cv.parentNode.insertBefore(bot,cv.nextSibling);
var fi=document.createElement('input');fi.type='file';fi.accept='image/*';fi.style.display='none';document.body.appendChild(fi);
function setBar(el,o){
if(!o){el.style.display='none';return}
el.style.display='flex';
el.className='pbar'+(o.me?' me':'')+(o.adm?' adm':'');
var im=el.querySelector('img');if(im.getAttribute('src')!==o.img)im.src=o.img;
el.querySelector('.pn').textContent=o.name;el.setAttribute('data-seat',o.seat||'');el.setAttribute('data-u',o.u||'');
el.querySelector('.pt').textContent=o.tag||'';
var pc=el.querySelector('.pc');pc.className='pc'+(o.col?' '+o.col:'');pc.style.display=o.col?'':'none';
pc.style.background=(o.col==='w'&&(window.__cvDim||{}).xq)?'#c0392b':'';
el.querySelector('.px').style.display=(o.me&&!o.adm&&custom())?'':'none';
}
function draw(st){
LAST=st;
var M=st.M,R=st.R,G=st.G,u=uid(),nm=uname(),adm=isAdm();
if(!M||(M!=='off'&&!R)){setBar(top,null);setBar(bot,null);return}
var me=function(col){return {me:1,adm:adm,name:(nm||'Bạn')+' (bạn)',img:myAv()||letter(nm||'Bạn',u),col:col,tag:adm?'':'Bấm ảnh để đổi avatar'}};
if(M==='off'){
if(G.opp==='ai'){
var oc=G.side==='w'?'b':'w';
setBar(top,{name:'Bot',img:BOT,col:oc,tag:(window.__dfLbl?window.__dfLbl(G.diff):(G.diff==='hard'?'Khó':'Dễ'))});
setBar(bot,me(G.side));
}else{
setBar(top,{name:'Người chơi Đen',img:letter('Đ','den'),col:'b',tag:''});
setBar(bot,{name:'Người chơi '+((window.__cvDim||{}).xq?'Đỏ':'Trắng'),img:letter((window.__cvDim||{}).xq?'Đ':'T','trang'),col:'w',tag:''});
}
return;
}
var seatBot=M==='on'?st.role:(R.wh||'X'),seatTop=seatBot==='X'?'O':'X',started=R.status==='play'||R.status==='done';
function info(seat){
var p=seat==='X'?R.host:R.guest,uu=p&&p.u,name=p&&p.n?p.n:(seat==='O'?'Chờ đối thủ…':'?');
var col=started?(seat===R.wh?'w':'b'):'';
if(M==='on'&&seat===st.role){var o=me(col);o.seat=seat;o.u=u;return o}
return {name:name,img:(uu&&peer(uu))||letter(name,uu||name),col:col,tag:seat==='X'?'Chủ phòng':'Khách',seat:seat,u:uu};
}
setBar(top,info(seatTop));setBar(bot,info(seatBot));
publish(st);
}
window.__cvBars=draw;
bot.addEventListener('click',function(e){
if(!LAST||LAST.M==='spec'||!bot.classList.contains('me'))return;
if(e.target.closest('.px')){
try{localStorage.removeItem('skynohope_pav')}catch(x){}
if(LAST.M==='on')fetch(DB+'/chess_levi_av/'+encodeURIComponent(uid())+'.json',{method:'DELETE',cache:'no-store'}).catch(function(){});
pubK='';draw(LAST);return;
}
if(!e.target.closest('img'))return;
if(isAdm()){alert('Đang đăng nhập admin: avatar là ảnh LEVI MODE.\nĐổi ảnh ở Admin mode → LEVI MODE → Tải ảnh lên.');return}
fi.click();
});
fi.onchange=function(){
var f=fi.files&&fi.files[0];fi.value='';if(!f)return;
var fr=new FileReader();
fr.onload=function(){var im=new Image();
im.onload=function(){
var s=96,c=document.createElement('canvas');c.width=c.height=s;
var x=c.getContext('2d'),m=Math.min(im.width,im.height);
x.drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,s,s);
var d='';try{d=c.toDataURL('image/jpeg',.85)}catch(er){return}
try{localStorage.setItem('skynohope_pav',d)}catch(er){}
pubK='';if(LAST){publish(LAST);draw(LAST)}
};
im.onerror=function(){alert('Không đọc được ảnh')};im.src=fr.result};
fr.readAsDataURL(f);
};
setInterval(function(){var w=cv.style.width;if(w){top.style.width=w;bot.style.width=w}},300);
})();
