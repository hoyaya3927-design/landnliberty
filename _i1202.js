const fs=require('fs');
const C=fs.readFileSync('salriki.html','utf8');
const n=(t)=>C.split(t).length-1;
console.log('### demands section ###');
const a=C.indexOf('id="demands"'), b=C.indexOf('id="sentences"');
console.log(C.slice(a-200,b).replace(/></g,'>\n<').slice(0,6000));
console.log('### draft blocks ###','details.draft='+n('class="draft"'));
console.log('### 특검 수사 파일 occurrences ###');
let i=-1,g=0;
while((i=C.indexOf('특검 수사 파일',i+1))>-1&&g<5){console.log('--- @'+i+'\n'+C.slice(i-320,i+160).replace(/\s+/g,' '));g++;}
console.log('### 도장깨기 ###');
const d=C.indexOf('도장');
console.log('first idx',d);
console.log(C.slice(d-200,d+2600).replace(/></g,'>\n<'));
