/* 전체 폴더 링크 점검기 */
const fs = require('fs');
const path = require('path');
const ROOT = 'C:/Users/hoyay/Downloads/landnliberty-2026-11-30';

function walk(dir, out) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

const allFiles = walk(ROOT, []);
const htmlFiles = allFiles.filter(f => /\.(html?|htm)$/i.test(f));
const existsSet = new Set(allFiles.map(f => path.relative(ROOT, f).replace(/\\/g, '/').toLowerCase()));

const idMap = new Map(); // htmlfile -> Set of ids
for (const f of htmlFiles) {
  const t = fs.readFileSync(f, 'utf8');
  const ids = new Set();
  for (const m of t.matchAll(/\bid=["']([^"']+)["']/g)) ids.add(m[1]);
  for (const m of t.matchAll(/\bname=["']([^"']+)["']/g)) ids.add(m[1]);
  idMap.set(path.relative(ROOT, f).replace(/\\/g, '/'), ids);
}

const broken = [];
const anchorMiss = [];
const refCount = new Map(); // target file -> count of inbound refs (from other files)
let totalLocal = 0, totalExt = 0;

for (const f of htmlFiles) {
  const rel = path.relative(ROOT, f).replace(/\\/g, '/');
  const t = fs.readFileSync(f, 'utf8');
  for (const m of t.matchAll(/(?:href|src)=["']([^"']+)["']/g)) {
    const u = m[1].trim();
    if (!u) continue;
    if (/^(https?:)?\/\//i.test(u) || /^(mailto|tel|data|javascript):/i.test(u)) { totalExt++; continue; }
    if (u.startsWith('#')) continue; // same-page anchor
    totalLocal++;
    let filePart = u.split('#')[0].split('?')[0];
    const anchor = u.includes('#') ? u.split('#')[1] : null;
    if (!filePart) continue;
    const resolved = path.relative(ROOT, path.resolve(path.dirname(f), filePart)).replace(/\\/g, '/').toLowerCase();
    if (!existsSet.has(resolved)) {
      broken.push(rel + '  ->  ' + u);
      continue;
    }
    if (anchor) {
      const target = [...idMap.keys()].find(k => k.toLowerCase() === resolved);
      if (target && !idMap.get(target).has(anchor)) {
        anchorMiss.push(rel + '  ->  ' + u + '  (앵커 없음)');
      }
    }
    // inbound ref count (exclude self refs)
    const norm = path.relative(ROOT, path.resolve(path.dirname(f), filePart)).replace(/\\/g, '/');
    if (norm.toLowerCase() !== rel.toLowerCase()) {
      refCount.set(norm, (refCount.get(norm) || 0) + 1);
    }
  }
}

// orphans: html files nobody links to
const orphans = htmlFiles
  .map(f => path.relative(ROOT, f).replace(/\\/g, '/'))
  .filter(rel => !refCount.has(rel) && rel.toLowerCase() !== 'index.html');

console.log('== 요약 ==');
console.log('HTML 파일 수:', htmlFiles.length);
console.log('로컬 링크:', totalLocal, '· 외부 링크:', totalExt);
console.log('끊긴 파일 링크:', broken.length);
console.log('앵커 불일치:', anchorMiss.length);
console.log('고아 파일(어디서도 링크 안 함, index.html 제외):', orphans.length);
console.log('');
if (broken.length) { console.log('== 끊긴 링크 =='); broken.forEach(x => console.log(x)); console.log(''); }
if (anchorMiss.length) { console.log('== 앵커 불일치 =='); anchorMiss.forEach(x => console.log(x)); console.log(''); }
if (orphans.length) { console.log('== 고아 파일 =='); orphans.sort().forEach(x => console.log(x)); }
