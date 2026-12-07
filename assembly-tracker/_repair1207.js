const fs=require('fs');
const proj='C:/Users/hoyay/Downloads/landnliberty-2026-12-07/assembly-tracker';
const ws='C:/Users/hoyay/AppData/Roaming/gensparkaio/workspace/';
const tmp=fs.readdirSync(ws).find(f=>f.startsWith('.fixpark.json')&&f.endsWith('.tmp'))||'fixpark.json';
const fp=JSON.parse(fs.readFileSync(ws+tmp,'utf8'));
const J=JSON.parse(fs.readFileSync(proj+'/data/all-members-data.json','utf8'));
const parks=J.filter(m=>m.name==='박지원');
const rep=[];
if(parks.length!==2) rep.push('WARN parks='+parks.length);
if(!parks.every(p=>p.hanja)) rep.push('ABORT: park hanja missing '+JSON.stringify(parks.map(p=>[p.name,p.hanja,p.party])));
const rowRe=no=>new RegExp('<tr><td class="mono">'+no+'</td><td><a href="[^"]*"[^>]*>[^<]*</a></td><td class="mono hide-m">[^<]*</td><td class="hide-m">[^<]*</td><td><span class="chip">([^<]+)</span></td></tr>');
const changed=new Set(); let fixes=0;
if(parks.every(p=>p.hanja)){
  for(const [no,pj] of Object.entries(fp)){
    for(const M of parks){
      const H=M.hanja;
      const expRep=(pj.rep&&pj.rep.hanja===H)?1:0;
      const expCos=pj.cos.filter(c=>c.hanja===H).length;
      const expProp=expRep+expCos;
      const actRep=pj.rep?1:0;
      const actProp=(pj.rep?1:0)+pj.cos.length;
      if(actProp===expProp&&actRep===expRep) continue;
      const pf=proj+'/members/'+M.slug+'.html';
      let s=fs.readFileSync(pf,'utf8');
      const m=s.match(rowRe(no));
      const st=m?m[1]:'심사 중';
      M.rep+=expRep-actRep;
      M.prop+=expProp-actProp;
      M.bk[st]=(M.bk[st]||0)+(expProp-actProp);
      if(expProp===0){
        M.bills=M.bills.filter(e=>e[0]!==no);
        if(m) s=s.replace(rowRe(no),'');
        fs.writeFileSync(pf,s);
      }
      changed.add(M.slug); fixes++;
    }
  }
  for(const M of parks){
    if(!changed.has(M.slug)) continue;
    const pf=proj+'/members/'+M.slug+'.html';
    let s=fs.readFileSync(pf,'utf8');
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
    fs.writeFileSync(pf,s);
  }
}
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
fs.writeFileSync(proj+'/data/all-members-data.json',JSON.stringify(J,null,1));
const repSum=J.reduce((a,m)=>a+m.rep,0),propSum=J.reduce((a,m)=>a+m.prop,0);
const bkSum={};J.forEach(m=>{for(const k in m.bk)bkSum[k]=(bkSum[k]||0)+m.bk[k];});
const woo=J.find(m=>m.slug&&m.slug.startsWith('173-'));
const ihae=J.filter(m=>m.name.includes('이해')||m.name.includes('이혜')).map(m=>m.name);
console.log(JSON.stringify({fixes,parks:parks.map(p=>[p.name,p.hanja,p.rep,p.prop]),dsums,hi1,hi2,repSum,propSum,bkSum,woo:woo?[woo.slug,woo.rep,woo.prop,woo.bills.length]:null,ihae,rep},null,1));
