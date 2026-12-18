import { PHRASES, WORDS_TR, EXAMPLE_PHRASES } from "../data.js";
import { store } from "../store.js";
import { mountShell, icon, esc, toast, speak, celebrate } from "../ui.js";

mountShell("translator");
const view = document.getElementById("view");
const st = store.get();
let speaker = st.gender || "m", listener = "m", lastCounted = "", result = null;

view.innerHTML = `
  <div class="page-head">
    <div><h1 class="page-title">Mısırca Çevirmen</h1><p>Türkçe yaz; Mısır Arapçası karşılığını, okunuşunu ve kısa bir açıklamasını gör.</p></div>
    <span class="chip chip--gold">${icon("sparkles", { size: 14, fill: false })} Demo çevirmen</span>
  </div>

  <div class="grid" style="gap:var(--space-6)">
    <div class="card tr-tools">
      <div class="seg-row">
        <div><span class="seg-label">Ben (konuşan)</span><div class="seg" role="group" aria-label="Konuşan" id="seg-speaker">
          <button data-g="m" aria-pressed="${speaker === "m"}">Erkeğim</button><button data-g="f" aria-pressed="${speaker === "f"}">Kadınım</button></div></div>
        <div><span class="seg-label">Karşımdaki (dinleyen)</span><div class="seg" role="group" aria-label="Dinleyen" id="seg-listener">
          <button data-g="m" aria-pressed="true">Erkeğe</button><button data-g="f" aria-pressed="false">Kadına</button></div></div>
      </div>
      <p class="muted" style="font-size:13px;max-width:320px">Mısırcada birçok ifade konuşana ya da dinleyene göre değişir. Seçimini yap, çeviri anında güncellenir.</p>
    </div>

    <div class="tr-grid">
      <section class="card tr-panel">
        <div class="tr-panel__head"><span class="lang"><i class="flag">TR</i>Türkçe</span><button class="btn btn--ghost btn--sm" id="clear">${icon("x", { size: 16 })}Temizle</button></div>
        <textarea class="tr-input" id="input" maxlength="120" placeholder="Bir şey yaz... örn. Nasılsın?" aria-label="Türkçe metin"></textarea>
        <div class="tr-panel__head"><span class="tr-count" id="count">0/120</span><button class="btn btn--sm" id="go">Çevir ${icon("arrowRight", { size: 16 })}</button></div>
      </section>
      <div class="tr-swap" aria-hidden="true">${icon("arrowRight", { size: 24, fill: false })}</div>
      <section class="card tr-panel" aria-live="polite">
        <div class="tr-panel__head"><span class="lang"><i class="flag flag--eg">EG</i>Mısır Arapçası</span>
          <div style="display:flex;gap:8px"><button class="mini-audio" id="say" aria-label="Dinle" disabled>${icon("volume", { size: 18, fill: false })}</button><button class="mini-audio" id="copy" aria-label="Kopyala" disabled>${icon("copy", { size: 18, fill: false })}</button></div></div>
        <div class="tr-out" id="out"></div>
        <div></div>
      </section>
    </div>

    <section>
      <p class="overline" style="margin-bottom:12px">Hazır örnekler — dokun ve dene</p>
      <div class="examples">${EXAMPLE_PHRASES.map(p => `<button class="example-chip">${esc(p)}</button>`).join("")}</div>
    </section>

    <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(280px,1fr))">
      <section class="card"><div class="card-head"><h3>Son çevirilerin</h3></div><div class="history" id="history"></div></section>
      <section class="card demo-note">${icon("info", { size: 20, fill: false })}<div><b style="color:var(--ink)">Bu bir demo çevirmen.</b><br>İnternete bağlanmaz ve yapay zekâ kullanmaz. Habibi'nin içindeki ${PHRASES.length} hazır ifade ve ${Object.keys(WORDS_TR).length} kelimelik yerel sözlükle çalışır. Sözlükte olmayan cümleler için bildiği kelimeleri tek tek gösterir.</div></section>
    </div>
  </div>`;

const $ = id => document.getElementById(id);
const input = $("input"), out = $("out");

const FOLD = { ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u", â: "a", î: "i", û: "u" };
const norm = t => t.toLocaleLowerCase("tr").replace(/[’'`´]/g, "").replace(/[?!.,;:"()]/g, " ").replace(/[çğıöşüâîû]/g, c => FOLD[c]).replace(/\s+/g, " ").trim();
const keyIndex = PHRASES.flatMap(p => p.keys.map(k => ({ k: norm(k), p })));
const WORDS = Object.fromEntries(Object.entries(WORDS_TR).map(([k, v]) => [norm(k), { ...v, label: k }]));

function translate(text) {
  const q = norm(text);
  if (!q) return null;
  // "Benim adım Elif" / "Adım Elif"
  const name = q.match(/^(?:benim )?adim ([a-z]+)$/i);
  if (name) {
    const n = text.trim().split(/\s+/).pop().replace(/[?!.,]/g, "");
    return { kind: "phrase", ar: `اسمي ${n}`, tl: `esmi ${n}`, exp: "'Esmi' = benim adım. İsimler Arapçada okunduğu gibi yazılır; isim cinsiyete göre değişmez.", gender: null };
  }
  const exact = keyIndex.find(x => x.k === q);
  if (exact) return pickForm(exact.p);
  if (WORDS[q]) return { kind: "words", single: true, parts: [{ tr: WORDS[q].label, ...WORDS[q] }] };
  const partial = keyIndex.filter(x => (q.includes(x.k) && x.k.length >= 3) || (x.k.startsWith(q) && q.length >= 4)).sort((a, b) => b.k.length - a.k.length)[0];
  if (partial) return { ...pickForm(partial.p), near: partial.p.keys[0] };
  const tokens = q.split(" ");
  const parts = [];
  for (let i = 0; i < tokens.length; i++) {
    const two = tokens[i] + " " + (tokens[i + 1] || "");
    if (WORDS[two]) { parts.push({ tr: WORDS[two].label, ...WORDS[two] }); i++; continue; }
    if (WORDS[tokens[i]]) parts.push({ tr: WORDS[tokens[i]].label, ...WORDS[tokens[i]] });
  }
  if (parts.length) return { kind: "words", parts };
  return { kind: "none" };
}

function pickForm(p) {
  if (!p.gender) return { kind: "phrase", ar: p.ar, tl: p.tl, exp: p.exp, gender: null };
  const g = p.gender === "speaker" ? speaker : listener;
  return { kind: "phrase", ...p[g], exp: p.exp, gender: p.gender, g };
}

function show() {
  result = translate(input.value);
  $("count").textContent = `${input.value.length}/120`;
  $("say").disabled = $("copy").disabled = !(result && result.kind !== "none");
  if (!result) {
    out.innerHTML = `<div class="tr-empty"><img src="assets/img/mismis-mascot.svg" alt=""><p>Çeviri burada görünecek.<br>Soldan yaz ya da aşağıdan bir örnek seç.</p></div>`;
    return;
  }
  if (result.kind === "none") {
    const sug = EXAMPLE_PHRASES.slice(0, 4);
    out.innerHTML = `<div class="tr-empty"><p><b style="color:var(--ink)">Bunu henüz bilmiyorum, ma'lesh!</b><br>Demo sözlükte bu ifade yok. Şunlardan birini dene:</p><div class="examples" style="justify-content:center">${sug.map(p => `<button class="example-chip">${esc(p)}</button>`).join("")}</div></div>`;
    out.querySelectorAll(".example-chip").forEach(b => b.addEventListener("click", () => setText(b.textContent)));
    return;
  }
  if (result.kind === "words") {
    out.innerHTML = `
      <div class="tr-out__exp">${icon("info", { size: 18, fill: false })}<span>${result.single ? "Tek kelime: cümle içinde kullanmak için derslere göz at." : "Bu cümlenin tamamı demo sözlükte yok. Tanıdığım kelimeler:"}</span></div>
      <div class="breakdown">${result.parts.map(p => `<span><span class="ar" lang="ar">${p.ar}</span><i class="tl">${esc(p.tl)}</i><b>${esc(p.tr)}</b></span>`).join("")}</div>`;
    result.ar = result.parts.map(p => p.ar).join(" ");
    result.tl = result.parts.map(p => p.tl).join(" ");
    return;
  }
  const gtag = result.gender ? `<span class="chip chip--${result.g === "f" ? "fem" : "masc"}">${result.g === "f" ? "Dişil" : "Eril"} · ${result.gender === "speaker" ? (result.g === "f" ? "kadın konuşuyor" : "erkek konuşuyor") : (result.g === "f" ? "kadına" : "erkeğe")}</span>` : `<span class="chip">Herkese aynı</span>`;
  out.innerHTML = `
    <p class="tr-out__ar ar" lang="ar">${esc(result.ar)}</p>
    <p class="tr-out__tl">${esc(result.tl)}</p>
    <div style="display:flex;gap:8px;flex-wrap:wrap">${gtag}${result.near ? `<span class="chip">“${esc(result.near)}” olarak anladım</span>` : ""}</div>
    <div class="tr-out__exp">${icon("info", { size: 18, fill: false })}<span>${esc(result.exp)}</span></div>`;
}

function commit() {
  if (!result || result.kind === "none" || !result.ar) return;
  const key = norm(input.value);
  if (key === lastCounted) return;
  lastCounted = key;
  const hist = [{ tr: input.value.trim(), ar: result.ar }, ...(store.get().trHistory || []).filter(h => norm(h.tr) !== key)].slice(0, 5);
  store.set({ trHistory: hist });
  renderHistory();
  const got = store.countTranslation();
  if (got.length) celebrate(got);
}

function renderHistory() {
  const h = store.get().trHistory || [];
  $("history").innerHTML = h.length ? h.map(x => `<button data-t="${esc(x.tr)}"><span>${esc(x.tr)}</span><span class="ar" lang="ar">${esc(x.ar)}</span></button>`).join("") : `<p class="muted" style="font-size:14px">Henüz çeviri yok. İlk çevirini yap!</p>`;
  $("history").querySelectorAll("button").forEach(b => b.addEventListener("click", () => setText(b.dataset.t)));
}

function setText(t) { input.value = t; show(); commit(); input.focus(); }

let deb, commitDeb;
input.addEventListener("input", () => { clearTimeout(deb); clearTimeout(commitDeb); deb = setTimeout(show, 150); commitDeb = setTimeout(commit, 1200); });
input.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); show(); commit(); } });
$("go").addEventListener("click", () => { show(); commit(); });
$("clear").addEventListener("click", () => { input.value = ""; show(); input.focus(); });
$("say").addEventListener("click", () => result?.ar && speak(result.ar));
$("copy").addEventListener("click", async () => {
  if (!result?.ar) return;
  const text = `${result.ar}\n${result.tl}`;
  try { await navigator.clipboard.writeText(text); }
  catch { const t = document.createElement("textarea"); t.value = text; document.body.append(t); t.select(); document.execCommand("copy"); t.remove(); }
  toast(`${icon("check", { size: 16, fill: false })} Kopyalandı!`);
});
view.querySelectorAll(".examples .example-chip").forEach(b => b.addEventListener("click", () => setText(b.textContent)));
function segment(id, set) {
  $(id).querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
    $(id).querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
    set(b.dataset.g); show();
  }));
}
segment("seg-speaker", g => { speaker = g; store.set({ gender: g }); });
segment("seg-listener", g => { listener = g; });

const q = new URLSearchParams(location.search).get("q");
if (q) setText(q); else show();
renderHistory();
