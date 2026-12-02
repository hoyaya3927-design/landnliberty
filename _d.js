const fs=require('fs');
const L=fs.readFileSync('salriki.html','utf8').split('\n');
const show=(a,b,n=150)=>{for(let i=a-1;i<b&&i<L.length;i++){const l=L[i].trim();if(!l)continue;console.log((i+1)+'| '+l.slice(0,n));}};
console.log('=== 선관위 hits ===');
L.forEach((l,i)=>{if(l.includes('선관위'))console.log((i+1)+': '+l.replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim().slice(0,80));});
console.log('=== 3020-3145 ===');show(3020,3145,130);
console.log('=== dock 3442-3520 ===');show(3442,3520,130);
