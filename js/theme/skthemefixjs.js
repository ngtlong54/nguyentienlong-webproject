/* tách từ index.html, dòng 13054 */
/*SKY-PATCH-THEMEFIX-v1*/
(function(){
if(window.__SKTHEMEFIX)return;window.__SKTHEMEFIX=1;
var K='skUiTheme';
var DESC={
 light:'Giao diện sáng (mặc định).',
 dark:'Giao diện tối.',
 auto:'Giao diện AUTO: màu giao diện tự đổi theo từng game (giao diện mặc định trước đây).'
};
function get(){var v='';try{v=localStorage.getItem(K)||''}catch(e){}return /^(light|dark|auto)$/.test(v)?v:'light'}
function paint(){
 var v=get(),g=document.getElementById('uiThemeGrid'),d=document.getElementById('uiThemeDesc');
 if(g)[].forEach.call(g.querySelectorAll('button[data-ui]'),function(b){b.classList.toggle('sel',b.getAttribute('data-ui')===v)});
 if(d)d.textContent=DESC[v];
}
var grid=document.getElementById('uiThemeGrid');
if(grid)grid.addEventListener('click',function(e){
 var b=e.target.closest&&e.target.closest('button[data-ui]');if(!b)return;
 var v=b.getAttribute('data-ui');
 try{localStorage.setItem(K,v)}catch(x){}
 if(window.__skUiApply)window.__skUiApply(v);else document.documentElement.setAttribute('data-ui',v);
 paint();
});
paint();
setInterval(paint,1500);

/* cửa sổ Quản trị: thêm nút ✕ đóng, ẩn tiêu đề + nút "Quay lại" bị lặp */
function admClose(){
 var adm=document.getElementById('admin'),bar=adm&&adm.querySelector(':scope>.fwBar');
 if(!bar)return false;
 if(!bar.querySelector('.fwX')){
  var b=document.createElement('button');
  b.type='button';b.className='fwX';b.textContent='\u2715';b.title='Đóng';b.setAttribute('aria-label','Đóng');
  b.addEventListener('pointerdown',function(e){e.stopPropagation()});
  b.addEventListener('click',function(e){
   e.stopPropagation();e.preventDefault();
   var k=adm.querySelector(':scope>button[data-b="back"]');if(k)k.click();
  });
  bar.appendChild(b);
 }
 adm.classList.add('fw-closeok');
 return true;
}
var n=0,iv=setInterval(function(){if(admClose()||++n>60)clearInterval(iv)},250);
})();
