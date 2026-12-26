/* MODAUTO-v1: vai trò + mức tự đánh dùng chung (Admin 1-8, Mod 1-3.5) */
(function(){
'use strict';
if(window.__MODAUTO)return;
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
var KEY='skynohope_adm_auto';
function role(){try{
 if(window.__isAdm&&window.__isAdm())return 'admin';
 if(window.__isMod&&window.__isMod()&&(!window.__modCan||window.__modCan('bot')))return 'mod';
}catch(e){}return ''}
function maxLv(r){return r==='admin'?8:(r==='mod'?3.5:0)}
function raw(){try{return JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){return {}}}
function clamp(v,r){
 v=parseFloat(v);if(!(v>=1))v=r==='mod'?3.5:8;
 var m=maxLv(r)||8;if(v>m)v=m;
 return r==='mod'?Math.round(v*2)/2:Math.round(v);
}
function levels(r){
 var out=[],m=maxLv(r),st=r==='mod'?.5:1;
 for(var v=1;v<=m+1e-9;v+=st){
  out.push({v:v,n:(v%1===0)?AL[v-1].n:('Mức '+v)});
 }
 return out;
}
function get(){
 var r=role(),o=raw();
 return {eng:(r==='admin'&&o.eng==='max')?'max':'lite',lv:clamp(o.lv,r),role:r};
}
function set(c){
 var o=raw();
 if(c&&(c.eng==='max'||c.eng==='lite'))o.eng=c.eng;
 if(c&&c.lv!=null)o.lv=parseFloat(c.lv)||8;
 try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}
}
function lerp(a,b,f){return a+(b-a)*f}
function params(lv){
 lv=Math.max(1,Math.min(8,parseFloat(lv)||1));
 var lo=Math.floor(lv),hi=Math.min(8,lo+1),f=lv-lo,A=AL[lo-1],B=AL[hi-1];
 return {n:f?('Mức '+lv):A.n,skill:Math.round(lerp(A.skill,B.skill,f)),d:Math.round(lerp(A.d,B.d,f)),
  mt:Math.round(lerp(A.mt,B.mt,f)),mx:[Math.round(lerp(A.mx[0],B.mx[0],f)),Math.round(lerp(A.mx[1],B.mx[1],f))]};
}
/* xác suất đi nước ngẫu nhiên cho game đơn giản (caro, uno): mức 1 ≈ 90%, 3.5 ≈ 58%, 7+ = 0% */
function rnd(lv){return Math.max(0,Math.min(.9,.9-(parseFloat(lv)-1)*.13))}

/* nút bật/tắt + chọn mức, tự hiện/ẩn theo vai trò */
function mount(o){
 var box=document.createElement('div');box.id=o.id;
 box.style.cssText='display:none;gap:8px;flex-wrap:wrap;align-items:center;justify-content:center;margin:8px auto;padding:8px;border-radius:12px;border:1px solid rgba(128,128,128,.3);font-weight:700;font-size:13px';
 var b=document.createElement('button');b.type='button';
 var sel=document.createElement('select');sel.setAttribute('aria-label','Mức tự đánh');
 sel.style.cssText='padding:8px;border-radius:10px;border:1px solid var(--line);background:var(--soft);color:var(--ink);font-weight:800;font-size:13px';
 box.appendChild(b);box.appendChild(sel);
 ['keydown','keyup','keypress'].forEach(function(ev){box.addEventListener(ev,function(e){if(e.key!=='Escape')e.stopPropagation()})});
 var cur='';
 function fill(r){if(cur===r&&sel.options.length)return;cur=r;sel.innerHTML='';
  levels(r).forEach(function(L){var op=document.createElement('option');op.value=L.v;op.textContent=L.n;sel.appendChild(op)})}
 function sync(){
  var r=role(),host=null;try{host=o.host()}catch(e){}
  var ok=!!(r&&host&&o.show());
  if(!ok){if(box.style.display!=='none')box.style.display='none';
   if(!r&&o.isOn()){try{o.toggle(false)}catch(e){}}return}
  if(box.parentNode!==host)host.appendChild(box);
  box.style.display='flex';fill(r);
  var c=get(),on=!!o.isOn();
  if(sel.value!==String(c.lv))sel.value=c.lv;
  b.textContent='Bot tự đánh: '+(on?'Bật':'Tắt')+(r==='admin'?' (Admin)':' (Mod)');
  b.classList.toggle('on',on);b.setAttribute('aria-pressed',on?'true':'false');
 }
 b.addEventListener('click',function(e){e.stopPropagation();if(!role())return;o.toggle(!o.isOn());sync()});
 sel.addEventListener('change',function(e){e.stopPropagation();if(!role())return;set({lv:sel.value});sync()});
 setInterval(sync,700);
 return box;
}
window.__MODAUTO={role:role,maxLv:maxLv,levels:levels,get:get,set:set,params:params,rnd:rnd,mount:mount,AL:AL};
})();
