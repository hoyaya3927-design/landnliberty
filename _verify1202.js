const fs=require('fs'),path=require('path');
const dir='C:\\Users\\hoyay\\Downloads\\landnliberty-2026-11-30';
const files=fs.readdirSync(dir).filter(f=>f.toLowerCase().endsWith('.html')||f.endsWith('.js'));
console.log('=== FILES ===');
for(const f of files){const st=fs.statSync(path.join(dir,f));console.log(f,st.size,'bytes',st.mtime.toISOString());}
const bk=fs.readdirSync(dir).filter(f=>f.startsWith('salriki.backup-')).sort().pop();
const B=fs.readFileSync(path.join(dir,bk),'utf8');
const C=fs.readFileSync(path.join(dir,'salriki.html'),'utf8');
const n=(s,t)=>s.split(t).length-1;
const R=[];
const chk=(name,cond,detail)=>R.push((cond?'PASS':'FAIL')+' | '+name+' | '+detail);

// 1 구조 균형
for(const t of ['div','section','details','ul','table','p','span']){
  chk('tag balance <'+t+'>', n(C,'<'+t+'>')+n(C,'<'+t+' ')+ (t=='div'||t=='span'?0:0)===0?false:true,'skip');
}
const open=(t)=>n(C,'<'+t+'>')+n(C,'<'+t+' ');
chk('div balance', open('div')===n(C,'</div>'), open('div')+' open / '+n(C,'</div>')+' close');
chk('section balance', open('section')===n(C,'</section>'), open('section')+'/'+n(C,'</section>'));
chk('details balance', open('details')===n(C,'</details>'), open('details')+'/'+n(C,'</details>'));

// 2 id 손실 없음 + 신규
const ids=s=>[...s.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);
const bid=new Set(ids(B)), cid=new Set(ids(C));
const missing=[...bid].filter(x=>!cid.has(x));
chk('backup ids preserved', missing.length===0, 'missing='+JSON.stringify(missing));
chk('unique id 중복 없음', ids(C).length===cid.size, 'total='+ids(C).length+' unique='+cid.size);

// 3 항목별
chk('① 11.2 NEW 카드 삭제', n(C,'11.2 NEW')===0 && n(C,'class="card"')>0, '11.2 NEW='+n(C,'11.2 NEW')+' (backup '+n(B,'11.2 NEW')+')');
chk('② 선관위 특검 수사 파일 탭 삭제', n(C,'특검 수사 파일')===0, 'count='+n(C,'특검 수사 파일')+' (backup '+n(B,'특검 수사 파일')+')');
chk('③ 30대 요구안 표기', n(C,'30대 요구안')>=2, 'count='+n(C,'30대 요구안'));
chk('④ 11.9 블록 4종 존재',
  n(C,'11.9 NEW BRIEF')>=1 && C.includes('11.9 심층 브리핑') && C.includes('전수 재점검') && C.includes('기존 30건 진행 업데이트'),
  'NEW BRIEF='+n(C,'11.9 NEW BRIEF')+' 심층='+n(C,'11.9 심층 브리핑')+' 재점검='+n(C,'전수 재점검')+' 30건='+n(C,'기존 30건 진행 업데이트'));
chk('⑤ s119 표시 클래스', n(C,'class="s119"')+n(C,'s119"')>0, 's119 토큰='+(C.match(/s119/g)||[]).length);
chk('⑥ 슬로건 레드', C.includes('#FFC9CE')&&C.includes('#FF2D43'), 'FFC9CE='+n(C,'#FFC9CE')+' FF2D43='+n(C,'#FF2D43'));
chk('⑦ 이슈별 청구서 블록', C.includes('이슈별'), 'details='+n(C,'<details'), 'draft='+n(C,'class="draft'));
chk('⑧ 레드라인 신규 6', n(C,'rednew')>=6, 'rednew='+n(C,'rednew'));
chk('⑨ 도장깨기 체크박스', n(C,'type="checkbox"')>=20, 'checkbox='+n(C,'type="checkbox"')+'(backup '+n(B,'type="checkbox"')+')');

// 4 요구안 개수
const ds=C.indexOf('id="demands"'), de=C.indexOf('id="sentences"');
const dem=C.slice(ds,de>ds?de:ds+60000);
chk('⑩ 요구안 섹션 존재', ds>0&&de>ds, 'len='+(de-ds));
const numMark=[...dem.matchAll(/<span class="n">(\d+)<\/span>/g)].map(m=>+m[1]);
console.log('demands <span class=n> nums:', JSON.stringify(numMark));
console.log('=== CHECKS ===');
R.forEach(r=>console.log(r));
console.log('=== SIZE ===');
console.log('backup',B.length,'chars / current',C.length,'chars, delta',C.length-B.length);
console.log('=== S119 문맥 ===');
let idx=-1,g=0;
while((idx=C.indexOf('s119',idx+1))>-1&&g<4){console.log('@'+idx+': '+C.slice(Math.max(0,idx-60),idx+90).replace(/\s+/g,' '));g++;}
