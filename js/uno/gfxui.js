/* tách từ index.html, dòng 13127 */
/*PATCH:gfx-uno v1 - giao diện đồ họa nâng cao*/
(function(){
var G=window.__GFX;if(!G||!G.__v)return;
var DEF={fps:0,res:'auto',autoq:true,anim:true,shadow:true,bg:'anim',vig:true,shine:true,trail:true,dust:16,boom:8,showfps:false};
function save(){try{var o={};for(var k in DEF)o[k]=G[k];localStorage.setItem('skGfx',JSON.stringify(o))}catch(e){}}
/* nền tĩnh: bỏ animation trong SVG nền */
var ao=window.__gbgAnimUrl,sc={};
if(typeof ao==='function'){
 window.__gbgAnimUrl=function(k){
  var u=ao(k);if(G.bg!=='static'||!u)return u;
  var c=sc[k];if(c&&c.s===u)return c.o;
  var pre='data:image/svg+xml;charset=utf-8,';if(u.indexOf(pre)!==0)return u;
  var s;try{s=decodeURIComponent(u.slice(pre.length))}catch(e){return u}
  s=s.replace('</style>','.a{animation:none!important}</style>');
  var out=pre+encodeURIComponent(s);sc[k]={s:u,o:out};return out}}
window.__gfxBg=function(){try{if(window.__gbgLive)window.__gbgLive.refresh()}catch(e){}};
var host=document.getElementById('fxDesc');if(!host)return;
var det=document.createElement('details');det.id='gfxAdv';
det.innerHTML='<summary>Đồ họa nâng cao (FPS, độ phân giải, hiệu ứng…)</summary><div id="gfxBody"></div>';
host.insertAdjacentElement('afterend',det);
var body=det.querySelector('#gfxBody');
var ROWS=[
['fps','Giới hạn FPS','num',[[0,'Không giới hạn'],[24,'24'],[30,'30'],[45,'45'],[60,'60'],[90,'90'],[120,'120']]],
['res','Độ phân giải canvas','str',[['auto','Tự động (theo mức hiệu ứng)'],['0.5','50%'],['0.75','75%'],['1','100%'],['1.5','150%'],['2','200%'],['3','300% (rất nặng)']]],
['autoq','Tự giảm chất lượng khi giật (chỉ khi độ phân giải = tự động)','bool'],
['bg','Nền game','str',[['anim','Động'],['static','Tĩnh'],['off','Tắt (màu trơn)']]],
['anim','Animation giao diện (menu, nút, bảng)','bool'],
['shadow','Đổ bóng / glow giao diện','bool'],
['vig','Viền tối (vignette) trong game','bool'],
['shine','Ánh sáng trên bậc','bool'],
['trail','Vệt & quầng sáng nhân vật','bool'],
['dust','Hạt bụi lơ lửng','num',[[0,'Tắt'],[8,'Ít'],[16,'Chuẩn'],[32,'Nhiều'],[64,'Rất nhiều']]],
['boom','Hạt nổ / va chạm','num',[[0,'Tắt'],[4,'Ít'],[8,'Chuẩn'],[16,'Nhiều'],[32,'Rất nhiều']]],
['showfps','Hiện bộ đếm FPS','bool']];
var PRESETS=[
{n:'Tiết kiệm pin',fx:'low',v:{fps:30,res:'0.75',anim:false,shadow:false,bg:'static',vig:false,shine:false,trail:false,dust:0,boom:4}},
{n:'Cân bằng',fx:'mid',v:{}},
{n:'Chất lượng cao',fx:'high',v:{dust:32,boom:16,res:'2'}},
{n:'Tối đa',fx:'high',v:{dust:64,boom:32,res:'3',autoq:false}}];
function commit(){save();window.__gfxApply()}
function setFx(v){try{localStorage.setItem('skFx',v)}catch(e){}}
function applyPreset(p){Object.assign(G,DEF,p.v);setFx(p.fx);commit();build()}
function cur(k,t){var v=G[k];return t==='bool'?(v?'1':'0'):String(v)}
function mk(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function build(){
 body.textContent='';
 var pw=mk('div','gfxp');
 PRESETS.forEach(function(p){var b=mk('button','dbtn',p.n);b.type='button';b.onclick=function(){applyPreset(p)};pw.appendChild(b)});
 body.appendChild(pw);
 ROWS.forEach(function(r){
  var row=mk('label','gfxr'),sp=mk('span','',r[1]),s=mk('select');
  (r[2]==='bool'?[['1','Bật'],['0','Tắt']]:r[3]).forEach(function(o){var op=mk('option','',o[1]);op.value=String(o[0]);s.appendChild(op)});
  s.value=cur(r[0],r[2]);
  s.onchange=function(){G[r[0]]=r[2]==='bool'?s.value==='1':(r[2]==='num'?+s.value:s.value);commit()};
  row.appendChild(sp);row.appendChild(s);body.appendChild(row)});
 var rb=mk('button','dbtn','↺ Khôi phục mặc định');rb.type='button';rb.style.width='100%';
 rb.onclick=function(){Object.assign(G,DEF);setFx('mid');commit();build()};
 body.appendChild(rb);
 body.appendChild(mk('p','gfxh','Mức "Hiệu ứng" bên trên là cấu hình nền; các mục ở đây ghi đè lên nó. Máy yếu: chọn "Tiết kiệm pin". FPS cao hơn tần số quét màn hình sẽ không có tác dụng.'))}
build();
window.__gfxBuild=build;document.getElementById('settings').addEventListener('transitionend',function(){});
/* mở phần cài đặt thì dựng lại để khớp giá trị hiện tại */
document.getElementById('ui').addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-a="settings"]');if(b)setTimeout(build,0)});
})();
