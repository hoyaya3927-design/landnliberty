const fs=require('fs');
const F='salriki.html';
let s=fs.readFileSync(F,'utf8');
if(s.indexOf('patch-1201')>=0){ console.log('이미 패치 적용됨 — 중단'); process.exit(0); }
const stamp=new Date().toISOString().replace(/[:.]/g,'-').slice(0,19);
fs.copyFileSync(F,'salriki.backup-'+stamp+'.html');
const log=[];
const has=(t)=>s.indexOf(t)>=0;

/* 1. CSS */
const css=[
'<style id="patch-1201">',
'#issues .s119{display:block!important;width:auto!important;max-width:none!important;clear:both;position:relative;z-index:2;opacity:1!important;visibility:visible!important;height:auto!important;overflow:visible!important}',
'#issues .s119 .hd,#issues .s119 h3{color:#14213D}',
'#issues .tk7{display:block!important;position:relative;z-index:2}',
'.slogan b{color:#FF2D43!important;text-shadow:0 0 14px rgba(255,45,67,.35)}',
'.formsx{display:grid;gap:10px;margin-top:14px}',
'.formsx details.draft{border:1px solid rgba(20,33,61,.14);border-radius:12px;background:#fff;padding:0;margin:0}',
'.formsx details[open]{box-shadow:0 10px 26px rgba(20,33,61,.07)}',
'.formsx summary{cursor:pointer;padding:13px 16px;font-weight:800;color:#14213D;font-size:14.5px;list-style:none}',
'.formsx summary::-webkit-details-marker{display:none}',
'.formsx summary .dm{display:inline-block;margin-left:8px;font-family:"IBM Plex Mono",ui-monospace,monospace;font-size:10px;letter-spacing:.06em;color:#DC2626;background:rgba(220,38,38,.08);border:1px solid rgba(220,38,38,.2);border-radius:999px;padding:2px 8px;vertical-align:2px}',
'.formsx .fgrid{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));padding:0 16px 16px}',
'.formsx .fco{border:1px solid rgba(220,38,38,.18);border-radius:10px;background:#FFFBFB;padding:12px 14px}',
'.formsx .fco b{display:block;font-size:11.5px;letter-spacing:.05em;color:#DC2626;margin-bottom:6px}',
'.formsx pre{white-space:pre-wrap;word-break:keep-all;font-family:Pretendard,"Apple SD Gothic Neo",sans-serif;font-size:12.8px;line-height:1.72;color:#374151;margin:0}',
'.rednew td{background:#FFF7F7}',
'</style>'].join('\n');
s=s.replace('</head>',css+'\n</head>');
log.push('CSS 주입 ok');

/* 2. 슬로건 레드 */
const oldSlogan='<p class="slogan" style="color:#FF7B86;text-shadow:0 0 22px rgba(255,90,110,.38)">';
if(has(oldSlogan)){
  s=s.replace(oldSlogan,'<p class="slogan" style="color:#FFC9CE;text-shadow:0 0 20px rgba(255,45,67,.42)">');
  s=s.split('<b style="color:#FF4D5E">').join('<b style="color:#FF2D43">');
  log.push('슬로건 레드 ok');
}else log.push('슬로건 앵커 없음');

/* 3. 상단 서브탭 선관위 특검 삭제 */
const tabRe=/<a class="st"[^>]*>(?:(?!<\/a>)[\s\S])*?선관위[^<]*특검(?:(?!<\/a>)[\s\S])*?<\/a>\s*/g;
const nTab=(s.match(tabRe)||[]).length;
s=s.replace(tabRe,'');
log.push('선관위 특검 탭 삭제 '+nTab+'건');

/* 4. 11.9 블록 보이게 */
const b1='<div style="margin:0 0 26px;padding:20px 22px;border:1px solid rgba(220,38,38,.22)';
if(has(b1)){ s=s.replace(b1,'</div>\n<div class="s119" style="margin:0 0 26px;padding:20px 22px;border:1px solid rgba(220,38,38,.22)'); log.push('11.9 브리프 s119'); }
const b2='<div style="max-width:none;margin:0 0 26px;padding:18px 22px;border:1px solid rgba(20,33,61,.12)';
if(has(b2)){ s=s.replace(b2,'</div>\n<div class="s119" style="max-width:none;margin:0 0 26px;padding:18px 22px;border:1px solid rgba(20,33,61,.12)'); log.push('11.9 심층 s119'); }
s=s.split('<div class="tk7 tk-fix">').join('<div class="tk7 tk-fix s119">');
log.push('tk7 s119');

/* 5. 11.2 업데이트 카드 삭제 */
let L=s.split('\n');
const n112=L.length;
L=L.filter(l=>!(l.indexOf('11.2 NEW')>=0 && l.indexOf('class="card"')>=0));
s=L.join('\n');
log.push('11.2 카드 삭제 '+(n112-L.length)+'건');

/* 6. 선관위 특검 수사 파일 탭 */
const t2=/<a[^>]*>(?:(?!<\/a>)[\s\S]){0,60}?선관위 특검 수사 파일(?:(?!<\/a>)[\s\S]){0,300}?<\/a>/;
if(t2.test(s)){ s=s.replace(t2,''); log.push('수사 파일 탭 삭제(정규식1)'); }
else { s=s.replace(/선관위 특검 수사 파일/,''); log.push('수사 파일 탭: 텍스트만 제거'); }
s=s.replace(/<span[^>]*>\s*기준일 2026\.11\.09[^<]*<\/span>/g,'');

/* 7. 요구안 23~30 */
const nd=[
['23','선관위 수사 지휘계통 공개','직원 구속영장·신병확보 단계에서 기관 차원의 지시가 있었는지 결재선·지시 기록을 공개'],
['24','국과수·공소청 감정 전수 공개','감정 의뢰 700여 장의 선별 기준·회신 결과·재감정 여부를 공개하고 독립 검증단에 제공'],
['25','대장동 항소포기·공소취소 결재 공개','지휘 기록·회의록·법리검토 문서를 공개하고 공소권 행사 기준을 명문화'],
['26','한중 FTA 2단계 양허 범위 공개','데이터·서비스 양허 범위와 국내법 정비 계획, 영향평가를 국회 심사 전에 공개'],
['27','국가고시·수능 AI 부정 대응 검증','63회 세무사 시험 AI 부정행위 인정 경위와 감독 책임·재발방지 대책 공개'],
['28','혐오표현·집회규제 3법 기본권 심사','과잉금지·일몰·재검토 조항을 명문화하고 위헌 소지 사전 검토 의무화'],
['29','국가보안법 폐지 논의 기준 공개','폐지·대체입법 논의에서 기본권 기준과 대체 수단의 실효성을 문서로 공개'],
['30','외국인 정치활동 금지 후속 입법 검증','헌재 헌법불합치 취지에 맞는 참정권 경계와 후속 입법 일정 공개']
].map(function(d){return '<div class="card"><span class="pillar">확장 · 11.30</span><span class="tag fact">확정</span><h3>'+d[0]+' '+d[1]+'</h3><p>'+d[2]+'</p></div>';}).join('\n');
const noteA='<div class="note" style="margin-top:18px">';
if(has(noteA)){ s=s.replace(noteA,nd+'\n'+noteA); log.push('요구안 23~30 추가'); } else log.push('요구안 앵커 없음');
s=s.split('📌 22대 요구안').join('📌 30대 요구안');
s=s.split('22대 요구안 보기').join('30대 요구안 보기');
s=s.split('>22대 요구안</a>').join('>30대 요구안</a>');
log.push('30대 표기 반영');

/* 8. 레드라인 문장 추가 */
const rows=[
['“예산 820.9조는 어차피 다 쓴다”','부처별 증액 사업의 산출근거·성과지표·전년 집행실적을 12.2 본심사 전에 항목별로 요구한다'],
['“국과수 감정은 못 믿는다”','감정 의뢰 700여 장의 선별 기준·회신 결과·재감정 여부를 공개 요구하고, 결론은 기록으로 판단한다'],
['“외국인은 정치하면 안 된다”','헌재가 헌법불합치로 판단한 조항의 취지에 맞춰 참정권 경계와 후속 입법 일정을 문서로 요구한다'],
['“AI 부정은 학생 책임”','63회 세무사 시험 부정행위 인정 경위와 감독기관의 확인·조치 기록을 요구한다'],
['“FTA는 매국이다”','2단계 데이터·서비스 양허 범위와 국내법 정비 계획, 영향평가를 국회 심사 전에 요구한다'],
['“항소 포기면 무죄다”','항소포기·공소취소의 지휘 결재선과 법리검토 문서를 공개 요구한다 — 절차가 판단한다']
];
const rHtml=rows.map(function(r){return '<tr class="rednew"><td class="bad">'+r[0]+'</td><td class="good">'+r[1]+'</td></tr>';}).join('\n');
const si=s.indexOf('<section id="sentences">');
if(si>0){ const ti=s.indexOf('</table>',si); if(ti>0){ s=s.slice(0,ti)+rHtml+'\n'+s.slice(ti); log.push('레드라인 +'+rows.length); } }

/* 9. 도장깨기 확장 */
const chk=[
'국민동의청원 1건에 서명하고 5만 명 요건 진행 상황을 확인하기',
'국민감사청구 300명 연서 요건을 확인하고 1건에 참여하기',
'이슈 하나 골라 정보공개청구 초안을 실제로 제출하기',
'12.2 본심사 전 예산 증액 사업 1개의 산출근거를 요구하기',
'국과수·공소청 감정 700여 장 공개를 요구하는 메일 보내기',
'개표참관 신청 일정을 캘린더에 넣고 자격 요건 확인하기',
'지역구 의원에게 특검 수사기한 연장 의견 보내기',
'공개된 공문서 1건을 직접 열어 읽고 요약해 공유하기'
].map(function(t){return '<label><input type="checkbox">'+t+'</label>';}).join('\n');
const ci=s.indexOf('<div class="chk" id="chk">');
if(ci>0){ const cl=s.indexOf('</div>',ci); s=s.slice(0,cl)+chk+'\n'+s.slice(cl); s=s.split('0 / 14 완료').join('0 / 22 완료'); log.push('도장깨기 +8'); }

/* 10. 통합 서식 */
s=s.replace('📄 바로 쓰는 서식 × 🧾 청구서 마법사','📄 바로 쓰는 서식 × 🧾 청구서 마법사 — 통합판');
const G=[
['① 선관위 특검 — 지휘계통·투표록 원본','국민동의청원·정보공개청구·국민감사청구',
'국민동의청원|제목: 선관위 특검 수사 지휘계통 및 투표록 원본 보존 요구에 관한 청원\n취지: 11.18 구속영장 청구·11.24 결과 단계에서 기관 차원의 지시가 있었는지 확인.\n요구: ① 지휘·결재 기록 공개 ② 투표록 원본·수정 이력·접속 로그 보존 ③ 독립 검증단 구성',
'정보공개청구|공개 대상: 중앙선거관리위원회 및 ○○시·도선거관리위원회\n문서: 2026.1.1~11.30 투표록 원본 파일, 수정 이력, 서버 접근 로그, 수정 권한 계정 목록\n청구 취지: 조작 여부 단정이 아니라 기록의 존재와 보존 여부 확인. 비공개 시 부분공개 및 이의신청 예정.',
'국민감사청구|※ 감사원 감사대상이 아닌 선관위 자체는 직접 대상이 아님(헌재 2023헌라5).\n대신: 선거사무 위탁·지원 기관의 운영 실태 감사 청구.\n연서: 18세 이상 300명 이상 — ○○명 확보 후 감사원 접수.'],
['② 2027 예산 820.9조 — 증액 근거','정보공개청구·국민동의청원·국회 점검',
'국민동의청원|제목: 2027년 예산안 증액 사업의 산출근거 공개 및 특검 수사일정 분리 심사 요구\n취지: 820.9조(+12.8%) 편성과 12.2 본심사가 특검 수사기한과 겹침.\n요구: 부처별 증액 사업 목록·산출근거·성과지표 공개, 예산 심사 일정 분리',
'정보공개청구|공개 대상: 기획재정부·각 부처\n문서: 부처별 증액 사업 목록, 산출근거서, 성과지표, 전년도 집행 실적, 사업별 검토 의견\n청구 취지: 늘었는지가 아니라 왜 늘었는지를 항목으로 확인.',
'국회 점검 요청|감사원 감사는 집행 후 단계이므로 지금은 국회 예산점검 요청서(항목 겨냥형)로 제출.\n형식: 대상 사업·경비 / 정부안 또는 요구액 / 확인한 자료 / 문제(중복·성과부족·증빙불명확).'],
['③ 계수기·조달 — 175억 수의계약','정보공개청구·국민감사청구',
'국민동의청원|제목: 10년 수의계약 175억 및 업체 사무실·주거지 수색 관련 기록 공개 요구\n요구: 계약·검수·이해충돌 기록 전수 공개, 하자 처리 내역 공개',
'정보공개청구|공개 대상: 조달청·○○선관위\n문서: 계약서, 수의계약 사유서, 검수조서, 업체 임원·지분 변동, 하자 처리 내역\n청구 취지: 절차 위반 여부를 기록으로 확인.',
'국민감사청구|청구 취지: 300명 연서로 계약·검수 부실 및 이해충돌 방지 의무 위반 감사 청구.\n첨부: 계약 목록 요약표, 의심 정황 3건, 확보 가능한 공개 자료 목록.'],
['④ 국과수·공소청 감정 700여 장','정보공개청구·국민동의청원',
'국민동의청원|제목: 감정 의뢰 700여 장의 선별 기준과 회신 결과 전수 공개 요구\n요구: 분야별 선별 기준, 보전 조치, 감정 결과의 독립 검증',
'정보공개청구|공개 대상: 국과수·공소청\n문서: 의뢰 목록, 분야별 선별 기준, 회신 결과, 재감정 여부\n청구 취지: 감정의 신뢰성은 선별 기준의 공개로 검증된다.',
'국민감사청구|청구 취지: 감정 위탁 절차의 적정성과 예산 집행 감사 청구.\n연서: 300명 — ○○명 확보 후 접수.'],
['⑤ 대장동 항소포기·공소취소','정보공개청구·국민동의청원',
'국민동의청원|제목: 항소포기·공소취소 지휘의 결재 기록과 법리검토 문서 공개 요구\n요구: 지휘 기록, 회의록, 검토 의견, 재가·결재선 공개',
'정보공개청구|공개 대상: 법무부·대검찰청\n문서: 지휘 기록, 회의록, 법리검토 의견, 결재선, 관련 보고 문서\n청구 취지: 무죄가 아니라 누가 어떤 근거로 결정했는지를 확인.',
'국회 공개 요구|검찰은 감사원 감사 대상이 아니므로 국회·공수처에 공개 요구로 대체.\n형식: 국회 정보공개 요구 + 상임위 질의 요청.'],
['⑥ 한중 FTA 2단계 — 데이터·서비스','정보공개청구·국민동의청원',
'국민동의청원|제목: 한중 FTA 2단계 데이터·서비스 양허 범위와 국내법 정비 계획 공개 요구\n요구: 양허 범위, 국내법 정비 계획, 영향평가 공개 및 국회 사전 심사',
'정보공개청구|공개 대상: 산업통상자원부\n문서: 협상 결과 요약, 양허표, 영향평가, 국내법 정비 계획, 관계부처 협의 기록\n청구 취지: 서명 전에 확인 가능한 범위를 문서로 확정.',
'국회 보고 요구|협상 단계에서는 국회 보고·공개 요구가 우선.\n형식: 국회 산업통상위 제출용 요약(3장) + 항목별 질의 목록.']
];
function pre(t){var i=t.indexOf('|');return t.slice(i+1);}
function head(t){var i=t.indexOf('|');return t.slice(0,i);}
const forms=G.map(function(g){
  var cards=g.slice(2).map(function(t){return '<div class="fco"><b>'+head(t)+'</b><pre>'+pre(t)+'</pre></div>';}).join('');
  return '<details class="draft"><summary>'+g[0]+'<span class="dm">'+g[1]+'</span></summary><div class="fgrid">'+cards+'</div></details>';
}).join('\n');
const block='<div class="s119" style="margin:22px 0 26px;padding:20px 22px;border:1px solid rgba(220,38,38,.22);border-left:5px solid #DC2626;border-radius:14px;background:linear-gradient(180deg,#fff,#fff8f8)">'
+'<div style="font-family:IBM Plex Mono,ui-monospace,monospace;font-size:11.5px;letter-spacing:.08em;color:#DC2626;font-weight:700;margin-bottom:8px">12.01 통합 · 이슈별 청구 서식 초안</div>'
+'<h3 style="font-size:19px;margin:0 0 6px;color:#14213D">🧾 이슈별로 바로 내는 청구서 — 펼쳐보기</h3>'
+'<p style="font-size:13.5px;color:#5B6B8C;margin:0">서식과 마법사를 한 칸으로 합쳤습니다. 이슈를 고르면 국민동의청원·정보공개청구·국민감사청구 초안이 한 번에 펼쳐집니다. ○○는 채우는 자리입니다.</p>'
+'<div class="formsx">'+forms+'</div></div>';
const secA='<h3 class="sec" style="margin-top:30px">';
if(has(secA)){ s=s.replace(secA,block+'\n'+secA); log.push('이슈별 청구서 6×3 추가'); } else log.push('청구서 앵커 없음');

/* 11. 프레임 카드 탐색 */
const sp=s.indexOf('<div id="page-salriki"');
const ep=s.indexOf('<div id="page-admin"');
const zone=s.slice(sp,ep>0?ep:s.length);
const fm=zone.match(/<h3[^>]*>((?:(?!<\/h3>)[\s\S])*?프레임(?:(?!<\/h3>)[\s\S])*?)<\/h3>/);
if(fm){ log.push('프레임 카드 발견: '+fm[1].replace(/<[^>]*>/g,'').slice(0,40)); } else { log.push('프레임 카드 없음(살리기 본문)'); }

fs.writeFileSync(F,s,'utf8');
const out=s;
const c=function(t){return out.split(t).length-1;};
console.log(log.join('\n'));
console.log('--- 검증 ---');
console.log('11.2 NEW:',c('11.2 NEW'));
console.log('s119:',c('class="s119"'));
console.log('forms details:',c('<details class="draft">'));
console.log('확장 요구안:',c('<span class="pillar">확장 · 11.30</span>'));
console.log('rednew:',c('class="rednew"'));
console.log('checkbox:',c('<input type="checkbox">'));
console.log('30대:',c('30대 요구안'));
console.log('수사 파일:',c('선관위 특검 수사 파일'));
console.log('size:',out.length);
