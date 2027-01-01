// 피복아크용접기능사 · CO2용접기능사 상세해설 검사 도구
//   node review/check.js           확인값·관련 기출·비교 카드·진행률 검사
//   node review/check.js --write   검사를 통과하면 review.js 의 묶음 목록과 index.html 의 버전까지 갱신
// 확인값은 review.js 의 Review.sign 을 그대로 실행해서 구한다.
const fs = require("fs"), path = require("path"), vm = require("vm"), crypto = require("crypto");
const ROOT = path.join(__dirname, ".."), read = f => fs.readFileSync(path.join(ROOT, f), "utf8");
const TARGET = { weld_arc: "피복아크용접기능사", weld_co2: "이산화탄소가스아크용접기능사" };

function load() {
  const html = read("index.html"), line = html.split(/\r?\n/).find(l => l.startsWith("const ALL_ROUNDS = "));
  const rounds = JSON.parse(line.replace(/^const ALL_ROUNDS = /, "").replace(/;\s*$/, ""));
  const box = { document: { addEventListener() {}, querySelectorAll: () => [] }, console };
  box.window = box; vm.createContext(box);
  vm.runInContext(read("review-data.js"), box);
  vm.runInContext(read("review.js") + "\n;window.__sign=Review.sign;", box);
  const Q = {}, order = {};
  for (const cert of Object.keys(TARGET)) {
    order[cert] = [];
    for (const R of rounds[cert]) {
      order[cert].push(R);
      for (const x of R.qs) Q[R.id + ":" + x.n] = { ...x, id: R.id + ":" + x.n, rid: R.id, cert, label: R.label, sign: box.__sign(x) };
    }
    order[cert].sort((a, b) => (b.date || b.id).localeCompare(a.date || a.id));
  }
  return { html, Q, order, old: box.CBT_REASONS, sign: box.__sign };
}
function packs() {
  const out = {}, cards = {}, dir = __dirname;
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith(".js") && f !== "check.js")) {
    const box = { CBT_PACK: (rid, items) => { out[rid] = items; }, CBT_CARDS: items => Object.assign(cards, items) };
    vm.runInNewContext(fs.readFileSync(path.join(dir, f), "utf8"), box, { filename: f });
  }
  return { out, cards };
}
function check() {
  const REPLACE = new Set(["2026-07-02", "2026-01-01", "co2-2016-07-10", "co2-2016-04-02"]);
  const { html, Q, order, old } = load(), { out, cards } = packs(), bad = [], say = (id, m) => bad.push(id + " · " + m);
  const plain = v => JSON.stringify(v ?? "");
  for (const [rid, items] of Object.entries(out)) for (const [n, x] of Object.entries(items)) {
    const id = rid + ":" + n, it = Q[id];
    if (!it) { say(id, "없는 문항"); continue; }
    if (x.sign !== it.sign) say(id, "확인값이 문제와 달라요");
    if (!REPLACE.has(rid) && old[id] && old[id][0] === it.sign) say(id, "먼저 쓴 해설과 겹쳐요");
    for (const k of ["title", "answer", "ask", "why", "tip", "quiz"]) if (!x[k] || !x[k].length) say(id, k + " 비어 있음");
    if (x.why?.length !== 4 || x.why.some(t => !t || t.length < 12)) say(id, "보기별 해설 4개가 아니거나 너무 짧음");
    if (/undefined|\{[1-4a]\}|\bTODO\b/.test(plain(x))) say(id, "채우지 않은 자리");
    if ((plain(x).match(/\*\*/g) || []).length % 2) say(id, "굵게 표시가 짝이 안 맞음");
    for (const [pid, stamp] of [...(x.past || []), ...(x.same || [])]) {
      const p = Q[pid];
      if (!p || p.cert !== it.cert) say(id, "관련 기출이 같은 종목에 없음 " + pid);
      else if (p.rid === rid) say(id, "관련 기출이 같은 회차 " + pid);
      else if (p.sign !== stamp) say(id, "관련 기출 확인값 다름 " + pid);
    }
    for (const c of x.compare?.[1] || []) if (!cards[c.replace(/^\d:/, "")]) say(id, "없는 비교 카드 " + c);
    for (const [label, url] of x.refs || []) if (!label || !/^https:\/\//.test(url)) say(id, "출처 주소 확인 " + url);
  }
  for (const [k, c] of Object.entries(cards)) {
    if (!c.name || !c.what?.length) say("카드 " + k, "이름이나 설명 없음");
    for (const [label, url] of c.refs || []) if (!label || !/^https:\/\//.test(url)) say("카드 " + k, "출처 주소 확인 " + url);
  }
  const stat = {};
  for (const cert of Object.keys(TARGET)) {
    let all = 0, done = 0; const rows = [];
    for (const R of order[cert]) {
      const left = R.qs.filter(x => { const id = R.id + ":" + x.n, it = Q[id]; return !(old[id] && old[id].length >= 6 && old[id][0] === it.sign) && !(out[R.id]?.[x.n]?.sign === it.sign); }).map(x => x.n);
      all += R.qs.length; done += R.qs.length - left.length; rows.push([R.label, R.id, R.qs.length - left.length, R.qs.length, left]);
    }
    stat[cert] = { all, done, rows };
  }
  return { html, bad, stat, out, cards };
}
function write() {
  const ver = t => crypto.createHash("sha1").update(t).digest("hex").slice(0, 10) + "-" + t.length;
  const list = fs.readdirSync(__dirname).filter(f => f.endsWith(".js") && f !== "check.js").sort().reverse()
    .map(f => JSON.stringify(f.slice(0, -3)) + ":" + JSON.stringify(ver(fs.readFileSync(path.join(__dirname, f), "utf8"))));
  const js = read("review.js").replace(/const packs=\{.*?\};/s, () => "const packs={\n    " + list.join(",\n    ") + "\n  };");
  fs.writeFileSync(path.join(ROOT, "review.js"), js);
  const page = read("index.html").replace(/(\.\/review(?:-data)?\.js)\?v=[\w-]+/g, (_, f) => f + "?v=" + ver(read(f.slice(2))));
  fs.writeFileSync(path.join(ROOT, "index.html"), page);
}
module.exports = { load, packs, check, write };
if (require.main === module) {
  const r = check();
  for (const [cert, s] of Object.entries(r.stat)) {
    console.log(`${TARGET[cert]} ${s.done.toLocaleString()} / ${s.all.toLocaleString()} (남은 ${(s.all - s.done).toLocaleString()})`);
    for (const [label, rid, d, n, left] of s.rows) if (d) console.log(`  ${label} (${rid}) ${d}/${n}${left.length && left.length < n ? " · 남은 번호 " + left.join(",") : ""}`);
  }
  console.log("비교 카드", Object.keys(r.cards).length);
  if (r.bad.length) { console.log("고칠 곳 " + r.bad.length + "\n" + r.bad.join("\n")); process.exit(1); }
  console.log("고칠 곳 없음");
  if (process.argv.includes("--write")) { write(); console.log("묶음 목록과 버전을 갱신했어요"); }
}
