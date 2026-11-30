const fs = require('fs');
const F = 'salriki.html';
let s = fs.readFileSync(F, 'utf8');
const orig = s;
const log = [];

function must(anchor, label){
  const i = s.indexOf(anchor);
  if(i < 0) throw new Error('MISSING: ' + label + ' :: ' + anchor.slice(0,60));
  return i;
}
function rep(anchor, to, label){
  const i = must(anchor, label);
  s = s.slice(0, i) + to + s.slice(i + anchor.length);
  log.push(label);
}
function cutRange(a, b, label){
  const i = must(a, label + ' [start]');
  const j = s.indexOf(b, i);
  if(j < 0) throw new Error('MISSING END: ' + label);
  const html = s.slice(i, j + b.length);
  s = s.slice(0, i) + s.slice(j + b.length);
  log.push(label + ' [cut]');
  return html;
}

/* ── 0. 백업 ── */
fs.writeFileSync('salriki.bak-1130.html', orig, 'utf8');

/* ── A. 상단 탭에서 '선관위 특검'만 제거 ── */
rep('<a class="tab" href="teukgeom.html" title="선관위 특검 수사 파일 (별도 페이지 · 기준일 2026.11.06)">선관위 특검</a>', '', 'A nav 선관위 특검 탭 제거');

/* ── B. 프레임 탭 제거 ── */
rep('<a class="tab" href="#/salriki#frame" data-page="salriki" data-anchor="frame">프레임</a>', '', 'B 프레임 탭 제거');

/* ── C. 골든타임 D-Day 카드 이동 (홈 → 살리기 히어로와 하나의 원칙 사이) ── */
const banner = (function(){
  const i = must('border:2px solid #FFD400', 'C 골든타임 배너');
  const start = s.lastIndexOf('<div ', i);
  const end = s.indexOf('</div>', i) + 6;
  const html = s.slice(start, end);
  s = s.slice(0, start) + s.slice(end);
  log.push('C 배너 홈에서 제거');
  return html;
})();
const calendar = (function(){
  const i = must('<section id="calendar">', 'C 캘린더');
  const end = s.indexOf('</section>', i) + 10;
  const html = s.slice(i, end);
  s = s.slice(0, i) + s.slice(end);
  log.push('C 캘린더 홈에서 제거');
  return html;
})();
const pIdx = must('<section id="principle">', 'C 원칙 섹션');
s = s.slice(0, pIdx) + banner + '\n\n' + calendar + '\n\n' + s.slice(pIdx);
log.push('C 캘린더 살리기 상단 삽입');

/* ── D. 프레임 섹션 전체 삭제 + 저항권 카드만 원칙으로 이동 ── */
(function(){
  const fs0 = must('<section id="frame">', 'D 프레임 섹션 시작');
  const fe = s.indexOf('</section>', fs0) + 10;
  const frameHtml = s.slice(fs0, fe);
  // 저항권 카드 추출
  const h = frameHtml.indexOf('<h3>저항권은 메뉴에 넣지 않습니다</h3>');
  if(h < 0) throw new Error('D 저항권 카드 없음');
  const cs = frameHtml.lastIndexOf('<div class="card">', h);
  const nextCard = frameHtml.indexOf('<div class="card">', h);
  const ce = nextCard > -1 ? nextCard : frameHtml.indexOf('</div>\n</section>');
  let card = frameHtml.slice(cs, ce);
  card = card.replace('<span class="tag frame">프레임</span>', '<span class="tag fact">원칙</span>');
  // 섹션 삭제
  s = s.slice(0, fs0) + s.slice(fe);
  log.push('D 프레임 섹션 삭제');
  // 원칙 섹션 안, 마지막 그리드 닫기 직전에 삽입
  const p0 = must('<section id="principle">', 'D 원칙 시작');
  const p1 = s.indexOf('</section>', p0);
  const gridClose = s.lastIndexOf('</div>', p1);
  s = s.slice(0, gridClose) + card.trim() + '\n' + s.slice(gridClose);
  log.push('D 저항권 카드 원칙으로 이동');
})();

/* ── E. 슬로건 붉은 강조 ── */
rep('<p class="slogan">안보는 빈틈없이. <b>재정</b>을 <b>책임</b> 있게. 권력은 헌법 안에.</p>',
    '<p class="slogan" style="color:#FF7B86;text-shadow:0 0 22px rgba(255,90,110,.38)">안보는 빈틈없이. <b style="color:#FF4D5E">재정</b>을 <b style="color:#FF4D5E">책임</b> 있게. 권력은 헌법 안에.</p>',
    'E 슬로건 레드 강조');

/* ── F. 맨 아래 11.2 업데이트 카드 삭제 ── */
cutRange('<aside class="upd1030"', '</aside>', 'F 11.2 업데이트 카드');

/* ── G. '재치는 문장에서, 신뢰는 각주에서' 노트 삭제 ── */
(function(){
  const i = must('재치는 문장에서, 신뢰는 각주에서', 'G 재치는 문장 노트');
  const st = s.lastIndexOf('<div class="note"', i);
  const en = s.indexOf('</div>', i) + 6;
  s = s.slice(0, st) + s.slice(en);
  log.push('G 문장 레드라인 노트 삭제');
})();

/* ── H. 특검 인력 카드의 '선관위 특검 수사 파일' 링크만 삭제 ── */
(function(){
  const i = must('특검 인력 — 파견 충원 지연', 'H 특검 인력 카드');
  const ls = s.indexOf('<a class="sw-file-link"', i);
  if(ls < 0) throw new Error('H 링크 없음');
  const le = s.indexOf('</a>', ls) + 4;
  s = s.slice(0, ls) + s.slice(le);
  log.push('H 특검 인력 카드 링크 삭제');
})();

/* ── I. 이슈 트래커 안 보임 수정: 클래스 부여는 CSS로 처리 + tk7에 클래스 추가 ── */
s = s.split('<div class="tk7">').join('<div class="tk7 tk-fix">');

/* ── J. 16대 → 22대 요구안 확장 ── */
rep('<h2>📌 16대 요구안</h2>', '<h2>📌 22대 요구안</h2>', 'J 제목 22대');
rep('<p class="sub">확인된 쟁점에서 도출한 정책 제안입니다. 확정된 법적 결론이 아닙니다.</p>',
    '<p class="sub">확인된 쟁점에서 도출한 정책 제안입니다. 11.30 트래커 42건을 다시 읽고 6개를 추가했습니다. 확정된 법적 결론이 아닙니다.</p>',
    'J 부제 갱신');
rep('>16대 요구안 보기</a>', '>22대 요구안 보기</a>', 'J 히어로 버튼');
const dAnchor = '<p>내부 제보 통로·신변 보호·보복 금지 — 신상 털기의 정반대 설계</p></div>';
rep(dAnchor, dAnchor + `

<div class="card"><span class="dnum">17</span><h3>선관위 수사 지휘계통 공개</h3><p>직원 구속영장·신병확보 단계에서 기관 차원의 지시가 있었는지 결재선·지시 기록 공개</p></div>
<div class="card"><span class="dnum">18</span><h3>투표록 원본·로그 보존</h3><p>위·변조 단서 확인 시 원본 파일·수정 이력·접속 로그를 즉시 보전하고 독립 검증단에 제공</p></div>
<div class="card"><span class="dnum">19</span><h3>감정 의뢰 전수 공개</h3><p>국과수·공소청 700여 장 의뢰 목록과 선별 기준·회신 결과 공개</p></div>
<div class="card"><span class="dnum">20</span><h3>예산 증액 근거 공개</h3><p>2027 예산 820.9조(+12.8%) 부처별 증액 사업의 산출근거·성과지표를 12.2 본심사 전 제출</p></div>
<div class="card"><span class="dnum">21</span><h3>항소·공소 지휘 기록</h3><p>대장동 항소 포기·공소취소 지휘의 결재 기록과 법리 검토 문서 공개</p></div>
<div class="card"><span class="dnum">22</span><h3>계수기·조달 전수 점검</h3><p>10년 수의계약 175억의 계약·납품·검수 기록 전수 공개와 이해충돌 점검</p></div>`, 'J 요구안 6개 추가');
rep('1호 국민동의청원 후보', '22대 요구안 · 1호 국민동의청원 후보', 'J 청원 후보 문구');

/* ── K. 문장 레드라인 추가 ── */
const rl = '<td class="good">출처 URL + 상태 배지 + “청구 중” 빈 칸 (빈 칸이 신뢰다)</td></tr>';
rep(rl, rl + `
<tr><td class="bad">“선관위 특검은 정치 보복”</td><td class="good">수사 대상·기한·연장 사유·영장 청구 내역을 문서로 공개 — 보복인지는 기록이 말한다</td></tr>
<tr><td class="bad">“계수기 업체가 여당과 연결됐다” (미확인 단정)</td><td class="good">계약 상대·금액·납품·검수 기록을 요구 — 이해충돌은 조달 기록으로 확인한다</td></tr>
<tr><td class="bad">“국과수 감정은 조작됐다”</td><td class="good">감정 의뢰 700여 장의 선별 기준과 회신 결과 공개를 요청한다</td></tr>
<tr><td class="bad">“항소 포기 = 유죄 인정”</td><td class="good">항소 포기·공소취소는 절차상 결정 — 지휘 기록과 법리 검토 문서를 요구한다</td></tr>
<tr><td class="bad">“예산 +12.8%는 낭비”</td><td class="good">부처별 증액 사업의 산출근거·성과지표·집행 실적을 12.2 본심사 전에 요구한다</td></tr>
<tr><td class="bad">“투표록이 고쳐졌으니 대선 무효”</td><td class="good">수정 이력·접속 로그·원본 보존 여부를 확인하고, 무효 여부는 절차로 판단한다</td></tr>`, 'K 레드라인 6행 추가');

/* ── L. 도장 깨기 확장 ── */
const lastChk = '<label><input type="checkbox">가짜뉴스 하나를 출처로 반박해 보기 (공유 전 3초 멈춤)</label>';
rep(lastChk, lastChk + `
<label><input type="checkbox">국민감사청구 300명 연서 요건 확인하고 1건 참여하기</label>
<label><input type="checkbox">국민동의청원 5만 명 요건 확인하고 1건 동의하기</label>
<label><input type="checkbox">투표록·계수기 관련 정보공개청구 1건 제출하기</label>
<label><input type="checkbox">2027 예산 증액 사업 1개 골라 산출근거 요구하기</label>
<label><input type="checkbox">지역구 의원에게 특검 수사기간 연장 의견 보내기</label>
<label><input type="checkbox">내가 공유한 게시물의 출처 1개 검증하고 정정하기</label>`, 'L 도장깨기 6개 추가');
rep('<p id="ptxt" class="sub">0 / 8 완료</p>', '<p id="ptxt" class="sub">0 / 14 완료</p>', 'L 카운터 14');
rep('<p class="sub">체크는 이 브라우저에만 저장됩니다. 하나씩 깨 보세요.</p>',
    '<p class="sub">체크는 이 브라우저에만 저장됩니다. 14개, 하나씩 깨 보세요.</p>', 'L 안내문');

/* ── M. 서식 + 청구서 마법사 통합 ── */
rep('<h3 class="sec">📄 바로 쓰는 서식</h3>',
`<h3 class="sec">📄 바로 쓰는 서식 × 🧾 청구서 마법사</h3>
<p class="sub" style="margin:-2px 0 14px">서식과 마법사를 한 칸에 합쳤습니다. ① 5문항으로 초안을 잡고 ② 아래 이슈별 초안을 펼쳐 ③ 접수처에 그대로 붙여넣으세요.</p>`,
'M 통합 헤더');
rep('<h3 class="sec">🧾 청구서 마법사 — 5문항이면 초안 완성</h3>',
    '<details class="wiz" open><summary>🧾 청구서 마법사 — 5문항이면 초안 완성</summary><div class="body">',
    'M 마법사 접기 시작');

/* ── N. 이슈별 청구 초안 ── */
const DRAFTS = `
</div></details>
<h3 class="sec" style="margin-top:30px">🗂 이슈별 청구 초안 — 펼쳐서 바로 쓰기</h3>
<p class="sub" style="margin-bottom:14px">트래커 42건을 7축으로 묶었습니다. 그중 지금 바로 낼 수 있는 12건은 초안까지 만들어 뒀습니다. <b style="color:#ffc94d">○○</b>는 채우는 자리이고, 접수 전에 사실관계·기한을 한 번 더 확인하세요.</p>
<div class="axmap"><table>
<tr><th>축</th><th>먼저 쓸 서식</th><th>접수처</th></tr>
<tr><td>🛡 안보</td><td>정보공개청구(국방부) · 국민동의청원 · 국민감사청구(방위사업)</td><td>open.go.kr · petitions.assembly.go.kr · bai.go.kr</td></tr>
<tr><td>💰 재정</td><td>예산 점검 요청서 · 정보공개청구(기재부) · 국민감사청구</td><td>open.go.kr · bai.go.kr</td></tr>
<tr><td>⚖ 헌정</td><td>국민동의청원 · 정보공개청구(법무부·선관위) · 국회 공개 요구</td><td>petitions.assembly.go.kr · open.go.kr</td></tr>
<tr><td>🔐 내 정보</td><td>정보공개청구(원본·로그) → 비공개 시 이의신청</td><td>open.go.kr</td></tr>
<tr><td>🗣 표현</td><td>국민동의청원 · 위헌 소지 시 헌법소원 안내</td><td>petitions.assembly.go.kr</td></tr>
<tr><td>🌱 미래세대</td><td>정보공개청구(기금) · 국민감사청구</td><td>open.go.kr · bai.go.kr</td></tr>
<tr><td>🤝 기본권</td><td>국민동의청원 · 국가인권위 진정</td><td>petitions.assembly.go.kr · humanrights.go.kr</td></tr>
</table></div>

<details class="draft"><summary>① 선관위 특검 — 직원 8명 구속영장 · 투표록 위·변조<span class="dm">11.18 · 11.23</span></summary><div class="body">
<p><b>국민동의청원</b> — 11.18 선관위 직원 8명(중앙 3·시도 5) 구속영장 청구, 11.23 영장실질심사에서 실시간 투표율 허위 입력·투표록 위·변조 혐의가 다뤄졌습니다. 요청: ① 특검 수사 대상·기한·연장 사유 공개 ② 기관 차원의 지시 여부 규명 ③ 투표록 원본·수정 이력 보전.</p>
<p><b>정보공개청구</b> — 중앙선거관리위원회 / ○○시·도선거관리위원회: 2026.○○.○○~11.30 투표록 원본 파일, 수정 이력, 접속 로그, 결재 문서, 내부 지시(메신저 포함) 목록. 일부 비공개 시 부분공개 요청.</p>
<p><b>국민감사청구</b> — 선관위는 감사원 감사 대상이 아니므로(헌재 2023헌라5) 선관위 자체를 대상으로는 낼 수 없습니다. 대신 선거사무를 위탁·지원한 ○○기관의 계약·집행을 대상으로 300명 연서 청구.</p>
<p class="hint">접수: petitions.assembly.go.kr · open.go.kr · bai.go.kr / 청원은 30일 내 5만 명 동의 시 상임위 회부.</p>
</div></details>

<details class="draft"><summary>② 계수기 담합 — 10년 수의계약 175억<span class="dm">11.18</span></summary><div class="body">
<p><b>국민동의청원</b> — 10년 수의계약 175억, 업체 2곳 사무실·주거지 수색(34명). 요청: 계약·검수·이해충돌 기록 전수 공개와 조달 방식 개편.</p>
<p><b>정보공개청구</b> — 조달청·○○선관위: 계약서, 수의계약 사유서, 검수조서, 업체 임원·지분 변동, 하자 처리 내역.</p>
<p><b>국민감사청구</b> — 300명 연서로 감사원에 계약·검수 부실 및 이해충돌 방지 의무 위반 감사 청구.</p>
</div></details>

<details class="draft"><summary>③ 투표록 조직적 수정 지시<span class="dm">11.4</span></summary><div class="body">
<p><b>국민동의청원</b> — “경찰 수사 전 사후 수정 지시” 단서, 10개 부서 44명 투입. 요청: 지시 계통과 책임 소재 규명.</p>
<p><b>정보공개청구</b> — 부서별 업무분장, 수정 권한 계정 목록, 서버 접근 로그, 사후 수정 내역 대장.</p>
<p><b>국민감사청구</b> — 선거사무 위탁·지원 기관의 전산 운영 실태 감사 청구.</p>
</div></details>

<details class="draft"><summary>④ 국과수·공소청 감정 의뢰 700여 장<span class="dm">11.8</span></summary><div class="body">
<p><b>국민동의청원</b> — 700여 장 분야별 선별 의뢰의 기준과 보전 조치 공개, 감정 결과의 독립 검증.</p>
<p><b>정보공개청구</b> — 의뢰 목록, 분야별 선별 기준, 회신 결과, 재감정 여부.</p>
<p><b>국민감사청구</b> — 감정 위탁 절차의 적정성과 예산 집행 감사 청구.</p>
</div></details>

<details class="draft"><summary>⑤ 2027 예산 820.9조 — 12.2 본심사<span class="dm">12.2</span></summary><div class="body">
<p><b>국민동의청원</b> — +12.8% 증액의 사업별 근거 공개와 특검 수사기간·예산 심사 일정 분리.</p>
<p><b>정보공개청구</b> — 부처별 산출근거서, 증액 사업 목록, 성과지표, 전년도 집행 실적.</p>
<p><b>국민감사청구</b> — 집행 후 300명 연서 감사 청구. 지금은 국회 예산 점검 요청서(항목 겨냥형)로.</p>
</div></details>

<details class="draft"><summary>⑥ 대장동 항소 포기 · 공소취소<span class="dm">11.30</span></summary><div class="body">
<p><b>국민동의청원</b> — 항소 포기·공소취소 지휘의 결재 기록과 법리 검토 문서 공개.</p>
<p><b>정보공개청구</b> — 법무부·대검: 지휘 기록, 회의록, 검토 의견. 비공개 결정 시 이의신청.</p>
<p><b>국민감사청구</b> — 검찰은 감사원 감사 대상이 아니므로 국회·공수처에 공개 요구.</p>
</div></details>

<details class="draft"><summary>⑦ 개헌 자문위 구성·운영<span class="dm">11.16</span></summary><div class="body">
<p><b>국민동의청원</b> — 자문위 구성·운영 규칙과 여야 합의체 구성 여부 공개.</p>
<p><b>정보공개청구</b> — 위원 명단, 회의록, 이해충돌 신고 내역.</p>
<p><b>국민감사청구</b> — 해당 없음. 국회 차원의 정보공개 요구로 대체.</p>
</div></details>

<details class="draft"><summary>⑧ 검찰청 폐지 · 중수청 인사<span class="dm">11.29</span></summary><div class="body">
<p><b>국민동의청원</b> — 인사 기준·검증 절차 공개와 이해충돌 점검.</p>
<p><b>정보공개청구</b> — 인사 기록, 심사 기준, 직무 관련 자료.</p>
<p><b>국민감사청구</b> — 감사원에 인사 운영 적정성 감사 청구.</p>
</div></details>

<details class="draft"><summary>⑨ 대북전단 금지 · 표현의 자유<span class="dm">기본권</span></summary><div class="body">
<p><b>국민동의청원</b> — 과잉금지·일몰·재검토 조항 명문화 요구.</p>
<p><b>정보공개청구</b> — 단속 기준, 적용 사례, 처분 내역.</p>
<p><b>국민감사청구</b> — 해당 없음. 위헌 소지가 있으면 헌법소원 안내.</p>
</div></details>

<details class="draft"><summary>⑩ 미래대응기금 162.3조<span class="dm">재정</span></summary><div class="body">
<p><b>국민동의청원</b> — 중복·성과 기준과 국회 통제 명문화.</p>
<p><b>정보공개청구</b> — 운용계획, 사업 목록, 선정 기준, 변경 이력.</p>
<p><b>국민감사청구</b> — 기금 운용 실태 감사 청구(300명 연서).</p>
</div></details>

<details class="draft"><summary>⑪ 지방교육재정교부금 개편<span class="dm">미래세대</span></summary><div class="body">
<p><b>국민동의청원</b> — 개편 목적·대체 재원·성과·승계 조항 공개.</p>
<p><b>정보공개청구</b> — 산정 자료, 시뮬레이션 결과, 학교별 영향.</p>
<p><b>국민감사청구</b> — ○○교육청 재정 운용 감사 청구.</p>
</div></details>

<details class="draft"><summary>⑫ 공수처 개편 · 사건 처리<span class="dm">헌정</span></summary><div class="body">
<p><b>국민동의청원</b> — 사건 배당·기각 사유 공개와 독립성 보장 장치.</p>
<p><b>정보공개청구</b> — 사건 처리 기록, 배당 기준, 기각 사유 목록.</p>
<p><b>국민감사청구</b> — 감사원에 사건 처리 적정성 감사 청구.</p>
</div></details>
`;
(function(){
  const i = must('비공개면 불복(이의신청·심판·소송)할 것인가?', 'N 마법사 마지막 카드');
  const g1 = s.indexOf('</div>', i) + 6;
  const g2 = s.indexOf('</div>', g1) + 6;
  s = s.slice(0, g2) + DRAFTS + s.slice(g2);
  log.push('N 이슈별 청구 초안 삽입');
})();

/* ── O. 스타일 보강 ── */
const CSS = `<style id="fix1130">
.lnl-sal #issues .tk7,.lnl-sal #issues .tk7 h3,.lnl-sal #issues .tk7 td,.lnl-sal #issues .tk7 b{color:#14213D}
.lnl-sal #issues .tk-fix,.lnl-sal #issues .tk-fix div,.lnl-sal #issues .tk-fix p,.lnl-sal #issues .tk-fix li,.lnl-sal #issues .tk-fix h3{color:#14213D}
.lnl-sal #issues .tk-fix div[style*="font-weight:800"]{color:#14213D}
.lnl-sal details.wiz{background:rgba(255,255,255,.045);border:1px solid rgba(60,240,197,.28);border-radius:14px;padding:16px 18px;margin:18px 0}
.lnl-sal details.wiz>summary{color:#3cf0c5;font-weight:800;font-size:16px;cursor:pointer}
.lnl-sal details.draft{background:rgba(255,255,255,.045);border:1px solid rgba(255,255,255,.14);border-radius:12px;padding:12px 16px;margin:10px 0}
.lnl-sal details.draft>summary{font-weight:800;color:#e6ecff;cursor:pointer}
.lnl-sal details.draft .body p{font-size:14px;color:#c4cce0;margin:8px 0}
.lnl-sal details.draft .body b{color:#3cf0c5}
.lnl-sal details.draft .dm{font-weight:700;font-size:11px;color:#ffc94d;margin-left:8px}
.lnl-sal .axmap table{font-size:12.5px}
.lnl-sal .axmap td,.lnl-sal .axmap th{color:#c4cce0}
.lnl-sal .hint{font-size:12px;color:#8b949e}
.lnl-sal #calendar .cd{display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(220px,1fr))}
.lnl-sal #calendar .num{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:46px;font-weight:800;color:#3cf0c5;line-height:1.05}
.lnl-sal #calendar .card h3{font-size:16px;margin:6px 0 6px}
.lnl-sal #calendar .card p{color:#c4cce0}
.lnl-sal #calendar .card-more{display:inline-block;margin-top:8px;font-size:13px;font-weight:700;color:#3cf0c5}
.lnl-sal #calendar .dd-date b{color:#9fb0cf}
</style>
</head>`;
rep('</head>', CSS, 'O 스타일 주입');

/* ── 저장 ── */
fs.writeFileSync(F, s, 'utf8');

/* ── 검증 ── */
const chk = {
  'frame 섹션 없음': !s.includes('id="frame"'),
  '프레임 탭 없음': !s.includes('data-anchor="frame"'),
  'upd1030 없음': !s.includes('upd1030'),
  '재치는 노트 없음': !s.includes('재치는 문장에서'),
  '22대 요구안': s.includes('22대 요구안'),
  'dnum 22 있음': s.includes('<span class="dnum">22</span>'),
  '레드라인 6행': s.includes('투표록이 고쳐졌으니 대선 무효'),
  '도장깨기 14': s.includes('0 / 14 완료'),
  '통합 헤더': s.includes('바로 쓰는 서식 × 🧾 청구서 마법사'),
  '초안 12개': (s.match(/<details class="draft">/g)||[]).length === 12,
  'calendar 1개': (s.match(/<section id="calendar">/g)||[]).length === 1,
  'calendar 살리기 안': s.indexOf('<section id="calendar">') > s.indexOf('id="page-salriki"'),
  'teukgeom 링크 2개': (s.match(/href="teukgeom\.html"/g)||[]).length === 2,
  '특검인력 링크 제거': (s.match(/sw-file-link/g)||[]).length === 1,
  '저항권 원칙 안': s.indexOf('저항권은 메뉴에 넣지 않습니다') > s.indexOf('id="principle"') && s.indexOf('저항권은 메뉴에 넣지 않습니다') < s.indexOf('id="issues"'),
  '슬로건 레드': s.includes('FF7B86')
};
const bad = Object.keys(chk).filter(k => !chk[k]);
fs.writeFileSync('_edit1130.report.txt', JSON.stringify({bytes: orig.length + ' -> ' + s.length, steps: log, checks: chk, failed: bad}, null, 2), 'utf8');
if (bad.length) { console.error('FAILED: ' + bad.join(' | ')); process.exit(1); }
console.log('OK');
console.log('size ' + orig.length + ' -> ' + s.length);
console.log(JSON.stringify(log, null, 1));
