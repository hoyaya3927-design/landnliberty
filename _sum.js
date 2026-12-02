const fs=require('fs');
function sum(file,a,b){
  const L=fs.readFileSync(file,'utf8').split('\n');
  const out=[];
  for(let i=a-1;i<Math.min(b,L.length);i++){
    let t=L[i].replace(/<[^>]*>/g,' ').replace(/&[a-z]+;/g,' ').replace(/\s+/g,' ').trim();
    if(!t) continue;
    out.push((i+1)+': '+t.slice(0,180));
  }
  return out.join('\n');
}
console.log('=== SALRIKI 2202-2700 ===');
console.log(sum('salriki.html',2202,2700));
