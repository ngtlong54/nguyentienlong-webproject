/* tách từ index.html, dòng 12565 */
/* modOffV1 */
(function(){
var DB='https://sky-nohope-default-rtdb.asia-southeast1.firebasedatabase.app',busy=0;
setInterval(function(){
  if(busy||document.hidden||!(window.__isMod&&window.__isMod()))return;
  busy=1;
  fetch(DB+'/config/modOff.json?_='+Date.now(),{cache:'no-store'}).then(function(r){return r.json()}).then(function(v){
    if(v===true){
      window.__admOut();
      var ad=document.getElementById('admin'),w=document.getElementById('wrenchBtn');
      alert('Tài khoản mod đã bị admin vô hiệu hóa.');
      if(ad&&ad.classList.contains('on')&&w)w.click();
    }
  }).catch(function(){}).then(function(){busy=0});
},5000);
})();
