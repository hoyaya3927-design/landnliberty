/* 출처 섹션 href 복구: href="한글제목" -> href="실제 기사 URL" */
const fs = require('fs');

const re = /<a href="(?!https?:|#|\/)([^"]*)">([^<]*)<\/a><small>\s*(https?:\/\/[^<\s]+)[^<]*<\/small>/g;

const files = ['han-jun-ho.html', 'hong-ik-pyo.html', 'kang-yu-jung.html', 'lim-woong-soon.html'];
let total = 0;
for (const f of files) {
  let s = fs.readFileSync(f, 'utf8');
  let n = 0;
  s = s.replace(re, (m, bad, disp, url) => {
    n++;
    return '<a href="' + url + '" target="_blank" rel="noopener">' + disp + '</a><small>' + url + '</small>';
  });
  if (n) {
    fs.writeFileSync(f.replace('.html', '.bak-src.html'), fs.readFileSync(f, 'utf8'), 'utf8');
    fs.writeFileSync(f, s, 'utf8');
  }
  console.log(f, '복구', n, '건');
  total += n;
}
console.log('총 복구:', total);
