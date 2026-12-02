const fs=require('fs');
const s=fs.readFileSync('salriki.html','utf8');
const styles=(s.match(/<style[\s\S]*?<\/style>/g)||[]).join('\n');
const a=s.indexOf('<div class="lnl-page lnl-sal" id="page-salriki"');
const b=s.indexOf('<div class="lnl-page" id="page-admin"', a);
const zone=s.slice(a, b>0?b:s.length);
const html='<!doctype html><html lang="ko"><head><meta charset="utf-8">'+styles+'</head><body class="sal-mode" style="margin:0">'+zone.replace('id="page-salriki" hidden','id="page-salriki"')+'</body></html>';
fs.writeFileSync('_check2.html',html,'utf8');
console.log('full harness', html.length, 'hidden?', zone.slice(0,120));
