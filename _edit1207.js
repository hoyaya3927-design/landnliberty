const fs = require('fs');
const path = require('path');
const dir = __dirname;
const P = f => path.join(dir, f);

function rw(f, reps) {
  if (!fs.existsSync(P(f))) { console.log('!! missing ' + f); return; }
  let s = fs.readFileSync(P(f), 'utf8');
  const before = s.length;
  const log = [];
  for (const [a, b] of reps) {
    const n = s.split(a).length - 1;
    if (n) s = s.split(a).join(b);
    log.push((n ? 'OK  x' + n : 'MISS    ') + ' :: ' + a.replace(/[\r\n]+/g, ' ').slice(0, 60));
  }
  fs.writeFileSync(P(f), s, 'utf8');
  console.log('--- ' + f + '  ' + before + ' -> ' + s.length);
  console.log('    ' + log.join('\n    '));
}

/* ================= 1. teukgeom.html ================= */

const row1207 = `    <div class="row p"><div class="date">12.7 (월)</div><div class="body"><b>오늘 기준 갱신 — 연장 수사 2일차, 기소 0건 · 구속영장 11명 청구 중 1명 발부</b>. 90일 기본 수사기간이 12.5 만료됐고, 11.30 결정한 30일 연장이 12.6부터 적용됐습니다. 남은 기간은 <b>2027.1.4</b>까지입니다. 특검은 영장 기각 사유를 검토한 뒤 <b>상급자(윗선) 구속영장 재청구</b>와 공추비·투표록 위·변조 자금 흐름 추적을 이어간다는 입장입니다. 이 파일의 타임라인·지표·출처는 오늘(12.7) 기준으로 갱신했습니다. <a class="row-more" href="tl-1207.html">자세히 보기 ▸</a></div><div class="src"><a href="https://www.yna.co.kr/view/AKR20261204178652004">연합뉴스 12.5</a> · <a href="https://www.hani.co.kr/arti/society/society_general/1289797.html">한겨레 11.30</a></div></div>
    <div class="row p"><div class="date">12.6 (일)</div><div class="body"><b>연장 수사 개시 — "잇단 영장 기각 속 한 달 더"</b>. 특검팀은 이날부터 30일 연장 수사에 들어갔습니다. 12.4 업체 대표 3명 영장이 모두 기각되면서 신병 확보는 누적 <b>청구 11명 · 발부 1명</b>이 됐고, 남은 과제는 <b>노태악 전 위원장·허철훈 전 사무총장 등 지휘부</b> 조사입니다.</div><div class="src"><a href="https://news.tvchosun.com/site/data/html_dir/2026/12/06/2026120690012.html">TV조선 12.6</a></div></div>
    <div class="row p"><div class="date">12.4 (금)</div><div class="body"><b>150억 선거용품 입찰비리 — 업체 대표 3명 구속영장 전부 기각</b>. 서울중앙지법 부동식 영장전담 부장판사는 "범죄 혐의에 대한 소명이 부족하고 증거를 인멸하거나 도망할 염려가 있다고 보기 어렵다"며 노·송·한씨 등 3개 업체 대표 영장을 모두 기각했습니다. 혐의는 2023.9~2026.4 <b>150억 원대 선거 물품·용역 공급 과정의 입찰방해·업무상 배임</b>, 가족 명의 들러리 업체 동원. 이 중 한씨는 <b>전직 중앙선관위 정당과장(부이사관)</b> 출신이며, 특검은 선거용 특수봉인지 업체가 인쇄시설 없이 생산 실적을 꾸민 정황도 보고 있습니다. 특검 — "기록 반환 후 기각 사유 면밀 검토, 흔들림 없이 수사".</div><div class="src"><a href="https://www.yna.co.kr/view/AKR20261204178652004">연합뉴스 12.5</a> · <a href="https://www.khan.co.kr/article/202612042358001">경향신문 12.4</a> · <a href="https://www.hankyung.com/article/202612050907i">한국경제 12.5</a></div></div>
    <div class="row p"><div class="date">11.30 (월)</div><div class="body"><b>특검, 수사기간 30일 연장 — 2027.1.4까지</b>. 90일 기본 기간이 12.5 만료되는 것을 앞두고, 같은 날 대통령과 국회에 연장 사유를 보고했습니다. 사유는 ① 특검법상 <b>수사대상 범위가 광범위</b>(투표용지 부족·외유성 출장·부정채용·공추비 등 12개 의혹) ② 압수물 <b>분석·감정 소요</b> ③ <b>소환조사 대상 다수</b>. 특검법은 30일씩 최대 2회 연장(최장 150일)을 허용하므로, 2차 연장 시 종료일은 <b>2027.2.3</b>입니다.</div><div class="src"><a href="https://www.yna.co.kr/view/AKR20261130152951004">연합뉴스 11.30</a> · <a href="https://www.hani.co.kr/arti/society/society_general/1289797.html">한겨레 11.30</a> · <a href="https://imnews.imbc.com/news/2026/society/article/6869763_36918.html">MBC 11.30</a></div></div>
`;

rw('teukgeom.html', [
  ['오늘(11.29)까지', '오늘(12.7)까지'],
  ['<span class="metanew">11.29 · 수사기한 <b>D-6</b></span>',
   '<span class="metanew">11.29 · 수사기한 <b>D-6</b></span>\n        <span class="metanew">11.30 · 수사기간 <b>30일 연장</b></span>\n        <span class="metanew">12.4 · 입찰비리 영장 <b>3명 기각</b></span>\n        <span class="metanew">12.7 · <b>연장 수사</b> · 기소 0건</span>'],
  ['기준일 2026.11.30.', '기준일 2026.12.7.'],
  ['<b>기준일 2026.11.30 (일)</b>', '<b>기준일 2026.12.7 (월)</b>'],
  ['<b>최신(11.29) → 6.3</b>', '<b>최신(12.7) → 6.3</b>'],
  ['1차 수사기간 <b>2026.12.5 종료</b>, 최장 150일을 채워도 <b>2027년 2월 초</b>까지입니다.',
   '1차 수사기간은 <b>2026.12.5 종료 예정</b>이었으나 11.30 <b>30일 연장</b>으로 <b>2027.1.4</b>까지로 바뀌었고, 2차 연장 시 최장 <b>2027.2.3</b>까지입니다.'],
  ['  <div class="tl">\n', '  <div class="tl">\n' + row1207],
  ['D-6', '연장 수사']
]);

/* ================= 2. liberty-archive.html : 15 evidence photos ================= */

const IMG = {
  1: ['6bycH7hTMRTgOHBI', '올림픽공원 개표소에 쌓여 있는 투표용지 보관상자', '연합뉴스', 'https://www.yna.co.kr/view/PYH20260702120100013'],
  2: ['46sTRhbfwl4pYyKC', '6·3 지방선거 투표용지 인쇄 시작', '연합뉴스', ''],
  3: ['lMOEaGIya2hLkzUS', '올공 투표함을 열어보니 — 봉인 훼손과 벽돌 투표지', '데일리저널', ''],
  4: ['af6DQbEB6KKym31e', '개표소 투표함 봉인 장면', 'SBS NEWS', ''],
  5: ['mTG624P6JfwEjuhk', 'SNS에 퍼진 개인도장 기표 논란', '전북중앙', ''],
  6: ['y0azlScgFxAjxiS1', '개인도장 기표는 무효 — 선관위 안내', '성동저널', ''],
  7: ['85StImsJE5pomo8s', '개표소에 쌓인 투표용지 보관상자', '연합뉴스', ''],
  8: ['Z8ztRJGVW5AlLfO0', '개표상황표', '오마이포토', ''],
  9: ['ghT4g1j5KTqcTXk6', '미개봉 투표함에 남은 봉인지 뗀 자국', 'KBS 뉴스', ''],
  10: ['rW3H6bu3wZFuzL4a', '개표소 투표함 봉인지 제거 흔적', '연합뉴스', ''],
  11: ['UEOfnadb06nrInl4', '투표지 훼손 사례', '연합뉴스', ''],
  12: ['orKEre7y7L7Fpbc6', '투표용지 인쇄 현장', '중앙일보', ''],
  13: ['Cu4n0yGx2KajxmmR', '투표용지 바코드 구조 설명', 'OC Vote', ''],
  14: ['WwzPRdmEod38JDXl', '투표함 보관장소', '연합뉴스', ''],
  15: ['wmPNwVnIAfoUsR5F', '사전투표함에서 발견된 기표된 투표용지', '경인일보', '']
};

const TITLES = {
  1: ['투표지 101매 증발', '개표 집계 대비 실물 투표지 부족 주장'],
  2: ['신권다발 · 측면 줄무늬', '낱장 분리가 안 된 채 묶음 상태로 남은 흔적'],
  3: ['4장 붙은 투표지', '접착된 채 발견된 투표지 — ‘이바리’ 논쟁의 핵심'],
  4: ['색깔이 다른 투표지', '용지·잉크가 다른 투표지 혼재'],
  5: ['관리관 도장 주위 네모', '도장 둘레의 사각 테두리 자국'],
  6: ['관리관 도장 無', '관리관 날인이 없는 투표지 다수'],
  7: ['번호표 미절취', '절취선이 분리되지 않은 번호표'],
  8: ['여백 없는 투표지', '재단 오차로 여백이 사라진 투표지'],
  9: ['투표함 박스 면도날 절취 흔적', '보관 상자 개봉·재봉인 의혹'],
  10: ['투명테이프 · 갈색 접착종이', '외부 접착물이 묻은 투표지'],
  11: ['구멍 · 찢김 훼손', '물리적으로 훼손된 투표지'],
  12: ['이바리 투표지', '인쇄소 대량 작업 중 생긴 잔여물이라는 주장'],
  13: ['바코드 실선 표시', '바코드 판독을 방해하는 표시'],
  14: ['시의원 함 안 구의원 투표지', '선거 종류가 다른 투표지의 혼입'],
  15: ['혼표 존재', '다른 선거·다른 투표구 투표지가 섞였다는 주장']
};

let cards = '';
for (let i = 1; i <= 15; i++) {
  const im = IMG[i], t = TITLES[i];
  const num = String(i).padStart(2, '0');
  const alt = t[0] + ' 관련 참고 이미지';
  cards += `\n<a class="ph" href="${im[3] || 'https://www.instagram.com/p/DfD7G7oE3_V/'}" target="_blank" rel="noopener"><div class="phim"><img src="https://sspark.genspark.ai/i/${im[0]}?width=1024" alt="${alt}" loading="lazy"></div><div class="phb"><span class="phn">${num} · ${t[0]}</span><h3>${t[1]}</h3><p>${im[1]}</p><span class="phs">이미지 · ${im[2]} (참고 이미지)</span></div></a>`;
}

const photoSection = `
<section id="photos"><div class="wrap"><div class="sec-h"><span class="sec-n">01B</span><h2>증거 15 · 사진과 그림</h2></div><p class="sec-d">도태우 변호사가 정리한 15개 항목에 <b>하나씩 대응</b>시킨 참고 이미지입니다. 실제 증거물 촬영본 519장은 <b>유출 금지 조건부 허가</b>로 공개되지 않아, 관련 보도·SNS에 실린 이미지를 항목별로 연결했습니다. 원문 사진 목록은 <a href="https://www.instagram.com/p/DfD7G7oE3_V/" target="_blank" rel="noopener">도태우 변호사 인스타그램</a>에서 확인할 수 있습니다.</p><div class="phgrid">${cards}
</div><p class="phnote">※ 각 이미지는 <b>증거물 자체가 아닌 설명용 참고 이미지</b>이며, 이미지의 존재가 해당 의혹의 사실성을 뜻하지 않습니다. 15개 항목은 모두 참관인 제기 단계이고, 국과수·공소청 감정 회신은 2026.12.7 기준 공개되지 않았습니다.</p><div class="snsrow"><a href="https://www.instagram.com/p/DfD7G7oE3_V/" target="_blank" rel="noopener">도태우 인스타그램 — 15가지 원문</a><a href="https://www.facebook.com/doetaewoo" target="_blank" rel="noopener">도태우 페이스북</a><a href="https://blog.naver.com/dfgiyo/224458407694" target="_blank" rel="noopener">현장 검증 15가지 정리 (블로그)</a><a href="https://www.internettimes.co.kr/27/?bmode=view&amp;idx=175333063" target="_blank" rel="noopener">인터넷타임즈 10.30 보도</a><a href="https://www.jayupress.com/news/articleView.html?idxno=56305" target="_blank" rel="noopener">자유프레스 10.30</a><a href="https://m.dcinside.com/board/rightpolitics/1483545" target="_blank" rel="noopener">커뮤니티 확산 게시물</a></div></div></section>
<style>
#photos .phgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin:26px 0}
@media(max-width:960px){#photos .phgrid{grid-template-columns:1fr 1fr}}
@media(max-width:640px){#photos .phgrid{grid-template-columns:1fr}}
#photos .ph{background:var(--panel);border:1px solid var(--line);display:flex;flex-direction:column;transition:.2s}
#photos .ph:hover{border-color:rgba(224,65,63,.5);transform:translateY(-2px)}
#photos .phim{aspect-ratio:4/3;overflow:hidden;background:#0b0f16}
#photos .phim img{width:100%;height:100%;object-fit:cover;display:block;filter:saturate(.92)}
#photos .phb{padding:14px 15px 16px}
#photos .phn{font-family:'JetBrains Mono',monospace;font-size:10.5px;color:var(--red);letter-spacing:.06em}
#photos .phb h3{font-size:13.5px;font-weight:600;margin:4px 0 5px;letter-spacing:-.01em;line-height:1.45;color:var(--ink)}
#photos .phb p{font-size:12.2px;color:#939CA8;font-weight:300;line-height:1.6}
#photos .phs{display:block;margin-top:9px;font-size:10.5px;color:#5C6675}
#photos .phnote{font-size:12.5px;color:#848D99;border-top:1px solid var(--line);padding-top:14px;margin-top:6px;font-weight:300}
#photos .snsrow{display:flex;gap:9px;flex-wrap:wrap;margin-top:18px}
#photos .snsrow a{font-size:12.3px;border:1px solid var(--line);padding:8px 13px;color:var(--gold)}
</style>
`;

rw('liberty-archive.html', [
  ['EVIDENCE DOSSIER / 2026.11.20 기준 · 갱신 2026.11.23', 'EVIDENCE DOSSIER / 2026.12.7 기준 · 갱신 2026.12.7'],
  ['(11.20 기준)', '(12.7 기준)'],
  ['기준 2026. 11. 20. 05:00 KST · 갱신 2026. 11. 23.', '기준 2026. 12. 7. 23:00 KST · 갱신 2026. 12. 7.'],
  ['<li><a href="#posts">게시물 원문</a></li>', '<li><a href="#photos">증거 15 · 사진</a></li><li><a href="#posts">게시물 원문</a></li>'],
  ['<section id="posts">', photoSection + '<section id="posts">']
]);

/* ================= 3. liberty-report.html ================= */

rw('liberty-report.html', [
  ['<span>제2026-11호 · 2026. 11. 20. 21:00 KST</span>', '<span>제2026-12호 · 2026. 12. 7. 23:00 KST</span>'],
  ['기준 2026. 11. 20. 04:56 KST · 갱신 2026. 11. 23.', '기준 2026. 11. 20. 04:56 KST · 갱신 2026. 12. 7.'],
  ['2026년 11월 20일까지 공개된', '2026년 12월 7일까지 공개된'],
  ['<div class="seal">특검<br>검증<br>참관</div>',
   '<div class="seal">특검<br>검증<br>참관</div>\n<div class="disclaimer" style="margin:0 0 24px">12.7 갱신 — 특검 수사기간이 11.30에 30일 연장되어 2027.1.4까지 이어집니다. 15개 항목은 여전히 참관인 제기 단계이고, 국과수·공소청 감정 회신은 공개되지 않았습니다. 항목별 참고 사진은 <a href="liberty-archive.html#photos">증거 아카이브의 ‘증거 15 · 사진’</a>에 정리했습니다.</div>']
]);

/* ================= 4. date refresh on liberty.html / forensic.html ================= */

for (const f of ['liberty.html', 'forensic.html']) {
  rw(f, [
    ['갱신 2026. 11. 23.', '갱신 2026. 12. 7.'],
    ['갱신 2026.11.23', '갱신 2026.12.7'],
    ['기준일 2026.11.30', '기준일 2026.12.7'],
    ['2026.11.20 기준', '2026.12.7 기준'],
    ['기준 2026. 11. 20', '기준 2026. 12. 7']
  ]);
}

/* ================= 5. new detail page tl-1207.html ================= */

const tl = `<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>12.7 — 특검 연장 수사 2일차: 영장 11명 청구·1명 구속, 기소 0건</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@500;700&family=Noto+Sans+KR:wght@400;500;700;900&display=swap" rel="stylesheet">
<style>
:root{--ink:#14213D;--teal:#0F766E;--red:#DC2626;--line:rgba(20,33,61,.12)}
*{box-sizing:border-box}body{margin:0;background:#F7F7F5;color:var(--ink);font-family:'Noto Sans KR',system-ui,sans-serif;line-height:1.78;font-size:16px}
.wrap{max-width:820px;margin:0 auto;padding:0 20px}
.lnl{border-bottom:1px solid var(--line);background:#fff;font-size:13px}.lnl .wrap{display:flex;gap:10px;align-items:center;height:48px;flex-wrap:wrap}
.lnl a{color:var(--ink);text-decoration:none;font-weight:700}.lnl .sl{color:#9ca3af}.lnl .cur{color:var(--teal);font-weight:700}
header{background:linear-gradient(160deg,#14213D,#1d2f52);color:#fff;padding:52px 0 44px;margin-bottom:34px}
.kick{font-family:'IBM Plex Mono',monospace;font-size:11.5px;letter-spacing:.14em;color:#7dd3c0;font-weight:700;margin-bottom:12px}
h1{font-size:30px;line-height:1.34;font-weight:900;margin:0 0 14px;letter-spacing:-.02em}
header p{margin:0;color:rgba(255,255,255,.72);font-size:14.5px}
.meta{display:flex;gap:16px;flex-wrap:wrap;margin-top:18px;font-family:'IBM Plex Mono',monospace;font-size:11.5px;color:#7dd3c0}
h2{font-size:20px;font-weight:900;margin:34px 0 12px;padding-bottom:8px;border-bottom:2px solid var(--ink)}
p{margin:0 0 14px}li{margin-bottom:9px}
.box{background:#fff;border:1px solid var(--line);border-left:5px solid var(--teal);border-radius:12px;padding:16px 18px;margin:18px 0;font-size:14.5px}
.box.red{border-left-color:var(--red)}
table{width:100%;border-collapse:collapse;font-size:14px;background:#fff;margin:14px 0}
th,td{border:1px solid var(--line);padding:9px 11px;text-align:left;vertical-align:top}th{background:#f3f4f6;font-weight:700;font-size:13px}
.src{font-size:12.5px;color:#6b7280;margin-top:6px}
.src a{color:var(--teal);font-weight:700;text-decoration:none;border-bottom:1px solid rgba(15,118,110,.3)}
.tag{display:inline-block;font-family:'IBM Plex Mono',monospace;font-size:10px;font-weight:700;letter-spacing:.06em;padding:2px 6px;border-radius:4px;background:#eef2f1;color:#0F766E;margin-right:6px;vertical-align:2px}
.tag.n{background:#DC2626;color:#fff}
footer{border-top:1px solid var(--line);margin-top:44px;padding:26px 0 46px;font-size:12.5px;color:#6b7280}
.back{display:inline-flex;gap:6px;align-items:center;font-weight:700;color:var(--teal);text-decoration:none;margin-top:22px}
</style></head><body>
<div class="lnl"><div class="wrap"><a href="index.html">土 토지와 자유</a><span class="sl">/</span><a href="teukgeom.html">선관위 특검 수사 파일</a><span class="sl">/</span><span class="cur">상세</span></div></div>
<header><div class="wrap"><div class="kick">DOSSIER · 2026.12.7</div><h1>연장 수사 2일차 — 영장 11명 청구 중 1명 구속, 기소 0건</h1>
<p>11.24 첫 구속 이후 신병 확보는 사실상 멈췄고, 11.30 30일 연장으로 종료일이 2027.1.4로 옮겨졌다.</p>
<div class="meta"><span>기준 2026.12.7 23:00 KST</span><span>특검 출범 9.7 → 수사 92일째</span><span>수사 종료 2027.1.4</span></div></div></header>
<div class="wrap">
<h2>무엇이 바뀌었나</h2>
<p>11.18 구속영장 청구(8명) → 11.23 영장실질심사 → <b>11.24 1명 구속·7명 기각</b>으로 이어진 흐름이, 11.30 <b>수사기간 30일 연장</b>과 12.4 <b>입찰비리 업체 대표 3명 영장 전부 기각</b>으로 이어졌습니다. 12.6부터 연장 수사가 시작됐습니다.</p>
<table><tr><th>일자</th><th>내용</th><th>결과</th></tr>
<tr><td>11.18</td><td>선관위 직원 8명 구속영장 청구</td><td>청구</td></tr>
<tr><td>11.23</td><td>영장실질심사(서울중앙지법)</td><td>—</td></tr>
<tr><td>11.24</td><td>시도선관위 직원 1명 구속 / 7명 기각</td><td class="tag">구속 1</td></tr>
<tr><td>11.30</td><td>수사기간 30일 연장 결정·대통령·국회 보고</td><td>~2027.1.4</td></tr>
<tr><td>12.4</td><td>150억 입찰비리 업체 대표 3명 영장</td><td class="tag n">전부 기각</td></tr>
<tr><td>12.6</td><td>연장 수사 개시</td><td>진행</td></tr></table>
<div class="src"><a href="https://www.yna.co.kr/view/AKR20261124002551004">연합뉴스 11.24</a> · <a href="https://www.yna.co.kr/view/AKR20261130152951004">연합뉴스 11.30</a> · <a href="https://www.yna.co.kr/view/AKR20261204178652004">연합뉴스 12.5</a> · <a href="https://news.tvchosun.com/site/data/html_dir/2026/12/06/2026120690012.html">TV조선 12.6</a></div>

<h2>법원이 든 기각 사유</h2>
<p>11.24 기각 7명에 대해서는 “구속의 필요성 및 상당성을 인정하기 어렵다”, 12.4 업체 대표 3명에 대해서는 “범죄 혐의에 대한 소명이 부족하고, 수사 경과·수집된 증거자료에 비춰 증거 인멸이나 도망의 염려가 있다고 보기 어렵다”는 취지가 제시됐습니다. 특검은 “사실관계를 인정했다는 점을 들어 상급자 가담 여부를 숨긴 피의자까지 기각한 것은 납득하기 어렵다”며 <b>상급자 포함 재청구</b>를 검토한다고 밝혔습니다.</p>
<div class="src"><a href="https://www.yna.co.kr/view/AKR20261124002551004">연합뉴스 11.24</a> · <a href="https://www.kmib.co.kr/article/20261206500906">국민일보 12.6</a></div>

<h2>남은 쟁점</h2>
<ul>
<li><b>공추비(공명선거추진활동비)</b> — 12년치 무단 지급·예산자료 허위 기재 정황. 혐의 축은 국고 손실·허위공문서·업무상 횡령.</li>
<li><b>투표록·개표상황표 위·변조</b> — 11.24 구속된 1명의 혐의가 개표상황표 은닉·위조. 조직적 범행 여부가 쟁점.</li>
<li><b>투표용지 부족 사태</b> — 6·3 당시 67개 투표소 중단, 참정권 침해 책임 소재.</li>
<li><b>올공 247만 장 검증</b> — 이의 제기 700여 장은 국과수·공소청 감정 및 특검 추가 분석 대상. 12.7 기준 감정 회신 공개 없음.</li>
</ul>
<div class="box red"><b>확정 vs 미확정</b> — 12.7 기준 <b>기소 0건</b>, 구속 1명. 15개 증거 항목(도태우 변호사 정리)은 여전히 <b>참관인 제기 단계</b>이며, 이 페이지는 이를 확정 사실로 쓰지 않습니다.</div>

<h2>함께 보기</h2>
<p><a href="liberty-archive.html#photos">증거 아카이브 — 증거 15 · 사진과 그림</a> · <a href="teukgeom.html#timeline">특검 수사 파일 타임라인</a> · <a href="liberty-report.html">10.28 리포트</a></p>

<footer>디지털 대동법 연구소 · 자료 정리용 문서. 확정된 사실과 수사 중인 혐의를 구분해 표기합니다.<br>출처: 연합뉴스 · 한겨레 · 경향신문 · 한국경제 · 국민일보 · TV조선 · MBC (2026.11.24~12.6)<a class="back" href="teukgeom.html#timeline">← 타임라인으로</a></footer>
</div></body></html>`;

fs.writeFileSync(P('tl-1207.html'), tl, 'utf8');
console.log('--- tl-1207.html created ' + tl.length + ' bytes');

console.log('\n=== liberty.html date-ish lines ===');
const lh = fs.readFileSync(P('liberty.html'), 'utf8').split('\n');
lh.forEach((l, i) => { if (/2026\.\s?1[12]\.|11\.\d{1,2}\s?기준|갱신/.test(l)) console.log(i + 1 + ': ' + l.trim().slice(0, 160)); });
console.log('\n=== forensic.html date-ish lines ===');
const fh = fs.readFileSync(P('forensic.html'), 'utf8').split('\n');
fh.forEach((l, i) => { if (/2026\.\s?1[12]\.|11\.\d{1,2}\s?기준|갱신/.test(l)) console.log(i + 1 + ': ' + l.trim().slice(0, 160)); });
