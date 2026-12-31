
/* English-only helpers (legacy translator kept inert) */
var FG_EN={};
function getLang(){return 'id'}
function setLang(l){try{localStorage.setItem('firegame_lang',l)}catch(e){}applyLang()}
var FG_ORIG=new WeakMap();
function trText(node){
 var v=node.nodeValue,t=v.trim();if(!t)return;
 if(getLang()==='en'){var en=FG_EN[t];if(en){FG_ORIG.set(node,v);node.nodeValue=v.replace(t,en)}}
 else if(FG_ORIG.has(node)){node.nodeValue=FG_ORIG.get(node);FG_ORIG.delete(node)}
}
function trAttr(el){
 ['placeholder','aria-label'].forEach(function(a){
  if(!el.hasAttribute(a))return;var key='__'+a,v=el.getAttribute(a),t=v.trim();
  if(getLang()==='en'){var en=FG_EN[t];if(en){if(!el[key])el[key]=v;el.setAttribute(a,en)}}
  else if(el[key]){el.setAttribute(a,el[key]);el[key]=null}
 });
}
function trTree(root){
 var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null);var n;
 while((n=w.nextNode()))trText(n);
 if(root.querySelectorAll)root.querySelectorAll('[placeholder],[aria-label]').forEach(trAttr);
}
var trBusy=false;
function applyLang(){
 trBusy=true;trTree(document.body);document.documentElement.lang='en';trBusy=false;
}
new MutationObserver(function(muts){
 if(trBusy)return;
 muts.forEach(function(m){
  m.addedNodes.forEach(function(nd){if(nd.nodeType===1)trTree(nd);else if(nd.nodeType===3)trText(nd)});
  if(m.type==='characterData')trText(m.target);
 });
}).observe(document.body,{childList:true,subtree:true,characterData:true});
addEventListener('load',applyLang);
