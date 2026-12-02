const fs=require('fs');
const L=fs.readFileSync('salriki.html','utf8').split('\n');
const show=(a,b)=>{for(let i=a-1;i<b&&i<L.length;i++){const p=L[i].replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();const tag=(L[i].match(/<[a-z0-9]+[^>]*>/)||[''])[0].slice(0,70);if(p||tag)console.log((i+1)+'|'+tag+'|'+p.slice(0,70));}};
console.log('--- 2407-2480 ---');show(2407,2480);
console.log('--- 2481-2570 ---');show(2481,2570);
console.log('--- 2567-2660 ---');show(2567,2660);
console.log('--- KW ---');
L.forEach((l,i)=>{if(/프레임|업데이트|11\.2 업데이트/.test(l))console.log((i+1)+'! '+l.replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim().slice(0,90));});
