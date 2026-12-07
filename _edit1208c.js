const fs=require('fs');
let s=fs.readFileSync('salriki.html','utf8');
const lines=s.split('\n');
const i=lines.findIndex(l=>l.includes('조희대 대법원장 탄핵 추진 — 사법부와 헌정질서의 갈림길'));
if(i<0){console.log('CARD MISS');process.exit(1);}
const NEW='<div class="card" data-p="con"><span class="pillar">헌정·법치</span> <span class="tag probe">진행</span> <span class="tag" style="background:#DC2626;color:#fff">12.7 NEW</span> <h3>조희대 대법원장 탄핵 추진 — 12.9 의총에서 발의 시점이 갈린다</h3><div class="steps"><span>11.20 의총 채택</span><span>11.22 "연내 의결"</span><span>11.30 5당 연대</span><span>12.4 긴급 의총 · 의결 보류</span><span>12.9 의총 보고 → 발의 시점 결정</span><span>12월 내 소추안 발의 전망</span></div><ul class="mc"><li><b>추진 사유</b> — 12·3 계엄 당시 헌정질서 수호 의무 방기, 대법관 제청 거부, 업무추진비 부당 사용 의혹, 내란 재판 지연을 조 대법원장의 책임으로 열거 — 김민석 대표 "내란 청산과 헌정질서 회복을 위해 흔들림 없이 전진". 발의 시점에 대해서는 "12월 3일(한덕수 전 총리 판결) 기점 발의" 전망도 나온다.</li><li><b>절차</b> — 헌법 65조상 대법원장 등 공직자 탄핵소추는 재적의원 1/3 이상 발의·재적의원 과반 찬성으로 의결(대통령 탄핵과 달리 2/3 불요) — 민주 단독 과반이면 처리 가능하다. 의결 즉시 <b>직무정지</b>가 되고, 헌재 전원재판부(재판관 9인 전원 참여)가 심판하며 재판관 6인 이상이 "피청구인의 헌법·법률 위반 행위"가 있다고 판단하면 파면된다.</li><li><b>사법부 반발 확산(12.7)</b> — 전국법원장 46명 전원에 이어 서울중앙지법 단독·부장판사들까지 "재판 독립을 훼손하는 부당한 정치적 시도"라며 공식 반대. 부장판사회의는 재석 80명 중 찬성 49명으로 반대 성명을 의결했고, 다음 회의에서 추가 논의키로 했다.</li><li><b>정치권 갈림길</b> — 국민의힘은 "억지 탄핵이 기각되면 헌재가 아니라 민주당을 해체해야 한다"(장동혁)고 맞서고, 이기인 개혁신당 위원장은 8일째 단식 중. 12.9 의총에서 소추안 발의 시점과 민주 단독·5당 연대 처리 여부가 한꺼번에 결정된다.</li></ul><a class="card-more" href="https://www.everynews.co.kr/news/articleView.html?idxno=48968" target="_blank" rel="noopener">에브리뉴스 12.7 ▸</a> <a class="card-more" href="https://www.hani.co.kr/arti/society/society_general/1290947.html" target="_blank" rel="noopener">한겨레 · 사법부 반대 ▸</a> <a class="card-more" href="https://www.yna.co.kr/view/AKR20261017045951004" target="_blank" rel="noopener">연합 · 헌재 절차 ▸</a> <a class="card-more" href="https://www.hani.co.kr/arti/politics/politics_general/1289794.html" target="_blank" rel="noopener">한겨레 · 5당 연대 ▸</a></div>';
lines[i]=NEW; s=lines.join('\n');
/* 급소 표 · 트래커 행 보강 */
const reps=[
 ['<td>사법부 견제와 사법독립의 경계 — 헌정질서 시험대</td><td>12.9 민주당 의원총회</td>','<td>사법부 견제와 사법독립의 경계 — 헌정질서 시험대</td><td>12.9 의총 보고 → 발의 시점 결정</td>'],
 ['<tr><td>조희대 대법원장 탄핵 추진</td><td>12.7</td><td>12.9 의원총회서 소추안 보고 후 발의 시점 결정</td>','<tr><td>조희대 대법원장 탄핵 추진</td><td>11.20 → 12.9</td><td>의총 채택(11.20) → 5당 연대(11.30) → 12.9 의총 보고·발의 시점 결정</td>']
];
for(const [a,b] of reps){const n=s.split(a).length-1;console.log((n?'OK  x'+n:'MISS')+' :: '+a.slice(0,60));s=s.split(a).join(b);}
fs.writeFileSync('salriki.html',s,'utf8');
console.log('card replaced, size', s.length);
