/* CAPS2 mô phỏng: độ chính xác cả ván cho cờ vua / cờ tướng.
   Chess.com không công bố công thức CAPS2; cách gộp ở đây theo kiểu Lichess. */
(function(g){
function wp(cp){cp=Math.max(-1500,Math.min(1500,cp));return 100/(1+Math.exp(-0.00368208*cp))}
function std(a){var m=a.reduce(function(s,x){return s+x},0)/a.length;return Math.sqrt(a.reduce(function(s,x){return s+(x-m)*(x-m)},0)/a.length)}
/* log: [{color:'w'|'b', acc:0..100, cpW:điểm sau nước đi, nhìn từ bên đi trước}] */
g.__CAPS2=function(log,col){
if(!log.length)return null;
var win=[wp(15)].concat(log.map(function(x){return wp(+x.cpW||0)}));
var size=Math.max(2,Math.min(8,Math.floor(log.length/10)));
var sw=0,swa=0,inv=0,n=0;
log.forEach(function(x,i){
if(x.color!==col)return;
/* thế trận càng biến động thì nước đi càng nặng điểm */
var from=Math.max(0,Math.min(i+2-size,win.length-size));
var w=Math.max(0.5,Math.min(12,std(win.slice(from,from+size))));
sw+=w;swa+=w*x.acc;inv+=1/Math.max(1,x.acc);n++});
if(!n)return null;
/* trung bình của: trung bình có trọng số và trung bình điều hòa */
return (swa/sw+n/inv)/2;
};
})(typeof window!=='undefined'?window:globalThis);
