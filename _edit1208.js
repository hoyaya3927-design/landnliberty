const fs = require('fs');
const path = require('path');
const dir = __dirname;
const P = f => path.join(dir, f);

/* ---------- 0. backup ---------- */
const BK = path.join(dir, 'backup', '1208');
if (!fs.existsSync(BK)) fs.mkdirSync(BK, { recursive: true });
const TARGETS = ['dossier-index.html','kang-geumsil-dossier.html','lim-woong-soon.html','hong-ik-pyo.html','han-jun-ho.html','kang-yu-jung.html'];
for (const f of TARGETS) {
  if (fs.existsSync(P(f))) fs.copyFileSync(P(f), path.join(BK, f));
}
console.log('[backup] up to 6 files -> backup/1208');

/* ---------- 1. timeline + schedule block ---------- */
const TML1207 = `<!-- tml1207:start -->
<div class="tml1126" aria-label="청문회 타임라인 2026년 12월 7일 기준">
  <div class="tml1126-h"><span>TIMELINE · 12.7 기준</span><span class="tml1126-note">청문회 D-3 · 12.10 개시</span></div>
  <div class="tml1126-row"><time datetime="2026-11-23">11.23</time><p><b>5개 부처 장관 후보자 동시 지명</b><small>국가정보원·외교부·통일부·행정안전부·문화체육관광부 5인. 인사검증 파일 작성 착수.</small></p></div>
  <div class="tml1126-row"><time datetime="2026-11-26">11.26</time><p><b>인사청문 요청서 대통령 재가</b><small>요청서가 국회로 넘어가면 접수일부터 20일 이내에 청문회를 열어야 한다.</small></p></div>
  <div class="tml1126-row"><time datetime="2026-12-01">12.1</time><p><b>인사청문요청안 국회 접수 — 재산·병역·납세 자료 공개</b><small>강유정 후보자 소유 아파트가 2013년 4월 소득세 체납으로 압류됐던 이력이 이 자료에서 확인됐다.</small></p></div>
  <div class="tml1126-row"><time datetime="2026-12-02">12.2</time><p><b>청문회 일정 확정 — 10·11·14일</b><small>12.10 한준호(행안위)·임웅순(외통위) / 12.11 강유정(문체위)·강금실(정보위) / 12.14 홍익표(외통위).</small></p></div>
  <div class="tml1126-row"><time datetime="2026-12-04">12.4</time><p><b>한준호 학력·이력 기재 논란 확산</b><small>‘기억의 착오’ 대 ‘의도적 경력 과장’ 공방으로 번지며 청문 정국의 최대 쟁점으로 부상.</small></p></div>
  <div class="tml1126-row"><time datetime="2026-12-06">12.6</time><p><b>강금실, 국보법 폐지론 첫 후퇴 · 홍익표 경력 누락 보도</b><small>강 후보자는 입장문에서 “안보 지형상 폐지는 현명한 선택 아니다”라고 밝혔다. 홍 후보자는 대관 지원 업체 고문 경력이 청문요청안에서 빠진 것으로 보도됐다.</small></p></div>
  <div class="tml1126-row"><time datetime="2026-12-07">12.7</time><p><b>국민의힘, 강금실·한준호 ‘낙마 1순위’ 지목 — 임명 반대 공식화</b><small>청문회 ‘슈퍼위크’를 하루 앞두고 야당이 두 후보자에 대한 집중 공세를 예고했다. <b>D-3</b>.</small></p></div>
</div>
<div class="tml1207tab" aria-label="후보자별 청문회 일정 2026년 12월">
  <div class="tml1207tab-h"><span>HEARING SCHEDULE · 5인</span><span>2026. 12. 10. ~ 12. 14. · 12.7 기준</span></div>
  <div class="tml1207tab-scroll">
  <table>
    <thead><tr><th>후보자</th><th>지명 부처</th><th>청문회</th><th>소관 위원회</th><th>12.7 기준 핵심 쟁점</th><th>D-day</th></tr></thead>
    <tbody>
      <tr><td><b>한준호</b></td><td>행정안전부</td><td>12.10 (목)</td><td>행정안전위</td><td>학력·이력 기재 논란, 언론 외압·정치자금 고발, 잦은 주소지 이전</td><td class="dday">D-3</td></tr>
      <tr><td><b>임웅순</b></td><td>외교부</td><td>12.10 (목)</td><td>외교통일위</td><td>폐지된 석사장교 병역 특혜, 장모집 무상거주, 한미 안보협의 지연</td><td class="dday">D-3</td></tr>
      <tr><td><b>강유정</b></td><td>문화체육관광부</td><td>12.11 (금)</td><td>문화체육관광위</td><td>세금 체납 아파트 압류 이력, 속기록 삭제·명예훼손 고소</td><td class="dday">D-4</td></tr>
      <tr><td><b>강금실</b></td><td>국가정보원</td><td>12.11 (금)</td><td>정보위</td><td>국보법 폐지론 번복, 방첩 무경험, 친중·중국 관련 이력</td><td class="dday">D-4</td></tr>
      <tr><td><b>홍익표</b></td><td>통일부</td><td>12.14 (월)</td><td>외교통일위</td><td>대관업체 고문 경력 누락, 자기표절 의혹, 재산 64.9억</td><td class="dday">D-7</td></tr>
    </tbody>
  </table>
  </div>
  <p class="tml1207tab-note">청문회는 12.10 한준호·임웅순을 시작으로 12.11 강유정·강금실, 12.14 홍익표 순으로 열린다. 대통령의 인사청문요청서 재가(11.26) 기준 20일 법정 시한은 12.16이며, 5인 모두 그 이전에 청문회를 마친다.</p>
</div>
<style>
.tml1207tab{margin-top:22px;border:1.5px solid var(--ink);background:var(--card)}
.tml1207tab-h{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:10px 16px;border-bottom:1.5px solid var(--ink);font-family:'IBM Plex Mono',monospace;font-size:10.5px;letter-spacing:.16em;color:var(--navy);background:rgba(29,46,78,.05)}
.tml1207tab-scroll{overflow-x:auto}
.tml1207tab table{width:100%;border-collapse:collapse;font-size:13.5px;min-width:720px}
.tml1207tab th,.tml1207tab td{border-bottom:1px dashed var(--line);padding:11px 12px;text-align:left;vertical-align:top}
.tml1207tab th{font-family:'IBM Plex Mono',monospace;font-size:10.5px;letter-spacing:.1em;color:var(--ink-soft);font-weight:600;background:rgba(29,46,78,.03)}
.tml1207tab tr:last-child td{border-bottom:none}
.tml1207tab td.dday{font-family:'IBM Plex Mono',monospace;font-weight:700;color:var(--stamp);white-space:nowrap}
.tml1207tab-note{margin:0;padding:11px 16px;font-size:12.5px;color:var(--ink-soft);border-top:1.5px solid var(--ink)}
</style>
<!-- tml1207:end -->`;

/* ---------- 2. dossier-index.html ---------- */
(function indexPatch() {
  let s = fs.readFileSync(P('dossier-index.html'), 'utf8');
  const before = s.length;

  const a = s.indexOf('<!-- tml1126:start -->');
  const bEnd = '<!-- tml1126:end -->';
  const b = s.indexOf(bEnd);
  if (a >= 0 && b > a) {
    s = s.slice(0, a) + TML1207 + s.slice(b + bEnd.length);
    console.log('[index] timeline block replaced');
  } else { console.log('[index] !! timeline block not found'); }

  const ops = [
    [/갱신 2026\. 12\. 03\./g, '갱신 2026. 12. 07.', 'topbar date'],
    [/청문회 일정은 아직 공고되지 않았다\(2026\. 12\. 03\. 갱신\)\./,
     '청문회 일정은 확정됐다 — 12.10 한준호·임웅순, 12.11 강유정·강금실, 12.14 홍익표(2026. 12. 07. 갱신).', 'hero-sub'],
    [/<dd>청문회 대기<small>요청서 11\.26 재가 · 일정 미공고<\/small><\/dd>/,
     '<dd>청문회 D-3<small>12.10~14 · 5인 일정 확정</small></dd>', 'status meta'],
    [/<dt>파일 수<\/dt><dd>5건/, '<dt>파일 수</dt><dd>5건', 'noop']
  ];
  for (const [re, to, label] of ops) {
    const n = (s.match(re) || []).length;
    if (n) s = s.replace(re, to);
    console.log('[index] ' + (n ? 'OK x' + n : 'MISS   ') + ' :: ' + label);
  }
  fs.writeFileSync(P('dossier-index.html'), s, 'utf8');
  console.log('[index] ' + before + ' -> ' + s.length);
})();

/* ---------- 3. per-card stamp + 12.7 line ---------- */
function cardPatch(fname, stamp, extra) {
  let s = fs.readFileSync(P('dossier-index.html'), 'utf8');
  const href = 'href="' + fname + '"';
  const i = s.indexOf(href);
  if (i < 0) { console.log('[card] !! not found ' + fname); return; }
  const end = s.indexOf('</a>', i);
  const block = s.slice(i, end);
  let nb = block.replace('<span class="stamp s-pend">청문회 대기</span>', '<span class="stamp s-pend">' + stamp + '</span>');
  const anchor = '<br><span class="idx-open">파일 열기 → ' + fname + '</span>';
  let nb2 = nb;
  if (nb.indexOf(anchor) >= 0) {
    nb2 = nb.replace(anchor, '<br><b style="color:#B3261E">12.7</b> ' + extra + anchor);
  }
  s = s.slice(0, i) + nb2 + s.slice(end);
  fs.writeFileSync(P('dossier-index.html'), s, 'utf8');
  console.log('[card] ' + fname + ' stamp=' + (nb !== block) + ' line=' + (nb2 !== nb));
}
cardPatch('kang-geumsil-dossier.html', 'D-4 · 12.11', '국보법 폐지론 첫 후퇴 “현명한 선택 아냐” · 국힘 ‘낙마 1순위’ 지목');
cardPatch('lim-woong-soon.html', 'D-3 · 12.10', '석사장교 병역·장모집 무상거주·한미 안보협의 지연 — 3대 쟁점 확정');
cardPatch('hong-ik-pyo.html', 'D-7 · 12.14', '대관업체 고문 경력 청문요청안 누락 보도 · 재산 64.9억 최다');
cardPatch('han-jun-ho.html', 'D-3 · 12.10', '학력·이력 논란 ‘청문 정국 최대 쟁점’ · “실망감 드려 사과”');
cardPatch('kang-yu-jung.html', 'D-4 · 12.11', '2013년 세금 체납으로 아파트 압류 이력 확인');

/* ---------- 4. per-file 12.7 panel ---------- */
const CSS = '<style>' +
'.hw1207{margin:26px 0 8px;border:1.5px solid var(--ink,#1B1916);background:var(--card,#F7F5EF);box-shadow:5px 5px 0 rgba(29,46,78,.12)}' +
'.hw1207-h{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:10px 16px;border-bottom:1.5px solid var(--ink,#1B1916);font-family:\'IBM Plex Mono\',monospace;font-size:10.5px;letter-spacing:.16em;color:var(--navy,#1D2E4E);background:rgba(29,46,78,.05)}' +
'.hw1207-h .d{color:var(--stamp,#B3261E);font-weight:600;letter-spacing:.06em}' +
'.hw1207-grid{display:grid;grid-template-columns:repeat(3,1fr);border-bottom:1px dashed var(--line,#C9C3B4)}' +
'.hw1207-grid>div{padding:12px 16px;border-right:1px dashed var(--line,#C9C3B4)}' +
'.hw1207-grid>div:last-child{border-right:none}' +
'.hw1207-grid dt{font-family:\'IBM Plex Mono\',monospace;font-size:10px;letter-spacing:.14em;color:var(--ink-soft,#4A463F);margin-bottom:3px}' +
'.hw1207-grid dd{font-weight:700;font-size:15px;line-height:1.45}' +
'.hw1207-grid dd small{display:block;font-weight:400;font-size:12px;color:var(--ink-soft,#4A463F);margin-top:2px}' +
'.hw1207-list{list-style:none;padding:14px 16px 4px}' +
'.hw1207-list li{position:relative;padding:0 0 9px 16px;font-size:14.5px;line-height:1.72}' +
'.hw1207-list li:before{content:"\\25B8";position:absolute;left:0;color:var(--stamp,#B3261E)}' +
'.hw1207-note{margin:2px 16px 14px;padding:10px 12px;border-left:4px solid var(--navy,#1D2E4E);background:rgba(29,46,78,.055);font-size:13.5px}' +
'.hw1207-src{margin:0 16px 16px;font-size:12px;color:#6b7280}' +
'.hw1207-src a{color:var(--navy,#1D2E4E);font-weight:600}' +
'@media(max-width:640px){.hw1207-grid{grid-template-columns:1fr}.hw1207-grid>div{border-right:none;border-bottom:1px dashed var(--line,#C9C3B4)}}' +
'</style>';

function panel(o) {
  return '<!-- hw1207:start -->\n<section class="hw1207" aria-label="12.7 기준 청문회 업데이트">' +
    '<div class="hw1207-h"><span>HEARING WATCH · 12.7 UPDATE</span><span class="d">' + o.dday + ' · ' + o.when + '</span></div>' +
    '<div class="hw1207-grid">' +
      '<div><dt>청문회</dt><dd>' + o.when + '<small>' + o.committee + '</small></dd></div>' +
      '<div><dt>신분</dt><dd>' + o.role + '<small>' + o.roleSub + '</small></dd></div>' +
      '<div><dt>12.7 기준 상태</dt><dd>' + o.state + '<small>' + o.stateSub + '</small></dd></div>' +
    '</div>' +
    '<ul class="hw1207-list">' + o.items.map(x => '<li>' + x + '</li>').join('') + '</ul>' +
    '<div class="hw1207-note">' + o.note + '</div>' +
    '<div class="hw1207-src">출처: ' + o.src + '</div>' +
    '</section>\n' + CSS + '\n<!-- hw1207:end -->';
}

const PANELS = {
'kang-geumsil-dossier.html': panel({
  dday: 'D-4', when: '2026. 12. 11. (금)', committee: '국회 정보위원회 인사청문회',
  role: '국가정보원장 후보자', roleSub: '전 법무부 장관',
  state: '임명 반대 공세 직면', stateSub: '국힘 “낙마 1순위” 지목',
  items: [
    '<b>12.6 국보법 폐지론에서 한 걸음 물러섰다.</b> 후보자는 입장문을 내고 “남북한 안보 지형상 국가보안법 폐지는 현명한 선택이 아니다”라고 밝혔다. 임명 전 국보법 존폐에 관해 공개 입장을 낸 것은 이번이 처음이다.',
    '<b>12.7 국민의힘이 임명 반대를 공식화했다.</b> 강 후보자와 한준호 후보자를 ‘낙마 1순위’로 꼽고, 방첩 분야 무경험과 중국 관련 이력을 집중 검증하겠다고 예고했다.',
    '<b>핵심 쟁점은 세 갈래</b> — ① 방첩·정보 분야 무경력 ② 경기도 기후대사 재임 시절 민간사업 활동과 중국 관련 이력 ③ 국보법 폐지 논문·발언과 이번 입장 변화의 경위.',
    '<b>임명되면 사상 첫 여성 국정원장</b>이 된다. 정보위 청문회는 12.11 단독 안건으로 열린다.'
  ],
  note: '이 파일의 기존 ‘사실 확인’ 판정은 그대로 유효하며, 위 4개 항목은 12.1~12.7 공개 보도로 추가된 내용이다. 국보법 관련 입장은 12.6 입장문 기준이며 청문회 당일 발언으로 바뀔 수 있다.',
  src: '<a href="https://www.yna.co.kr/view/AKR20261206045051001">연합뉴스 12.6</a> · <a href="https://news.kbs.co.kr/news/view.do?ncd=8731235">KBS 12.7</a> · <a href="https://www.etnews.com/20261207000298">전자신문 12.7</a> · <a href="https://www.hani.co.kr/arti/politics/defense/1289652.html">한겨레 12.1</a>'
}),
'lim-woong-soon.html': panel({
  dday: 'D-3', when: '2026. 12. 10. (목)', committee: '국회 외교통일위원회 인사청문회',
  role: '외교부 장관 후보자', roleSub: '전 국가안보실 제2차장',
  state: '3대 쟁점 확정', stateSub: '병역·주거·동맹 관리',
  items: [
    '<b>폐지된 ‘석사장교’ 제도로 병역을 마친 점</b>이 특혜 논란으로 떠올랐다. 한겨레는 이력과 함께 국가안보실 2차장 재임 중 한미 안보협의 지연도 쟁점이라고 짚었다.',
    '<b>장모 소유 주택 무상거주 논란</b>이 12.4 보도로 청문회 쟁점에 추가됐다. 고위 공직 후보자의 무상 거주·다주택 문제는 반복적으로 검증대에 오른 사안이다.',
    '<b>11.26 출근길 “특정 현안에 휘둘릴 정도로 한미동맹이 취약하지 않다”</b>고 답한 발언은 청문회에서 정보 공유 제한·안보협의 지연 질의로 이어질 전망이다.',
    '<b>국민의힘은 ‘동맹 관리’ 역량</b>을 검증하겠다고 예고했다. 같은 날 행안위(한준호) 청문회와 겹쳐 ‘슈퍼위크’ 첫날을 연다.'
  ],
  note: '기존 파일의 ‘하루짜리 병역’(석사장교) 의혹·2019 한미정상 통화유출 감봉(법원서 취소) 서술은 유지된다. 무상거주 논란은 12.4 보도 기준이며, 후보자 측 해명은 청문회에서 확인될 예정이다.',
  src: '<a href="https://www.hani.co.kr/arti/politics/defense/1289652.html">한겨레 12.1</a> · <a href="https://www.gokorea.kr/news/articleView.html?idxno=888080">고코리아 12.4</a> · <a href="https://www.ajunews.com/view/20261206143206469">아주경제 12.6</a> · <a href="https://www.yna.co.kr/view/AKR20261202076551001">연합뉴스 12.2</a>'
}),
'hong-ik-pyo.html': panel({
  dday: 'D-7', when: '2026. 12. 14. (월)', committee: '국회 외교통일위원회 인사청문회',
  role: '통일부 장관 후보자', roleSub: '전 청와대 정무수석',
  state: '5인 중 마지막 청문회', stateSub: '경력 누락 보도 추가',
  items: [
    '<b>12.6 대관(기업 정부관계) 지원 업체 고문 경력이 인사청문요청안에서 빠진 것</b>으로 보도됐다. 이해충돌 의혹으로 청문회 쟁점이 될 전망이다.',
    '<b>자기표절 의혹</b> — 공동 집필한 연구보고서를 박사학위논문에 출처 표시 없이 활용했다는 문제가 제기돼 후보자 측은 청문회에서 설명하겠다고 밝혔다.',
    '<b>재산 64억9천여만 원</b>을 신고해 5인 중 가장 많다. 배우자 명의 비중이 높아 재산 형성 경위 질의가 예상된다.',
    '<b>비거주 1주택·배우자 주식·천안함 관련 저서</b>도 야권 공세 항목으로 예고됐다. 청문회가 12.14로 가장 늦어 다른 4인의 결과가 여론에 영향을 줄 수 있다.'
  ],
  note: '기존 파일의 ‘자기표절’·2016 대북 발언 원문·연임·공소취소 발언 파문 서술은 유지된다. 이번 업데이트는 12.6 보도로 추가된 경력 누락과 재산 규모에 한정한다.',
  src: '<a href="https://www.chosun.com/politics/assembly/2026/12/06/PLJYGGAXDBHPJHBURZHSQTBP2U/">조선일보 12.6</a> · <a href="https://www.ajunews.com/view/20261206161220712">아주경제 12.6</a> · <a href="https://www.unionilbo.com/2278158">중수청일보 12.1</a>'
}),
'han-jun-ho.html': panel({
  dday: 'D-3', when: '2026. 12. 10. (목)', committee: '국회 행정안전위원회 인사청문회',
  role: '행정안전부 장관 후보자', roleSub: '더불어민주당 의원(고양을)',
  state: '청문 정국 최대 쟁점', stateSub: '야당 사퇴 촉구 · 與 “착오”',
  items: [
    '<b>학력·이력 기재 논란</b>이 12.4 이후 청문 정국의 최대 쟁점으로 떠올랐다. ‘의도적 경력 과장’과 ‘기억의 착오’라는 여야 해석이 맞서고 있다.',
    '<b>언론 외압·정치자금 의혹 고발 사건</b>까지 더해져, 수사기관을 소관하는 행안부 장관의 적격성 문제로 공방이 확대됐다.',
    '<b>잦은 주소지 이전과 지방행정·재난안전 분야 전문성 부족</b>도 쟁점으로 지목됐다.',
    '<b>12.7 청문회 준비단 출근길 “실망감을 드려 사과드린다”</b>며 “제기된 사안은 청문회에서 소상히 설명하겠다”고 말했다. 국민의힘은 사퇴를 촉구했고 여당은 ‘착오’라고 해명했다.'
  ],
  note: '기존 파일의 행안 소관 법안 9/143건·중수청·경찰 관할 ‘친위 인사’ 비판·KBS 탄원서 보도 외압 논란은 유지된다. 학력·이력 논란의 사실관계는 청문회 답변으로 확정될 사안이므로 단정하지 않는다.',
  src: '<a href="https://www.dtoday.co.kr/news/articleView.html?idxno=808826">디지털투데이 12.7</a> · <a href="https://www.journalist.or.kr/news/article.html?no=62249">기자협회보 12.7</a> · <a href="https://dailymagazine.co.kr/news/newsview.php?ncode=1065546899263585">데일리매거진 12.6</a>'
}),
'kang-yu-jung.html': panel({
  dday: 'D-4', when: '2026. 12. 11. (금)', committee: '국회 문화체육관광위원회 인사청문회',
  role: '문화체육관광부 장관 후보자', roleSub: '더불어민주당 수석대변인',
  state: '압류 이력 확인', stateSub: '세금 체납·전세보증금',
  items: [
    '<b>12.1 국회에 접수된 인사청문요청안에서</b> 서울 반포세무서가 2013년 4월 26일 소득세 체납을 이유로 후보자 명의의 경기 용인시 기흥구 아파트를 압류했다가 이후 해제한 사실이 확인됐다.',
    '<b>12.6에는 전세보증금 관련 보도</b>가 추가되며 세금·주거 관련 검증이 확대됐다.',
    '<b>기존 쟁점</b> — 국정감사 속기록 삭제와 “원칙적으로 공감한다”는 발언 반복, OBS 기자 명예훼손 고소 입건이 그대로 유지된다.',
    '<b>재산 신고 37.9억 원</b>(반포 아크로리버파크 포함)도 함께 공개됐다. 문체위 청문회는 12.11 강금실(정보위)과 같은 날 열린다.'
  ],
  note: '압류는 2013년 4월 26일 설정 후 해제된 것으로 보도됐으며, 체납액·해제 시점의 구체적 내역은 청문회 답변으로 확인될 사안이다. 기존 파일의 ‘사실 확인 4 · 사유 추정 1 · 수사 결과 미확인 1’ 구성은 유지된다.',
  src: '<a href="https://www.donga.com/news/Politics/article/all/20261202/135126011/2">동아일보 12.2</a> · <a href="https://m.yonhapnewstv.co.kr/news/AKR20261201230344VTg">연합뉴스TV 12.2</a> · <a href="https://www.dt.co.kr/article/12098588">디지털타임스 12.3</a>'
})
};

for (const f in PANELS) {
  if (!fs.existsSync(P(f))) { console.log('[panel] !! missing ' + f); continue; }
  let s = fs.readFileSync(P(f), 'utf8');
  if (s.indexOf('<!-- hw1207:start -->') >= 0) { console.log('[panel] skip (exists) ' + f); continue; }
  const before = s.length;
  let m = s.match(/<main[^>]*>/i);
  let at, tag;
  if (m) { at = s.indexOf(m[0]); tag = m[0]; }
  else {
    m = s.match(/<body[^>]*>/i);
    if (!m) { console.log('[panel] !! no <main>/<body> in ' + f); continue; }
    at = s.indexOf(m[0]); tag = m[0];
  }
  s = s.slice(0, at + tag.length) + '\n' + PANELS[f] + s.slice(at + tag.length);
  fs.writeFileSync(P(f), s, 'utf8');
  console.log('[panel] ' + f + ' via ' + tag.slice(0, 12) + ' ... ' + before + ' -> ' + s.length);
}

/* ---------- 5. verify ---------- */
console.log('\n=== VERIFY ===');
for (const f of TARGETS) {
  const s = fs.readFileSync(P(f), 'utf8');
  const marks = (s.match(/<!-- hw1207:start -->/g) || []).length;
  console.log(f + ' | bytes=' + s.length + ' | hw1207=' + marks + ' | tml1207=' + ((s.match(/tml1207/g) || []).length) + ' | D-3=' + ((s.match(/D-3/g) || []).length));
}
const idx = fs.readFileSync(P('dossier-index.html'), 'utf8');
console.log('index: 12.7 mentions=' + ((idx.match(/12\.7/g) || []).length) + ' | old 12.03=' + ((idx.match(/12\. 03\./g) || []).length));
