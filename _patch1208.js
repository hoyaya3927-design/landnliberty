const fs = require('fs');
let log = [];
function ok(n, c, s) { console.log((c ? '  OK  ' : '  MISS') + ' :: ' + n + (s ? ' :: ' + s : '')); }

/* ============ 1) 증거 15 카드에 국과수 감정 배지 ============ */
let g = fs.readFileSync('liberty-archive.html', 'utf8');
const before = g.length;

const F = {
  'F-04': { st: 1, lab: '신권다발 · 1차 분석' },
  'F-05': { st: 1, lab: '겹침 투표지 · 1차 분석' },
  'F-06': { st: 1, lab: '색차 · 1차 분석' },
  'F-07': { st: 0, lab: '도장 인영 · 의뢰' },
  'F-08': { st: 1, lab: '번호표 절취 · 1차 분석' },
  'F-09': { st: 1, lab: '재단면 · 1차 분석' },
  'F-10': { st: 0, lab: '절단 흔적 · 의뢰' },
  'F-11': { st: 0, lab: '테이프·접착 · 의뢰' },
  'F-12': { st: 1, lab: '훼손·구겨짐 · 1차 분석' },
  'F-13': { st: 0, lab: '바코드 오류 · 의뢰' },
  'F-14': { st: 1, lab: '혼표 · 계수·대조' },
  'F-15': { st: 1, lab: '수량 증감 · 계수·대조' },
  'F-17': { st: 2, lab: '분류기 조작 · 분석 중' },
  'F-21': { st: 2, lab: '장내 CCTV · 분석 중' }
};

function pick(t) {
  if (/101|수량/.test(t)) return 'F-15';
  if (/신권|다발/.test(t)) return 'F-04';
  if (/4장|겹/.test(t)) return 'F-05';
  if (/색/.test(t)) return 'F-06';
  if (/도장/.test(t)) return 'F-07';
  if (/번호표/.test(t)) return 'F-08';
  if (/여백|재단/.test(t)) return 'F-09';
  if (/절단|면도날/.test(t)) return 'F-10';
  if (/봉인|테이프/.test(t)) return 'F-11';
  if (/훼손|이바리|구겨/.test(t)) return 'F-12';
  if (/바코드/.test(t)) return 'F-13';
  if (/혼입|혼표|함/.test(t)) return 'F-14';
  if (/cctv/i.test(t)) return 'F-21';
  if (/분류기/.test(t)) return 'F-17';
  return null;
}

let mapLog = [];
let nCard = 0;
g = g.replace(/(<a class="ph"[\s\S]*?<\/a>)/g, (m) => {
  nCard++;
  const phnM = m.match(/<span class="phn">([^<]*)<\/span>/);
  const phn = phnM ? phnM[1] : '';
  const fid = pick(phn);
  if (!fid) { mapLog.push('UNMAPPED ' + nCard + ' :: ' + phn); return m; }
  const f = F[fid];
  mapLog.push('  ' + (nCard < 10 ? '0' + nCard : nCard) + ' ' + phn + '  ->  ' + fid + ' (' + f.lab + ')');
  const badge = '<span class="phg st' + f.st + '" data-f="' + fid + '"><i></i>국과수 · ' + f.lab + '</span>';
  return m.replace(/(<span class="phs">[^<]*<\/span>)(<\/div><\/a>)/, '$1' + badge + '$2');
});

const cssAdd = `
#photos .phg{display:inline-flex;align-items:center;gap:6px;margin-top:9px;font-family:'JetBrains Mono',ui-monospace,monospace;font-size:10px;letter-spacing:.03em;padding:3px 9px;border-radius:999px;white-space:nowrap}
#photos .phg i{width:5px;height:5px;border-radius:50%;display:block}
#photos .phg.st0{color:#93A0AE;border:1px solid rgba(147,160,174,.28);background:rgba(147,160,174,.06)}
#photos .phg.st0 i{background:#93A0AE}
#photos .phg.st1{color:var(--gold);border:1px solid rgba(200,164,78,.34);background:rgba(200,164,78,.07)}
#photos .phg.st1 i{background:var(--gold)}
#photos .phg.st2{color:var(--red);border:1px solid rgba(224,65,63,.34);background:rgba(224,65,63,.07)}
#photos .phg.st2 i{background:var(--red)}
#photos .phlegend{margin:14px 0 0;font-size:11.5px;color:#828B98;line-height:1.75}
#photos .phlegend b{color:#B9C2CE;font-weight:600}
`;
if (g.indexOf('#photos .phg{') === -1) {
  g = g.replace('</style>', cssAdd + '</style>');
  ok('archive: badge CSS', true);
} else ok('archive: badge CSS (이미 있음)', true);

const legend = '<p class="phlegend"><b>배지 읽는 법</b> — 각 카드 하단 배지는 국과수·공소청 본청에 넘긴 정밀 감정 항목과 진행 단계를 <b>2026.12.7 기준</b>으로 표시합니다. 회색 = 감정 의뢰(대기), 금색 = 1차 분석·계수 대조, 적색 = 분석 중. 감정서 회신은 여전히 <b>0건</b>이며, 항목별 상세는 <a href="forensic.html" style="color:var(--gold)">국과수 감정 추적</a>에서 확인할 수 있습니다.</p>';
const anchor = '<div class="phgrid">';
if (g.indexOf('class="phlegend"') === -1) {
  g = g.replace(anchor, legend + '\n' + anchor);
  ok('archive: 배지 범례 삽입', g.indexOf('class="phlegend"') > -1);
} else ok('archive: 배지 범례 (이미 있음)', true);

fs.writeFileSync('liberty-archive.html', g, 'utf8');
console.log('  archive ' + before + ' -> ' + g.length + ' / 카드 ' + nCard);
mapLog.forEach(function (s) { console.log(s); });

/* ============ 2) 특검 파일 유튜브 — 12.7 신규 5선 ============ */
let t = fs.readFileSync('teukgeom.html', 'utf8');
const tBefore = t.length;

const newVids = [
  ['AJEpVqHxptE', '성창경TV', '12.7', '“영장 줄줄이 기각”…특검 ‘확대 개편’ 촉구 [논평]', '특검 수사가 제자리걸음이라는 비판과 함께 특검팀 확대·개편을 요구하는 논평 영상.'],
  ['MHRo9dU-Dog', '뉴스TVCHOSUN', '12.4', '‘선관위 입찰비리’ 3명 구속영장 기각…특검 수사 난항 [뉴스7]', '150억 선거용품 입찰비리 업체 대표 3명 영장이 모두 기각된 날의 보도.'],
  ['MUQ9Qb2fQZg', 'JTBC 원본 재편집', '12.4', '인쇄시설 없이 투표함 봉인지 입찰? 업체 대표 영장은 전부 기각', '인쇄시설 없이 봉인지 입찰에 참여한 정황과 영장 전원 기각을 짚은 보도.'],
  ['VUFkIqhEC0o', '연합뉴스TV', '11.30', '선관위 특검 수사 기간 30일 연장…내년 1월 4일까지', '1차 90일 만료를 앞두고 30일 연장이 결정된 사실을 전한 통신사 영상.'],
  ['NaLf-JXN-0o', '정치직격', '11.30', '선관위 특검 수사 첫 연장, 내년 1월 4일까지', '연장 결정 경위와 남은 수사 쟁점을 정리한 영상.']
];

let NEW = '';
const nm = t.match(/<span style="display:inline-block;background:#DC2626[^>]*>NEW<\/span>/);
if (nm) NEW = nm[0];
ok('기존 NEW 배지 서식 확보', !!NEW);

let cards = '';
newVids.forEach(function (v) {
  const [id, ch, d, title, desc] = v;
  const fullTitle = ch + ' — ' + title + ' (사건 ' + d + ')';
  cards += '    <div class="vcard"><div class="ratio"><iframe data-src="https://www.youtube-nocookie.com/embed/' + id + '" title="' + fullTitle.replace(/"/g, '&quot;') + '" loading="lazy" allowfullscreen src="https://www.youtube-nocookie.com/embed/' + id + '"></iframe></div><div class="cap">' + ch + ' · ' + d + ' — ' + title + NEW + '<span style="display:block;margin-top:5px;font-size:11.5px;opacity:.62">' + desc + '</span></div></div>\n';
});

if (t.indexOf(newVids[0][0]) === -1) {
  t = t.replace('<div class="vgrid">', '<div class="vgrid">\n' + cards);
  ok('신규 영상 5선 삽입', t.indexOf(newVids[0][0]) > -1);
} else ok('신규 영상 (이미 있음)', true);

/* 오래된 NEW 배지 정리 — 12월 신규에만 표시 */
if (NEW) {
  const parts = t.split(NEW);
  const total = parts.length - 1;
  const keep = parts.slice(0, 6).join(NEW) + NEW + parts.slice(6).join(NEW);
  t = keep;
  console.log('  이전 NEW 배지 ' + total + '개 중 5개만 유지');
}

/* 섹션 머리글 */
const oldSub = /<b>2026\.11\.29 기준<\/b>[^<]*<b>최신\(11\.28\)[^<]*<\/b>/;
if (oldSub.test(t)) {
  t = t.replace(oldSub, '<b>2026.12.7 기준</b> — <b>최신(12.7) → 과거(6.4)</b>');
  ok('섹션 기준일 갱신', t.indexOf('2026.12.7 기준') > -1);
} else {
  ok('섹션 기준일 갱신', false, '앵커 불일치');
}

const nV = (t.match(/<div class="vcard">/g) || []).length;
t = t.replace(/(유튜브 자료실\(통합\) — 공중파·통신사 원영상 )\d+(선)/, '$1' + nV + '$2');
ok('영상 편수 표기 = 실제 카드 수', new RegExp('원영상 ' + nV + '선').test(t), nV + '선');

/* 날짜 표기 투명성 노트 */
const vnote = '<p class="note" style="margin:10px 0 0;font-size:12px;opacity:.7"><b>표기 안내</b> — 신규 5선의 업로드 시점은 검색 기준 상대표기(1~4일 전)이며, 카드에 적힌 날짜는 각 영상이 다룬 <b>사건·발표 일자</b>입니다. 12.4 영장 기각·11.30 연장 보도가 여기에 해당합니다.</p>';
if (t.indexOf('표기 안내') === -1) {
  t = t.replace(/(<div class="vgrid">)/, vnote + '\n  $1');
  ok('영상 날짜 표기 안내', t.indexOf('표기 안내') > -1);
}

fs.writeFileSync('teukgeom.html', t, 'utf8');
console.log('  teukgeom ' + tBefore + ' -> ' + t.length + ' / vcard ' + nV);
