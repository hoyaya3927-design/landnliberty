const fs = require('fs');
let t = fs.readFileSync('teukgeom.html', 'utf8');
const before = t.length;

/* 1) 성창경TV 카드 날짜 정정: 업로드일 2026.12.6 (title에도 2026.12.6) */
let fixed = 0;
if (t.indexOf('성창경TV · 12.7') > -1) { t = t.split('성창경TV · 12.7').join('성창경TV · 12.6'); fixed++; }
if (t.indexOf('(사건 12.7)') > -1) { t = t.split('(사건 12.7)').join('(업로드 2026.12.6)'); fixed++; }
console.log('  날짜 정정 ' + fixed + '건 (12.7 -> 12.6)');

/* 2) 자막 정리 카드 */
const rows = [
  ['1:25', '서울중앙지법 <b>부동식</b> 부장판사, 선거용품 공급업체 대표 3명(노·송·한) 구속영장 <b>전부 기각</b>'],
  ['1:41', '기각 사유 ① — <b>범죄 혐의 소명 부족</b>. 제출된 자료만으로 혐의를 인정하기 어렵다는 판단'],
  ['1:47', '기각 사유 ② — 수사 경과와 확보 증거를 감안하면 <b>증거인멸·도주 우려 없음</b>'],
  ['1:55', '결론 — “<b>구속의 사유와 필요성을 인정할 수 없다</b>”는 취지'],
  ['3:41', '특검의 두 번째 신병 확보 시도였고, 청구분 전원이 기각되며 수사 난항 예고'],
  ['3:53', '직전 8명 청구(중앙선관위 3·지역선관위 5)에서도 <b>1명만 구속</b> — 누적 11명 청구·1명 발부'],
  ['4:06', '9.7 출범 → 90일 기한 12.5 만료 → <b>30일 연장</b>. 최대 2회·총 150일(2027.2.3까지)'],
  ['2:50', '혐의 구조 — 2023.9~2026.4 <b>150억 규모</b> 선거용품·용역, 가족 명의 위장업체 동원한 들러리 입찰'],
  ['3:18', '<b>인쇄시설 없이</b> 봉인지 제조를 내세워 낙찰받은 업체, 전 중앙선관위 <b>정당과장</b> 출신 포함'],
  ['5:00', '앞서 제기된 광주·경기 교육감 선거 조작 주장에 대한 압수수색·검증 진척은 확인되지 않는다는 지적'],
  ['9:08', '영상 결론부 — 선관위 위원장 출신 법관이 많다는 이유로 <b>‘선관위 특별재판부’ 설치</b> 필요성 주장']
];
let list = '';
rows.forEach(function (r) {
  list += '      <li style="display:flex;gap:12px;align-items:flex-start;padding:7px 0;border-top:1px solid #1D2530"><span style="flex:0 0 46px;font-family:\'JetBrains Mono\',ui-monospace,monospace;font-size:11px;color:#C8A44E;letter-spacing:.02em;padding-top:2px">' + r[0] + '</span><span style="font-size:13px;line-height:1.7;color:#D7DBE2">' + r[1] + '</span></li>';
});

const card = `
    <div style="grid-column:1/-1;border:1px solid #232A35;border-radius:14px;background:linear-gradient(180deg,#141A24,#0E1219);padding:20px 22px 16px">
      <div style="font-family:'JetBrains Mono',ui-monospace,monospace;font-size:10.5px;letter-spacing:.08em;color:#E0413F">SUBTITLE NOTE · 12.6 성창경TV</div>
      <h3 style="margin:8px 0 4px;font-size:17px;font-weight:700;color:#EDEFF3;letter-spacing:-.01em">“영장이 줄줄이 기각된 이유” — 자막 11구간 정리</h3>
      <p style="margin:0 0 12px;font-size:12px;color:#8A93A0;line-height:1.7">2026.12.6 업로드 · 9분 52초 · 유튜브 자동 자막의 타임스탬프를 그대로 따라가며 요약했습니다. 아래는 <b style="color:#B9C2CE">영상 발언의 요지</b>이며, 법원의 공식 설명문이나 특검 발표문이 아닙니다.</p>
      <ul style="list-style:none;margin:0;padding:0">
${list}
      </ul>
      <p style="margin:12px 0 0;font-size:11.5px;color:#7C8592;line-height:1.7">※ 자막은 영어 자동번역본을 한국어로 옮긴 것이라 표현이 원음과 100% 일치하지 않을 수 있습니다. 기각 사유 ①·②는 판사의 설명을 옮긴 구간(1:41~2:00)이고, ‘특별재판부’는 영상 말미의 주장입니다.</p>
    </div>
`;

if (t.indexOf('SUBTITLE NOTE') === -1) {
  const gi = t.indexOf('<div class="vgrid">');
  let ins = -1;
  if (gi > -1) {
    const e = t.indexOf('</div></div>', gi);
    if (e > -1) ins = e + 12;
  }
  if (ins > -1) { t = t.slice(0, ins) + card + t.slice(ins); }
  else { t = t.replace('<div class="vgrid">', '<div class="vgrid">' + card); }
  console.log('  자막 카드 삽입 ' + (t.indexOf('SUBTITLE NOTE') > -1 ? 'OK' : 'MISS') + ' (ins=' + ins + ')');
} else console.log('  자막 카드 이미 존재');

fs.writeFileSync('teukgeom.html', t, 'utf8');
console.log('  teukgeom ' + before + ' -> ' + t.length);
console.log('  checks :: 12.6 표기 ' + (t.indexOf('성창경TV · 12.6') > -1) + ' / 잔여 12.7 표기 ' + (t.indexOf('성창경TV · 12.7') > -1) + ' / 타임스탬프 행 ' + (t.match(/JetBrains Mono/g) || []).length);
