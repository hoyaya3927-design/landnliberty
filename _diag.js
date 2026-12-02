const fs=require('fs');
const s=fs.readFileSync('salriki.html','utf8');
const sp=s.indexOf('<div class="lnl-page lnl-sal" id="page-salriki"');
const ep=s.indexOf('id="page-admin"');
console.log('zone',sp,ep);
const zone=s.slice(sp, ep>0?ep:s.length);
console.log('zoneLen',zone.length);
// 1) light background containers
const light=/(background\s*:\s*(#fff|#FFF|#ffffff|white|#F[0-9A-Fa-f]{5}|rgba\(255|linear-gradient\(180deg,#fff))/g;
let m,c=0;
while((m=light.exec(zone))){
  const st=zone.lastIndexOf('<',m.index);
  const end=zone.indexOf('>',m.index);
  c++;
  if(c<=20) console.log('[LIGHTBG]', zone.slice(st,end+1).replace(/\s+/g,' ').slice(0,300));
}
console.log('lightBgCount',c);
// 2) light text inline inside zone
const lightTxt=/(color\s*:\s*(#fff\b|#FFF\b|#e6ecff|#e8ecf5|#c4cce0|#9fb0cf|#8b949e|#ff8fa3|#3cf0c5|var\(--neon\)))/g;
let k, d=0;
const seen={};
while((k=lightTxt.exec(zone))){
  const st=zone.lastIndexOf('<',k.index);
  const end=zone.indexOf('>',k.index);
  const tag=zone.slice(st,end+1).replace(/\s+/g,' ');
  d++;
  const key=tag.slice(0,120);
  if(!seen[key]){ seen[key]=1; if(Object.keys(seen).length<=25) console.log('[LIGHTTXT]', tag.slice(0,220)); }
}
console.log('lightTxtCount',d);
// 3) class inventory in zone with light-colored css rules
const css=s.slice(0,sp);
const rules=css.match(/\.[a-zA-Z0-9_-]+[^{}]*\{[^{}]*(?:#fff\b|#e6ecff|#e8ecf5|#c4cce0|#3cf0c5|#ff8fa3|#9fb0cf)[^{}]*\}/g)||[];
console.log('--- css rules w/ light colors ('+rules.length+') ---');
rules.slice(0,60).forEach(r=>console.log(r.replace(/\s+/g,' ').slice(0,160)));
