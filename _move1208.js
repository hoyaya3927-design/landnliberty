const fs = require('fs');
const path = require('path');
const dir = __dirname;
const P = f => path.join(dir, f);
const S = '<!-- hw1207:start -->';
const E = '<!-- hw1207:end -->';
const FILES = ['kang-geumsil-dossier.html','lim-woong-soon.html','hong-ik-pyo.html','han-jun-ho.html','kang-yu-jung.html'];

for (const f of FILES) {
  let s = fs.readFileSync(P(f), 'utf8');
  const a = s.indexOf(S), b = s.indexOf(E);
  if (a < 0 || b < 0) { console.log('[move] !! markers missing ' + f); continue; }
  const block = s.slice(a, b + E.length);
  let rest = s.slice(0, a) + s.slice(b + E.length);

  const bodyM = rest.match(/<body[^>]*>/i);
  const bodyEnd = bodyM ? rest.indexOf(bodyM[0]) + bodyM[0].length : -1;
  const headEnd = bodyEnd >= 0 ? rest.indexOf('</header>', bodyEnd) : -1;
  const mainM = rest.match(/<main[^>]*>/i);

  let at, how;
  if (headEnd > 0) {
    at = headEnd + '</header>'.length; how = 'after </header>';
  } else if (mainM) {
    at = rest.indexOf(mainM[0]) + mainM[0].length; how = 'after <main>';
  } else {
    at = bodyEnd; how = 'after <body>';
  }
  if (at < 0) { console.log('[move] !! no anchor ' + f); continue; }
  rest = rest.slice(0, at) + '\n' + block + rest.slice(at);
  fs.writeFileSync(P(f), rest, 'utf8');
  console.log('[move] ' + f + ' -> ' + how + ' | bytes=' + rest.length);
}

console.log('\n=== STRUCTURE CHECK ===');
for (const f of FILES.concat(['dossier-index.html'])) {
  const s = fs.readFileSync(P(f), 'utf8');
  const cnt = (re) => (s.match(re) || []).length;
  const openDiv = cnt(/<div\b/gi), closeDiv = cnt(/<\/div>/gi);
  const openSec = cnt(/<section\b/gi), closeSec = cnt(/<\/section>/gi);
  const openMain = cnt(/<main\b/gi), closeMain = cnt(/<\/main>/gi);
  console.log(f.padEnd(30) + ' div ' + openDiv + '/' + closeDiv + '  section ' + openSec + '/' + closeSec + '  main ' + openMain + '/' + closeMain + '  hw1207=' + cnt(/hw1207:start/gi) + ' D-day-labels=' + (s.match(/D-[347]/g) || []).length);
}
const idx = fs.readFileSync(P('dossier-index.html'), 'utf8');
console.log('\n[index] 12.10 rows=' + ((idx.match(/12\.10/g) || []).length) + ' 12.11=' + ((idx.match(/12\.11/g) || []).length) + ' 12.14=' + ((idx.match(/12\.14/g) || []).length));
console.log('[index] cards with 12.7 line=' + ((idx.match(/<b style="color:#B3261E">12\.7<\/b> 시작/g) || []).length === 0 ? (idx.match(/<b style="color:#B3261E">12\.7/g) || []).length : 'x'));
