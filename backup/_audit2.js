const fs=require('fs');
let h=fs.readFileSync('_audit.html','utf8');
const start=h.indexOf('<div id="AUDIT"');
const end=h.indexOf('</script>',start)+9;
const block=h.slice(start,end);
h=h.slice(0,start)+h.slice(end);
h=h.replace('<body class="sal-mode" style="margin:0">','<body class="sal-mode" style="margin:0">'+block);
fs.writeFileSync('_audit2.html',h,'utf8');
console.log('prepended', h.indexOf('<div id="AUDIT"') < h.indexOf('id="page-salriki"'));
