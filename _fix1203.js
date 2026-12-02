/* _fix1203.js — 2026-12-03 일괄 패치
   1) 주권자 감시 탭 → juguon-watch.html (전 페이지)
   2) 2027 예산안 가결(12.2) 내용 추가: salriki/index/dday-budget/issue-08/issue-32/issue-tracker-1130
   3) 조작기소 특검 임명(11.30, 이임성) 내용 추가: jojakkiso factsheet/salriki/index/issue-41/issue-tracker
   4) 청문회 관련 파일 ↔ 청문회 감시(dossier-index) 상호 연결
*/
const fs = require('fs');
const dir = 'C:/Users/hoyay/Downloads/landnliberty-2026-11-30';
const report = {};

/* ── 백업 (핵심 5파일) ───────────────────────────── */
const stamp = 'backup-2026-12-03';
['index.html','salriki.html','dossier-index.html','jojakkiso_teukgeom_factsheet.html','issue-tracker-1130.html'].forEach(f => {
  fs.copyFileSync(dir + '/' + f, dir + '/' + f.replace('.html', '.' + stamp + '.html'));
});

const files = fs.readdirSync(dir).filter(f =>
  f.endsWith('.html') && !f.startsWith('_') && !f.startsWith('index.backup') && !f.startsWith('salriki.backup') && !/backup-2026-12-03/.test(f) && f !== 'nul'
);

function apply(f, reps) {
  const p = dir + '/' + f;
  let s;
  try { s = fs.readFileSync(p, 'utf8'); } catch (e) { return; }
  const log = {};
  for (const r of reps) {
    const [from, to, mode] = r;
    let n = 0;
    if (mode === 'regex') {
      s = s.replace(from, () => { n++; return to; });
    } else {
      while (s.includes(from)) { s = s.replace(from, to); n++; if (n > 30) break; }
    }
    if (n) log[r[3] || String(n) + 'x'] = n;
  }
  if (JSON.stringify(log) !== '{}') {
    fs.writeFileSync(p, s, 'utf8');
    report[f] = log;
  }
}

/* ── 1. 주권자 감시 탭 리포인팅 (전 페이지) ────────── */
const NAV = [
  ["['watch','주권자 감시','dossier-index.html']", "['watch','주권자 감시','juguon-watch.html']", null, 'btvc-taps'],
  ['<a href="dossier-index.html" class="cur">주권자 감시</a>', '<a href="juguon-watch.html" class="cur">주권자 감시</a>', null, 'dock-cur'],
  ['href="dossier-index.html">주권자 감시</a>', 'href="juguon-watch.html">주권자 감시</a>', null, 'watch-tab'],
  ['<a class="st" href="dossier-index.html">청문회 감시</a>', '<a class="st" href="juguon-watch.html">감시 허브</a>          <a class="st" href="dossier-index.html">청문회 감시</a>', null, 'strow-hub'],
  ['<div class="mm-l">\n          <a href="dossier-index.html">청문회 감시</a>', '<div class="mm-l">\n          <a href="juguon-watch.html">감시 허브</a>\n          <a href="dossier-index.html">청문회 감시</a>', null, 'mm-hub'],
];

/* ── 2. 예산안 가결 카드 (salriki + index 공통) ────── */
const BUDGET_CARD_OLD = '<div class="card" data-p="fis"><span class="pillar">재정</span> <span class="tag press">보도</span> <span class="tag probe">진행</span> <span class="tag" style="background:#DC2626;color:#fff">11.30 NEW</span> <h3>2027 예산 820.9조 — 12.2 본심사, 특검 기한과 겹친다</h3><ul class="mc"><li>2027년 예산안은 820.9조 원(전년 대비 +12.8%)으로 편성됐고, 예결특위 종합정책질의가 11.4~5일 진행됐다.</li><li>12.2 본심사에 돌입한다. 같은 시기에 특검 1차 수사기한(12월 초)이 끝나 예산 심사와 수사 일정이 겹친다.</li><li>11.2 공추비 9.5억 원이 18개 부서에서 압수수색됐다. 예산 편성·집행 경위 자체가 수사 대상이 된 첫 사례다.</li><li>미래대응기금 162.3조 원, 지방교육재정교부금 개편은 본예산과 별도 트랙으로 심사된다.</li></ul><a class="card-more" href="issue-32.html">자세히 보기 ▸</a></div>';
const BUDGET_CARD_NEW = '<div class="card" data-p="fis"><span class="pillar">재정</span> <span class="tag fact">확정</span> <span class="tag probe">후속 진행</span> <span class="tag" style="background:#DC2626;color:#fff">12.03 갱신</span> <h3>2027 예산안 가결 — 총지출 825조, 법정 시한 내 처리(12.2)</h3><ul class="mc"><li>12.2 밤 본회의에서 2027년도 예산안 수정안이 가결됐다 — 찬성 181·반대 34·기권 36(연합뉴스 12.2).</li><li>정부 원안 820.9조에서 국회 심사로 6.2조 감액·10.3조 증액, 순증 +4.1조 → 총지출 825조(사상 최대, 2026 본예산 727.9조 대비 +13.3%).</li><li>여야는 12.2 오전 미래대응기금 신설을 포함한 예산 처리에 합의했다. 예산안 자동부의 제도 도입 이후 4번째 법정 시한 준수.</li><li>감시 포인트 — 감액 6.2조·증액 10.3조의 사업별 내역과 산출근거 공개 여부, 미래대응기금 운용권 통제 장치 명문화 여부.</li></ul><a class="card-more" href="issue-32.html">자세히 보기 ▸</a></div>';
const TK_ROW_OLD = '<td>지출 근거와 수사 일정이 같은 달에 겹침</td><td>12.2 본심사</td>';
const TK_ROW_NEW = '<td>지출 근거와 수사 일정이 같은 달에 겹침</td><td>12.2 가결(825조)</td>';
const RECAP_OLD = '<li>2027 예산안 <mark style="background:#FFE94A;color:#111">820.9조(+12.8%)</mark> — 예결특위 종합정책질의 11.4~5 진행 <a href="https://www.youtube.com/watch?v=9gph2ga6htw" style="color:#0F766E">국회 11.4</a></li>';
const RECAP_NEW = '<li>2027 예산안 <mark style="background:#FFE94A;color:#111">12.2 가결 — 총지출 825조 확정</mark>(원안 820.9조 → 감액 6.2조·증액 10.3조, 순증 +4.1조, 전년 대비 +13.3%) <a href="dday-budget.html" style="color:#0F766E">결과 →</a></li>';
const DDAY_H3_OLD = '<h3>2027 예산안 법정 처리기한</h3>';
const DDAY_H3_NEW = '<h3>2027 예산안 법정 처리기한 · 12.2 가결 완료</h3>';
const ISS41_LI_OLD = '<li>특검 수사 착수 여부, 공소취소 여부는 11.30 기준 확인되지 않았다.</li>';
const ISS41_LI_NEW = '<li>11.30 조작기소 특검 임명 완료 — 이재명 대통령이 민주당 추천 이임성(검사 출신) 변호사를 임명했다(기간 최장 200일·인력 최대 309명). 공소취소 여부는 여전히 미확인이며, <a href="jojakkiso_teukgeom_factsheet.html">팩트시트 →</a></li>';

const BIG_PATCHES = [
  [BUDGET_CARD_OLD, BUDGET_CARD_NEW, null, 'budget-card'],
  [TK_ROW_OLD, TK_ROW_NEW, null, 'tk7-row'],
  [RECAP_OLD, RECAP_NEW, null, 'recap-li'],
  [DDAY_H3_OLD, DDAY_H3_NEW, null, 'dday-h3'],
  [ISS41_LI_OLD, ISS41_LI_NEW, null, 'iss41-li'],
  ['<summary>⑤ 2027 예산 820.9조 — 12.2 본심사<span class="dm">12.2</span></summary>', '<summary>⑤ 2027 예산 820.9조 — 12.2 가결, 산출근거 공개<span class="dm">12.2</span></summary>', null, 'draft5'],
];

/* ── 3. salriki 골든타임 배너 ── */
const BANNER_OLD = '2027 예산안 처리(12.2)와 선관위 특검 1차 수사기한(12.5)이 다음 정례 브리핑 격입니다. 카운트다운부터 확인하세요.';
const BANNER_NEW = '2027 예산안은 12.2 본회의에서 가결(총지출 825조 확정)됐고, 다음 정례 브리핑 격은 선관위 특검 1차 수사기한(12.5)입니다.';

/* ── 4. 소형 이슈 페이지 삽입 블록 ── */
const BUDGET_RESULT = '<h2>12.2 결과 — 법정 시한 내 가결</h2><ul><li>12.2 밤 본회의에서 2027년도 예산안 수정안이 가결됐다 — 찬성 181·반대 34·기권 36(연합뉴스 12.2). 정부 원안 820조9,000억 원에서 국회 심사로 6조2,000억 감액·10조3,000억 증액, <b>순증 +4조1,000억</b> → 총지출 <b>825조</b>(사상 최대, 2026 본예산 727.9조 대비 +13.3%).</li><li>여야는 12.2 오전 <b>미래대응기금 신설</b>을 포함한 예산 처리에 합의했다. 예산안 자동부의 제도 도입 이후 4번째 법정 시한 준수.</li><li>후속 확인 — 감액·증액 16조5,000억의 사업별 내역·산출근거 공개 여부, 미래대응기금 운용권 통제 장치 명문화 여부.</li></ul>';
const TEUKGEOM_RESULT = '<h2>11.30~12.1 갱신 — 조작기소 특검 임명</h2><ul><li>이재명 대통령이 11.30 민주당 추천 <b>이임성</b> 변호사(64·사법연수원 21기·검사 출신)를 조작기소 특검으로 임명했다(KBS 11.30). 조국혁신당 추천 이정훈(판사 출신)은 탈락했고, 국민의힘은 추천을 거부했다.</li><li>수사 기간은 준비 20일 포함 최장 200일, 수사 인력은 파견 검사 20명 포함 최대 309명. \'공소 취소\' 조항은 수정안에서 삭제된 상태다.</li><li>이해충돌 논란 — 이재명 대통령의 경기도지사 재임 시절 경기도 고문변호사 이력. 청와대는 "민주당이 추천한 인사"라고 답했다(연합인포맥스 11.30).</li><li>수사팀 구성 난항 전망 — 공소청·중수청 인력 충원 문제, 재판 중 사건 기록 확보의 법적 한계, 동료 검사 수사 부담(한겨레 12.1). 자세히: <a href="jojakkiso_teukgeom_factsheet.html">\'조작기소 특검법\' 팩트시트 →</a></li></ul>';
const BUDGET08_RESULT = '<h2>12.3 갱신 — 가결로 확정</h2><p>12.2 밤 본회의에서 2027년도 예산안이 <b>총지출 825조</b>로 가결됐다 — 원안 820.9조에서 감액 6.2조·증액 10.3조, 순증 +4.1조, 2026 본예산 대비 +13.3%(연합뉴스 12.2). 이 페이지의 820.9조 표기는 이제 <b>정부 원안 기준값</b>이며, 국회 확정예산의 새 기준은 825조다.</p>';

/* ── 5. 조작기소 팩트시트 12.03 업데이트 섹션 ── */
const JOJAK_NEW_SEC = '<h2 style="font-size:22px;line-height:1.4;margin:0 0 12px">2026-12-03 업데이트 — 임명 완료: 특검은 이임성</h2><p style="font-size:14.5px;line-height:1.78;margin:0 0 14px">법 공포(11.19) 후 11일 만에 임명 시계가 멈췄다. 이재명 대통령은 <b>11.30</b> 민주당이 추천한 <b>이임성(64·사법연수원 21기)</b> 변호사를 \u2018윤석열 정권 검찰청·국가정보원·감사원 등 국가기관의 조작수사·조작기소 등 의혹의 진상규명을 위한 특별검사\u2019로 임명했다(청와대 김성완 대변인 공지). 조국혁신당 추천 이정훈(55·사법연수원 31기·판사 출신)은 탈락했고, 국민의힘은 애초 추천을 거부했다.</p><ul style="font-size:14px;line-height:1.85;margin:0 0 14px;padding-left:20px"><li><b>이임성 경력</b> — 한양대 법학과, 1989년 제31회 사법시험 합격. 서울중앙지검 부부장검사·울산지검 형사2부장·의정부지검 형사3부장을 거쳐 2009년부터 변호사. 법조윤리협의회 위원장 재직, 경기북부지변 회장·대한변협 총회의장 역임.</li><li><b>논란</b> — 이재명 대통령의 경기도지사 재임 시절 경기도 고문변호사 이력 → 이해충돌 논란. 청와대는 "청와대가 추천한 인사가 아니고 민주당이 추천한 인사"라고 답했다. 검찰 수사권 박탈 비판, 조희대 대법원장 탄핵 반대 성명 서명 사실도 공방의 소재다.</li><li><b>임무 규모</b> — 수사 대상 12건 중 이 대통령 관련 6건(쌍방울 대북송금, 대장동·위례·백현동 개발 비리, 대장동·백현동 허위사실 공표, 성남FC 불법 후원금, 김진성 위증교사, 경기도 법인카드 유용). 수사 인력은 파견 검사 20명 포함 최대 309명, 기간은 준비 20일 포함 최장 200일.</li><li><b>수사 착수 변수</b> — 공소청·중수청 출범 후 인력 충원 문제, 재판 중 사건 기록 확보의 법적 한계, 동료 검사 수사 부담으로 수사팀 구성 자체가 난항 예상(한겨레 12.1). 수사 착수 시점은 아직 공개되지 않았다.</li><li><b>공소취소</b> — 이용철 법무부 장관은 12.1 "공소 취소는 법과 원칙에 따라 검사들이 순리에 따라 처리할 것"이라고 재확인했다. \'공소취소\' 조항은 법안 수정 과정에서 삭제된 상태다.</li></ul><div style="background:#EEF1F0;border:1px solid #DCE2E0;border-left:5px solid #4C565E;padding:16px 18px;font-size:13.5px;line-height:1.7"><b>출처</b> — KBS 2026.11.30 속보 · 연합인포맥스 2026.11.30 · 한겨레 2026.12.01. 임명은 확정 사실이며, 수사 착수·수사 결과는 이후 갱신한다.</div>';

/* ── 6. 청문회 인덱스 상호연결 섹션 ── */
const DOSSIER_CROSS = '<section><div class="sec-head"><span class="sec-no">CROSS-LINKS</span><h2>관련 파일 · 바로가기</h2></div><a class="idx-card" href="issue-34.html"><div class="idx-head"><h3><span class="idx">SUMMARY · 살리기 이슈</span>2차 중폭 개각 — 5개 부처 후보자 검증 파일</h3><span class="stamp s-pend">요약본</span></div><div class="idx-body">대한민국 살리기 페이지의 이슈 요약본 — 이 인덱스의 5개 파일을 한 장으로.<span class="idx-open">파일 열기 → issue-34.html</span></div></a><a class="idx-card" href="lawyerline_factsheet.html"><div class="idx-head"><h3><span class="idx">FACTSHEET · 인사</span>이재명 재판 변호 라인 × 정부 요직 인사</h3><span class="stamp s-ctx">배경</span></div><div class="idx-body">청문회 대상 인사의 배경이 되는 변호 라인·요직 인사 팩트시트.<span class="idx-open">파일 열기 → lawyerline_factsheet.html</span></div></a><a class="idx-card" href="juguon-watch.html"><div class="idx-head"><h3><span class="idx">HUB · 주권자 감시</span>주권자 감시 허브</h3><span class="stamp s-fact">허브</span></div><div class="idx-body">청문회 감시 · 법률안-결정 감시 · 22대 국회 공개정보 추적을 묶는 상위 허브.<span class="idx-open">허브 열기 → juguon-watch.html</span></div></a><a class="idx-card" href="index.html"><div class="idx-head"><h3><span class="idx">HOME · 토지와 자유</span>토지와 자유 홈</h3><span class="stamp s-fact">홈</span></div><div class="idx-body">사이트 홈 — 노력의 열매는 개인에게, 땅의 이익은 국민에게.<span class="idx-open">홈으로 → index.html</span></div></a></section>\n</main>';
const CANDIDATE_CROSS = '<section style="padding-top:26px"><div class="sec-head"><span class="sec-no">CROSS-LINK</span><h2>청문회 감시</h2></div><p class="sec-desc">이 파일은 \u2018이재명 정부 2차 중폭 개각 — 청문회 대상 후보자 검증\u2019 시리즈의 일부다. 전체 인덱스는 <a href="dossier-index.html">청문회 감시 인덱스</a>, 감시 허브는 <a href="juguon-watch.html">주권자 감시</a>, 홈은 <a href="index.html">토지와 자유</a>에서.</p></section>\n</main>';
const NEON_CROSS = '<div class="note"><b>청문회 감시 연결</b> — 5개 부처 후보자 인사검증 파일의 전체 인덱스는 <a href="dossier-index.html">dossier-index.html</a>, 주권자 감시 허브는 <a href="juguon-watch.html">juguon-watch.html</a>, 홈은 <a href="index.html">index.html</a>에서.</div>';

/* ── 7. 트래커 12.03 갱신 섹션 ── */
const TRACKER_SEC = '<section>\n<h2><span class="num">06</span>2026.12.03 갱신 — 예산안 가결 · 조작기소 특검 임명</h2>\n<div class="note">\n<b>2027 예산안</b> — 12.2 밤 본회의 가결(찬성 181·반대 34·기권 36 — 연합뉴스). 총지출 825조(사상 최대, +13.3%) = 정부 원안 820.9조 − 6.2조 감액 + 10.3조 증액. 여야 합의로 미래대응기금 신설 포함, 예산안 자동부의 제도 도입 후 4번째 법정 시한 준수. 후속 점검: 사업별 감액·증액 내역·산출근거 공개, 미래대응기금 운용권 통제 장치.<br><br>\n<b>조작기소 특검</b> — 11.30 이재명 대통령, 민주당 추천 이임성(64·사법연수원 21기·검사 출신) 변호사 임명. 조국혁신당 추천 이정훈 탈락, 국민의힘 추천 거부. 수사대상 12건 중 대통령 관련 6건, 기간 준비 20일 포함 최장 200일, 인력 파견 검사 20명 포함 최대 309명. 이해충돌(경기도 고문변호사 이력)·재판 기록 확보 한계가 수사 착수부터 변수다. 자세히: <a href="jojakkiso_teukgeom_factsheet.html">\u2018조작기소 특검법\u2019 팩트시트 →</a>\n</div>\n</section>\n\n<footer>';

/* ═══════════ 실행 ═══════════ */
for (const f of files) {
  const isBig = (f === 'salriki.html' || f === 'index.html' || f === 'policy.html');
  const reps = [...NAV];
  if (f === 'salriki.html' || f === 'index.html') reps.push(...BIG_PATCHES);
  if (f === 'salriki.html') reps.push([BANNER_OLD, BANNER_NEW, null, 'banner']);
  if (f === 'dossier-index.html') reps.push([/\n<\/main>/, '\n' + DOSSIER_CROSS, 'regex', 'dossier-cross']);
  if (f === 'issue-32.html') reps.push([/<div class="nav2">/, BUDGET_RESULT + '\n<div class="nav2">', 'regex', 'iss32-result'], ['<span class="tag probe">11.04</span></div>', '<span class="tag probe">11.04</span> <span class="tag fact">12.2 가결</span></div>', null, 'iss32-tag']);
  if (f === 'issue-08.html') reps.push([/<div class="nav2">/, BUDGET08_RESULT + '\n<div class="nav2">', 'regex', 'iss08-result']);
  if (f === 'dday-budget.html') reps.push([/<div class="nav2">/, '<div class="note"><b>12.2 결과 — 법정 시한 내 가결.</b> 12.2 밤 본회의에서 2027년도 예산안 수정안이 가결됐다(찬성 181·반대 34·기권 36 — 연합뉴스 12.2). 정부 원안 820조9,000억 원에서 국회 심사로 6조2,000억 감액·10조3,000억 증액 → <b>총지출 825조</b>(사상 최대, 2026 본예산 대비 +13.3%). 여야는 미래대응기금 신설을 포함한 처리에 합의했고, 예산안 자동부의 제도 도입 이후 4번째 법정 시한을 지켰다. <b>후속 감시 포인트</b> — 감액·증액 16조5,000억의 사업별 내역·산출근거 공개, 미래대응기금 운용권 통제 장치.</div>\n<div class="nav2">', 'regex', 'dday-result'], ['<span class="tag fact">D-Day <b data-date="2026-12-02" data-date-format="full">2026년 12월 2일</b></span></div>', '<span class="tag fact">D-Day <b data-date="2026-12-02" data-date-format="full">2026년 12월 2일</b></span><span class="tag" style="background:rgba(46,107,79,.15);color:#7ee2b0">12.2 가결 — 총지출 825조</span></div>', null, 'dday-tag']);
  if (f === 'issue-41.html') reps.push([/<div class="nav2">/, TEUKGEOM_RESULT + '\n<div class="nav2">', 'regex', 'iss41-result'], [/<li><b>특검 수사 착수 여부.*?<\/li>/s, '<li>조작기소 특검은 11.30 임명(이임성)됐다. 수사 착수(수사팀 구성)는 진행 중이며, 공소취소 여부는 여전히 미확인이다.</li>', 'regex', 'iss41-li2']);
  if (f === 'issue-tracker-1130.html') reps.push([/<footer>/, TRACKER_SEC, 'regex', 'tracker-sec']);
  if (f === 'jojakkiso_teukgeom_factsheet.html') reps.push(
    ['<span class="stamp">갱신 <b>2026-11-30 00:45</b></span>', '<span class="stamp">갱신 <b>2026-12-03</b></span>', null, 'jojak-stamp'],
    [/<h2 style="font-size:22px;line-height:1\.4;margin:0 0 12px">2026-11-30 업데이트/, JOJAK_NEW_SEC + '<h2 style="font-size:22px;line-height:1.4;margin:0 0 12px">2026-11-30 업데이트', 'regex', 'jojak-sec'],
    [/<li><b>오늘\(11\.30\) 상태<\/b>.*?<\/li>/s, '<li><b>임명 결과(12.03 갱신)</b> — 11.30 이임성 특검 임명으로 확정됐다. 임명일·인적사항은 위 12.03 업데이트 섹션에 정리했고, 수사 착수 시점은 이후 갱신 대상이다.</li>', 'regex', 'jojak-status'],
    [/<li><b>특검 임명 시점<\/b>.*?<\/li>/s, '<li><b>특검 임명</b> — 완료(11.30, 이임성). 남은 것은 수사팀 구성과 수사 착수다.</li>', 'regex', 'jojak-remaining']
  );
  if (['kang-geumsil-dossier.html','lim-woong-soon.html','hong-ik-pyo.html','han-jun-ho.html','kang-yu-jung.html','lawyerline_factsheet.html'].includes(f) && !fs.readFileSync(dir + '/' + f, 'utf8').includes('dossier-index.html')) {
    reps.push([/\n<\/main>/, '\n' + CANDIDATE_CROSS, 'regex', 'candidate-cross']);
  }
  if (f === 'issue-34.html') reps.push([/<div class="nav2">/, NEON_CROSS + '\n<div class="nav2">', 'regex', 'iss34-cross']);
  apply(f, reps);
}

/* ── 검증 ── */
const check = {};
let leftover = 0, broken = 0;
for (const f of files) {
  const s = fs.readFileSync(dir + '/' + f, 'utf8');
  if (/btvc-js/.test(s) && /'watch','주권자 감시','dossier-index\.html'/.test(s)) { leftover++; check[f] = check[f] || {}; check[f].btvcLeft = true; }
  if (f !== 'juguon-watch.html' && /<html[\s>]/.test(s) === false) { broken++; console.log('BROKEN?', f); }
  if (f !== 'nul') {
    const bal = (s.match(/<a /g) || []).length;
    if (s.includes('<main') && !s.includes('</main>') && !/thread-archive/.test(f)) { broken++; console.log('MAIN-UNBALANCED', f); }
  }
}
console.log('=== FIX1203 REPORT ===');
console.log(JSON.stringify(report, null, 1));
console.log('leftover old watch links:', leftover);
console.log('broken files:', broken);
console.log('juguon-watch.html exists:', fs.existsSync(dir + '/juguon-watch.html'), fs.statSync(dir + '/juguon-watch.html').size, 'bytes');
