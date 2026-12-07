/* _merge1207.js — 11-21~12-07 신규 발의 병합 (recrawl 2026-12-07)
 * 실행: node _merge1207.js  (project dir에서)
 * 입력: C:/Users/hoyay/AppData/Roaming/gensparkaio/workspace/_newbills.json
 * 백업: ../backup/recrawl-pre-2026-12-07/
 */
const fs = require('fs');
const proj = 'C:/Users/hoyay/Downloads/landnliberty-2026-12-07/assembly-tracker';
const bak  = 'C:/Users/hoyay/Downloads/landnliberty-2026-12-07/backup/recrawl-pre-2026-12-07';
const ws   = 'C:/Users/hoyay/AppData/Roaming/gensparkaio/workspace';
fs.mkdirSync(bak, { recursive: true });
const nb = JSON.parse(fs.readFileSync(ws + '/_newbills.json', 'utf8'));
const J  = JSON.parse(fs.readFileSync(proj + '/data/all-members-data.json', 'utf8'));
fs.copyFileSync(proj + '/data/all-members-data.json', bak + '/all-members-data.json');

const byName = new Map(); const nameCount = {};
J.forEach(m => { byName.set(m.name, m); nameCount[m.name] = (nameCount[m.name] || 0) + 1; });
const dups = Object.keys(nameCount).filter(n => nameCount[n] > 1);
const untracked = {};
const STAT = p => !p ? '심사 중'
  : /가결/.test(p) ? '가결'
  : /부결/.test(p) ? '부결'
  : /폐기|철회/.test(p) ? '폐기·철회' : '심사 중';

const newByMember = new Map();
let newRepCnt = 0, newPropPeople = 0; const statusCnt = {};
for (const b of nb) {
  const st = STAT(b.proc); statusCnt[st] = (statusCnt[st] || 0) + 1;
  const entry = [b.no, b.name, b.dt, '', b.cmt, b.link];
  const people = [b.rep, ...b.cos];
  people.forEach(n => {
    const m = byName.get(n);
    if (!m) { untracked[n] = (untracked[n] || 0) + 1; return; }
    newPropPeople++;
    if (n === b.rep) newRepCnt++;
    if (!newByMember.has(n)) newByMember.set(n, []);
    newByMember.get(n).push([entry, st]);
  });
}
for (const [n, arr] of newByMember) {
  arr.sort((a, b) => a[0][2] < b[0][2] ? 1 : a[0][2] > b[0][2] ? -1 : (+a[0][0] < +b[0][0] ? 1 : -1));
  const m = byName.get(n);
  for (const [e, st] of arr) { m.bills.unshift(e); m.prop++; m.bk[st] = (m.bk[st] || 0) + 1; }
  m.bills.sort((a, b) => a[2] < b[2] ? 1 : a[2] > b[2] ? -1 : (+a[0] < +b[0] ? 1 : -1));
}
// rep 카운트는 위에서 못 했으므로 재계산: 각 법안의 rep 이름으로 한 번 더
for (const b of nb) { const m = byName.get(b.rep); if (m) m.rep++; }

/* --- 305개 의원 페이지 패치 --- */
let pagesChanged = 0; const issues = [];
for (const m of J) {
  const f = proj + '/members/' + m.slug + '.html';
  if (!fs.existsSync(f)) { issues.push('nofile ' + m.slug); continue; }
  let s = fs.readFileSync(f, 'utf8'); const o = s;
  const bk = m.bk;
  s = s.replace(/(<b class="mono">)[0-9,]+(<\/b><span>대표발의 법률안<\/span>)/, '$1' + m.rep + '$2');
  s = s.replace(/(<b class="mono">)[0-9,]+(<\/b><span>발의 관여\(제안자 기준\)<\/span>)/, '$1' + m.prop + '$2');
  s = s.replace(/(<b class="mono">)[0-9,]+(<\/b><span>발의 법률안 중 가결\(공포 포함\)<\/span>)/, '$1' + bk['가결'] + '$2');
  const tot2 = bk['심사 중'] + bk['가결'] + bk['부결'] + bk['폐기·철회'];
  const pc = v => tot2 ? (v / tot2 * 100).toFixed(1) : '0.0';
  s = s.replace(/(<i style="width:)[0-9.]+(%;background:#24689f" title="심사 중 )\d+(건">)/, '$1' + pc(bk['심사 중']) + '$2' + bk['심사 중'] + '$3');
  s = s.replace(/(<i style="width:)[0-9.]+(%;background:#0e7d66" title="가결 )\d+(건">)/, '$1' + pc(bk['가결']) + '$2' + bk['가결'] + '$3');
  s = s.replace(/(<i style="width:)[0-9.]+(%;background:#6f8497" title="폐기·철회 )\d+(건">)/, '$1' + pc(bk['폐기·철회']) + '$2' + bk['폐기·철회'] + '$3');
  s = s.replace(/(<\/i>심사 중 )\d+(<\/span>)/, '$1' + bk['심사 중'] + '$2');
  s = s.replace(/(<\/i>가결 )\d+(<\/span>)/, '$1' + bk['가결'] + '$2');
  s = s.replace(/(<\/i>부결 )\d+(<\/span>)/, '$1' + bk['부결'] + '$2');
  s = s.replace(/(<\/i>폐기·철회 )\d+(<\/span>)/, '$1' + bk['폐기·철회'] + '$2');
  const news = newByMember.get(m.name) || [];
  if (news.length) {
    const hi = s.indexOf('법안명(원문 링크)');
    if (hi < 0) { issues.push('notable ' + m.slug); }
    else {
      const bi = s.indexOf('<tbody>', hi);
      if (bi < 0) issues.push('notbody ' + m.slug);
      else {
        let rows = '';
        for (const [e, st] of news) {
          rows += '<tr><td class="mono">' + e[0] + '</td><td><a href="' + e[5] + '" target="_blank" rel="noopener">' + e[1] + '</a></td><td class="mono hide-m">' + e[2] + '</td><td class="hide-m">' + e[4] + '</td><td><span class="chip">' + st + '</span></td></tr>';
        }
        s = s.slice(0, bi + 7) + rows + s.slice(bi + 7);
      }
    }
  }
  if (s !== o) { fs.writeFileSync(f, s); pagesChanged++; }
}

/* --- index.html D 배열 + 통계 --- */
const ip = proj + '/index.html';
let ix = fs.readFileSync(ip, 'utf8');
const io_ = ix.indexOf('const D=');
const end = ix.indexOf('];', io_);
let D = null; let dsums = [null, null, null, null, null, null];
try {
  D = JSON.parse(ix.slice(io_ + 7, end + 1));
  const bym = new Map(J.map(m => [m.slug, m]));
  for (const row of D) {
    const m = bym.get(row[15]); if (!m) continue;
    row[7] = m.rep; row[8] = m.prop; row[9] = m.bk['가결'];
    row[10] = m.bk['심사 중']; row[11] = m.bk['폐기·철회']; row[12] = m.bk['부결'];
  }
  dsums = D.reduce((a, r) => [a[0] + r[7], a[1] + r[8], a[2] + r[9], a[3] + r[10], a[4] + r[11], a[5] + r[12]], [0, 0, 0, 0, 0, 0]);
  ix = ix.slice(0, io_ + 7) + JSON.stringify(D) + ix.slice(end + 1);
  fs.writeFileSync(ip, ix);
} catch (e) { issues.push('D patch fail: ' + e.message); }

const fmt = n => n == null ? '?' : n.toLocaleString('en-US');
function updStats(p, sumIdx) {
  let s = fs.readFileSync(p, 'utf8');
  const pairs = [
    [/(<b class="mono">)[0-9,]+(<\/b><span>대표발의 법률안\(추적 명부 305명 합계\)<\/span>)/, fmt(dsums[0])],
    [/(<b class="mono">)[0-9,]+(<\/b><span>가결\(공포 포함 · 추적 합계\)<\/span>)/, fmt(dsums[2])],
    [/(<b class="mono">)[0-9,]+(<\/b><span>심사·처리 진행 중\(추적 합계\)<\/span>)/, fmt(dsums[3])],
    [/(<b class="mono">)[0-9,]+(<\/b><span>폐기·철회\(추적 합계\)<\/span>)/, fmt(dsums[4])]
  ];
  const hit = [];
  for (const [re, v] of pairs) { if (re.test(s)) { s = s.replace(re, '$1' + v + '$2'); hit.push(v); } }
  fs.writeFileSync(p, s);
  return hit;
}
const hitIdx = updStats(ip);
const hitBills = updStats(proj + '/bills.html');

fs.writeFileSync(proj + '/data/all-members-data.json', JSON.stringify(J, null, 1));

const repSum = J.reduce((a, m) => a + m.rep, 0), propSum = J.reduce((a, m) => a + m.prop, 0);
const bkSum = {}; J.forEach(m => { for (const k in m.bk) bkSum[k] = (bkSum[k] || 0) + m.bk[k]; });
console.log(JSON.stringify({
  bills: nb.length, dtRange: [nb[0].dt, nb[nb.length - 1].dt],
  statusCnt, newRepCnt, newPropPeople,
  totals: { rep: repSum, prop: propSum, bk: bkSum },
  dsums, hitIdx, hitBills, pagesChanged,
  dupNames: dups, issues,
  untrackedTop: Object.entries(untracked).sort((a, b) => b[1] - a[1]).slice(0, 25),
  untrackedTotal: Object.values(untracked).reduce((a, b) => a + b, 0)
}, null, 1));
