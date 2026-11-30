/* 이슈 트래커 2026.11.30 전수 재점검 · 보강 생성기 (1회 실행) */
const fs = require('fs');

const A = { sec:'안보', fis:'재정', con:'헌정', me:'내 정보', exp:'표현', future:'미래세대', rights:'기본권' };

const ISSUES = [
{
 id:'issue-31', axes:['con','me'], tags:[['probe','진행'],['fact','확정']], dateLabel:'11.18',
 title:'선관위 특검, 출범 후 첫 신병확보 — 직원 8명 구속영장',
 lines:[
  '11.18 특검팀이 선관위 직원 8명(중앙선관위 3·시도선관위 5)에 대해 구속영장을 청구했다. 6·3 지방선거 투표용지 부족 사태 수사의 첫 신병확보 시도다.',
  '청구 사유는 실시간 투표율 허위 입력, 투표록 위·변조, 개표상황표 위조, 공문서위조, 직권남용 권리행사방해 등 9가지 혐의다.',
  '11.23 서울중앙지법에서 영장실질심사가 열린다. 심사 결과는 이 페이지 기준일(11.30)까지 확인되지 않았다.',
  '11.9 계수기 담합(10년 수의계약 175억, 34명 투입)과는 별개 트랙으로 병행 수사 중이다.',
  '7축 판정 — 헌정(선거관리 독립성)과 내 정보(투표 기록·개인정보)를 동시에 때린다. 재정 축은 140억 납품비리·175억 담합과 연결된다.'
 ],
 lead:'선관위 특검은 10.14 물품세트 업체 압수수색에서 출발해 11.18 신병확보 단계까지 35일 만에 도달했다. 확인된 것은 "문서와 돈의 흐름"이고, 아직 확인되지 않은 것은 "지시 계통의 정점"이다.',
 axesNote:'헌정 — 선거관리위원회는 헌법기관이다. 그 직원이 투표록을 사후 수정했다는 단서는 기관 신뢰의 문제이지 단순 직무상 과실이 아니다. 내 정보 — 투표율·투표록은 개별 유권자의 기록과 연결된다. 재정 — 140억 납품비리·175억 수의계약 담합이 같은 수사 축에 있다.',
 next:'11.23 영장실질심사 결과(구속 여부·기각 사유) → 12월 초 공소장의 혐의 범위 → 특검 1차 수사기한(12월 초) 연장 여부.',
 src:'MBN 2026.11.18 · 뉴스TVCHOSUN 2026.11.18 · JTBC 2026.11.18 (tl-1118)'
},
{
 id:'issue-32', axes:['fis','con'], tags:[['press','보도'],['probe','진행']], dateLabel:'11.04',
 title:'2027 예산 820.9조 — 12.2 본심사, 특검 기한과 겹친다',
 lines:[
  '2027년 예산안은 820.9조 원(전년 대비 +12.8%)으로 편성됐고, 예결특위 종합정책질의가 11.4~5일 진행됐다.',
  '12.2 본심사에 돌입한다. 같은 시기에 특검 1차 수사기한(12월 초)이 끝나 예산 심사와 수사 일정이 겹친다.',
  '11.2 공추비 9.5억 원이 18개 부서에서 압수수색됐다. 예산 편성·집행 경위 자체가 수사 대상이 된 첫 사례다.',
  '미래대응기금 162.3조 원, 지방교육재정교부금 개편은 본예산과 별도 트랙으로 심사된다.',
  '7축 판정 — 재정(지출의 근거·성과·미래 부담)과 헌정(예산심의 절차)이 동시에 시험대다.'
 ],
 lead:'예산은 숫자가 아니라 절차다. 820.9조라는 총액보다 중요한 것은 12.2 본심사에서 각 부처가 "왜 이 돈이 필요한가"를 문서로 설명하는지다. 올해는 그 절차가 압수수색과 같은 달에 진행된다.',
 axesNote:'재정 — +12.8% 증가의 근거가 성과 지표인지 관성적 증액인지 확인해야 한다. 헌정 — 예결특위 심사가 수사 이슈에 의해 형해화되지 않는지가 관건이다.',
 next:'12.2 본심사 시작 → 12월 중순 예산안 처리 → 부처별 증액 사업의 근거 자료 공개 여부.',
 src:'국회 2026.11.4 예결특위 · YTN 2026.11.2 · 뉴스핌 2026.11.2'
},
{
 id:'issue-33', axes:['con','rights'], tags:[['fact','확정'],['debate','논쟁']], dateLabel:'11.16',
 title:'조정식 의장 개헌 기자회견 — "개헌이 먼저가 아니다"',
 lines:[
  '11.16 오전 10시 국회의장 접견실에서 긴급 기자회견이 열렸다. 의장 직속 헌법개정자문위원회 출범(공동위원장 김형오·정세균 전 국회의장)이 발표됐다.',
  '2027년은 1987년 헌법체제 40주년이다. 의장은 국회 주도·여야 합의·국민 동의 3원칙을 직접 제시했다.',
  '시민연대 요구는 순서가 다르다. "개헌이 먼저가 아니다, 2028 국회 리셋" — 선관위법·공직선거법 개정 → 당일 개표 → 현역 전원 국민검증 → 23대 개헌특위 → 대통령 재신임 5단계.',
  '개헌 절차(헌법 128~130조)는 재적 과반 발의 → 20일 이상 공고 → 60일 내 3분의 2 의결 → 30일 내 국민투표 과반을 요구한다.',
  '7축 판정 — 헌정(권력분립)의 문제를 절차와 내용 중 어디서 먼저 다룰 것인가. 순서 자체가 권력의 문제다.'
 ],
 lead:'개헌 논의가 다시 열렸다. 다만 "무엇을 고칠 것인가"보다 "누가 먼저 검증받는가"가 쟁점이다. 선거관리와 선거제도가 무너진 상태에서 권력구조 개편을 먼저 논하면, 절차의 신뢰 없이 내용만 바뀐다.',
 axesNote:'헌정 — 개헌 발의·공고·의결·국민투표의 4단계가 지켜지는지. 기본권 — 개헌 논의에서 기본권 조항(표현·정보·참정권)이 권력구조 협상의 교환물이 되지 않는지.',
 next:'자문위 구성·운영 규칙 공개 → 여야 합의체 구성 여부 → 2027년 개헌 논의 일정 확정.',
 src:'국회의장 접견실 2026.11.16 기자회견 · assembly-reset.html'
},
{
 id:'issue-34', axes:['con','me'], tags:[['probe','진행'],['debate','검증']], dateLabel:'11.30',
 title:'2차 중폭 개각 — 5개 부처 후보자 검증 파일',
 lines:[
  '국정원장 강금실, 외교부 장관 임웅순, 통일부 장관 홍익표, 행정안전부 장관 한준호, 문화체육관광부 장관 강유정 후보자가 지명됐다.',
  '11.30 기준 후보자별 쟁점 4~6건이 공개 검증 파일로 정리됐다. 인사청문 준비가 진행 중이다.',
  '강금실 — 중국 지방정부 특별고문 2관왕, 2016년 사드 배치 "결사반대" 발언, 코딩-삼성 기술유출 피고인 변호 전력.',
  '홍익표 — 박사논문 "자기표절" 의혹, 2016년 본회의 대북 발언("응징은 하책"), 북한인권법 관련 발언.',
  '한준호 — 행안부 소관 법안 9/143건, 중수청과 경찰청을 모두 관할하는 자리라는 "친위 인사" 비판.',
  '7축 판정 — 헌정(인사 검증 절차)과 내 정보(청문 자료 공개 범위). 국정원장·외교·통일 3개 자리가 동시에 바뀌는 것은 안보 축에도 직접 영향이다.'
 ],
 lead:'5개 부처를 한 번에 바꾸는 개각은 인사가 아니라 체제 재편이다. 국정원·외교·통일이 동시에 교체되면 대북·대중 라인의 연속성이 끊긴다. 검증의 초점은 "과거 발언"이 아니라 "그 발언이 정책이 될 가능성"이다.',
 axesNote:'헌정 — 청문 절차가 형식적 통과가 아닌 실질 검증인지. 안보 — 3개 부처 동시 교체의 정책 공백. 내 정보 — 국정원장 후보 검증에서 정보기관 감독 체계가 논의되는지.',
 next:'인사청문회 일정 → 후보자별 자료 제출 범위 → 국정원장 청문에서 감독·통제 장치 논의 여부.',
 src:'dossier-index.html · kang-geumsil-dossier.html · hong-ik-pyo.html · han-jun-ho.html · kang-yu-jung.html · lim-woong-soon.html (2026.11.30 갱신)'
},
{
 id:'issue-35', axes:['con','fis'], tags:[['fact','확정'],['debate','논쟁']], dateLabel:'11.30',
 title:'대장동 1심 전원 실형 — 검찰 항소 포기, "공소 지휘"가 변수',
 lines:[
  '2025.10.31 성남 대장동·백현동 개발 특혜 의혹 민간업자 일당 1심에서 5인 전원 유죄·법정구속(4~8년), 추징 473억 원이 선고됐다.',
  '검찰은 2025.11.7 항소를 포기했다. 검사장 18명이 입장문을 내는 등 내부 반발이 이어졌고, 전례 없는 결정으로 기록됐다.',
  '이재명 대통령 본인의 재판은 취임 후 헌법 84조(불소추 특권) 적용 여부를 두고 계류 중이다.',
  '11.30 기준 항소심은 진행 중이며, 공소취소 여부는 확인되지 않았다. 특검 수사 착수·공소취소 여부도 미확인 상태다.',
  '7축 판정 — 헌정(기소·공소권의 정치적 통제)과 재정(부당이득 7,886억·공사 손해 4,895억).'
 ],
 lead:'1심은 "누가 최종 결정권자였는가"를 심리했다. 항소 포기는 그 질문을 항소심에서 다시 묻지 않겠다는 결정이다. 문제는 판결이 아니라, 판결을 멈추는 권한이 누구에게 있느냐다.',
 axesNote:'헌정 — 공소취소·항소포기는 검찰의 고유 권한이지만, 피고인이 현직 대통령일 때 그 권한은 권력분립의 시험대가 된다. 재정 — 7,886억 부당이득과 4,895억 공사 손해는 시민의 돈이다.',
 next:'항소심 진행 상황 → 공소취소 여부 공식 발표 → 특검의 대장동 사건 수사 착수 여부.',
 src:'daejangdong_factsheet.html · lawyerline_factsheet.html (2026.11.30 갱신)'
},
{
 id:'issue-36', axes:['sec','fis'], tags:[['fact','확정'],['debate','논쟁']], dateLabel:'11.18',
 title:'한중 FTA 2단계 실질 타결 — 데이터·서비스로 확장',
 lines:[
  '2026.11.18 한중 FTA 2단계가 실질 타결됐다. 협상 범위가 상품에서 서비스·데이터·서사(서비스·투자)로 확장됐다.',
  '한국 측 발표 — 네거티브 개방, 역진방지(래칫) 원칙 도입, 설립 전 ISDS 보호, 기술이전 강제 금지.',
  '중국 측 구조 — K팝 공연은 제외됐고, 사전심의권·판호 발급 권한은 유지됐다. "인터넷 서비스 협력 실행계획"은 한국 발표에서 빠졌다.',
  '미 의회 국방위의 "한국 내 중국 악영향력 평가"가 진행되는 시점과 겹친다. 한미 군사정보공유 축소·OPCON 전환 지연 리스크와 충돌한다.',
  '7축 판정 — 안보(경제안보·동맹 균열)와 재정(미래 세대의 데이터 주권 부담). 서명·발효 목표는 2027년 하반기다.'
 ],
 lead:'타결문의 진짜 조항은 부속서에 있다. 상품 관세보다 데이터 이동, 알고리즘, 플랫폼 진입 조건이 앞으로 10년의 부담을 결정한다. 한국 발표에 없는 "인터넷 서비스 협력" 항목이 핵심 변수다.',
 axesNote:'안보 — 경제협력이 동맹 신뢰와 충돌할 때 우선순위가 문서화돼 있는가. 재정 — 데이터·서비스 개방의 편익과 규제 비용이 계산돼 있는가. 내 정보 — 이용자 데이터 국외 이전 조항.',
 next:'정식 서명문·부속서 공개 → 국회 비준 동의 절차 → "인터넷 서비스 협력" 항목의 실제 문언 확인.',
 src:'hanjung_fta_trap_economic_war.html (2026.11.18 타결 기준)'
},
{
 id:'issue-37', axes:['future','exp','rights'], tags:[['fact','확정'],['debate','논쟁']], dateLabel:'11.22',
 title:'국가고시·수능 AI 부정 파동 — 교육부 수장 교체',
 lines:[
  '11.15 제63회 세무사 시험 수석 합격자가 AI·초소형 장비 부정행위를 인정했다. 100% 적발 자신감과 정면으로 충돌하는 사건이었다.',
  '11.16 최교진 교육부 장관은 국회 교육위에서 "전 못 할 것 같다. 제 나이가 있어서"라고 답변해 여야·수험생의 비판을 샀다.',
  '11.17 야당 해임건의안 압박, 여당 대표 우려 표명. 수능 직전 "단추에 스티커 붙이기" 급조 지침으로 현장 혼란.',
  '11.22 장관이 사의를 표명했고, 이재명 대통령이 54분 만에 재가했다. 사실상 경질로 읽힌다.',
  '후임으로 고민정·김영호 의원, 박백범 전 차관, 최은옥 차관 등이 거론된다. 기술·보안 검증 역량보다 정치적 소통이 우선될 경우 장기 방어력 약화 우려.',
  '7축 판정 — 미래세대(시험 공정성), 표현(수험생 불안을 자극한 마케팅), 기본권(응시자의 신뢰).'
 ],
 lead:'9일 만에 시험 공정성 붕괴 → 행정 리더십 마비 → 교육부 수장 교체가 연쇄됐다. 부정행위 자체보다 큰 피해는 "공정한 시험은 없다"는 학습된 냉소다.',
 axesNote:'미래세대 — 제도가 세대에게 남기는 신뢰 자본. 표현 — 중국어권 텔레그램 채널의 "안 걸리면 수석" 마케팅이 청소년에게 도달한 경로. 기본권 — 감독 강화가 응시자 사생활 침해로 번지지 않게 하는 경계.',
 next:'후임 장관 지명·청문 → 세무사·수능 부정 대응 8대 체크리스트 이행 여부 → 감독 장비 도입의 개인정보 영향평가.',
 src:'exam_cheating_trust_erosion_war.html (2026.11.22 기준) · 국회 교육위 2026.11.16'
},
{
 id:'issue-38', axes:['exp','rights'], tags:[['press','보도'],['debate','논쟁']], dateLabel:'11월',
 title:'혐오표현·집회규제 3대 법안 — 표현의 경계선',
 lines:[
  '형법 일부개정법률안(혐오표현), 집회 및 시위에 관한 법률 개정안, 교육환경 보호에 관한 법률 개정안이 동시에 발의됐다.',
  '형법 개정 — 차별적 동기에 의한 모욕·위협을 가중처벌하는 구조. "차별적 동기"의 입증 책임과 표현 범위가 쟁점.',
  '집회·시위법 — 시간·장소 제한과 야간 집회 규제 강화. 헌법 21조 집회의 자유와 충돌 지점.',
  '교육환경보호법 — 학교 주변 집회 제한. 2023년 이후 반복된 입법 시도.',
  '찬반 — 인권기구·시민단체는 필요성, 보수 야권·언론은 사전억제 우려. 위헌 소지에 대한 헌재 판단 전례가 없다.',
  '7축 판정 — 표현(사전억제 금지·명확성 원칙)과 기본권(평등). 안보·재정 축과는 교차하지 않는다.'
 ],
 lead:'혐오표현 규제의 핵심은 "무엇을 금지하느냐"가 아니라 "누가 판단하느냐"다. 동기 입증 기준이 모호하면 규제는 소수자 보호가 아니라 정치적 공격 도구가 된다.',
 axesNote:'표현 — 명확성 원칙·과잉금지 원칙 충족 여부. 기본권 — 평등권 보호와 표현의 자유 사이 균형. 헌정 — 국회가 헌재 판단을 앞질러 입법할 때의 절차.',
 next:'법안 심사 진행 → 법사위·헌재 위헌 심사 → 조문별 "차별적 동기" 정의 확인.',
 src:'hate_speech_bills_report-v2.html'
},
{
 id:'issue-39', axes:['sec','rights'], tags:[['debate','논쟁'],['probe','진행']], dateLabel:'11월',
 title:'국가보안법 폐지 추진 — 안보와 기본권의 맞물림',
 lines:[
  '국가보안법 폐지·대체입법 논의가 22대 국회에서 다시 진행 중이다. 여당 일부와 시민단체가 폐지를, 야권과 안보 전문가가 반대한다.',
  '22대 국회 당선인 중 국가보안법 위반 전과 보유자는 23명으로 집계됐다. 정당별 분포가 쟁점의 정치적 성격을 보여준다.',
  '비교 연구 — 홍콩 국가보안법은 사법 통제와 적용 추이가 한국과 다르다. 폐지론의 논거로도, 반대론의 경고로도 인용된다.',
  '쟁점 — 폐지 시 대체 입법(형법·군형법)의 빈틈, 반국가활동 처벌의 최소선, 표현의 자유와의 경계.',
  '7축 판정 — 안보(국가 존립 위협 대응 능력)와 기본권(표현·사상의 자유)의 정면 충돌. 재정 축은 수사·재판 비용.'
 ],
 lead:'폐지는 "문을 열까"의 문제가 아니라 "어떤 문을 남길까"의 문제다. 대체 입법 없이 폐지하면 처벌 공백이, 대체 입법을 과하게 만들면 사실상 존속이 된다.',
 axesNote:'안보 — 실제 위협(간첩·반국가활동) 대응 수단이 남는가. 기본권 — 사상·표현 처벌의 최소화. 헌정 — 여야 합의 없이 처리될 때의 절차 정당성.',
 next:'법사위 심사 일정 → 대체 입법 초안 공개 → 헌재 결정례와의 정합성 검토.',
 src:'national_security_law_research-v2.html'
},
{
 id:'issue-40', axes:['me','rights','con'], tags:[['fact','확정'],['debate','논쟁']], dateLabel:'11월',
 title:'외국인 정치활동 금지, 헌법불합치 — 참정권의 경계',
 lines:[
  '헌법재판소가 외국인 정치활동 금지 조항에 헌법불합치 결정(6:3)을 내렸다. 재판관 의견이 갈린 이유는 참정권과 주권의 관계다.',
  '입법 일정 — 국회는 개정 시한 내 대체 입법을 마련해야 한다. 미이행 시 해당 조항은 효력을 잃는다.',
  '쟁점 — 영주권자의 지방선거권, 상호주의 원칙, 정당 가입·창설 허용 범위.',
  '중국인 입국 비자 완화 논의와 맞물려 "정치적 영향력 확대" 우려가 제기된다. 제도 설계와 외교가 분리되지 않는 지점.',
  '7축 판정 — 내 정보(정치적 신원의 등록·관리), 기본권(참정권), 헌정(주권과 대표의 정당성).'
 ],
 lead:'헌재는 "금지가 위헌"이라고만 말하지 않았다. 어떤 기준으로 누구까지 허용할지를 국회가 설계하라고 요구했다. 그 설계가 상호주의인지 거주 중심인지에 따라 결과가 완전히 달라진다.',
 axesNote:'내 정보 — 정치활동 허용은 신원·당적 정보의 수집·관리 문제를 동반한다. 기본권 — 참정권 확대와 평등. 헌정 — 주권 행사의 범위를 누가 정하는가.',
 next:'국회 개정안 발의 → 상호주의 조항 채택 여부 → 지방선거권 부여 범위 확정.',
 src:'foreigner_political_activity_report-v3.html'
},
{
 id:'issue-41', axes:['con','me'], tags:[['press','보도'],['probe','진행']], dateLabel:'11.29',
 title:'법무부 장관 인선·"공소취소 모임" — 공소 지휘권의 이동',
 lines:[
  '김승원 법무부 장관 지명 후 사퇴, 이후 이용철 장관이 지명됐다. 11.29 보도 기준 인사청문 준비가 진행 중이다.',
  '"이재명 대통령 사건 공소취소"를 요구하는 의원 모임이 당 특위로 전환됐다. 공소취소는 검찰의 권한이지만 요구의 정치적 압력은 별개다.',
  '특검 수사 착수 여부, 공소취소 여부는 11.30 기준 확인되지 않았다.',
  '검찰 인사·공소 지휘 축은 대장동 항소 포기(issue-35)와 같은 권한 구조를 공유한다.',
  '7축 판정 — 헌정(공소권의 정치적 통제)과 내 정보(수사·기소 기록의 공개 범위).'
 ],
 lead:'법무부 장관은 검찰의 최상급 지휘 라인이다. 장관이 바뀌면 사건의 방향이 바뀔 수 있다는 것이 제도적 사실인지, 정치적 우려인지를 구분해야 한다.',
 axesNote:'헌정 — 공소권 행사·취소의 기준이 문서화돼 있는가. 내 정보 — 수사 기록·기소 결정문의 공개 범위.',
 next:'인사청문회 → 공소취소 관련 공식 입장 → 특검 수사 착수 여부.',
 src:'lawyerline_factsheet.html (2026.11.30 갱신) · 뉴스핌 2026.11.29'
},
{
 id:'issue-42', axes:['fis','con','rights'], tags:[['fact','확정'],['probe','진행']], dateLabel:'11.11',
 title:'화천대유·"50억 클럽" 재판 — 항소심 시계는 특검과 무관하게 간다',
 lines:[
  '권순일 전 대법관의 화천대유 관련 "재판거래" 의혹 항소심이 11.11 진행 중이다. 특검 수사와 별개로 법원 절차는 계속된다.',
  '2019도13328 판결 — 12명 심리, 7대5로 확인된 사실. 판결문은 "관여하지 않았다"를 인정한 것이 아니라 의혹의 연결고리를 인정한 것이다.',
  '"50억 클럽" 6인 중 기소 4명·미기소 2명. 곽상도 부자 재판은 별도로 진행 중이다.',
  '박영수 전 특검도 피고인이 된 사건으로, 특검 제도 자체의 신뢰 문제와 연결된다.',
  '7축 판정 — 재정(부당이득·배임)과 헌정(사법 신뢰). 기본권 축은 재판 지연에 따른 피고인·피해자 권리에서 교차한다.'
 ],
 lead:'재판은 뉴스 주기를 따르지 않는다. 특검이 정치적 사건을 다루는 동안에도 법원은 다른 속도로 움직인다. 두 시계의 간격이 벌어질수록 "정의는 지연된다"는 인식이 굳는다.',
 axesNote:'재정 — 화천대유 관련 부당이득 규모와 회수 가능성. 헌정 — 재판거래 의혹이 사법부 독립성 신뢰에 미치는 영향. 기본권 — 장기 재판의 당사자 권리.',
 next:'항소심 선고 일정 → 50억 클럽 미기소 2명 처리 → 특검의 재판거래 사건 수사 여부.',
 src:'hwachon_factsheet.html · fivebillion_factsheet.html (2026.11.30 갱신)'
}
];

/* ---------- 기존 30건 전수 점검 ---------- */
const AUDIT = [
 ['1','헌정·재정','계수기 담합 — 10년 수의계약 175억','11.18 직원 8명 구속영장 청구로 신병확보 단계 진입'],
 ['2','헌정','"경찰 수사 전 투표록 위조 지시" 단서','11.4 10개 부서·44명 투입, 위·변조 투표록 최소 40여곳'],
 ['3','헌정','국과수·공소청 감정 의뢰 확정 — 700여 장','11.8 분야별 선별 의뢰 확정, 결과 미공개'],
 ['4','재정','2027 예산 본심사 — D-Day 12.2','11.4~5 예결특위 종합정책질의 완료, 12.2 본심사'],
 ['5','재정','공추비 9억 5,800만 — 18개 부서 압수수색','11.2 집행, 예산 편성·집행 경위 수사 대상'],
 ['6','헌정','주진우, 총선 57곳 불일치 자료 제출','11.2 제출, 10.25 41곳에서 16곳 증가'],
 ['7','재정','선거장비 140억 납품비리 — BMT 미달','10.30 압수수색, 전량 납품 처리 정황'],
 ['8','안보','전방 전 군단 "빈총 경계"','추가 확인 없음 — 국방위 질의 대기'],
 ['9','안보','DMZ 지뢰 폭발(9.21, 25사단)','수사·조사 진행, 추가 확인 없음'],
 ['10','안보','대북 지원 예산 — 편성 1조, 집행 1%대','변동 없음'],
 ['11','안보','대북 인도적 지원 — 강동군병원 의료장비 166종','변동 없음'],
 ['12','안보·미래','농지 전수조사 — "양성화"로 후퇴','변동 없음'],
 ['13','안보·헌정','우크라이나 북 포로 송환 갈등','변동 없음'],
 ['14','안보·내 정보','금융권 동시다발 해킹','추가 확인 필요 — 피해 범위 공개 요청'],
 ['15','재정','2027 예산 820.9조(+12.8%)','11.4 본심사 돌입'],
 ['16','재정','국가채무: 총발행 ≠ 새 빚','변동 없음'],
 ['17','재정','미래대응기금 162.3조','변동 없음'],
 ['18','재정','특검 예산: 배정·집행·불용','12월 초 1차 수사기한과 겹침'],
 ['19','헌정·재정','특검 인력 — 파견 충원 지연','11.18 영장 청구로 수사 실행력 확인'],
 ['20','재정·헌정','국회 자기 예산·세비','변동 없음'],
 ['21','재정·미래','지방교육재정교부금, 55년 만의 손질','변동 없음'],
 ['22','재정·미래','2030년 총지출 1,005조 전망','변동 없음'],
 ['23','헌정','사법개혁 3법','변동 없음 — 법사위 계류'],
 ['24','헌정·내 정보','검찰청 폐지·중수청 출범(10.2)','이용철 법무장관 지명(11.29)으로 인사 축 이동'],
 ['25','헌정·내 정보','공석의 권력 — 권한은 커졌는데 이름이 없다','변동 없음'],
 ['26','헌정','공수처 개편안 — 수사는 중수청으로','변동 없음'],
 ['27','헌정','선관위 — 부실의 누적, 부정으로','11.18 직원 영장으로 형사 절차 진입'],
 ['28','재정·헌정','선관위 청사 방호 예산 — 담당 2.7m','변동 없음'],
 ['29','헌정','중립권력의 설계·개헌','11.16 국회의장 개헌 기자회견으로 재점화'],
 ['30','헌정·표현','대북전단 금지 — 안보×표현의 자유','변동 없음 — 표현 축 신규 카드와 교차']
];
const UPDATES = [
 ['선관위 직원 8명 구속영장','11.18','11.23 영장실질심사','issue-31.html','진행'],
 ['2027 예산 본심사','11.4~5 → 12.2','예결특위 질의 종료, 본심사 D-2','issue-32.html','진행'],
 ['개헌 논의','11.16','국회의장 긴급 기자회견·자문위 출범','issue-33.html','확정'],
 ['검찰청 폐지·중수청 인사','11.29','이용철 법무장관 지명','issue-41.html','보도'],
 ['대장동 항소','11.30','항소심 진행·공소취소 미확인','issue-35.html','진행'],
 ['계수기 담합 175억','11.9 → 11.18','직원 영장 청구로 수사 정점 접근','issue-31.html','진행'],
 ['감정 의뢰 700여 장','11.8','선별 의뢰 확정','issue-31.html','확정'],
 ['투표록 위조 지시','11.4','10개 부서·44명 투입','issue-31.html','확정']
];

/* ---------- 공통 유틸 ---------- */
const esc = s => s;
const tagsHtml = t => t.map(([c,label])=>`<span class="tag ${c}">${label}</span>`).join(' ');

/* ---------- 1) 상세 페이지 ---------- */
ISSUES.forEach((it,idx)=>{
  const prev = idx===0? null : ISSUES[idx-1].id+'.html';
  const next = idx===ISSUES.length-1? null : ISSUES[idx+1].id+'.html';
  const html = `<!DOCTYPE html>
<html lang="ko"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${it.title} — 상세 · 토지와 자유</title>
<style>
:root{--neon:#0F766E;--blue:#1D4ED8;--red:#DC2626;--bg:#F7F9FC;--card:#fff;--line:rgba(20,33,61,.12);--txt:#14213D;--mut:#5B6B8C}
*{box-sizing:border-box;margin:0;padding:0}
body{background:var(--bg);color:var(--txt);font-family:'Pretendard','Apple SD Gothic Neo','Noto Sans KR',system-ui,sans-serif;line-height:1.8}
.topbar{position:sticky;top:0;display:flex;gap:14px;align-items:center;padding:13px 20px;background:rgba(247,249,252,.95);backdrop-filter:blur(10px);border-bottom:1px solid var(--line);z-index:5}
.topbar a{color:var(--neon);text-decoration:none;font-weight:800;font-size:14px}
main{max-width:880px;margin:auto;padding:44px 22px 60px}
.eyebrow{font-size:12.5px;letter-spacing:2px;font-weight:800;color:var(--neon);margin-bottom:14px}
h1{font-size:clamp(24px,4.6vw,36px);line-height:1.34;letter-spacing:-.01em;margin-bottom:16px}
h2{font-size:19px;margin:30px 0 12px;padding-bottom:8px;border-bottom:2px solid var(--line)}
.tags{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:26px}
.tag{display:inline-block;font-size:12px;font-weight:700;padding:3px 11px;border-radius:999px}
.tag.fact{background:rgba(15,118,110,.12);color:#0F766E}
.tag.press{background:rgba(29,78,216,.10);color:#1D4ED8}
.tag.probe{background:rgba(180,83,9,.12);color:#B45309}
.tag.debate{background:rgba(219,39,119,.10);color:#BE185D}
.lead{font-size:16.5px;background:#fff;border:1px solid var(--line);border-left:5px solid var(--neon);border-radius:12px;padding:18px 20px;margin-bottom:8px}
ul{padding-left:20px;margin:10px 0}
li{margin-bottom:9px;font-size:16px}
table{width:100%;border-collapse:collapse;font-size:14.5px;margin:12px 0;background:#fff}
td,th{border:1px solid var(--line);padding:11px 12px;text-align:left;vertical-align:top}
th{background:#EEF2F8;font-weight:800}
.note{font-size:13.5px;color:var(--mut);background:#fff;border:1px dashed var(--line);border-radius:10px;padding:14px 16px;margin-top:22px}
.nav2{display:flex;gap:10px;justify-content:space-between;margin-top:40px;border-top:1px solid var(--line);padding-top:22px;flex-wrap:wrap}
.nav2 a{color:var(--neon);text-decoration:none;font-weight:800;font-size:14.5px;border:1px solid var(--line);border-radius:999px;padding:9px 18px;background:#fff}
</style></head><body>
<div class="topbar"><a href="salriki.html#issues">← 이슈 트래커로 돌아가기</a><a href="issue-tracker-1130.html" style="opacity:.75">11.30 전수 점검표</a></div>
<main>
<div class="eyebrow">토지와 자유 · 이슈 트래커 상세 · 2026.11.30 보강</div>
<h1>${it.title}</h1>
<div class="tags">${tagsHtml(it.tags)} <span class="tag fact">${it.axes.map(a=>A[a]).join(' · ')}</span> <span class="tag probe">${it.dateLabel}</span></div>
<div class="lead">${it.lead}</div>
<h2>확인된 사실</h2>
<ul>${it.lines.map(l=>`<li>${l}</li>`).join('')}</ul>
<h2>7축 점검</h2>
<p>${it.axesNote}</p>
<table><tr><th>축</th><th>이번 이슈에서 확인할 것</th></tr>
${it.axes.map(a=>`<tr><td>${A[a]}</td><td>${axisProbe(a)}</td></tr>`).join('')}
</table>
<h2>다음 확인</h2>
<p>${it.next}</p>
<div class="note">출처·기록 — ${it.src}<br>※ 확인된 사실과 수사·심사 중인 혐의를 구분해 표기합니다. 혐의는 법원의 유죄 판결이 확정되기 전까지 사실로 단정하지 않습니다.</div>
<div class="nav2">${prev?`<a href="${prev}">◀ 이전</a>`:'<span></span>'}<a href="salriki.html#issues">☰ 목록으로</a>${next?`<a href="${next}">다음 ▶</a>`:'<span></span>'}</div>
</main></body></html>`;
  fs.writeFileSync(it.id+'.html', html, 'utf8');
});

function axisProbe(a){
  return {
   sec:'국가안보 — 국민과 장병을 보호하는 능력이 실제로 약화되었는가?',
   fis:'재정 책임 — 지출의 근거·성과·재원·미래 부담이 설명되는가?',
   con:'권력분립 — 권한이 집중될 때 독립적 견제 수단도 강화되는가?',
   me:'내 정보 — 투명성·오류·변경·사고의 기록을 국민이 확인할 수 있는가?',
   exp:'표현 — 사전억제 없이 표현의 자유가 보장되는가?',
   future:'미래세대 — 오늘의 결정이 다음 세대에 부담을 전가하는가?',
   rights:'기본권 — 안보·개혁·효율의 명분으로 권리가 과도하게 제한되는가?'
  }[a];
}

/* ---------- 2) 사이트 카드/대시보드 블록 ---------- */
const cardHtml = it => `<div class="card" data-p="${it.axes.join(' ')}"><span class="pillar">${it.axes.map(a=>A[a]).join('·')}</span> ${tagsHtml(it.tags)} <span class="tag" style="background:#DC2626;color:#fff">11.30 NEW</span> <h3>${it.title}</h3><ul class="mc">${it.lines.slice(0,4).map(l=>`<li>${l}</li>`).join('')}</ul><a class="card-more" href="${it.id}.html">자세히 보기 ▸</a></div>`;

const STYLE = `<style id="tk1130">
.card ul.mc{margin:9px 0 2px;padding-left:16px;font-size:12.8px;line-height:1.62;color:#374151}
.card ul.mc li{margin-bottom:4px}
.tk7{max-width:none;margin:0 0 26px;padding:20px 22px;border:1px solid rgba(20,33,61,.12);border-radius:14px;background:#fff}
.tk7 .hd{font-family:'IBM Plex Mono',ui-monospace,monospace;font-size:11.5px;letter-spacing:.08em;color:#14213D;font-weight:700;margin-bottom:6px}
.tk7 h3{font-size:20px;margin:0 0 6px}
.tk7 .sub{font-size:13px;color:#5B6B8C;margin-bottom:14px}
.tk7 .axes{display:grid;gap:8px;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));margin-bottom:14px}
.tk7 .ax{border:1px solid rgba(20,33,61,.10);border-radius:10px;padding:10px 12px;background:#F8FAFD}
.tk7 .ax b{display:block;font-size:13.5px}
.tk7 .ax span{font-size:12px;color:#5B6B8C}
.tk7 table{width:100%;border-collapse:collapse;font-size:13px}
.tk7 td,.tk7 th{border-bottom:1px solid rgba(20,33,61,.08);padding:8px 6px;text-align:left;vertical-align:top}
.tk7 th{font-size:11.5px;letter-spacing:.04em;color:#5B6B8C;font-weight:700}
.tk7 a{color:#0F766E;font-weight:700;text-decoration:none}
@media(max-width:640px){.tk7{padding:16px}}
</style>`;

function dashboard(counts){
  const order=['sec','fis','con','me','exp','future','rights'];
  const verdict={sec:'경계',fis:'경계',con:'위험',me:'위험',exp:'주의',future:'경계',rights:'위험'};
  return `<div class="tk7">
<div class="hd">2026.11.30 전수 재점검 · 7축 × 42건</div>
<h3>이슈 트래커 — 11.30 보강판</h3>
<div class="sub">기존 30건을 전수 재점검하고, 10~12월 레거시 미디어·SNS에서 확인된 12건을 추가했습니다. 카드에는 핵심 4줄만, 전문은 '자세히 보기'에 있습니다.</div>
<div class="axes">${order.map(a=>`<div class="ax"><b>${A[a]} <span style="color:#DC2626">${counts[a]||0}</span></b><span>${verdict[a]} · ${axisShort(a)}</span></div>`).join('')}</div>
<table><tr><th>오늘의 급소</th><th>왜</th><th>다음 확인일</th></tr>
<tr><td><a href="issue-31.html">선관위 특검 — 직원 8명 영장</a></td><td>선거관리 기관의 문서·돈이 동시에 수사 대상</td><td>11.23 심사 결과</td></tr>
<tr><td><a href="issue-35.html">대장동 항소·공소 지휘</a></td><td>판결을 멈추는 권한이 누구에게 있는가</td><td>공소취소 발표</td></tr>
<tr><td><a href="issue-32.html">2027 예산 820.9조 본심사</a></td><td>지출 근거와 수사 일정이 같은 달에 겹침</td><td>12.2 본심사</td></tr>
</table>
</div>`;
}
function axisShort(a){
  return {sec:'능력이 약화됐는가',fis:'근거·성과·부담이 설명되는가',con:'견제 수단이 함께 강화됐는가',me:'기록을 국민이 확인할 수 있는가',exp:'사전억제가 없는가',future:'부담을 전가하지 않는가',rights:'명분으로 권리를 제한하는가'}[a];
}

const updatesHtml = `<div class="tk7">
<div class="hd">기존 30건 진행 업데이트 · 11.9 → 11.30</div>
<table><tr><th>이슈</th><th>변동일</th><th>11.30 현재</th><th>카드</th></tr>
${UPDATES.map(([t,d,s,h])=>`<tr><td>${t}</td><td>${d}</td><td>${s}</td><td><a href="${h}">열기</a></td></tr>`).join('')}
</table>
</div>`;

/* ---------- 3) 패치 ---------- */
function patchSite(file){
  let s = fs.readFileSync(file,'utf8');
  if (s.includes('id="tk1130"')) { console.log('SKIP(already patched): '+file); return; }
  const i = s.indexOf('id="issues"');
  if (i<0) { console.log('NO ISSUES SECTION: '+file); return; }
  const before = s.slice(0,i), after = s.slice(i);
  // counts from existing cards in this file
  const counts={};
  [...s.matchAll(/data-p="([^"]+)"/g)].forEach(m=>m[1].split(/\s+/).forEach(k=>counts[k]=(counts[k]||0)+1));
  ISSUES.forEach(it=>it.axes.forEach(a=>counts[a]=(counts[a]||0)+1));

  let seg = after
    .replace('<button data-f="future">🌱 미래세대</button>','<button data-f="future">🌱 미래세대</button><button data-f="rights">🧍 기본권</button>')
    .replace('data-p="con exp"','data-p="con exp rights"')
    .replaceAll('data-p="con me"','data-p="con me rights"')
    .replaceAll('data-p="sec me"','data-p="sec me rights"')
    .replace('· <b style="color:#DC2626">11.9 갱신</b> 기준 ·','· <b style="color:#DC2626">11.30 전수 재점검</b> 기준 ·')
    .replace('<div class="filters">', dashboard(counts)+updatesHtml+'<div class="filters">')
    .replace('<div class="grid" id="issueGrid">','<div class="grid" id="issueGrid">\n'+ISSUES.map(cardHtml).join('\n')+'\n');
  s = before+seg;
  s = s.replace('</head>', STYLE+'</head>');
  fs.writeFileSync(file, s, 'utf8');
  console.log('PATCHED: '+file);
}
patchSite('salriki.html');
patchSite('index.html');

/* ---------- 4) 독립형 전수 점검표 ---------- */
const countsAll={};
ISSUES.forEach(it=>it.axes.forEach(a=>countsAll[a]=(countsAll[a]||0)+1));
AUDIT.forEach(([,ax])=>ax.split('·').forEach(x=>{const k=Object.keys(A).find(k=>A[k]===x.trim()); if(k) countsAll[k]=(countsAll[k]||0)+1;}));

const stand = `<!DOCTYPE html>
<html lang="ko"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>이슈 트래커 2026.11.30 전수 재점검 — 토지와 자유</title>
<style>
:root{--ink:#14213D;--teal:#0F766E;--red:#DC2626;--amber:#B45309;--line:rgba(20,33,61,.12);--mut:#5B6B8C;--bg:#F4F7FB}
*{box-sizing:border-box;margin:0;padding:0}
body{background:var(--bg);color:var(--ink);font-family:'Pretendard','Apple SD Gothic Neo','Noto Sans KR',system-ui,sans-serif;line-height:1.75;-webkit-font-smoothing:antialiased}
.wrap{max-width:1060px;margin:0 auto;padding:0 22px 80px}
header{background:linear-gradient(160deg,#0B1120,#14213D 55%,#0F2A3D);color:#fff;padding:56px 0 44px;margin-bottom:34px}
header .wrap{padding-bottom:0}
.kicker{font-family:'IBM Plex Mono',ui-monospace,monospace;font-size:11.5px;letter-spacing:.16em;color:#5EEAD4;font-weight:700;margin-bottom:14px}
h1{font-size:clamp(26px,4.6vw,42px);line-height:1.24;letter-spacing:-.02em;margin-bottom:14px}
header p{color:#C7D2E5;font-size:15.5px;max-width:760px}
.meta{display:flex;gap:18px;flex-wrap:wrap;margin-top:22px;font-family:'IBM Plex Mono',ui-monospace,monospace;font-size:11.5px;color:#8FA3C7;letter-spacing:.06em}
section{margin-bottom:44px}
h2{font-size:22px;margin:0 0 6px;letter-spacing:-.01em}
h2 .num{color:var(--teal);font-family:'IBM Plex Mono',ui-monospace,monospace;font-size:13px;margin-right:10px}
.lead{font-size:14.5px;color:var(--mut);margin-bottom:18px}
.grid7{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(148px,1fr))}
.ax{background:#fff;border:1px solid var(--line);border-radius:12px;padding:14px 15px}
.ax .n{font-family:'IBM Plex Mono',ui-monospace,monospace;font-size:24px;font-weight:700;line-height:1}
.ax .l{font-size:13.5px;font-weight:800;margin:6px 0 3px}
.ax .d{font-size:11.5px;color:var(--mut);line-height:1.5}
.ax.r{border-top:3px solid var(--red)} .ax.a{border-top:3px solid var(--amber)} .ax.t{border-top:3px solid var(--teal)}
table{width:100%;border-collapse:collapse;background:#fff;font-size:13.5px;border:1px solid var(--line)}
th,td{padding:10px 12px;text-align:left;border-bottom:1px solid var(--line);vertical-align:top}
th{background:#E9EFF7;font-size:11.5px;letter-spacing:.05em;text-transform:uppercase;color:#3D4C6B}
tbody tr:hover{background:#FAFCFF}
.cards{display:grid;gap:14px}
.card{background:#fff;border:1px solid var(--line);border-radius:14px;padding:18px 20px}
.card .top{display:flex;gap:7px;flex-wrap:wrap;margin-bottom:9px;align-items:center}
.pill{font-size:11px;font-weight:800;background:#E6F4F1;color:var(--teal);padding:3px 9px;border-radius:999px}
.tag{font-size:11px;font-weight:700;padding:3px 9px;border-radius:999px}
.tag.fact{background:#E6F4F1;color:#0F766E}.tag.press{background:#E8EEFB;color:#1D4ED8}
.tag.probe{background:#FDF3E3;color:#B45309}.tag.debate{background:#FDEBF1;color:#BE185D}
.tag.new{background:var(--red);color:#fff}
.card h3{font-size:17.5px;line-height:1.4;margin-bottom:10px}
.card ul{padding-left:17px;font-size:14px;color:#2A3550}
.card li{margin-bottom:6px}
details{margin-top:12px;border-top:1px dashed var(--line);padding-top:10px}
summary{cursor:pointer;font-weight:800;font-size:13.5px;color:var(--teal)}
details .body{margin-top:12px;font-size:14px}
details h4{font-size:13px;letter-spacing:.04em;color:var(--mut);margin:14px 0 6px;text-transform:uppercase}
details table{font-size:13px}
.src{font-size:12px;color:var(--mut);margin-top:12px;border-left:2px solid var(--line);padding-left:10px}
.note{background:#fff;border:1px solid var(--line);border-left:4px solid var(--amber);border-radius:10px;padding:14px 16px;font-size:13px;color:#3D4C6B}
footer{border-top:1px solid var(--line);padding-top:18px;font-size:12px;color:var(--mut)}
@media(max-width:640px){.meta{gap:10px}}
</style></head><body>
<header><div class="wrap">
<div class="kicker">LAND &amp; LIBERTY · ISSUE TRACKER · V2026.11.30</div>
<h1>이슈 트래커 전수 재점검<br>— 7축으로 다시 읽은 42건</h1>
<p>기존 30건을 오늘(2026.11.30) 기준으로 하나씩 재확인하고, 10~12월 레거시 미디어·SNS에서 확인된 12건을 새로 넣었습니다. 판단 기준은 하나 — <b>국가가 망가지고 있는가</b>를 묻는 7축입니다.</p>
<div class="meta"><span>기준일 2026.11.30</span><span>기존 30건 + 신규 12건 = 42건</span><span>축 7개</span><span>출처: 프로젝트 타임라인 · 팩트시트 · 언론 보도</span></div>
</div></header>
<div class="wrap">

<section>
<h2><span class="num">01</span>7축 대시보드</h2>
<p class="lead">건수는 많고 적음이 아니라, 같은 축에 문제가 반복되는지가 신호입니다. 헌정·내 정보·기본권에 적신호가 몰려 있습니다.</p>
<div class="grid7">
${[['sec','안보','능력이 실제로 약화됐는가','t'],['fis','재정','근거·성과·미래 부담이 설명되는가','a'],['con','헌정','견제 수단이 함께 강화됐는가','r'],['me','내 정보','기록을 국민이 확인할 수 있는가','r'],['exp','표현','사전억제 없이 보장되는가','t'],['future','미래세대','부담을 전가하지 않는가','a'],['rights','기본권','명분으로 권리를 제한하는가','r']].map(([k,l,d,c])=>`<div class="ax ${c}"><div class="n">${String(countsAll[k]||0).padStart(2,'0')}</div><div class="l">${l}</div><div class="d">${d}</div></div>`).join('')}
</div>
</section>

<section>
<h2><span class="num">02</span>오늘의 급소 3</h2>
<p class="lead">11월 마지막 주에 판이 움직인 세 곳.</p>
<div class="cards">
<div class="card"><div class="top"><span class="pill">헌정 · 내 정보</span><span class="tag probe">진행</span></div><h3>선관위 특검 — 11.18 직원 8명 구속영장, 11.23 심사</h3><ul><li>투표율 허위 입력·투표록 위·변조 등 9개 혐의. 6·3 지방선거 수사의 첫 신병확보 시도.</li><li>11.23 영장실질심사 결과는 11.30 기준 미확인. 12월 초 1차 수사기한과 예산 본심사(12.2)가 겹친다.</li></ul></div>
<div class="card"><div class="top"><span class="pill">헌정 · 재정</span><span class="tag debate">논쟁</span></div><h3>대장동 — 1심 전원 실형 뒤 항소 포기, "공소 지휘"가 변수</h3><ul><li>민간업자 5인 전원 유죄·법정구속(4~8년), 추징 473억. 검찰은 2025.11.7 항소 포기.</li><li>대통령 본인 재판은 헌법 84조 적용 여부로 계류. 공소취소 여부는 아직 확인되지 않았다.</li></ul></div>
<div class="card"><div class="top"><span class="pill">재정 · 헌정</span><span class="tag press">보도</span></div><h3>2027 예산 820.9조 — 12.2 본심사, 특검 기한과 같은 달</h3><ul><li>+12.8% 증액의 근거가 성과인지 관성인지가 심사 핵심. 공추비 9.5억은 이미 압수수색 대상.</li><li>예산 심사와 수사가 같은 달에 진행되는 첫 사례.</li></ul></div>
</div>
</section>

<section>
<h2><span class="num">03</span>기존 30건 — 11.30 현재 상태</h2>
<p class="lead">"변동 없음"도 정보입니다. 11.9 이후 새 사실이 확인된 건만 날짜를 적었습니다.</p>
<table><thead><tr><th>#</th><th>축</th><th>이슈</th><th>11.30 현재</th></tr></thead><tbody>
${AUDIT.map(([n,ax,t,s])=>`<tr><td>${n}</td><td style="white-space:nowrap">${ax}</td><td>${t}</td><td>${s}</td></tr>`).join('')}
</tbody></table>
</section>

<section>
<h2><span class="num">04</span>신규 12건 — 10~12월 레거시 미디어·SNS</h2>
<p class="lead">카드에는 핵심 4줄만. 전문은 각 카드의 '자세히 보기'를 펼치면 나옵니다.</p>
<div class="cards">
${ISSUES.map(it=>`<div class="card">
<div class="top"><span class="pill">${it.axes.map(a=>A[a]).join(' · ')}</span>${tagsHtml(it.tags)}<span class="tag new">11.30 NEW</span><span class="tag press">${it.dateLabel}</span></div>
<h3>${it.title}</h3>
<ul>${it.lines.slice(0,4).map(l=>`<li>${l}</li>`).join('')}</ul>
<details><summary>자세히 보기 — 확인된 사실 · 7축 점검 · 다음 확인</summary>
<div class="body">
<h4>리드</h4><p>${it.lead}</p>
<h4>확인된 사실</h4><ul>${it.lines.map(l=>`<li>${l}</li>`).join('')}</ul>
<h4>7축 점검</h4><p>${it.axesNote}</p>
<table><tr><th>축</th><th>확인할 것</th></tr>${it.axes.map(a=>`<tr><td>${A[a]}</td><td>${axisProbe(a)}</td></tr>`).join('')}</table>
<h4>다음 확인</h4><p>${it.next}</p>
<div class="src">출처 — ${it.src}</div>
</div></details></div>`).join('')}
</div>
</section>

<section>
<h2><span class="num">05</span>방법론</h2>
<div class="note">
<b>분류 원칙</b> — 한 사건이 여러 축에 걸치면 모두 표기했습니다(예: 대장동 = 헌정·재정). 축은 사건의 성격이 아니라 <b>국가가 망가지는 경로</b>를 기준으로 붙였습니다.<br><br>
<b>표기 원칙</b> — 확정(공식 문서·판결·통계) / 보도(언론 확인, 원문 미확보) / 진행(수사·심사 중) / 논쟁(해석 대립). 수사 중 혐의는 유죄 확정 전까지 사실로 단정하지 않습니다.<br><br>
<b>확인하지 못한 것</b> — 11.23 영장실질심사 결과, 특검의 공소취소·수사 착수 여부, 12월 예산 처리 결과는 기준일 이후 사안으로, 확인되는 대로 갱신합니다.
</div>
</section>

<footer>토지와 자유 · 디지털 대동법 연구소 · 이슈 트래커 v2026.11.30 · 본문 수치는 프로젝트 타임라인(tl-1014~1118)과 팩트시트(11.30 갱신) 기준</footer>
</div></body></html>`;
fs.writeFileSync('issue-tracker-1130.html', stand, 'utf8');
console.log('WROTE issue-tracker-1130.html ('+stand.length+' chars)');
