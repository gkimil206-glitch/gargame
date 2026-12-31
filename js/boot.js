/* FireGame boot screen */
(function(){
 var $=function(i){return document.getElementById(i)},tips=['Preparing weapons...','Building map...','Memanggil pasukan...','Tip: the Lean buttons keep you safer','Almost ready...'],t0=0,p=0;
 setTimeout(function(){$('bdev').hidden=true;$('bgame').hidden=false;t0=Date.now();
  var iv=setInterval(function(){
   var ready=window.__gameReady,time=(Date.now()-t0)/3000;p=Math.max(p,Math.min(ready?100:90,time*100));
   $('bbar').firstElementChild.style.width=p+'%';$('btext').textContent=p>=100?'Ready for battle':tips[Math.min(4,p/20|0)]+' '+Math.floor(p)+'%';
   if(!ready&&time>6){clearInterval(iv);$('btext').textContent='Failed to load. Try reopening in an up-to-date browser.'}
   if(p>=100){clearInterval(iv);$('benter').hidden=false}},60);
 },2000);
 $('benter').onclick=function(){$('boot').style.opacity=0;setTimeout(function(){$('boot').hidden=true},400)};
})();
