/* salriki.html #issues 섹션에 issue-tracker-1130.html 연결 삽입 */
const fs = require('fs');
const F = 'salriki.html';
let s = fs.readFileSync(F, 'utf8');

if (s.includes('issue-tracker-1130.html')) {
  console.log('이미 연결되어 있음 — 삽입 생략');
  process.exit(0);
}
fs.writeFileSync('salriki.bak-linkcheck.html', s, 'utf8'); // 백업

const sec = s.indexOf('<section id="issues">');
if (sec < 0) throw new Error('issues 섹션 없음');
const pEnd = s.indexOf('</p>', sec);
if (pEnd < 0) throw new Error('issues 섹션 sub 단락 없음');

const link = ' · <a href="issue-tracker-1130.html" style="color:#DC2626;font-weight:800;text-decoration:none;border-bottom:2px solid rgba(220,38,38,.35);white-space:nowrap">📄 11.30 전수 재점검표 전문 →</a>';
s = s.slice(0, pEnd) + link + s.slice(pEnd);
fs.writeFileSync(F, s, 'utf8');

console.log('삽입 완료. bytes:', s.length);
console.log('삽입 위치 주변:');
const k = s.indexOf('<section id="issues">');
console.log(s.slice(k, k + 700).replace(/\n/g, ' '));
