#!/usr/bin/env node
/* ============================================================================
   _build.js — 제22대 국회의원 305명 발의 추적기 · 단일 빌드 스크립트
   ----------------------------------------------------------------------------
   원천(source of truth): data/all-members-data.json
   출력:
     1) index.html     — const D 배열 [7]대표발의 [8]발의관여 [9]가결 [10]심사중
                         [11]폐기·철회 [12]부결 갱신(슬러그 매칭, 타 필드 보존)
                         + 상단 통계 박스 2개 + "수집/재확인" 날짜
     2) members/*.html — TRACK 0 카드 3개(대표발의/발의 관여/가결),
                         TRACK 1 strip+legend 재생성, 법안 테이블 tbody 전체 재생성
     3) bills.html     — 통계 박스 4개 + TOP 30 표 전체 재생성 + 수집일
   사용법:
     node _build.js              오늘(UTC+9) 기준으로 수집일/재확인일 갱신
     node _build.js 2026-12-14   수집일을 지정(재확인일은 항상 오늘)
     node _build.js --dry        파일을 쓰지 않고 변경 예정 내역만 출력
   규칙/주의:
     - 법안 처리상태(chip)는 기존 페이지의 값을 그대로 보존하고, 페이지에 없던
       신규 법안은 '심사 중'으로 기입한다. JSON bills 행에는 처리상태가 없으므로
       "심사 중 → 가결/폐기" 상태 변경분은 별도 크롤 보정이 필요하다.
     - const D= 는 정확히 8글자. 305행과 JSON 305명은 slug(15번 인덱스)로 매칭.
     - 동명이인(朴智元/朴芝源)은 slug가 다르므로 안전. name으로 매칭하지 말 것!
     - 우원식(173)처럼 법안 테이블이 없는 특수 페이지는 카드/strip/legend만 갱신.
     - 매 실행 전 변경 파일만 backup/build-<타임스탬프>/ 에 자동 백업.
     - 두 번 연속 실행하면 두 번째는 "변경 0"이어야 한다(멱등성 검증).
   ============================================================================ */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = __dirname;
const P = (...a) => path.join(ROOT, ...a);
const DRY = process.argv.includes('--dry');
const ARGDATE = process.argv.slice(2).find(a => !a.startsWith('--'));
const kstToday = () => new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
const TODAY = kstToday();
const COLLECTED = ARGDATE || TODAY;
const TS = new Date(Date.now() + 9 * 3600e3).toISOString().replace(/[-:T]/g, '').slice(0, 14);

const STATUSES = [['심사 중', '#24689f'], ['가결', '#0e7d66'], ['부결', '#9db0c0'], ['폐기·철회', '#6f8497']];
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const fmt = n => Number(n).toLocaleString('ko-KR');
const warn = [], fail = [];

/* ---------- 변경 저장 (동일 내용이면 스킵, 변경분만 백업) ---------- */
const changed = [];
function writeRel(rel, content) {
  const abs = P(rel);
  const old = fs.readFileSync(abs, 'utf8');
  if (old === content) return false;
  if (!DRY) {
    fs.mkdirSync(P('backup', 'build-' + TS, path.dirname(rel)), { recursive: true });
    fs.copyFileSync(abs, P('backup', 'build-' + TS, rel));
    fs.writeFileSync(abs, content);
  }
  changed.push(rel);
  return true;
}

/* ---------- 공용 치환 ---------- */
function setStatBox(html, label, val, tag) {
  const re = new RegExp('(<b class="mono">|<b>)[^<]*(</b><span>' + escRe(label) + '</span>)');
  if (!re.test(html)) { fail.push('[' + tag + '] 통계 박스 미발견: ' + label); return html; }
  return html.replace(re, '$1' + fmt(val) + '$2');
}
function setCard(html, label, val, slug) {
  const re = new RegExp('(<b class="mono">|<b>)[^<]*(</b><span>' + escRe(label) + '</span>)');
  if (!re.test(html)) { warn.push(slug + ' 카드 미발견: ' + label); return html; }
  return html.replace(re, '$1' + val + '$2');
}
function stripLegend(bk) {
  const tot = STATUSES.reduce((s, [k]) => s + (bk[k] || 0), 0);
  let seg = '', leg = [];
  for (const [k, c] of STATUSES) {
    const n = bk[k] || 0;
    leg.push('<span><i style="background:' + c + '"></i>' + k + ' ' + n + '</span>');
    if (n > 0 && tot > 0) seg += '<i style="width:' + (Math.round(n / tot * 1000) / 10) + '%;background:' + c + '" title="' + k + ' ' + n + '건"></i>';
  }
  return '<div class="strip" role="img" aria-label="발의법안 단계 분포">' + seg + '</div><div class="legend">' + leg.join(' ') + '</div>';
}
const STRIP_RE = /<div class="strip" role="img" aria-label="발의법안 단계 분포">[\s\S]*?<\/div><div class="legend">[\s\S]*?<\/div>/;
const ROW_RE = /<tr><td class="mono">(\d+)<\/td><td><a href="([^"]*)"[^>]*>[\s\S]*?<\/a><\/td><td class="mono hide-m">([^<]*)<\/td><td class="hide-m">([^<]*)<\/td><td><span class="chip">([^<]*)<\/span><\/td><\/tr>/g;
function parseChips(seg, slug) {
  const map = {}; let m, n = 0;
  ROW_RE.lastIndex = 0;
  while ((m = ROW_RE.exec(seg))) { map[m[1]] = { chip: m[5], cmt: m[4] }; n++; }
  if (n === 0 && seg.trim() !== '') warn.push(slug + ' 기존 법안 행 파싱 0건 — chip 보존 불가(전부 심사 중 처리)');
  return map;
}
function billRow(b, chip, cmt) {
  return '<tr><td class="mono">' + b[0] + '</td><td><a href="' + b[5] + '" target="_blank" rel="noopener">' + esc(b[1]) + '</a></td>'
    + '<td class="mono hide-m">' + (b[2] || '') + '</td><td class="hide-m">' + esc(cmt || '') + '</td>'
    + '<td><span class="chip">' + chip + '</span></td></tr>';
}

/* ============================ 0. 데이터 적재 ============================ */
const members = JSON.parse(fs.readFileSync(P('data', 'all-members-data.json'), 'utf8'));
if (members.length !== 305) fail.push('JSON 명수 = ' + members.length + ' (305 아님)');
const slugs = new Set(members.map(m => m.slug));
if (slugs.size !== members.length) fail.push('JSON slug 중복!');
const sum = (f) => members.reduce((s, m) => s + f(m), 0);
const SUM = {
  rep: sum(m => m.rep || 0),
  prop: sum(m => m.prop || 0),
  g: sum(m => (m.bk && m.bk['가결']) || 0),
  s: sum(m => (m.bk && m.bk['심사 중']) || 0),
  p: sum(m => (m.bk && m.bk['폐기·철회']) || 0),
  b: sum(m => (m.bk && m.bk['부결']) || 0),
};
const bySlug = new Map(members.map(m => [m.slug, m]));

console.log('== 원천 data/all-members-data.json ==');
console.log('대표발의 ' + fmt(SUM.rep) + ' · 발의 관여 ' + fmt(SUM.prop) + ' · 가결 ' + fmt(SUM.g)
  + ' · 심사 중 ' + fmt(SUM.s) + ' · 폐기·철회 ' + fmt(SUM.p) + ' · 부결 ' + fmt(SUM.b));
console.log('수집일 ' + COLLECTED + ' · 재확인일 ' + TODAY + (DRY ? ' · [DRY RUN]' : ''));

/* ============================ 1. members/*.html ============================ */
let pagesChanged = 0, noTable = [];
for (const m of members) {
  const rel = path.join('members', m.slug + '.html');
  const abs = P(rel);
  if (!fs.existsSync(abs)) { fail.push('페이지 없음: ' + rel); continue; }
  let h = fs.readFileSync(abs, 'utf8');
  const bk = m.bk || {};
  h = setCard(h, '대표발의 법률안', m.rep || 0, m.slug);
  h = setCard(h, '발의 관여(제안자 기준)', m.prop || 0, m.slug);
  h = setCard(h, '발의 법률안 중 가결(공포 포함)', (bk['가결'] || 0), m.slug);
  h = h.replace(STRIP_RE, stripLegend(bk));
  const anchor = '<table class="data"><thead><tr><th>의안번호</th>';
  const ti = h.indexOf(anchor);
  let chipCnt = {};
  if (ti < 0) {
    noTable.push(m.slug + '(' + m.name + ')');
  } else {
    const bs = h.indexOf('<tbody>', ti), be = h.indexOf('</tbody>', bs);
    if (bs < 0 || be < 0) { fail.push(m.slug + ' tbody 구조 이상'); continue; }
    const chipMap = parseChips(h.slice(bs + 7, be), m.slug);
    const bills = [...(m.bills || [])].sort((a, b) => Number(b[0]) - Number(a[0]));
    const rows = bills.map(b => {
      const o = chipMap[b[0]] || {};
      const chip = o.chip || '심사 중';
      chipCnt[chip] = (chipCnt[chip] || 0) + 1;
      return billRow(b, chip, b[4] || o.cmt || '');
    }).join('');
    h = h.slice(0, bs + 7) + rows + h.slice(be);
    if (m.prop === m.rep) { // bk는 prop 기준 — 대표발의만 있는 의원일 때만 표와 정합 비교 가능
      const fam = c => (c.indexOf('가결')>=0||c.indexOf('공포')>=0) ? '가결' : ((c.indexOf('폐기')>=0||c.indexOf('철회')>=0) ? '폐기·철회' : c);
      const agg = {};
      for (const k of Object.keys(chipCnt)) { const f = fam(k); agg[f] = (agg[f]||0)+chipCnt[k]; }
      for (const [k] of STATUSES) {
        const want = bk[k] || 0, got = agg[k] || 0;
        if (want !== got) warn.push(m.slug + ' ' + m.name + ' chip 불일치(대표발의 기준): 페이지 ' + got + ' vs JSON bk.' + k + ' ' + want);
      }
    }
  }
  if (writeRel(rel, h)) pagesChanged++;
}
if (noTable.length) warn.push('법안 테이블 없는 특수 페이지(카드/strip만 갱신): ' + noTable.join(', '));
console.log('\n== members ==');
console.log('갱신 페이지: ' + pagesChanged + ' / 305' + (noTable.length ? ' (특수 페이지 ' + noTable.length + ')' : ''));

/* ============================ 2. index.html ============================ */
const ixPath = P('index.html');
let ix = fs.readFileSync(ixPath, 'utf8');
const ixLines = ix.split('\n');
const di = ixLines.findIndex(l => l.startsWith('const D='));
if (di < 0) fail.push('index.html const D= 미발견');
else {
  const D = JSON.parse(ixLines[di].slice('const D='.length).replace(/;\s*$/, ''));
  if (D.length !== 305) fail.push('D 행수 = ' + D.length);
  let dFix = 0;
  for (const row of D) {
    const m = bySlug.get(row[15]);
    if (!m) { fail.push('D 행에 JSON 없음: ' + row[0] + ' / ' + row[15]); continue; }
    const tgt = [m.rep || 0, m.prop || 0, (m.bk && m.bk['가결']) || 0, (m.bk && m.bk['심사 중']) || 0,
                 (m.bk && m.bk['폐기·철회']) || 0, (m.bk && m.bk['부결']) || 0];
    for (let i = 0; i < 6; i++) if (row[7 + i] !== tgt[i]) { row[7 + i] = tgt[i]; dFix++; }
  }
  ixLines[di] = 'const D=' + JSON.stringify(D) + ';';
  ix = ixLines.join('\n');
  ix = setStatBox(ix, '대표발의 법률안(추적 명부 305명 합계)', SUM.rep, 'index');
  ix = setStatBox(ix, '가결(공포 포함 · 추적 합계)', SUM.g, 'index');
  ix = ix.replace(/의안 데이터 수집 \d{4}-\d{2}-\d{2}/g, '의안 데이터 수집 ' + COLLECTED);
  ix = ix.replace(/현황 재확인 \d{4}-\d{2}-\d{2}/g, '현황 재확인 ' + TODAY);
  console.log('\n== index.html ==');
  console.log('D 필드 교체 ' + dFix + '개 · 통계박스 2 · 날짜 갱신 · ' + (writeRel('index.html', ix) ? '기록' : '변경 없음'));
}

/* ============================ 3. bills.html ============================ */
let bx = fs.readFileSync(P('bills.html'), 'utf8');
bx = setStatBox(bx, '대표발의 법률안(추적 명부 305명 합계)', SUM.rep, 'bills');
bx = setStatBox(bx, '가결(공포 포함 · 추적 합계)', SUM.g, 'bills');
bx = setStatBox(bx, '심사·처리 진행 중(추적 합계)', SUM.s, 'bills');
bx = setStatBox(bx, '폐기·철회(추적 합계)', SUM.p, 'bills');
bx = bx.replace(/의안 데이터 수집 \d{4}-\d{2}-\d{2}/g, '의안 데이터 수집 ' + COLLECTED);
bx = bx.replace(/현황 재확인 \d{4}-\d{2}-\d{2}/g, '현황 재확인 ' + TODAY);
bx = bx.replace(/AGE=22, 수집 \d{4}-\d{2}-\d{2}/g, 'AGE=22, 수집 ' + COLLECTED);
/* TOP 30 재생성: rep 내림 → prop 내림 → slug 오름 */
const top = [...D_SAFE()].sort((a, b) => (b[7] - a[7]) || (b[8] - a[8]) || (a[15] < b[15] ? -1 : 1)).slice(0, 30);
const topRows = top.map(r => {
  const hasPage = fs.existsSync(P('members', r[15] + '.html'));
  const nm = hasPage ? '<a href="members/' + r[15] + '.html">' + r[0] + '</a>' : r[0];
  const rate = r[7] ? Math.round(r[9] / r[7] * 100) : 0;
  return '<tr><td>' + nm + '</td><td>' + r[1] + '</td><td class="mono">' + fmt(r[7]) + '</td><td class="mono">'
    + fmt(r[8]) + '</td><td class="mono">' + fmt(r[9]) + '</td><td class="mono">' + rate + '%</td></tr>';
}).join('');
const h30 = bx.indexOf('TOP 30');
const tbs = bx.indexOf('<tbody>', h30), tbe = bx.indexOf('</tbody>', tbs);
if (h30 < 0 || tbs < 0 || tbe < 0) fail.push('bills.html TOP 30 표 미발견');
else bx = bx.slice(0, tbs + 7) + topRows + bx.slice(tbe);
console.log('\n== bills.html ==');
console.log('통계박스 4 · TOP30 재생성(1위 ' + top[0][0] + ' ' + fmt(top[0][7]) + ') · ' + (writeRel('bills.html', bx) ? '기록' : '변경 없음'));

/* ---------- D를 TOP30에서도 쓰기 위해 래퍼(스코프 문제 회피) ---------- */
function D_SAFE() {
  try { return JSON.parse(ixLines[di].slice('const D='.length).replace(/;\s*$/, '')); }
  catch (e) { fail.push('D 재파싱 실패: ' + e.message); return []; }
}

/* ============================ 4. 자체 검증 ============================ */
console.log('\n== 검증 ==');
if (!DRY) {
  const ix2 = fs.readFileSync(ixPath, 'utf8');
  const dl = ix2.split('\n').find(l => l.startsWith('const D='));
  const D2 = JSON.parse(dl.slice('const D='.length).replace(/;\s*$/, ''));
  const s2 = { rep: 0, prop: 0, g: 0, s: 0, p: 0, b: 0 };
  for (const r of D2) { s2.rep += r[7]; s2.prop += r[8]; s2.g += r[9]; s2.s += r[10]; s2.p += r[11]; s2.b += r[12]; }
  const eq = (a, b, t) => { const ok = a === b; console.log((ok ? 'PASS' : 'FAIL') + ' ' + t + ': ' + fmt(a) + (ok ? '' : ' vs ' + fmt(b))); if (!ok) fail.push('검증 실패 ' + t); };
  eq(s2.rep, SUM.rep, 'D 합계 대표발의 = JSON');
  eq(s2.prop, SUM.prop, 'D 합계 발의관여 = JSON');
  eq(s2.g, SUM.g, 'D 합계 가결 = JSON');
  eq(s2.s, SUM.s, 'D 합계 심사중 = JSON');
  eq(s2.p, SUM.p, 'D 합계 폐기·철회 = JSON');
  eq(s2.b, SUM.b, 'D 합계 부결 = JSON');
  console.log((ix2.includes('>' + fmt(SUM.rep) + '</b><span>대표발의 법률안(추적 명부 305명 합계)') ? 'PASS' : 'FAIL') + ' index 통계박스 대표발의');
  console.log((ix2.includes('>' + fmt(SUM.g) + '</b><span>가결(공포 포함 · 추적 합계)') ? 'PASS' : 'FAIL') + ' index 통계박스 가결');
  if (ix2.includes('재확인 ' + TODAY)) console.log('PASS index 재확인일 ' + TODAY); else fail.push('index 재확인일 미반영');
}
console.log('\n변경 파일 ' + changed.length + '개' + (changed.length ? ' → backup/build-' + TS + '/' : ''));
if (warn.length) console.log('WARN ' + warn.length + '건:\n  ' + warn.slice(0, 20).join('\n  '));
if (fail.length) { console.error('FAIL ' + fail.length + '건:\n  ' + fail.join('\n  ')); process.exit(1); }
console.log('BUILD OK');
