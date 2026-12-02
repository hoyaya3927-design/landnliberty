const fs=require('fs');
const F='salriki.html';
let s=fs.readFileSync(F,'utf8');
if(s.indexOf('contrast-1201')>=0){ console.log('이미 적용됨'); process.exit(0); }

/* --- 사전 진단 --- */
const sp=s.indexOf('<div class="lnl-page lnl-sal" id="page-salriki"');
const ep=s.indexOf('id="page-admin"');
const zone=s.slice(sp, ep>0?ep:s.length);
let secIdx=-1; const tk=[];
const tkRe=/class="tk7[^"]*"/g; let t;
while((t=tkRe.exec(zone))){
  const sec=zone.lastIndexOf('<section',t.index);
  const idm=zone.slice(sec, sec+120).match(/id="([^"]+)"/);
  tk.push(idm?idm[1]:'?');
}
console.log('tk7 위치 섹션:', JSON.stringify(tk));
const b6=zone.indexOf('11.9 심층 브리핑');
if(b6>0){ const seg=zone.slice(b6,b6+1600); const m=seg.match(/<ul[^>]*style="[^"]*color:\s*([^;"]+)/); console.log('B6 ul color:', m?m[1].trim():'(없음=상속)'); }
const lightInline=/color\s*:\s*(#c4cce0|#e8ecf5|#e6ecff|#9fb0cf|#8b949e|#ff8fa3|#3cf0c5)/g;
let lm, cnt=0, samples=[];
while((lm=lightInline.exec(zone))){
  cnt++;
  if(samples.length<8){ const st=zone.lastIndexOf('<',lm.index); samples.push(zone.slice(st, zone.indexOf('>',lm.index)+1).replace(/\s+/g,' ').slice(0,110)); }
}
console.log('구역 내 밝은 인라인 글자색:', cnt);
samples.forEach(x=>console.log('  ·',x));

/* --- 백업 --- */
const stamp=new Date().toISOString().replace(/[:.]/g,'-').slice(0,19);
fs.copyFileSync(F,'salriki.backup-'+stamp+'.html');
console.log('백업:', 'salriki.backup-'+stamp+'.html');

/* --- 수정 CSS --- */
const css=`
<style id="contrast-1201">
/* 12.01 대비 교정 — 밝은 바탕 위에서 사라지던 글자 */
/* 1) 새로 추가된 레드라인 행(밝은 분홍 배경) 글자를 진한 색으로 */
#page-salriki tr.rednew td{background:#FFF1F1!important;color:#2A0E14!important}
#page-salriki tr.rednew td.bad{color:#B42318!important;font-weight:700}
#page-salriki tr.rednew td.good{color:#0B6B4F!important}
/* 2) 흰 카드 안에서 다크테마 밝은 글자색이 상속되는 문제 */
#page-salriki .s119, #page-salriki .tk7{color:#242F4B}
#page-salriki .s119 p, #page-salriki .s119 li, #page-salriki .s119 td, #page-salriki .s119 th,
#page-salriki .s119 ul, #page-salriki .s119 ol, #page-salriki .s119 dl, #page-salriki .s119 dt,
#page-salriki .s119 dd, #page-salriki .s119 summary, #page-salriki .s119 .body,
#page-salriki .tk7 p, #page-salriki .tk7 li, #page-salriki .tk7 td, #page-salriki .tk7 th,
#page-salriki .tk7 ul, #page-salriki .tk7 ol, #page-salriki .tk7 span, #page-salriki .tk7 small{color:#242F4B}
#page-salriki .tk7 th{color:#5B6B8C!important}
#page-salriki .tk7 a, #page-salriki .s119 a{color:#0F766E}
/* 3) 흰 카드 안 상태색(빨강/초록)도 진하게 */
#page-salriki .s119 .bad, #page-salriki .tk7 .bad{color:#B42318!important}
#page-salriki .s119 .good, #page-salriki .tk7 .good{color:#0B6B4F!important}
/* 4) 청구서 서식 아코디언 색 복원 */
#page-salriki .formsx .fco b{color:#DC2626}
#page-salriki .formsx summary .dm{color:#DC2626}
</style>
`;
s=s.replace('</head>', css+'</head>');
fs.writeFileSync(F,s,'utf8');
console.log('--- 적용 완료 ---');
console.log('contrast-1201:', s.indexOf('contrast-1201')>=0);
console.log('rednew 규칙:', /#page-salriki tr\.rednew td\.bad/.test(s));
console.log('size:', s.length);
