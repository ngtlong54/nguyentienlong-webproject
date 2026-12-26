/* tách từ index.html, dòng 9601 */
(function(){
var ALL=['jump','sky','deep','caro','chess','xq','uno'],LIST={home:ALL,skill:ALL.slice(0,3),think:ALL.slice(3)};
var view='',i=0,since=0;
/*SF-PIN*/
function skPin(v){
 var P={},M={},L=LIST[v],n,k,id;
 try{P=JSON.parse(localStorage.getItem('gbgPick')||'{}')||{}}catch(e){}
 try{M=JSON.parse(localStorage.getItem('skMyBg')||'{}')||{}}catch(e){}
 for(n=0;n<L.length;n++){
  k=L[n];id=P[k];
  if(id){
   var sk=id==='hell'?'jump':(ALL.indexOf(id)>=0?id:k);
   return {k:k,sk:sk};
  }
  if(M[k]&&M[k].u)return {k:k,sk:k};
 }
 return null;
}
function tick(){
 var m=document.getElementById('menu'),h=document.querySelector('#hub h1');
 if(!m||!h||!m.classList.contains('on')){window.__menuKey='';window.__menuSk='';view='';return}
 var t=h.textContent,v=/tư duy/.test(t)?'think':/kĩ năng/.test(t)?'skill':'home',now=Date.now();
 if(v!==view){view=v;i=0;since=now}
 else if(document.hidden)since=now;
 else if(now-since>=5000){i++;since=now}
 var pn=skPin(v),k=pn?pn.k:LIST[v][i%LIST[v].length],sk=pn?pn.sk:k;
 if(window.__menuKey!==k||(window.__menuSk||'')!==(pn?sk:'')){window.__menuKey=k;window.__menuSk=pn?sk:'';document.documentElement.setAttribute('data-sk',sk)}
}
document.addEventListener('click',function(){setTimeout(tick,0)},true);
tick();setInterval(tick,250);
})();
