const fs = require('fs');
const R = f => fs.readFileSync(f, 'utf8');
const W = (f, s) => fs.writeFileSync(f, s);
const log = [];
const SPEC = ['jojakkiso_teukgeom_factsheet.html','daejangdong_factsheet.html','fivebillion_factsheet.html','lawyerline_factsheet.html','hwachon_factsheet.html'];
const HEAR = ['dossier-index.html','kang-geumsil-dossier.html','lim-woong-soon.html','hong-ik-pyo.html','han-jun-ho.html','kang-yu-jung.html'];

/* ---------- 1. 이용철 직함: 후보자 -> 법무부 장관 ---------- */
const reps = [
  [/법무부\s*장관\s*후보자?\s*이용철/g, '법무부 장관 이용철'],
  [/법무부장관\s*후보자?\s*이용철/g, '법무부장관 이용철'],
  [/이용철\s*후보자?\s*법무부\s*장관/g, '이용철 법무부 장관'],
  [/법무부\s*장관\s*후보자?/g, '법무부 장관'],
  [/법무부장관\s*후보자?/g, '법무부장관'],
  [/이용철\s*후보자?/g, '이용철 장관'],
  [/후보자?\s*이용철/g, '장관 이용철']
];
SPEC.forEach(f => {
  let s = R(f), n = 0;
  reps.forEach(([re, to]) => { const m = s.match(re); if (m) n += m.length; s = s.replace(re, to); });
  W(f, s);
  log.push('TITLEFIX ' + f + ' hits=' + n);
});

/* ---------- 2. 오늘 업데이트 블록 찾기 ---------- */
function blockRange(s) {
  const ms = s.indexOf('<!-- upd1130:start -->');
  if (ms >= 0) {
    const me = s.indexOf('<!-- upd1130:end -->');
    if (me > ms) return [ms, me + '<!-- upd1130:end -->'.length];
  }
  const i = s.indexOf('id="upd1130"');
  if (i < 0) return null;
  const open = s.lastIndexOf('<', i);
  const m = s.slice(open, open + 40).match(/^<([A-Za-z0-9]+)/);
  if (!m) return null;
  const tag = m[1];
  const re = new RegExp('<' + tag + '\\b|</' + tag + '>', 'gi');
  re.lastIndex = open;
  let depth = 0, mm;
  while ((mm = re.exec(s))) {
    if (mm[0][1] === '/') { depth--; if (depth === 0) return [open, re.lastIndex]; }
    else depth++;
  }
  return null;
}
function insertTop(s, block) {
  let i = s.search(/<main\b/i);
  if (i < 0) i = s.search(/<body\b/i);
  if (i < 0) return s;
  const gt = s.indexOf('>', i);
  if (gt < 0) return s;
  const at = gt + 1;
  return s.slice(0, at) + '\n' + block + '\n' + s.slice(at);
}

/* ---------- 3. 특검 5문서: 업데이트 블록을 맨 위로 ---------- */
SPEC.forEach(f => {
  let s = R(f);
  const r = blockRange(s);
  if (!r) { log.push('MOVEFAIL ' + f); return; }
  const block = s.slice(r[0], r[1]);
  s = s.slice(0, r[0]) + s.slice(r[1]);
  s = insertTop(s, block);
  W(f, s);
  log.push('MOVED-TOP ' + f + ' len=' + block.length);
});

/* ---------- 4. 청문회 6문서: 오늘 업데이트 블록 삭제 ---------- */
HEAR.forEach(f => {
  let s = R(f);
  const r = blockRange(s);
  if (!r) { log.push('DEL-NONE ' + f); return; }
  const block = s.slice(r[0], r[1]);
  s = s.slice(0, r[0]) + s.slice(r[1]);
  s = s.replace(/\n{3,}/g, '\n\n');
  W(f, s);
  log.push('DELETED ' + f + ' len=' + block.length);
});

/* ---------- 5. 홈 도크 '토지 Land' 강제 고정 (관찰자+스크롤) ---------- */
const newFix = `<script id="home-dock-fix">
(function(){
  function isHome(){
    var p=(location.pathname||'').split('/').pop().toLowerCase();
    var h=(location.hash||'').toLowerCase();
    if(p && p!=='index.html') return false;
    return h.indexOf('salriki')<0 && h.indexOf('liberty')<0 && h.indexOf('policy')<0
        && h.indexOf('jojakkiso')<0 && h.indexOf('dossier')<0 && h.indexOf('assembly')<0;
  }
  var last=0;
  function fix(){
    if(!isHome()) return;
    var d=document.getElementById('site-dock'); if(!d) return;
    var as=[].slice.call(d.querySelectorAll('a')); if(as.length<2) return;
    var land=null,i;
    for(i=0;i<as.length;i++){ if((as[i].textContent||'').replace(/\\s+/g,'').indexOf('토지')===0){ land=as[i]; break; } }
    if(!land) land=as[0];
    var changed=false;
    as.forEach(function(a){ if(a!==land && a.classList.contains('cur')){ a.classList.remove('cur'); changed=true; } });
    if(!land.classList.contains('cur')){ land.classList.add('cur'); changed=true; }
    var pill=d.querySelector('.sd-pill');
    if(pill && (changed || !pill.style.width)){
      pill.style.left=land.offsetLeft+'px';
      pill.style.width=land.offsetWidth+'px';
    }
  }
  function tick(){ var n=Date.now(); if(n-last<120) return; last=n; fix(); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',tick); else tick();
  window.addEventListener('hashchange',tick);
  window.addEventListener('resize',tick);
  window.addEventListener('scroll',tick,{passive:true});
  window.addEventListener('load',function(){ setTimeout(tick,80); });
  setTimeout(tick,250); setTimeout(tick,900); setTimeout(tick,1800);
  var d=document.getElementById('site-dock');
  if(d && window.MutationObserver){
    new MutationObserver(function(){ tick(); }).observe(d,{subtree:true,attributes:true,attributeFilter:['class'],childList:true});
  }
  setInterval(tick,1200);
})();
</script>`;

(function dock() {
  let s = R('index.html');
  const a = s.indexOf('<script id="home-dock-fix">');
  const b = s.indexOf('</script>', a);
  if (a < 0 || b < 0) { log.push('DOCKFIX NOTFOUND'); return; }
  s = s.slice(0, a) + newFix + s.slice(b + '</script>'.length);
  W('index.html', s);
  log.push('DOCKFIX replaced');
})();

/* ---------- 6. 조회수 승계 마이그레이션 삽입 ---------- */
const OLD_MAP = "  var OLD={'land':['index','policy'],'salriki':['salriki'],'jozak':['teukgeom']};\n";
const MIG = `  /* 옛 페이지 카운터 승계: 옛 총합 - 새 총합 차액만 1회 보충 */
  function migrate(){
    var map=OLD[GROUP]; if(!map) return;
    var guard='btvc-mig-'+GROUP+'-'+ymd;
    try{ if(localStorage.getItem(guard)==='1') return; }catch(e){}
    Promise.all(map.map(function(p){
      return get('get/'+NS+'/v-'+p+'-total').then(function(r){ return (r&&typeof r.value==='number')?r.value:0; }).catch(function(){ return 0; });
    })).then(function(arr){
      var oldT=0; arr.forEach(function(v){ oldT+=v; });
      if(!oldT){ try{ localStorage.setItem(guard,'1'); }catch(e){} return; }
      return get('get/'+NS+'/b-'+GROUP+'-total').then(function(r){
        var cur=(r&&typeof r.value==='number')?r.value:0;
        var add=oldT-cur;
        if(add<=0){ try{ localStorage.setItem(guard,'1'); }catch(e){} return; }
        return get('hit/'+NS+'/b-'+GROUP+'-total/'+add).then(function(rr){
          var v=(rr&&typeof rr.value==='number')?rr.value:(cur+add);
          lt=v; paint(lday,v);
          try{ localStorage.setItem('btvc-'+GROUP+'-total',String(v)); localStorage.setItem(guard,'1'); }catch(e){}
        });
      });
    }).catch(function(){});
  }
`;
['index.html','policy.html','liberty.html','salriki.html','jojakkiso_teukgeom_factsheet.html','assembly-reset.html','dossier-index.html'].forEach(f => {
  let s = R(f);
  const a = s.indexOf('<script id="btvc-js">');
  const b = s.indexOf('</script>', a);
  if (a < 0 || b < 0) { log.push('BTVC NOTFOUND ' + f); return; }
  if (s.indexOf('btvc-mig-') > 0) { log.push('BTVC already patched ' + f); return; }
  let js = s.slice(a, b);
  const anchor = "  var NS='tjlganza', API='https://abacus.jasoncameron.dev/';\n";
  if (js.indexOf(anchor) < 0) { log.push('BTVC anchor miss ' + f); return; }
  js = js.replace(anchor, anchor + OLD_MAP);
  js = js.replace('  var open=false;', MIG + '  var open=false;');
  js = js.replace(/  document\.addEventListener\('keydown',function\(e\)\{ if\(e\.key==='Escape'&&open\) toggle\(\); \}\);/,
    "  document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&open) toggle(); });\n  setTimeout(migrate,600);");
  s = s.slice(0, a) + js + s.slice(b);
  W(f, s);
  log.push('BTVC patched ' + f);
});

console.log(log.join('\n'));
console.log('DONE');
