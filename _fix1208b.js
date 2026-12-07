const fs=require('fs');
let s=fs.readFileSync('salriki.html','utf8');
/* 1) tracker 예산 행 — 정규식으로 실제 행 찾아 갱신 */
const re=/<tr><td>2027 예산 본심사<\/td><td>11\.4~5 → 12\.2<\/td><td>[^<]*<\/td>/;
const m=s.match(re);
if(m){ s=s.replace(re,'<tr><td>2027 예산 본심사</td><td>11.4~5 → 12.2</td><td>완료 — 12.2 가결(825조, 준증분 4.1조 국채 충당)</td>'); console.log('budget row OK ::', m[0].slice(0,90)); }
else console.log('budget row MISS');
fs.writeFileSync('salriki.html',s,'utf8');
/* 2) data-p 카운트: grid 내부 vs 전체 비교 */
const g0=s.indexOf('id="issueGrid"'); const g1=s.indexOf('<div class="s119"',g0);
const inb=s.slice(g0,g1), all=s;
for(const k of ['sec','fis','con','me','exp','future','rights']){
  const c=(str)=> (str.match(new RegExp('data-p="[^"]*\b'+k+'\b','g'))||[]).length;
  console.log('count',k,'grid:'+c(inb),'whole:'+c(all));
}
/* 3) dday-teukgeom title */
let d=fs.readFileSync('dday-teukgeom.html','utf8');
const t=d.match(/<title>[^<]*<\/title>/);
d=d.replace(/<title>[^<]*<\/title>/,'<title>선관위 특검 연장 수사기한 — 상세 · 땅과 자유</title>');
fs.writeFileSync('dday-teukgeom.html',d,'utf8');
console.log('title was:',t&&t[0]);
