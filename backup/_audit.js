const fs=require('fs');
const s=fs.readFileSync('salriki.html','utf8');
const styles=(s.match(/<style[\s\S]*?<\/style>/g)||[]).join('\n');
const a=s.indexOf('<div class="lnl-page lnl-sal" id="page-salriki"');
const b=s.indexOf('<div class="lnl-page" id="page-admin"', a);
const zone=s.slice(a, b>0?b:s.length).replace('id="page-salriki" hidden','id="page-salriki"');
const script=`
<div id="AUDIT" style="font-family:monospace;background:#fff;color:#000;padding:14px;border:3px solid #000;font-size:13px;white-space:pre-wrap;max-height:none">측정 중…</div>
<script>
function pc(str){
  if(!str) return null;
  var m=str.match(/rgba?\(([^)]+)\)/);
  if(!m) return null;
  var p=m[1].split(',').map(Number);
  return {r:p[0],g:p[1],b:p[2],a:p.length>3?p[3]:1};
}
function blend(top,bot){
  var a=top.a;
  return {r:top.r*a+bot.r*(1-a), g:top.g*a+bot.g*(1-a), b:top.b*a+bot.b*(1-a), a:1};
}
function effBg(el,depth){
  if(!el||depth>40) return {r:10,g:14,b:26};
  var cs=getComputedStyle(el);
  var bg=pc(cs.backgroundColor);
  var bi=cs.backgroundImage;
  var base=(el.parentElement?effBg(el.parentElement,depth+1):{r:10,g:14,b:26});
  if(bi&&bi!=='none'){
    var light=/fff|255,\s*25[0-9]|255,\s*255,\s*255/.test(bi);
    base=light?{r:255,g:255,b:255}:base;
  }
  if(bg&&bg.a>0.02) return blend(bg,base);
  return base;
}
function lum(c){var f=function(v){v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)};return 0.2126*f(c.r)+0.7152*f(c.g)+0.0722*f(c.b)}
function ratio(c1,c2){var l1=lum(c1),l2=lum(c2);var a=Math.max(l1,l2),b=Math.min(l1,l2);return (a+0.05)/(b+0.05)}
var root=document.getElementById('page-salriki');
var out=[],all=root.querySelectorAll('*');
for(var i=0;i<all.length;i++){
  var el=all[i];
  var direct='';
  for(var n=0;n<el.childNodes.length;n++){ if(el.childNodes[n].nodeType===3) direct+=el.childNodes[n].nodeValue; }
  direct=direct.replace(/\s+/g,' ').trim();
  if(direct.length<2) continue;
  var cs=getComputedStyle(el);
  if(cs.display==='none'||cs.visibility==='hidden'||parseFloat(cs.opacity)===0) continue;
  var r=el.getBoundingClientRect(); if(r.width<2||r.height<2) continue;
  var fg=pc(cs.color); if(!fg) continue;
  var bg=effBg(el,0);
  var cr=ratio(fg,bg);
  if(cr<3){
    out.push({t:direct.slice(0,40),fg:cs.color,bg:'rgb('+Math.round(bg.r)+','+Math.round(bg.g)+','+Math.round(bg.b)+')',cr:Math.round(cr*100)/100,cls:(el.className||'').toString().slice(0,40),tag:el.tagName});
  }
}
var box=document.getElementById('AUDIT');
var txt='저대비(3:1 미만) 텍스트 '+out.length+'건\n';
out.slice(0,40).forEach(function(o,i){txt+=(i+1)+'. ['+o.tag+'.'+o.cls+'] "'+o.t+'" 글자'+o.fg+' / 배경'+o.bg+' = '+o.cr+':1\n';});
box.textContent=txt;
</script>`;
const html='<!doctype html><html lang="ko"><head><meta charset="utf-8">'+styles+'</head><body class="sal-mode" style="margin:0">'+zone+script+'</body></html>';
fs.writeFileSync('_audit.html',html,'utf8');
console.log('audit harness', html.length);
