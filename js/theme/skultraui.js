/* tách từ index.html, dòng 13201 */
/*SKY-PATCH-ULTRA-v1*/
(function(){
var g=document.getElementById('ultraGrid'),d=document.getElementById('ultraDesc'),U=window.__skUltra;
if(!g||!U)return;
var ON='SIÊU MƯỢT đang bật: tắt toàn bộ animation, chuyển cảnh, đổ bóng, làm mờ, glow, nền động, hạt bụi/nổ, vệt sáng; canvas 1×, không giới hạn FPS. Mục "Hiệu ứng" và "Đồ họa nâng cao" bị khoá. Áp dụng cả trong trận (mây, tia nắng, hạt, hiệu ứng bài UNO…).',
    OFF='Tắt: dùng cấu hình "Hiệu ứng" / "Đồ họa nâng cao" như bình thường. Bật để tối giản mọi hiệu ứng, mượt tối đa (máy yếu / màn hình tần số quét cao).';
function paint(){
 var v=U.on()?'1':'0';
 [].forEach.call(g.querySelectorAll('button[data-ultra]'),function(b){b.classList.toggle('sel',b.getAttribute('data-ultra')===v)});
 d.textContent=v==='1'?ON:OFF;
}
g.addEventListener('click',function(e){
 var b=e.target.closest&&e.target.closest('button[data-ultra]');if(!b)return;
 U.set(b.getAttribute('data-ultra')==='1');paint();
});
paint();
})();
