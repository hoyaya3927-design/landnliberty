const fs=require('fs');
const kw=["11.2","레드라인","재치","16대","22대 요구","특검 인력","파견","선관위 특검 수사","우리의 프레임","저항권","골든타임","하나의 원칙","지금 할 수 있는 일","바로 쓰는 서식","청구서 마법사","펼쳐보기","도장","시민 자격","11.9","심층 브리핑","전수 재점검","30건"];
const L=fs.readFileSync('salriki.html','utf8').split('\n');
L.forEach((l,i)=>{
  const plain=l.replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
  const hit=kw.filter(k=>l.includes(k)||plain.includes(k));
  if(hit.length) console.log((i+1)+' ['+hit.join(',')+'] '+plain.slice(0,110));
});
