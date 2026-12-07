/* tách từ index.html, dòng 4 */
/*SKYHOP-UNIQUE-UID-v1*/
(function(){
try{
  var K='skyhop_uid', CL='skyhop_uid_claim', OWN='skyhop_uid_tab', TAB='skyhop_tab_id';
  var P=Storage.prototype, G=P.getItem, S=P.setItem, R=P.removeItem;
  var tab=sessionStorage.getItem(TAB);
  if(!tab){tab='t'+Date.now().toString(36)+Math.random().toString(36).slice(2,8);sessionStorage.setItem(TAB,tab)}
  var own=sessionStorage.getItem(OWN)||'';
  function readClaim(){try{return JSON.parse(G.call(localStorage,CL)||'null')}catch(e){return null}}
  function beat(){try{S.call(localStorage,CL,JSON.stringify({tab:tab,t:Date.now()}))}catch(e){}}
  if(!own){
    var c=readClaim(), now=Date.now();
    if(c&&c.tab!==tab&&now-c.t<4000){
      /* tab khác đang dùng ID chung -> tab này lấy ID riêng */
      own='p'+now.toString(36)+Math.random().toString(36).slice(2,8);
      sessionStorage.setItem(OWN,own);
    }else{
      beat();setInterval(beat,1500);
    }
  }
  if(own){
    P.getItem=function(k){
      if(this===window.localStorage&&k===K)return own;
      return G.apply(this,arguments);
    };
    P.setItem=function(k,v){
      if(this===window.localStorage&&k===K){own=String(v);try{sessionStorage.setItem(OWN,own)}catch(e){}return}
      return S.apply(this,arguments);
    };
    P.removeItem=function(k){
      if(this===window.localStorage&&k===K){own='';try{sessionStorage.removeItem(OWN)}catch(e){}return}
      return R.apply(this,arguments);
    };
  }
}catch(e){}
})();
