/* tách từ index.html, dòng 9374 */
(function(){
var $=function(id){return document.getElementById(id)};
var st=$('spSt');if(!st)return;
var d=document.createElement('div');d.className='tdtm';d.style.display='none';
d.innerHTML='<label>Thời gian/nước (admin): <select id="spTl"></select></label>';
st.parentNode.insertBefore(d,st.nextSibling);
var sel=$('spTl'),L=[15,20,30,45,60,90,0],busy=0;
L.forEach(function(x){var o=document.createElement('option');o.value=x;o.textContent=x?x+'s':'Không giới hạn';sel.appendChild(o)});
function adm(){return !!(window.__isAdm&&window.__isAdm())}
sel.onchange=function(){
var S=window.__SPEC,O=window.__OL;if(!adm()||!S||!S.on||!S.R||!O)return;
var v=+sel.value,p={tl:v};
if(S.R.status==='play'&&!S.R.left)p.td=v?Date.now()+v*1000:0;
busy=1;O.api('PATCH',O.RP+'/'+S.id,p).then(function(){for(var k in p)S.R[k]=p[k]})
.catch(function(e){alert('Không đổi được thời gian: '+e.message)}).then(function(){busy=0})};
setInterval(function(){
var S=window.__SPEC,on=!!(adm()&&S&&S.on&&S.R);d.style.display=on?'flex':'none';
if(on&&!busy&&document.activeElement!==sel)sel.value=String(S.R.tl==null?30:S.R.tl)},700);
})();
