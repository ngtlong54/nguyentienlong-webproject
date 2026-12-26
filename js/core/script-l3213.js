/* tách từ index.html, dòng 3213 */
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol)){
navigator.serviceWorker.register('sw.js').catch(function(){});
}
