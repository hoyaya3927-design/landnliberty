const fs=require('fs');
const s=fs.readFileSync('salriki.html','utf8');
const sp=s.indexOf('<div class="lnl-page lnl-sal" id="page-salriki"');
const ep=s.indexOf('id="page-admin"');
const zone=s.slice(sp, ep>0?ep:s.length);
const re=/background\s*:\s*(?:#fff\b|#FFF\b|#ffffff|white|linear-gradient\(180deg,#fff)/g;
let m,i=0;
while((m=re.exec(zone))){
  i++; const st=zone.lastIndexOf('<',m.index);
  const chunk=zone.slice(st, st+700).replace(/\s+/g,' ');
  console.log('\n--- B'+i+' ---\n'+chunk);
}
console.log('\n=== bad/good contexts ===');
const rb=/class="(bad|good)"/g; let b, seen=0;
while((b=rb.exec(zone)) && seen<6){
  seen++;
  const trs=zone.lastIndexOf('<tr',b.index);
  const tre=zone.indexOf('</tr>',b.index);
  console.log('['+b[1]+']', zone.slice(trs, Math.min(tre+5, trs+420)).replace(/\s+/g,' '));
}
console.log('\n=== sentences section head ===');
const si=zone.indexOf('<section id="sentences"');
console.log(zone.slice(si, si+600).replace(/\s+/g,' '));
