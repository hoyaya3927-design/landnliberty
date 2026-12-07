const fs = require('fs');
const path = require('path');
const dir = __dirname;
const P = f => path.join(dir, f);

/* ---------- 0. backup ---------- */
const BK = path.join(dir, 'backup', '1208');
if (!fs.existsSync(BK)) fs.mkdirSync(BK, { recursive: true });
for (const f of ['salriki.html', 'dday-teukgeom.html']) {
  if (fs.existsSync(P(f))) fs.copyFileSync(P(f), path.join(BK, f));
}
console.log('[backup] salriki.html, dday-teukgeom.html -> backup/1208');

function rw(f, reps) {
  if (!fs.existsSync(P(f))) { console.log('!! missing ' + f); return; }
  let s = fs.readFileSync(P(f), 'utf8');
  const before = s.length;
  const log = [];
  for (const [a, b] of reps) {
    const n = s.split(a).length - 1;
    if (n) s = s.split(a).join(b);
    log.push((n ? 'OK  x' + n : 'MISS    ') + ' :: ' + a.replace(/[\r\n]+/g, ' ').slice(0, 70));
  }
  fs.writeFileSync(P(f), s, 'utf8');
  console.log('--- ' + f + '  ' + before + ' -> ' + s.length);
  console.log('    ' + log.join('\n    '));
}

/* ================= 1. salriki.html ================= */

/* 1-1. 상단 골든타임 배너 — 12.7 기준으로 교체 */
const bannerOld = '지금이 골든타임</mark> — 2027 예산안은 12.2 본회의에서 가결(총지출 825조 확정)됐고, 다음 정례 브리핑 격은 선관위 특검 1차 수사기한(12.5)입니다.';
const bannerNew = '지금이 골든타임</mark> — 2027 예산안은 12.2 가결(총지출 825조, 준증분 4.1조는 국채 발행으로 충당)됐습니다. 선관위 특검은 30일 연장돼 <b>2027.1.4까지</b> 수사 중이고, 조작기소 특검(이임성)이 본수사에 들어갔으며, 내란 합동특수본이 출범해 대통령 12.4 방문 → 경찰청장 12.7 "수사 보고 받지 않아" 논란이 이어집니다. 조희대 대법원장 탄핵 추진(12.9 의총)과 국정원장 후보 국보법 발언(청문회 12.10 개시)까지 — 헌정질서·법치·안보·재정의 격전지가 한꺼번에 열렸습니다.';

/* 1-2. D-Day 카드 d4 — 1차 기한(만료) → 연장 기한 */
const d4old = '<div class="card"><div class="num" id="d4" data-dday="2026-12-05">-</div><h3>선관위 특검 1차 수사기한</h3><p class="dd-date"><b data-date="2026-12-05" data-date-format="full">2026년 12월 5일</b></p><a class="card-more" href="dday-teukgeom.html">자세히 보기 ▸</a></div>';
const d4new = '<div class="card"><div class="num" id="d4" data-dday="2027-01-04">-</div><h3>선관위 특검 연장 수사기한 · 30일 연장</h3><p class="dd-date"><b data-date="2027-01-04" data-date-format="full">2027년 1월 4일</b></p><a class="card-more" href="dday-teukgeom.html">자세히 보기 ▸</a></div>';

/* 1-3. 이슈 트래커 헤더 · 설명 — 12.7 보강판 */
const axH3old = '<h3>이슈 트래커 — 11.30 보강판</h3>';
const axH3new = '<h3>이슈 트래커 — 12.7 보강판</h3>';
const axSubold = '기존 30건을 전수 재점검하고, 10~12월 레거시 미디어·SNS에서 확인된 12건을 추가했습니다. 카드에는 핵심 4줄만, 전문은 \'자세히 보기\'에 있습니다.';
const axSubnew = '기존 30건을 전수 재점검하고, 10~12월 레거시 미디어·SNS에서 확인된 12건에 더해 12.7 기준 최신 동향(선관위 특검 연장 수사·내란 합동특수본·조작기소 특검 본수사·조희대 탄핵 추진·국정원장 후보 국보법 발언·825조 예산 후속)을 반영했습니다.';

/* 1-4. "오늘의 급소" 표 — 예산 행 완료 처리 + 12.7 신규 3행 */
const urgentOld = '<tr><td><a href="issue-32.html">2027 예산 820.9조 본심사</a></td><td>지출 근거와 수사 일정이 같은 달에 겹침</td><td>12.2 가결(825조)</td></tr>';
const urgentNew = urgentOld.replace('<td>12.2 가결(825조)</td>', '<td>완료 — 12.2 가결(825조, 준증분 국채 충당)</td>')
  + '<tr><td><a href="jojakkiso_teukgeom_factsheet.html">조작기소 특검 본수사</a></td><td>이미 기소된 재판의 공소유지를 뒤집을 수 있는 수사</td><td>특별수사관 구성 · 공소취소 여부</td></tr>'
  + '<tr><td>내란 합동특수본 — 대통령 방문 논란</td><td>수사기관 지휘선의 독립성이 견제 없이 재편되는가</td><td>50건 수사 진행 상황</td></tr>'
  + '<tr><td><a href="https://www.everynews.co.kr/news/articleView.html?idxno=48968" target="_blank" rel="noopener">조희대 대법원장 탄핵 추진</a></td><td>사법부 견제와 사법독립의 경계 — 헌정질서 시험대</td><td>12.9 민주당 의원총회</td></tr>';

/* 1-5. 트래커 표 — 헤더 기간, 예산 행 갱신, 12.7 신규 5행 */
const trkHeadOld = '<div class="hd">기존 30건 진행 업데이트 · 11.9 → 11.30</div>';
const trkHeadNew = '<div class="hd">기존 30건 진행 업데이트 · 11.9 → 12.7</div>';
const trkBudgetOld = '<tr><td>2027 예산 본심사</td><td>11.4~5 → 12.2</td><td>예산특위 질의 종료, 본회의 D-2</td>';
const trkBudgetNew = '<tr><td>2027 예산 본심사</td><td>11.4~5 → 12.2</td><td>완료 — 12.2 가결(825조, 준증분 4.1조 국채 충당)</td>';
const trkAnchorOld = '<td>10개 부서·44명 투입</td><td><a href="issue-31.html">열기</a></td></tr>';
const trkRows = trkAnchorOld
  + '<tr><td>선관위 특검 연장 수사</td><td>11.30 → 12.6</td><td>30일 연장 확정 — 2027.1.4까지 · 기소 0건, 구속영장 11명 청구 중 1명 발부</td><td><a href="tl-1207.html">열기</a></td></tr>'
  + '<tr><td>조작기소 특검 (이임성)</td><td>11.30</td><td>임명 — 12.4 특별수사관 추천 요청, 수사팀 구성 중(최장 200일)</td><td><a href="jojakkiso_teukgeom_factsheet.html">열기</a></td></tr>'
  + '<tr><td>내란 합동특수본</td><td>12.4 → 12.6</td><td>대통령 방문 · 추경호 대구시장 소환 — 12.7 경찰청장 "수사 보고 받지 않아"</td><td><a href="https://www.chosun.com/national/national_general/2026/12/07/SLKKTQGRXNBDHMDAMGOCJJJN7A/" target="_blank" rel="noopener">보도</a></td></tr>'
  + '<tr><td>국정원장 후보 강금실 — 국보법 발언</td><td>12.6 → 12.10</td><td>"폐지는 안보 지형상 현명한 선택 아냐" — 청문회 12.10 개시</td><td><a href="kang-geumsil-dossier.html">열기</a></td></tr>'
  + '<tr><td>조희대 대법원장 탄핵 추진</td><td>12.7</td><td>12.9 의원총회서 소추안 보고 후 발의 시점 결정</td><td><a href="https://www.everynews.co.kr/news/articleView.html?idxno=48968" target="_blank" rel="noopener">보도</a></td></tr>';

/* 1-6. 그리드 최상단에 12.7 신규 카드 6장 삽입 */
const GRID_ANCHOR = '<div class="grid" id="issueGrid">\n';
const cards = ''
/* 헌정 — 조희대 탄핵 */
+ '<div class="card" data-p="con"><span class="pillar">헌정·법치</span> <span class="tag probe">진행</span> <span class="tag" style="background:#DC2626;color:#fff">12.7 NEW</span> <h3>조희대 대법원장 탄핵 추진 — 사법부와 헌정질서의 갈림길</h3><ul class="mc"><li>민주당은 12·3 계엄 당시 헌정질서 수호 의무 방기·대법관 제청 거부·내란 재판 지연 등을 책임로 열거하며 12.9 의원총회에서 소추안 보고 후 발의 시점을 결정한다 — 김민석 "내란 청산과 헌정질서 회복을 위해 흔들림 없이 전진".</li><li>국민의힘은 "억지 탄핵이 기각되면 헌재가 아니라 민주당을 해체해야 한다"(장동혁)며 사법부 장악·대통령 재판 회피 시도로 규정 — 이기인 개혁신당 위원장은 8일째 단식 중.</li><li>법조계는 "재판 이유로의 사법독립 위협은 헌법질서 아래 용인될 수 없다"며 부장판사·단독판사 회의로 반발 — 탄핵 성립 여부와 헌재 절차가 향후 최대 격전지.</li></ul><a class="card-more" href="https://www.everynews.co.kr/news/articleView.html?idxno=48968" target="_blank" rel="noopener">에브리뉴스 12.7 보도 ▸</a> <a class="card-more" href="https://www.lawtimes.co.kr/news/articleView.html?idxno=230649" target="_blank" rel="noopener">법률타임즈 ▸</a></div>\n'
/* 헌정 — 내란특수본 */
+ '<div class="card" data-p="con"><span class="pillar">헌정·법치</span> <span class="tag press">보도</span> <span class="tag probe">진행</span> <span class="tag" style="background:#DC2626;color:#fff">12.7 NEW</span> <h3>내란 합동특수본 출범 — 대통령 방문 \'수사 개입\' 논란</h3><ul class="mc"><li>이 대통령이 12.4 내란특수본 사무실을 방문(중수청장·경찰청장 동석)했고, 특수본은 방문 이틀 만인 12.6 추경호 대구시장을 소환조사했다.</li><li>김종철 경찰청장은 12.7 "격려 차원 방문"이며 "특수본 수사 진행사항은 경찰청장과 수사본부장도 보고받지 않는다"고 해명 — 야당은 "노골적인 수사 개입·내란 몰이 중독"이라 비판.</li><li>특수본은 2차 종합특검 46건 + 3대 특검 인계 4건 등 총 50건을 수사 중(통일교 관련 1건은 중수청 전담) — 수사 독립성 확보 장치의 실효성이 쟁점.</li></ul><a class="card-more" href="https://www.chosun.com/national/national_general/2026/12/07/SLKKTQGRXNBDHMDAMGOCJJJN7A/" target="_blank" rel="noopener">조선일보 12.7 ▸</a> <a class="card-more" href="https://www.newdaily.co.kr/site/data/html/2026/12/07/2026120750162.html" target="_blank" rel="noopener">뉴데일리 12.7 ▸</a></div>\n'
/* 헌정 — 조작기소 특검 */
+ '<div class="card" data-p="con"><span class="pillar">헌정·법치</span> <span class="tag probe">진행</span> <span class="tag" style="background:#DC2626;color:#fff">12.7 NEW</span> <h3>조작기소 특검 본수사 — 공소유지·공소취소가 새 쟁점</h3><ul class="mc"><li>이임성 특검(11.30 임명)이 12.4 조순열 서울지변회장에 특별수사관 추천을 요청하는 등 수사팀 구성에 속도 — 20일 준비 후 최장 200일 수사.</li><li>수사대상 12건 중 6건은 이재명 대통령이 기소된 사건(취임 후 재판 중단), 대장동 민간업자(항소심)·탈북어민 강제북송(상고심) 등은 재판이 진행 중.</li><li>특검 결론이 공소사실의 증거를 뒤집으면 국가기관이 법정에서 모순되는 주장을 펼치게 돼 공소유지가 어려워지고, 공소취소 논의로 이어질 수 있다 — 법치주의의 양면 시험.</li></ul><a class="card-more" href="jojakkiso_teukgeom_factsheet.html">팩트시트 ▸</a> <a class="card-more" href="https://www.khan.co.kr/article/202612071414001" target="_blank" rel="noopener">경향 12.7 ▸</a></div>\n'
/* 안보 — 강금실 */
+ '<div class="card" data-p="sec"><span class="pillar">안보</span> <span class="tag press">보도</span> <span class="tag" style="background:#DC2626;color:#fff">12.7 NEW</span> <h3>강금실 국정원장 후보 "국보법 폐지는 안보 지형상 현명한 선택 아냐"</h3><ul class="mc"><li>후보자가 12.6 국정원 입장문에서 "남북 군사 대치, 북한 핵 위협 등 국가안보에 대한 실질적 위협이 상시 도사리고 있는 상황"이라며 국가보안법 폐지 반대 입장을 표명.</li><li>여야가 국보법 폐지·유지를 두고 정면 대립하는 가운데 인사청문회는 12.10 개시 — 국가 안보 기본 노선을 가르는 논쟁이 청문회 최대 쟁점으로 부상.</li></ul><a class="card-more" href="kang-geumsil-dossier.html">인사 도시어전 ▸</a> <a class="card-more" href="https://www.yna.co.kr/amp/view/AKR20261206045051001" target="_blank" rel="noopener">연합뉴스 12.6 ▸</a></div>\n'
/* 안보 — 4자 비핵화 제안 */
+ '<div class="card" data-p="sec"><span class="pillar">안보</span> <span class="tag press">보도</span> <span class="tag" style="background:#DC2626;color:#fff">12.7 NEW</span> <h3>한·미·일·중 전문가 "북핵 중단부터" — 4자 협력·단계적 비핵화 제안</h3><ul class="mc"><li>4국 전문가들이 12.7 북핵 문제 해결을 위한 4자 협력과 \'북핵 중단에서 출발하는 단계적 비핵화\' 제안을 내놓았다.</li><li>북한 핵 위협이 상시화된 안보 지형에서 주변 4국 협력의 현실성과 한반도 주도권이 함께 논의된다.</li></ul><a class="card-more" href="https://www.sandtimes.co.kr/news/articleView.html?idxno=5381" target="_blank" rel="noopener">모래시계 12.7 ▸</a></div>\n'
/* 재정 — 825조 후속 */
+ '<div class="card" data-p="fis con"><span class="pillar">재정·헌정</span> <span class="tag fact">확정</span> <span class="tag" style="background:#DC2626;color:#fff">12.7 NEW</span> <h3>825조 예산 가결 후속 — 준증분 4.1조는 국채 발행으로 충당</h3><ul class="mc"><li>12.2 가결된 2027년 예산(총지출 825.3조)은 정부안(820.9조)보다 4.1조 늘었고, 준증분은 국채 발행으로 충당 — 증액 재원의 후계 부담 구조가 새 쟁점.</li><li>민주당은 12.7 자본시장 안정화·친밀 범죄 대응·주거 불안 해소 등을 이유로 12월 임시국회 소집을 국회의장에게 요청 — 가결 후속 민생 입법이 다음 격전지.</li></ul><a class="card-more" href="dday-budget.html">D-Day 보기 ▸</a> <a class="card-more" href="https://www.jodaleconomy.com/news/articleView.html?idxno=3712" target="_blank" rel="noopener">조달경제 12.7 ▸</a></div>\n';

/* ================= 2. dday-teukgeom.html — 연장 기준 갱신 ================= */

const ddReps = [
  ['<title>선관위 특검 1차 수사기한 — 상세 · 땅과 자유</title>', '<title>선관위 특검 연장 수사기한 — 상세 · 땅과 자유</title>'],
  ['<h1>선관위 특검 1차 수사기한</h1>', '<h1>선관위 특검 연장 수사기한 · 30일 연장</h1>'],
  ['<b data-date="2026-12-05" data-date-format="full">2026년 12월 5일</b>', '<b data-date="2027-01-04" data-date-format="full">2027년 1월 4일</b>'],
  ['</div>\n<div class="nav2"><a href="dday-budget.html">',
   '</div><div class="body"><p><b>12.7 기준 갱신</b> — 11.30 결정으로 30일 연장돼 <b>2027.1.4</b>까지 수사가 이어집니다(대통령·국회 연장 사유 보고 완료). 연장 수사 2일차인 12.7 기준 <b>기소 0건</b>, 선거용품 비리 3명을 포함해 구속영장 <b>11명 청구 중 1명</b>만 발부됐고, 특검은 <b>상급자(익선) 구속영장 재청구</b>와 공축비·투표록 위·변조 자금 흐름 추적을 이어갑니다. <a href="tl-1207.html">12.7 타임라인 상세 ▸</a> <a href="teukgeom.html">특검 메인 ▸</a></p></div>\n<div class="nav2"><a href="dday-budget.html">'],
  ['기준일 2026.11.06', '기준일 2026.12.07']
];

/* ================= 실행 ================= */

rw('salriki.html', [
  [bannerOld, bannerNew],
  [d4old, d4new],
  [axH3old, axH3new],
  [axSubold, axSubnew],
  [urgentOld, urgentNew],
  [trkHeadOld, trkHeadNew],
  [trkBudgetOld, trkBudgetNew],
  [trkAnchorOld, trkRows],
  [GRID_ANCHOR, GRID_ANCHOR + cards]
]);

rw('dday-teukgeom.html', ddReps);

/* ================= 3. axes 필터 카운트 재계산 ================= */

(() => {
  const s = fs.readFileSync(P('salriki.html'), 'utf8');
  const g0 = s.indexOf('id="issueGrid"');
  const g1 = s.indexOf('<div class="s119"', g0);
  if (g0 < 0 || g1 < 0) { console.log('axes: grid bounds not found'); return; }
  const grid = s.slice(g0, g1);
  const counts = {};
  for (const k of ['sec', 'fis', 'con', 'me', 'exp', 'future', 'rights']) {
    counts[k] = (grid.match(new RegExp('data-p="[^"]*\\b' + k + '\\b', 'g')) || []).length;
  }
  const LABELS = [['안보', 'sec'], ['재정', 'fis'], ['헌정', 'con'], ['내 정보', 'me'], ['표현', 'exp'], ['미래세대', 'future'], ['기본권', 'rights']];
  let out = s;
  let changed = 0;
  for (const [label, key] of LABELS) {
    const re = new RegExp('(<' + 'b>' + label + ' <span style="color:#DC2626">)(\\d+)(</span></b>)');
    const m = out.match(re);
    if (m) {
      if (+m[2] !== counts[key]) { changed++; console.log('axes ' + label + ': ' + m[2] + ' -> ' + counts[key]); }
      out = out.replace(re, '$1' + counts[key] + '$3');
    } else console.log('axes MISS: ' + label);
  }
  fs.writeFileSync(P('salriki.html'), out, 'utf8');
  console.log('axes recount done, changed=' + changed + ' counts=' + JSON.stringify(counts));
})();
