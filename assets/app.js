// 해든 감정평가법인 통합업무시스템 - 화면. 권한과 계산은 모두 서버(Apps Script)가 하고, 여기서는 받은 값만 그린다.
"use strict";
(() => {
const API = String(window.HAEDEUN_API || "").trim(), KEY = "haedeun-session", TITLE = "해든 감정평가법인 통합업무시스템", MAX_FILE = 10 * 1024 * 1024;
const app = document.getElementById("app");
if (window.top !== window.self) { app.textContent = "다른 사이트 안에서는 사용할 수 없습니다."; return; }

let C = null, me = null, seq = 0, current = "";
let token = sessionStorage.getItem(KEY) || "";
const setToken = t => { token = t || ""; if (token) sessionStorage.setItem(KEY, token); else sessionStorage.removeItem(KEY); };
const num = v => { const t = String(v ?? "").replace(/[^\d]/g, ""); return t ? Number(t) : null; };
const fmt = n => n === null ? "" : n.toLocaleString("ko-KR");

// ── 화면 그리기
const env = new nunjucks.Environment(new nunjucks.PrecompiledLoader(), { autoescape: true });
env.addFilter("won", v => typeof v === "number" ? fmt(v) : "-");
env.addFilter("comma", v => typeof v === "number" ? fmt(v) : v || "");
env.addFilter("kdate", d => { const [y, m, day] = d.split("-"); return `${y}년 ${m}월 ${day}일`; });
const helpers = {
  items: o => Object.entries(o),
  same: (list, extra) => list.concat([].concat(extra || []).filter(v => !list.includes(v))).map(v => [v, v]),
  has: (list, v) => (list || []).includes(v),
  same_text: (a, b) => String(a ?? "") === String(b ?? "")
};
Object.entries(helpers).forEach(([k, f]) => env.addGlobal(k, f));
const can = code => me.can.includes(code);
const split = url => { const i = url.indexOf("?"); return { path: i < 0 ? url : url.slice(0, i), q: Object.fromEntries(new URLSearchParams(i < 0 ? "" : url.slice(i + 1))) }; };
const join = (path, q) => { const p = new URLSearchParams(Object.entries(q).filter(([k, v]) => v !== "" && v != null && k !== "__keywords")).toString(); return path + (p ? "?" + p : ""); };
const here = () => location.hash.startsWith("#/") ? location.hash.slice(1) : "/";
const lead = (path, base) => path === base || path.startsWith(base + "/");

function render(page, url, flash) {
  const { path, q } = split(url), module = C.MODULES.find(m => m.key === page.module) || null;
  app.innerHTML = env.render(page.t + ".html", Object.assign({}, page.d, {
    C, can, user: me, module, path, q, flash, active: i => i.exact ? path === i.path : lead(path, i.path), url_with: o => join(path, Object.assign({}, q, o)) }));
  document.title = (app.querySelector("h1")?.textContent || "") + " - " + TITLE;
  wire();
}
function renderLogin(flash) {
  me = null; C = null; seq += 1;
  app.innerHTML = env.render("login.html", { company: "해든 감정평가법인", flash });
  document.title = "로그인 - " + TITLE;
  app.querySelector("[name=username]").focus();
}
function message(kind, text) {
  const box = document.getElementById("msg");
  if (!box) return;
  box.innerHTML = "";
  const d = document.createElement("div");
  d.className = "msg " + kind; d.setAttribute("role", kind === "error" ? "alert" : "status"); d.textContent = text;
  box.append(d);
  if (box.getBoundingClientRect().top < 0) window.scrollTo(0, 0);
}
function wire() {
  app.querySelectorAll('a[href^="/"]').forEach(a => a.setAttribute("href", "#" + a.getAttribute("href")));
  app.querySelectorAll(".main-nav .on, .side .on").forEach(a => { a.setAttribute("aria-current", "page"); a.parentElement.scrollLeft = a.offsetLeft - 16; });
  const cf = document.getElementById("case-form");
  if (cf) caseForm(cf);
}

// ── 서버 요청
class Failure extends Error { constructor(msg, code) { super(msg); this.code = code; } }
let running = 0;
async function call(req, tries) {
  running += 1; document.body.classList.add("busy");
  try {
    const body = JSON.stringify(Object.assign({ token, boot: C ? undefined : 1 }, req));
    let res;
    for (let i = 1; ; i += 1) {
      // text/plain: Apps Script 는 사전 확인(OPTIONS) 요청을 받지 못한다
      try { res = await (await fetch(API, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body, credentials: "omit" })).json(); break; }
      catch (e) {
        if (i >= (tries || 2)) throw new Failure("서버에 연결하지 못했습니다. 인터넷 연결을 확인하고 다시 시도해 주세요.", "NETWORK");
        await new Promise(r => setTimeout(r, 1500));   // 저장 요청도 요청 번호가 같아 두 번 저장되지 않는다
      }
    }
    if (!res.ok) throw new Failure(res.error || "오류가 났습니다.", res.code);
    if (res.boot) C = res.boot;
    if (res.token) setToken(res.token);
    if (res.me) me = res.me;
    return res;
  } finally { running -= 1; if (!running) document.body.classList.remove("busy"); }
}
/** 공통 오류 처리. 처리했으면 true */
function handled(e) {
  if (e.code === "AUTH") { setToken(""); renderLogin(["warn", "로그인 시간이 끝났습니다. 다시 로그인해 주세요."]); return true; }
  if (e.code === "MUST_CHANGE") { go("/account/password"); return true; }
  return false;
}
const go = url => { if (here() === url) load(); else location.hash = url; };
const mark = url => { current = url; if (here() !== url) history[split(url).path === split(here()).path ? "replaceState" : "pushState"](null, "", "#" + url); };

async function load() {
  if (!token) return renderLogin();
  const url = here(), n = ++seq;
  current = url;
  try {
    const res = await call({ action: "get", url });
    if (n !== seq) return;   // 그 사이 다른 화면으로 이동했다
    render(res.page, url);
    window.scrollTo(0, 0);
  } catch (e) {
    if (n !== seq || handled(e)) return;
    if (!(e instanceof Failure)) console.error(e);
    const text = e instanceof Failure ? e.message : "화면을 표시하지 못했습니다. 새로고침해 주세요.";
    if (C && me) render({ t: "error", module: "", d: { message: text } }, url);
    else { app.innerHTML = '<div class="boot"><p></p><br><button type="button" class="btn" data-retry>다시 시도</button></div>'; app.querySelector("p").textContent = text; }
  }
}
window.addEventListener("hashchange", () => { if (here() !== current) load(); });
window.addEventListener("popstate", () => { if (here() !== current) load(); });

// ── 누르기
document.addEventListener("click", e => {
  if (e.target.closest("[data-retry]")) return load();
  if (e.target.closest("[data-logout]")) { call({ action: "logout" }).catch(() => {}); setToken(""); history.replaceState(null, "", "#/"); current = "/"; return renderLogin(["ok", "로그아웃했습니다."]); }
  const a = e.target.closest('a[href^="#/"]');
  if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
  const url = a.getAttribute("href").slice(1);
  if (url.startsWith("/work/files/")) { e.preventDefault(); return download(url); }
  if (url === here()) { e.preventDefault(); load(); }
});
function save(blob, name) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = name;
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000);
}
async function download(url) {
  try {
    const { file } = await call({ action: "get", url });
    save(new Blob([Uint8Array.from(atob(file.data), ch => ch.charCodeAt(0))], { type: "application/octet-stream" }), file.name);
  } catch (e) { if (!handled(e)) message("error", e.message); }
}

// ── 저장·조회
const readFile = f => new Promise((ok, no) => {
  const r = new FileReader();
  r.onload = () => ok({ name: f.name, data: String(r.result).split(",")[1] || "" });
  r.onerror = () => no(new Failure("파일을 읽지 못했습니다: " + f.name));
  r.readAsDataURL(f);
});
async function collect(fd) {
  const form = {}, files = {};
  for (const [k, v] of fd) {
    if (typeof v !== "string") {
      if (!v.name) continue;
      if (v.size > MAX_FILE) throw new Failure("첨부파일은 10MB 이하여야 합니다: " + v.name);
      files[k] = await readFile(v);
    } else if (k in form) form[k] = [].concat(form[k], v); else form[k] = v;
  }
  return { form, files };
}
document.addEventListener("submit", async e => {
  const f = e.target, by = e.submitter, from = here();
  e.preventDefault();
  if (by?.dataset.confirm && !confirm(by.dataset.confirm)) return;
  if (f.dataset.sent) return;
  const fd = new FormData(f);
  if (by?.name) fd.append(by.name, by.value);
  const to = by?.getAttribute("formaction") || f.getAttribute("action");
  if (f.getAttribute("method") !== "post" && !to) return go(join(split(from).path, Object.fromEntries(fd)));
  f.dataset.sent = "1";
  try {
    if (f.hasAttribute("data-login")) {
      const want = from, res = await call({ action: "login", form: Object.fromEntries(fd) });
      if (res.msg || want === "/") { mark(res.go); return render(res.page, res.go, res.msg); }
      return load();
    }
    if (to === "/accounting/export") {
      const res = await call({ action: "post", url: join(to, Object.fromEntries(fd)) });
      return await excel(res.excel);
    }
    const data = await collect(fd), text = JSON.stringify([to, data]);
    if (f._last !== text) { f._last = text; f._rid = crypto.randomUUID(); }   // 연결이 끊겨 같은 내용을 다시 누르면 같은 번호를 쓴다
    const n = ++seq, res = await call(Object.assign({ action: "post", rid: f._rid, url: to || from, from }, data));
    if (n !== seq) return;
    mark(res.go);
    render(res.page, res.go, res.msg);
    window.scrollTo(0, 0);
  } catch (err) {
    if (err.code !== "NETWORK") f._last = null;
    if (f.hasAttribute("data-login")) { message("error", err.message); f.elements.password.value = ""; f.elements.password.focus(); return; }
    if (!(err instanceof Failure)) console.error(err);
    if (!handled(err)) message("error", err instanceof Failure ? err.message : "처리하지 못했습니다. 새로고침한 뒤 다시 시도해 주세요.");
  } finally { delete f.dataset.sent; }
});

// ── 엑셀
const script = src => new Promise((ok, no) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = () => no(new Failure("엑셀 기능을 불러오지 못했습니다.")); document.head.append(s); });
async function excel(x) {
  if (!window.writeXlsxFile) await script("assets/excel.js");
  const cell = (v, o) => v === null || v === "" || v === undefined ? (o ? Object.assign({ value: "", type: String }, o) : null) : Object.assign({ value: v, type: typeof v === "number" ? Number : String }, o);
  const money = (s, i, v) => typeof v === "number" && i >= s.money[0] && i <= s.money[1] ? { format: "#,##0" } : {};
  const blob = await window.writeXlsxFile(x.sheets.map(s => ({
    sheet: s.name, stickyRowsCount: 2, columns: s.widths.map(width => ({ width })),
    data: [[cell(s.caption, { fontWeight: "bold", fontSize: 13, textColor: "#0f2648" })], s.head.map(h => cell(h, { fontWeight: "bold", textColor: "#ffffff", backgroundColor: "#0f2648", align: "center" }))]
      .concat(s.rows.map(r => r.map((v, i) => cell(v, money(s, i, v)))), [s.foot.map((v, i) => cell(v, Object.assign({ fontWeight: "bold" }, money(s, i, v))))])
  }))).toBlob();
  save(blob, x.name);
  message("ok", "엑셀 파일을 내려받았습니다.");
}

// ── 입력 도움
document.addEventListener("input", e => {
  const el = e.target;
  if (!el.matches("input.money:not([readonly])")) return;
  const tail = el.value.length - el.selectionEnd;
  el.value = fmt(num(el.value));
  const pos = Math.max(0, el.value.length - tail);
  el.setSelectionRange(pos, pos);
});
document.addEventListener("change", e => {
  if (e.target.matches("[data-all]")) e.target.closest("table").querySelectorAll("input[name=case_id]").forEach(c => { c.checked = e.target.checked; });
});
/** 접수 화면: 부가세(설정된 경우)·총 청구금액·미수금 미리보기. 저장값은 서버가 다시 계산한다. */
function caseForm(cf) {
  const el = n => cf.elements[n], val = n => num(el(n)?.value) ?? 0;
  const calc = () => {
    const auto = cf.dataset.vatMode === "auto" && el("tax_type").value !== "UNSET";
    el("vat").readOnly = auto;
    if (auto) {
      const base = val("net_fee") + val("expense") + val("special_fee") + (cf.dataset.vatHandling ? val("handling_fee") : 0);
      el("vat").value = el("tax_type").value === "TAXABLE" ? (num(el("net_fee").value) === null ? "" : fmt(Math.floor(base * Number(cf.dataset.vatRate) / 100 + 1e-6))) : "0";
    }
    const total = val("net_fee") + val("expense") + val("special_fee") + val("vat") + (cf.dataset.billed ? val("handling_fee") : 0);
    document.getElementById("total").value = fmt(total);
    document.getElementById("unpaid").value = fmt(Math.max(0, total - Number(cf.dataset.received) - val("deposit_amount") - val("balance_amount")));
  };
  cf.addEventListener("input", calc);
  calc();
}

// ── 시작
if (!/^https:\/\/script\.google\.com\/(a\/macros\/[\w.-]+|macros)\/s\/[\w-]+\/exec$/.test(API)) {
  app.innerHTML = '<p class="boot">아직 서버가 연결되지 않았습니다. 관리자가 config.js 에 해든 전용 웹 앱 주소를 넣으면 로그인 화면이 열립니다.</p>';
  return;
}
load();
})();
