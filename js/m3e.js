(function(){
var R=document.documentElement,D=document;
function get(k,d){try{return localStorage.getItem(k)||d}catch(e){return d}}
function put(k,v){try{localStorage.setItem(k,v)}catch(e){}}
var HUES=[['Xanh dương',210],['Tím',265],['Hồng',330],['Cam',25],['Xanh lá',140],['Ngọc',180]];
var hue=+get('m3hue',210),mode=get('m3mode',matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');
function el(tag,id,text,fn){var e=D.createElement(tag);if(id)e.id=id;if(text)e.textContent=text;if(fn){e.type='button';e.onclick=function(ev){ev.stopPropagation();fn()}}return e}
var pick=el('div','m3pick'),box=el('div','m3box'),open=function(v){pick.hidden=!v};
pick.hidden=true;box.setAttribute('role','dialog');box.setAttribute('aria-label','Màu giao diện');pick.append(box);
box.append(el('b','','Màu giao diện'));
var sw=HUES.map(function(h){var b=el('button','','',function(){hue=h[1];apply()});b.style.setProperty('--c',h[1]);b.title=h[0];b.setAttribute('aria-label',h[0]);box.append(b);return b});
box.append(el('button','m3ok','Xong',function(){open(false)}));
/* sáng/tối đi theo mục "Giao diện" trong Cài đặt, không còn công tắc thứ hai */
var mq=matchMedia('(prefers-color-scheme: light)');
function theme(){var u=R.getAttribute('data-ui')||'light';return u==='auto'?(mq.matches?'light':'dark'):u}
function apply(){
 mode=theme();R.style.setProperty('--h',hue);R.setAttribute('data-m3',mode);put('m3hue',hue);
 sw.forEach(function(b,i){b.setAttribute('aria-pressed',HUES[i][1]===hue)});
 var m=D.querySelector('meta[name="theme-color"]');if(m)m.content=mode==='dark'?'hsl('+hue+',25%,8%)':'hsl('+hue+',80%,98%)';
}
new MutationObserver(apply).observe(R,{attributes:true,attributeFilter:['data-ui']});
if(mq.addEventListener)mq.addEventListener('change',apply);
pick.addEventListener('click',function(e){e.stopPropagation();if(e.target===pick)open(false)});
window.__m3pick=function(){open(true)};
D.body.append(pick);apply();
D.addEventListener('keydown',function(e){if(e.key==='Escape')open(false)});
})();
