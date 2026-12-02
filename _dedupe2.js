const fs=require('fs');
let s=fs.readFileSync('salriki.html','utf8');
const swap=(num,body)=>{
  const k=s.indexOf('<h3>'+num+' ');
  if(k<0){console.log('MISS '+num);return;}
  const e=s.indexOf('</div>',k);
  const old=s.slice(k,e);
  s=s.slice(0,k)+body+s.slice(e);
  console.log('OK '+num+' <- '+old.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').slice(0,70));
};
swap(23,'<h3>23 2차 중폭 개각 — 후보자 검증파일 공개</h3><p>5개 부처 후보자의 재산·병역·이해충돌·전관예우 검증자료와 임명 전 심사 기록을 공개</p>');
swap(24,'<h3>24 공소취소 모임·법무부 인선 공개</h3><p>공소취소 관련 회동과 인선 과정, 공소 지휘권 이동 경로를 기록으로 공개</p>');
swap(25,'<h3>25 화천대유 50억 클럽 항소심 일정 공개</h3><p>항소심 기일·진행 상황과 특검 수사와의 관계를 문서로 공개</p>');
fs.writeFileSync('salriki.html',s,'utf8');
const n=t=>s.split(t).length-1;
const dem=s.slice(s.indexOf('id="demands"'),s.indexOf('id="sentences"'));
const titles=[...dem.matchAll(/<h3>(?:(\d+) )?([^<]+)<\/h3>/g)].map(m=>(m[1]||'·')+' '+m[2]);
console.log('\n요구안 카드 수:',titles.length,'| 번호:',[...dem.matchAll(/class="dnum">(\d+)</g)].map(m=>m[1]).join(',')+','+[...dem.matchAll(/<h3>(\d+) /g)].map(m=>m[1]).join(','));
const nm=titles.map(t=>t.split(' ').slice(1).join('').replace(/[\s—·]/g,''));
console.log('중복 제목:',nm.filter((v,i)=>nm.indexOf(v)!==i).join(' / ')||'없음');
console.log('23~25:',titles.slice(-8).map(t=>t.slice(0,34)).join(' || '));
console.log('\n점검: div',(s.match(/<div[ >]/g)||[]).length+'/'+n('</div>'),'| section',(s.match(/<section[ >]/g)||[]).length+'/'+n('</section>'),'| s119',n('s119'),'| draft',n('class="draft"'),'| chk',n('type="checkbox"'),'| size',s.length);
