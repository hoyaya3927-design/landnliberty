const fs=require('fs');
const s=fs.readFileSync('salriki.html','utf8');
const sp=s.indexOf('<div class="lnl-page lnl-sal" id="page-salriki"');
const ep=s.indexOf('id="page-admin"');
const zone=s.slice(sp, ep>0?ep:s.length);
const re=/background\s*:\s*(?:#fff\b|#FFF\b|#ffffff|white|linear-gradient\(180deg,#fff)/g;
let m,i=0;
while((m=re.exec(zone))){
  i++;
  const st=zone.lastIndexOf('<',m.index);
  let sec=zone.lastIndexOf('<section',m.index);
  let secTag = sec>0 ? zone.slice(sec, zone.indexOf('>',sec)+1) : '(no section)';
  const openTag = zone.slice(st, zone.indexOf('>',st)+1).replace(/\s+/g,' ');
  const seg = zone.slice(st, st+6000);
  const classes=new Set();let cm;
  const cr=/class="([^"]+)"/g;
  const segClean = zone.slice(st, st+2600);
  while((cm=cr.exec(segClean))){ cm[1].split(/\s+/).forEach(c=>classes.add(c)); }
  console.log('\n### BLOCK '+i+' bg='+m[0].slice(-22));
  console.log('  SECTION: '+secTag.slice(0,120));
  console.log('  TAG: '+openTag.slice(0,150));
  console.log('  CLASSES(in 2600ch): '+[...classes].sort().join(' '));
  console.log('  tables: '+((segClean.match(/<table/g)||[]).length)+' details:'+((segClean.match(/<details/g)||[]).length)+' bad:'+((segClean.match(/class="bad"/g)||[]).length)+' good:'+((segClean.match(/class="good"/g)||[]).length)+' th:'+((segClean.match(/<th/g)||[]).length));
}
console.log('\n=== total bad/good in zone ===', (zone.match(/class="bad"/g)||[]).length, (zone.match(/class="good"/g)||[]).length);
