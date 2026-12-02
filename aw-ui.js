/* After World V9.3: tab strip helper. Scrolls the active tab into view and shows edge fades when a strip can scroll. */
(function(){
function upd(s){var m=s.scrollWidth-s.clientWidth;s.classList.toggle('fl',s.scrollLeft>6);s.classList.toggle('fr',m>6&&s.scrollLeft<m-6)}
function act(s){var a=s.querySelector('.on');if(a){var l=a.offsetLeft-(s.clientWidth-a.offsetWidth)/2;s.scrollTo({left:Math.max(0,l)})}upd(s)}
function init(){Array.prototype.forEach.call(document.querySelectorAll('.seg'),function(s){
 if(s.__aw)return;s.__aw=1;s.addEventListener('scroll',function(){upd(s)},{passive:true});
 new MutationObserver(function(){act(s)}).observe(s,{subtree:true,childList:true,attributes:true,attributeFilter:['class']});
 act(s);window.addEventListener('resize',function(){upd(s)})})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
setTimeout(init,300);
})();
