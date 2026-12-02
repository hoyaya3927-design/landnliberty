const fs=require('fs');
const s=fs.readFileSync('salriki.html','utf8');
const styles=(s.match(/<style[\s\S]*?<\/style>/g)||[]).join('\n');
const a=s.indexOf('<div class="lnl-page lnl-sal" id="page-salriki"');
const b=s.indexOf('<div class="lnl-page" id="page-admin"', a);
const zone=s.slice(a, b>0?b:s.length).replace('id="page-salriki" hidden','id="page-salriki"');
const audit=`
<div id="AUDIT" style="position:fixed;top:0;left:0;right:0;z-index:99999;font-family:monospace;background:#fff;color:#000;padding:10px;border-bottom:4px solid #000;font-size:12px;line-height:1.45;white-space:pre-wrap">측정 중…</div>
<script>
function pc(str){ if(!str) return null; var m=str.match(/rgba?\(([^)]+)\)/); if(!m) return null; var p=m[1].split(',').map(Number); return {r:p[0],g:p[1],b:p[2],a:p.length>3?p[3]:1}; }
function blend(t,b){ var a=t.a; return {r:t.r*a+b.r*(1-a),g:t.g*a+b.g*(1-a),b:t.b*a+b.b*(1-a),a:1}; }
function effBg(el,d){ if(!el||d>40) return {r:10,g:14,b:26}; var cs=getComputedStyle(el); var bg=pc(cs.backgroundColor); var bi=cs.backgroundImage; var base=el.parentElement?effBg(el.parentElement,d+1):{r:10,g:14,b:26}; if(bi&&bi!=='none'&&/255,\s*25[0-9]|255,\s*255,\s*255/.test(bi)) base={r:255,g:255,b:255}; if(bg&&bg.a>0.02) return blend(bg,base); return base; }
function lum(c){var f=function(v){v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)};return 0.2126*f(c.r)+0.7152*f(c.g)+0.0722*f(c.b)}
function ratio(a,b){var x=lum(a),y=lum(b);var hi=Math.max(x,y),lo=Math.min(x,y);return (hi+0.05)/(lo+0.05)}
window.addEventListener('load',function(){
  var root=document.getElementById('page-salriki'); var out=[]; var all=root.querySelectorAll('*');
  for(var i=0;i<all.length;i++){
    var el=all[i]; var direct='';
    for(var n=0;n<el.childNodes.length;n++){ if(el.childNodes[n].nodeType===3) direct+=el.childNodes[n].nodeValue; }
    direct=direct.replace(/\s+/g,' ').trim(); if(direct.length<2) continue;
    var cs=getComputedStyle(el); if(cs.display==='none'||cs.visibility==='hidden'||parseFloat(cs.opacity)===0) continue;
    var r=el.getBoundingClientRect(); if(r.width<2||r.height<2) continue;
    var fg=pc(cs.color); if(!fg) continue; var bg=effBg(el,0); var cr=ratio(fg,bg);
    if(cr<3){ out.push(el.tagName+'.'+(el.className||'').toString().slice(0,26)+' \"'+direct.slice(0,30)+'\" fg='+cs.color+' bg=rgb('+Math.round(bg.r)+','+Math.round(bg.g)+','+Math.round(bg.b)+') '+Math.round(cr*100)/100+':1'); }
  }
  var txt='저대비(3:1 미만) '+out.length+'건\n'+out.slice(0,12).join('\n');
  document.getElementById('AUDIT').textContent=txt;
});
</script>`;
const html='<!doctype html><html lang="ko"><head><meta charset="utf-8">'+styles+'</head><body class="sal-mode" style="margin:0">'+audit+zone+'</body></html>';
fs.writeFileSync('_audit4.html',html,'utf8');
console.log('ok', html.length);
