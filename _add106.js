// DOC 2026-106 (doc-05-bills.html) — '초한전 대응 법안' 탭 전 사이트 연결 스크립트
// 실행: node _add106.js   (재실행 안전 — 이미 연결된 파일은 건너뜀, backup/에 원본 백업)
const fs = require('fs');
const path = require('path');
const dir = __dirname;
const TARGET = 'doc-05-bills.html';
const SERIES = ['index-chaohan.html', 'doc-01-chaohan.html', 'doc-02-samjeon.html', 'doc-03-hongkong.html', 'doc-04-korea.html'];
const TAB = '<a class="st" href="doc-05-bills.html">초한전 대응 법안</a>';
const TAB_PLAIN = '<a href="doc-05-bills.html">초한전 대응 법안</a>';
const PILL = '<a href="doc-05-bills.html" style="flex:0 0 auto;padding:7px 13px;border-radius:999px;font-size:12.5px;font-weight:700;text-decoration:none;white-space:nowrap;color:#c9c6b9;border:1px solid #273229">⑤ 대응 법안</a>';
const NEWCARD = '<a class="doc" href="doc-05-bills.html"><span class="no">DOC 2026-106 · 대응 법안</span><h4>초한전 24전법 대응 7대 입법 패키지 종합 정책 백서</h4><p>헌법불합치 결정(2026.11.26) 분석, 1차 패키지(출입국관리법 17조·한국판 FARA·공직선거법 15조), 2차 패키지(한국판 CFIUS·서해·사이버 인지전), 7대 패키지 통합 아키텍처와 입법 로드맵.</p></a>';

const bakDir = path.join(dir, 'backup');
if (!fs.existsSync(bakDir)) fs.mkdirSync(bakDir);
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html') && !f.startsWith('_'));
const report = [];
for (const f of files) {
  const p = path.join(dir, f);
  let s = fs.readFileSync(p, 'utf8');
  if (f === TARGET) { report.push(f + ': SKIP (the new page itself)'); continue; }
  if (s.includes(TARGET)) { report.push(f + ': SKIP (already linked)'); continue; }
  const orig = s;
  let a = 0, b = 0, c = 0, d = 0, e = 0;
  // A. 사이드바: '중국의 한국 흡수 전략' 탭(class="st") 바로 뒤에 작은 탭 추가
  s = s.replace(/(<a class="st" href="index-chaohan\.html">[^<]*<\/a>)/g, m => { a++; return m + '\r\n          ' + TAB; });
  // B. 모바일 메뉴: 일반 링크 바로 뒤에 추가
  s = s.replace(/(<a href="index-chaohan\.html">[^<]*<\/a>)/g, m => { b++; return m + TAB_PLAIN; });
  if (SERIES.includes(f)) {
    // C. 시리즈 스티키 필 내비: 살리기 버튼 앞에 '⑤ 대응 법안' 추가
    s = s.replace(/(<a href="salriki\.html" style="flex:0 0 auto;margin-left:auto)/g, m => { c++; return PILL + m; });
    // D. 문서 상단 내비: '105 한국 흡수전략' 뒤에 '106' 추가
    s = s.replace(/(<a[^>]*href="doc-04-korea\.html"[^>]*>105[^<]*<\/a>)/g, m => { d++; return m + '<a href="doc-05-bills.html">106 대응 법안 백서</a>'; });
    // E. 총론 허브(index-chaohan.html)의 시리즈 문서 목록에 106 카드 추가
    if (f === 'index-chaohan.html') {
      s = s.replace(/(<a class="doc" href="doc-04-korea\.html">[\s\S]*?<\/a>)/, m => { e++; return m + '\n      ' + NEWCARD; });
    }
  }
  // F. 탭 카드 문구 갱신 (관련 문서 수 4개 -> 5개)
  s = s.replace(/관련 4개 문서/g, () => '관련 5개 문서');
  if (s !== orig) {
    fs.writeFileSync(path.join(bakDir, f + '.pre106.bak'), orig);
    fs.writeFileSync(p, s);
    report.push(f + ': sidebar=' + a + ' mobile=' + b + ' pill=' + c + ' topnav=' + d + ' doccard=' + e + ' title-fixed');
  } else {
    report.push(f + ': no change');
  }
}
fs.writeFileSync(path.join(dir, '_add106.report.txt'), report.join('\r\n') + '\r\n');
console.log(report.join('\n'));
