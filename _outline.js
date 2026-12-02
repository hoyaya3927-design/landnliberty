const fs=require('fs');
const s=fs.readFileSync('salriki.html','utf8');
const lines=s.split('\n');
const out=[];
const re=/<(section|nav|main|article|div|h2|h3|h4|button|details)\b([^>]*)>/g;
lines.forEach((l,i)=>{
  let m; re.lastIndex=0;
  while((m=re.exec(l))){
    const attrs=m[2];
    const id=(attrs.match(/id="([^"]+)"/)||[])[1];
    const cl=(attrs.match(/class="([^"]+)"/)||[])[1];
    if(id) out.push(`${i+1}\t${m[1]}\t#${id}\t${(cl||'').slice(0,40)}`);
  }
});
console.log('LINES',lines.length,'IDS',out.length);
console.log(out.join('\n'));
