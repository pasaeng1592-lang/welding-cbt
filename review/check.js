// 용접기사 · 피복아크용접기능사 · CO2용접기능사 상세해설 검사 도구
//   node review/check.js           확인값·관련 기출·비교 카드·진행률 검사
//   node review/check.js --write   검사를 통과하면 review.js 의 묶음 목록과 index.html 의 버전까지 갱신
// 해설을 쓸 때 쓰는 도구 (파일을 고치지 않아요)
//   node review/check.js --show 2021-08-14 1 20   문제, 보기, 정답, 확인값, 그림 파일, 비슷한 기출 보기
//   node review/check.js --find 좌굴 세장비        용접기사 기출에서 낱말 찾기 (확인값 포함)
//   node review/check.js --cards 응력             비교 카드 이름 찾기
// 확인값은 review.js 의 Review.sign 을 그대로 실행해서 구한다.
const fs = require("fs"), path = require("path"), vm = require("vm"), crypto = require("crypto");
const ROOT = path.join(__dirname, ".."), read = f => fs.readFileSync(path.join(ROOT, f), "utf8");
const TARGET = { weld_arc: "피복아크용접기능사", weld_co2: "이산화탄소가스아크용접기능사", weld_eng: "용접기사" };
const MARK = ["", "①", "②", "③", "④"];
const bare = s => String(s || "").replace(/<img[^>]*src="([^"]+)"[^>]*>/g, "[그림 $1]").replace(/<br\s*\/?>/g, " / ").replace(/<sup>/g, "^").replace(/<[^>]*>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();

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
  const out = {}, cards = {}, dir = __dirname, from = {};
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith(".js") && f !== "check.js")) {
    const box = { CBT_PACK: (rid, items) => { out[rid] = items; }, CBT_CARDS: items => { for (const k of Object.keys(items)) { if (from[k]) throw new Error(`카드 이름이 겹쳐요: ${k} (${from[k]}, ${f})`); if (f === "cards-eng.js" && !/^we_/.test(k)) throw new Error("cards-eng.js의 카드 이름은 we_로 시작해요: " + k); from[k] = f; } Object.assign(cards, items); } };
    vm.runInNewContext(fs.readFileSync(path.join(dir, f), "utf8"), box, { filename: f });
  }
  return { out, cards };
}
// 용접기사 해설에만 쓰는 꼼꼼한 검사. 첫 번째는 꼭 고칠 것, 두 번째는 살펴볼 것
function strict(it, x, Q) {
  const bad = [], look = [], all = v => [].concat(v || []).flat(9).filter(t => typeof t === "string");
  const text = [x.title, ...all(x.answer), x.ask, ...all(x.idea), ...all(x.steps), ...all(x.why), ...all(x.tip), ...all(x.quiz), ...all(x.compare?.[2]), ...(x.past || []).flatMap(p => [p[2], p[3]])].filter(Boolean);
  const said = all(x.answer).join(" ").match(/[①②③④]/)?.[0];
  if (said !== MARK[it.a]) bad.push(`answer에 적은 정답 번호(${said || "없음"})가 실제 정답 ${MARK[it.a]}와 달라요`);
  if (x.basic) bad.push("basic 칸은 쓰지 않아요 (원래 기본 해설이 가려져요)");
  if (all(x.idea).join("").length < 80) bad.push("idea가 너무 짧아요");
  const why = (x.why || []).map(t => String(t).replace(/\s+/g, " ").trim());
  why.forEach((t, i) => { if (t.length < 25) bad.push(`why ${i + 1}번이 너무 짧아요`); if (why.indexOf(t) !== i) bad.push(`why ${i + 1}번이 다른 보기와 같은 글이에요`); });
  for (const t of text) {
    const open = t.replace(/['"‘“「『][^'"’”」』]*['"’”」』]/g, "");
    if (/[가-힣]다\.(\s|$|\*\*|\))/.test(open)) bad.push("'~다'로 끝나는 글: " + t.slice(0, 40));
    if (/(요|죠)(\*\*)?!/.test(t)) bad.push("문장 끝에는 느낌표 대신 마침표를 써요: " + t.slice(0, 40));
    if (/아까|(앞|뒤|다음|지난|이번) 회차|20\d\d년 ?\d회/.test(t)) bad.push("다른 회차는 2019-08-04 43번처럼 날짜와 번호로 적어요: " + t.slice(0, 40));
    if (/\d초 ?(컷|만에)|소름|백발백중|보너스 문제|효자|낚[았였]|수험생|출제자/.test(t)) look.push("들뜬 말이나 출제 의도 짐작은 빼요: " + t.slice(0, 40));
    if (/기본 해설|반영했|이 사이트|채점표|작업 메모|확인 필요|보기 번호와 짝|정답이 아니에요\.?$|틀린 보기예요\.?$/.test(open)) bad.push("작업 메모나 빈말: " + t.slice(0, 40));
  }
  for (const [pid, , , answer] of x.past || []) { const p = Q[pid], c = /[①②③④]/.exec(answer || "")?.[0]; if (p && c && c !== MARK[p.a]) bad.push(`${pid}의 정답은 ${MARK[p.a]}인데 ${c}라고 적었어요`); }
  if ((x.compare?.[1] || []).length < 2 || !x.compare?.[2]) bad.push("compare에 카드 2개와 마무리 한 줄이 필요해요");
  if ((x.quiz || []).some(q => !q?.[0] || !q?.[1])) bad.push("quiz에 질문과 답이 모두 필요해요");
  if (!x.past?.length && !x.same?.length) look.push("관련 기출이 비어 있어요");
  if (it.n > 20 && it.n <= 40 && /\d/.test(it.q) && it.o.filter(o => /\d/.test(o)).length === 4 && !x.steps) look.push("계산 문제 같은데 steps가 없어요");
  if (/법령|시행령|시행규칙|안전보건규칙|고시|제\d+조/.test(text.join(" ")) && !x.refs?.length) look.push("법령을 적었는데 refs(출처)가 없어요");
  return [bad, look];
}
function check() {
  const look = [];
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
    if (it.cert === "weld_eng") { const [b, l] = strict(it, x, Q); b.forEach(m => say(id, m)); l.forEach(m => look.push(id + " · " + m)); }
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
  return { html, bad, look, stat, out, cards };
}
function write() {
  const ver = t => crypto.createHash("sha1").update(t).digest("hex").slice(0, 10) + "-" + t.length;
  const list = fs.readdirSync(__dirname).filter(f => f.endsWith(".js") && f !== "check.js").sort().reverse()
    .map(f => JSON.stringify(f.slice(0, -3)) + ":" + JSON.stringify(ver(fs.readFileSync(path.join(__dirname, f), "utf8"))));
  const js = read("review.js").replace(/const packs=\{.*?\};/s, () => "const packs={\n    " + list.join(",\n    ") + "\n  };");
  const { stat, out } = check(), gaps = Object.fromEntries(stat.weld_eng.rows.filter(([, rid, , , left]) => out[rid] && left.length).map(([, rid, , , left]) => [rid, left]));
  fs.writeFileSync(path.join(ROOT, "review.js"), js.replace(/const gaps=\{.*?\};/s, () => "const gaps=" + JSON.stringify(gaps) + ";"));
  const page = read("index.html").replace(/(\.\/review(?:-data)?\.js)\?v=[\w-]+/g, (_, f) => f + "?v=" + ver(read(f.slice(2))));
  fs.writeFileSync(path.join(ROOT, "index.html"), page);
}
/* ---------- 해설을 쓸 때 쓰는 도구 ---------- */
const words = s => [...new Set(bare(s).replace(/\[그림 [^\]]+\]/g, " ").match(/[가-힣A-Za-z]{2,}/g) || [])].map(w => w.length > 2 ? w.replace(/(에서|으로|하는|되는|에는|까지|부터|이며|이고|은|는|이|가|을|를|의|에|로|와|과|도|인|한)$/, "") : w).filter(w => w.length > 1 && !/^(다음|것은|옳은|틀린|아닌|그림|경우|설명|무엇|해당|대한|가장|사용|용접|때의|있는|없는)$/.test(w));
const line = it => `${it.id} (확인값 ${it.sign}) ${bare(it.q)} → ${MARK[it.a]} ${bare(it.o[it.a - 1])}`;
function near(it, Q, top) {
  const pool = Object.values(Q).filter(x => x.cert === it.cert && x.rid !== it.rid), df = {}, bag = new Map();
  for (const x of pool) { const w = new Set(words(x.q + " " + x.o[x.a - 1])); bag.set(x, w); for (const k of w) df[k] = (df[k] || 0) + 1; }
  const mine = new Set(words(it.q + " " + it.o[it.a - 1])), idf = k => Math.log(pool.length / (df[k] || 1)), plain = s => bare(s).replace(/[^가-힣A-Za-z0-9]/g, "");
  return pool.map(x => { let a = 0, b = 0; for (const k of bag.get(x)) { b += idf(k); if (mine.has(k)) a += idf(k); } return [plain(x.q) === plain(it.q) ? 9 : a / Math.sqrt((b || 1) * ([...mine].reduce((t, k) => t + idf(k), 0) || 1)), x]; }).filter(([s]) => s > 0.3).sort((a, b) => b[0] - a[0]).slice(0, top);
}
function show(rid, from, to) {
  const { Q } = load();
  for (const it of Object.values(Q).filter(x => x.rid === rid && x.n >= from && x.n <= to)) {
    console.log(`\n■ ${it.n}번 · 확인값 ${it.sign} · ${it.cert === "weld_eng" ? ["1과목 기계제작법", "3과목 재료역학", "2과목 용접야금", "3과목 설계·시공", "4과목 용접일반·안전"][Math.ceil(it.n / 20) - 1] : it.s + "과목"}${it.r != null ? " · 정답률 " + it.r + "%" : ""}${it.rev ? " · 손본 문제(" + bare(it.rev) + ")" : ""}`);
    console.log("문제 " + bare(it.q) + (it.fig ? " " + bare(it.fig) : "")); it.o.forEach((o, i) => console.log(`  ${MARK[i + 1]}${i + 1 === it.a ? "★" : " "} ${bare(o)}`)); console.log("기본 해설 " + bare(it.ex));
    for (const [s, x] of near(it, Q, 4)) console.log((s === 9 ? "  같은 문제 " : "  비슷한 기출 ") + line(x));
  }
}
module.exports = { load, packs, check, write };
const [mode, ...arg] = process.argv.slice(2);
if (require.main === module && mode === "--show") show(arg[0], +arg[1] || 1, +arg[2] || +arg[1] || 999);
else if (require.main === module && mode === "--find") { const L = Object.values(load().Q).filter(x => x.cert === "weld_eng" && arg.every(w => bare(x.q + " " + x.o.join(" ")).includes(w))); console.log(L.length + "문항"); L.slice(0, 40).forEach(x => console.log(line(x))); }
else if (require.main === module && mode === "--cards") { const c = packs().cards; for (const k of Object.keys(c)) if (arg.every(w => (k + c[k].name + c[k].what.join(" ")).includes(w))) console.log(`${k} = ${c[k].name} · ${c[k].what.join(" ").slice(0, 70)}`); }
else if (require.main === module) {
  const r = check();
  for (const [cert, s] of Object.entries(r.stat)) {
    console.log(`${TARGET[cert]} ${s.done.toLocaleString()} / ${s.all.toLocaleString()} (남은 ${(s.all - s.done).toLocaleString()})`);
    for (const [label, rid, d, n, left] of s.rows) if (d) console.log(`  ${label} (${rid}) ${d}/${n}${left.length && left.length < n ? " · 남은 번호 " + left.join(",") : ""}`);
  }
  console.log("비교 카드", Object.keys(r.cards).length);
  if (r.look.length) console.log("살펴볼 곳 " + r.look.length + "\n" + r.look.join("\n"));
  if (r.bad.length) { console.log("고칠 곳 " + r.bad.length + "\n" + r.bad.join("\n")); process.exit(1); }
  console.log("고칠 곳 없음");
  if (process.argv.includes("--write")) { write(); console.log("묶음 목록과 버전을 갱신했어요"); }
}
