/* Armazenamento compartilhado entre painel e TVs. ES5 para rodar em TVs antigas. */
(function(){
var URL=(window.TELA_DB||'').replace(/\/+$/,''),LK='tela_db';
function lget(){try{return JSON.parse(localStorage.getItem(LK))||{}}catch(e){return {}}}
function walk(o,path){var p=path?path.split('/'):[],k;for(k=0;k<p.length;k++){if(o===null||typeof o!=='object')return null;o=o[p[k]]}return o===undefined?null:o}
function put(o,path,val){var p=path.split('/'),k,c=o;for(k=0;k<p.length-1;k++){if(typeof c[p[k]]!=='object'||c[p[k]]===null)c[p[k]]={};c=c[p[k]]}if(val===null||val===undefined)delete c[p[p.length-1]];else c[p[p.length-1]]=JSON.parse(JSON.stringify(val))}
function xhr(m,path,body,cb){
  var x=new XMLHttpRequest();
  x.open(m,URL+'/tela/'+path+'.json'+(m==='GET'?'?t='+Date.now():''));
  x.onload=function(){var r=null;try{r=JSON.parse(x.responseText)}catch(e){}if(cb)cb(x.status>=200&&x.status<300?null:((r&&r.error)||('erro '+x.status)),r)};
  x.onerror=function(){if(cb)cb('sem conexão')};
  x.send(body===undefined?null:JSON.stringify(body));
}
window.DB={
  remote:!!URL,
  get:function(path,cb){if(URL)xhr('GET',path,undefined,cb);else setTimeout(function(){cb(null,walk(lget(),path))},0)},
  set:function(path,val,cb){if(URL){if(val===null)xhr('DELETE',path,undefined,cb);else xhr('PUT',path,val,cb);return}
    var o=lget();put(o,path,val);try{localStorage.setItem(LK,JSON.stringify(o));if(cb)cb(null)}catch(e){if(cb)cb('o navegador ficou sem espaço (use imagens menores)')}}
};
})();
