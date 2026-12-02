const fs=require('fs');
const s=fs.readFileSync('issue-tracker-1130.html','utf8');
const lines=s.split('\n');
const out=[];
lines.forEach((l,i)=>{
  const m=l.match(/<(section|div|article|h2|h3|h4|details|button)\b([^>]*)>/g)||[];
  m.forEach(t=>{
    const id=(t.match(/id="([^"]+)"/)||[])[1];
    const cl=(t.match(/class="([^"]+)"/)||[])[1];
    if(id||/^<h[234]/.test(t)) out.push(`${i+1}\t${t.slice(0,30)}\t#${id||''}\t${(cl||'').slice(0,50)}`);
  });
});
console.log('LINES',lines.length);
console.log(out.join('\n'));
