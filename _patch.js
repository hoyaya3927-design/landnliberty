const fs=require('fs');
let t=fs.readFileSync('_edit1130.js','utf8');
const re=/rep\('[^']*1호 국민동의청원 후보<\/b>', '[^']*', 'J 청원 후보 문구'\);/;
if(!re.test(t)) throw new Error('patch target missing');
t=t.replace(re, "rep('1호 국민동의청원 후보', '22대 요구안 · 1호 국민동의청원 후보', 'J 청원 후보 문구');");
fs.writeFileSync('_edit1130.js',t,'utf8');
console.log('patched');
