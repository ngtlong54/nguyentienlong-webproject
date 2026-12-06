/* tách từ index.html, dòng 13100 */
/*SKY-PATCH-FX-v1*/
(function(){
if(window.__SKFXJS)return;window.__SKFXJS=1;
var DESC={
 low:'Thấp: tắt hiệu ứng động, làm mờ, ánh sáng; hình vẽ nhẹ hơn, ~30 FPS. Dành cho máy yếu.',
 mid:'Chuẩn: cân bằng (mặc định).',
 high:'Cao: hình nét hơn, 60 FPS, nút mượt hơn. Dành cho máy mạnh (có thể nóng máy / hao pin).'
};
function get(){var v='';try{v=localStorage.getItem('skFx')||''}catch(e){}return /^(low|mid|high)$/.test(v)?v:'mid'}
function paint(){
 var v=get(),g=document.getElementById('fxGrid'),d=document.getElementById('fxDesc');
 if(g)[].forEach.call(g.querySelectorAll('button[data-fx]'),function(b){b.classList.toggle('sel',b.getAttribute('data-fx')===v)});
 if(d)d.textContent=DESC[v];
}
var grid=document.getElementById('fxGrid');
if(grid)grid.addEventListener('click',function(e){
 var b=e.target.closest&&e.target.closest('button[data-fx]');if(!b)return;
 var v=b.getAttribute('data-fx');
 try{localStorage.setItem('skFx',v)}catch(x){}
 if(window.__skFxApply)window.__skFxApply(v);
 paint();
 try{window.dispatchEvent(new Event('resize'))}catch(x){}
});
paint();setInterval(paint,1500);
})();
