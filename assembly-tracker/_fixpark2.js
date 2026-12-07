const fs=require('fs');
const proj='C:/Users/hoyay/Downloads/landnliberty-2026-12-07/assembly-tracker';
const ws='C:/Users/hoyay/AppData/Roaming/gensparkaio/workspace/';
const fp=JSON.parse(fs.readFileSync(ws+'fixpark.json','utf8'));
const nbj=JSON.parse(fs.readFileSync(ws+'_newbills.json','utf8'));
const nbByNo={}; nbj.forEach(b=>nbByNo[b.no]=b);
const bkBak=JSON.parse(fs.readFileSync('C:/Users/hoyay/Downloads/landnliberty-2026-12-07/backup/recrawl-pre-2026-12-07/all-members-data.json','utf8'));
const J=JSON.parse(fs.readFileSync(proj+'/data/all-members-data.json','utf8'));
const STAT=p=>!p?'심사 중':/가결/.test(p)?'가결':/부결/.test(p)?'부결':/폐기|철회/.test(p)?'폐기·철회':'심사 중';
const parks=J.filter(m=>m.name==='박지원');
const rep=[];
const rowRe=no=>new RegExp('<tr><td class="mono">'+no+'</td><td><a href="[^"]*"[^>]*>[^<]*</a></td><td class="mono hide-m">[^<]*</td><td class="hide-m">[^<]*</td><td><span class="chip">([^<]+)</span></td></tr>');
if(!parks.every(p=>p.hanja)){console.log('ABORT hanja');process.exit(1);}
function refreshStats(s,M){
  const bk=M.bk;
  s=s.replace(/(<b class="mono">)[0-9,?]+(<\/b><span>대표발의 법률안<\/span>)/,'$1'+M.rep+'$2');
  s=s.replace(/(<b class="mono">)[0-9,?]+(<\/b><span>발의 관여\(제안자 기준\)<\/span>)/,'$1'+M.prop+'$2');
  s=s.replace(/(<b class="mono">)[0-9,?]+(<\/b><span>발의 법률안 중 가결\(공포 포함\)<\/span>)/,'$1'+bk['가결']+'$2');
  const tot2=bk['심사 중']+bk['가결']+bk['부결']+bk['폐기·철회'];
  const pc=v=>tot2?(v/tot2*100).toFixed(1):'0.0';
  s=s.replace(/(<i style="width:)[0-9.]+(%;background:#24689f" title="심사 중 )\d+(건">)/,'$1'+pc(bk['심사 중'])+'$2'+bk['심사 중']+'$3');
  s=s.replace(/(<i style="width:)[0-9.]+(%;background:#0e7d66" title="가결 )\d+(건">)/,'$1'+pc(bk['가결'])+'$2'+bk['가결']+'$3');
  s=s.replace(/(<i style="width:)[0-9.]+(%;background:#6f8497" title="폐기·철회 )\d+(건">)/,'$1'+pc(bk['폐기·철회'])+'$2'+bk['폐기·철회']+'$3');
  s=s.replace(/(<\/i>심사 중 )\d+(<\/span>)/,'$1'+bk['심사 중']+'$2');
  s=s.replace(/(<\/i>가결 )\d+(<\/span>)/,'$1'+bk['가결']+'$2');
  s=s.replace(/(<\/i>부결 )\d+(<\/span>)/,'$1'+bk['부결']+'$2');
  s=s.replace(/(<\/i>폐기·철회 )\d+(<\/span>)/,'$1'+bk['폐기·철회']+'$2');
  return s;
}
for(const M of parks){
  const old=bkBak.find(m=>m.name==='박지원'&&m.hanja===M.hanja);
  if(!old){rep.push('no backup for '+M.hanja);continue;}
  M.rep=old.rep; M.prop=old.prop; M.bk=JSON.parse(JSON.stringify(old.bk));
  M.bills=JSON.parse(JSON.stringify(old.bills));
  const mine=[];
  for(const [no,pj] of Object.entries(fp)){
    const n=nbByNo[no]; if(!n){rep.push('no meta '+no);continue;}
    const st=STAT(n.proc);
    const entry=[no,n.name,n.dt,'',n.cmt,n.link];
    if(pj.rep&&pj.rep.hanja===M.hanja){M.rep++;M.prop++;M.bk[st]=(M.bk[st]||0)+1;mine.push({entry,dt:n.dt,no:parseInt(no)});}
    for(const c of pj.cos){if(c.hanja===M.hanja){M.prop++;M.bk[st]=(M.bk[st]||0)+1;mine.push({entry,dt:n.dt,no:parseInt(no)});}}
    const isMine=(pj.rep&&pj.rep.hanja===M.hanja)||pj.cos.some(c=>c.hanja===M.hanja);
    if(!isMine){ M.bills=M.bills.filter(e=>e[0]!==no); }
  }
  const pf=proj+'/members/'+M.slug+'.html';
  let s=fs.readFileSync(pf,'utf8');
  for(const no of Object.keys(fp)){ s=s.replace(rowRe(no),''); }
  mine.sort((a,b)=>a.dt<b.dt?1:a.dt>b.dt?-1:a.no<b.no?1:-1);
  const hi=s.indexOf('법안명(원문 링크)');
  if(hi<0){rep.push('notable '+M.slug);}
  else{
    const bi=s.indexOf('<tbody>',hi);
    let rows='';
    for(const m of mine){const e=m.entry;const st=STAT(nbByNo[e[0]].proc);
      rows+='<tr><td class="mono">'+e[0]+'</td><td><a href="'+e[5]+'" target="_blank" rel="noopener">'+e[1]+'</a></td><td class="mono hide-m">'+e[2]+'</td><td class="hide-m">'+e[4]+'</td><td><span class="chip">'+st+'</span></td></tr>';}
    s=s.slice(0,bi+7)+rows+s.slice(bi+7);
  }
  s=refreshStats(s,M);
  fs.writeFileSync(pf,s);
}
fs.writeFileSync(proj+'/data/all-members-data.json',JSON.stringify(J,null,1));
let ix=fs.readFileSync(proj+'/index.html','utf8');
const io_=ix.indexOf('const D=');
const end=ix.indexOf('];',io_);
let dsums=null;
try{
  const D=JSON.parse(ix.slice(io_+8,end+1));
  const bym=new Map(J.map(m=>[m.slug,m]));
  for(const row of D){const m=bym.get(row[15]);if(!m)continue;
    row[7]=m.rep;row[8]=m.prop;row[9]=m.bk['가결'];row[10]=m.bk['심사 중'];row[11]=m.bk['폐기·철회'];row[12]=m.bk['부결'];}
  dsums=D.reduce((a,r)=>[a[0]+r[7],a[1]+r[8],a[2]+r[9],a[3]+r[10],a[4]+r[11],a[5]+r[12]],[0,0,0,0,0,0]);
  ix=ix.slice(0,io_+8)+JSON.stringify(D)+ix.slice(end+1);
  fs.writeFileSync(proj+'/index.html',ix);
}catch(e){rep.push('D fail '+e.message);}
const fmt=n=>n==null?'?':n.toLocaleString('en-US');
function upd(p){
  let s=fs.readFileSync(p,'utf8');
  const pairs=[
   [/(<b class="mono">)[0-9,?]+(<\/b><span>대표발의 법률안\(추적 명부 305명 합계\)<\/span>)/,fmt(dsums&&dsums[0])],
   [/(<b class="mono">)[0-9,?]+(<\/b><span>가결\(공포 포함 · 추적 합계\)<\/span>)/,fmt(dsums&&dsums[2])],
   [/(<b class="mono">)[0-9,?]+(<\/b><span>심사·처리 진행 중\(추적 합계\)<\/span>)/,fmt(dsums&&dsums[3])],
   [/(<b class="mono">)[0-9,?]+(<\/b><span>폐기·철회\(추적 합계\)<\/span>)/,fmt(dsums&&dsums[4])]];
  const hit=[];
  for(const [re,v] of pairs){if(re.test(s)){s=s.replace(re,'$1'+v+'$2');hit.push(v);}}
  fs.writeFileSync(p,s);return hit;
}
const hi1=upd(proj+'/index.html'), hi2=upd(proj+'/bills.html');
const repSum=J.reduce((a,m)=>a+m.rep,0),propSum=J.reduce((a,m)=>a+m.prop,0);
const bkSum={};J.forEach(m=>{for(const k in m.bk)bkSum[k]=(bkSum[k]||0)+m.bk[k];});
const woo=J.find(m=>m.slug&&m.slug.startsWith('173-'));
const wS=fs.readFileSync(proj+'/members/173-우원식.html','utf8');
const t1=wS.indexOf('TRACK 1');
const diag={hasBillsTable:wS.includes('법안명(원문 링크)'),tables:(wS.match(/<table/g)||[]).length,track1:t1<0?'none':wS.slice(t1,t1+240).replace(/\s+/g,' ')};
console.log(JSON.stringify({parks:parks.map(p=>[p.name,p.hanja,p.rep,p.prop,p.bk]),dsums,hi1,hi2,repSum,propSum,bkSum,woo:[woo.rep,woo.prop,woo.bills.length],diag,rep},null,1));
