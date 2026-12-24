/* tách từ index.html, dòng 4052 */
(function(){
if(window.__CARO_READY)return;window.__CARO_READY=1;
var $=function(id){return document.getElementById(id)};
function empty(n){return new Array(n*n+1).join('.')}
function loc(R,p){for(var k in p)R[k]=p[k]}
$('ogBack').textContent='Rời phòng';
window.__olHook=function(R,role){
var nw=$('ogNew'),st=$('ogSt'),host=role==='X',lab,dis,txt=null;
if(R.status==='wait'){lab='Bắt đầu';dis=true}
else if(R.status==='play'){lab='Đang chơi';dis=true}
else if(R.left){
if(host&&R.left==='O'){lab='Mở lại phòng';dis=false}else{lab='Bắt đầu';dis=true}
}else{
var done=R.status==='done',base=done?st.textContent:'Đã đủ người';
if(host){
lab='Bắt đầu';dis=!R.gr;
txt=base+' — '+(R.gr?'đối thủ đã sẵn sàng, bấm Bắt đầu':'đợi đối thủ sẵn sàng…');
}else{
lab=R.gr?'Hủy sẵn sàng':'Sẵn sàng';dis=false;
txt=base+' — '+(R.gr?'bạn đã sẵn sàng, chờ chủ phòng bắt đầu':(done?'bấm Sẵn sàng để chơi tiếp':'bấm Sẵn sàng để bắt đầu'));
}
}
nw.textContent=lab;nw.disabled=dis;
if(txt!==null)st.textContent=txt;
};
$('ogNew').onclick=function(){
var O=window.__OL;if(!O)return;
var R=O.R;if(!R||O.wb())return;
var role=O.role,n=R.n,p;
if(R.left&&role==='X'&&R.left==='O'){
p={guest:null,left:'',status:'wait',gr:false,board:empty(n),winner:'',last:-1,start:'X',turn:'X',sc:{X:0,O:0,D:0},hbO:0};
}else if(R.left||R.status==='wait'||R.status==='play'){
return;
}else if(role==='X'){
if(!R.gr)return;
var ns=R.status==='done'?(R.start==='X'?'O':'X'):(R.start||'X');
p={board:empty(n),status:'play',winner:'',last:-1,start:ns,turn:ns,rid:(R.rid||1)+1,gr:false,td:(R.tl===0?0:Date.now()+(R.tl||30)*1000),dr:'',dn:null,how:''};
}else{
p={gr:!R.gr};
}
loc(R,p);O.render();O.write(p);
};
window.__olLeave=async function(ok){
var O=window.__OL;if(!O)return;
var R=O.R,role=O.role,id=O.rid,api=O.api,RP=O.RP;
if(ok!==true&&R&&R.status==='play'&&!R.left)return window.__askLeave(function(){window.__olLeave(true)});
var snap=R;O.hide();
if(!snap)return;
try{
if(snap.status==='wait'||snap.left){
await api('DELETE',RP+'/'+id);
}else if(snap.status==='play'){
await api('PATCH',RP+'/'+id,{left:role,status:'done',winner:role==='X'?'O':'X'});
}else if(role==='O'){
await api('PATCH',RP+'/'+id,{guest:null,status:'wait',gr:false,board:empty(snap.n),winner:'',last:-1,start:'X',turn:'X',sc:{X:0,O:0,D:0},hbO:0,left:''});
}else{
await api('DELETE',RP+'/'+id);
}
}catch(e){}
};
$('ogBack').onclick=function(){window.__olLeave()};
})();
