import Fuse from "../vendor/fuse.min.js";
import { PHRASES, WORDS_TR, EXAMPLE_PHRASES, ALL_WORDS } from "../data.js";
import { MORE_PHRASES, MORE_WORDS, CATEGORIES, BASE_CATS } from "../phrasebook.js";
import { store } from "../store.js";
import { mountShell, icon, esc, toast, speak, celebrate } from "../ui.js";

mountShell("translator");
const view = document.getElementById("view");
const st = store.get();
let speaker = st.gender || "m", listener = "m", dir = "tr", lastCounted = "", result = null, cat = CATEGORIES[0].id;

// ---------- Data ----------
const ALL_PHRASES = [...PHRASES.map(p => ({ ...p, cat: BASE_CATS[p.keys[0]] || "Temel" })), ...MORE_PHRASES];
const RAW_WORDS = { ...WORDS_TR };
for (const [k, [ar, tl]] of Object.entries(MORE_WORDS)) if (!RAW_WORDS[k]) RAW_WORDS[k] = { ar, tl };

const FOLD = { ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u", â: "a", î: "i", û: "u" };
const norm = t => t.toLocaleLowerCase("tr").replace(/[’'`´]/g, "").replace(/[?!.,;:"()]/g, " ").replace(/[çğıöşüâîû]/g, c => FOLD[c]).replace(/\s+/g, " ").trim();
const normAr = t => t.replace(/[\u064B-\u0652\u0640]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/[؟?!.,،:()"—-]/g, " ").replace(/\s+/g, " ").trim();
const normTl = t => t.toLowerCase().replace(/['’`?!.,—-]/g, "").replace(/\s+/g, " ").trim();
const cap = s => s.charAt(0).toLocaleUpperCase("tr") + s.slice(1);
const isArabic = t => /[\u0600-\u06FF]/.test(t);

const keyIndex = ALL_PHRASES.flatMap(p => p.keys.map(k => ({ k: norm(k), p })));
const WORDS = Object.fromEntries(Object.entries(RAW_WORDS).map(([k, v]) => [norm(k), { ...v, label: k }]));

// Fuzzy search (Fuse.js) — catches typos like "tesekur ederm" or "nasilsn".
const phraseFuse = new Fuse(keyIndex, { keys: ["k"], threshold: 0.4, includeScore: true, ignoreLocation: true });
const wordFuse = new Fuse(Object.keys(WORDS).map(k => ({ k })), { keys: ["k"], threshold: 0.25, includeScore: true });

// Reverse index: Egyptian (Arabic script or Latin) → Turkish.
const revItems = [];
const addRev = (ar, tl, tr, exp, extra = "") => ar && revItems.push({ a: normAr(ar), t: normTl(tl || ""), ar, tl, tr, exp, extra, voice: extra === "kadın söyler" ? "f" : extra === "erkek söyler" ? "m" : null });
for (const p of ALL_PHRASES) {
  const tr = cap(p.keys[0]);
  if (p.ar) addRev(p.ar, p.tl, tr, p.exp);
  else for (const g of ["m", "f"]) addRev(p[g].ar, p[g].tl, tr, p.exp, p.gender === "speaker" ? (g === "f" ? "kadın söyler" : "erkek söyler") : (g === "f" ? "kadına söylenir" : "erkeğe söylenir"));
}
for (const w of ALL_WORDS) {
  if (w.ar) addRev(w.ar, w.tl, w.tr, w.note || "");
  else for (const g of ["m", "f"]) addRev(w[g].ar, w[g].tl, w.tr, w.note || "", w.gender === "speaker" ? (g === "f" ? "kadın söyler" : "erkek söyler") : (g === "f" ? "kadına söylenir" : "erkeğe söylenir"));
}
for (const [k, v] of Object.entries(RAW_WORDS)) addRev(v.ar, v.tl, cap(k), "");
const revFuse = new Fuse(revItems, { keys: ["a", "t"], threshold: 0.35, includeScore: true, ignoreLocation: true });

// ---------- Sentence patterns: "X istiyorum", "X nerede?", ... ----------
const SUFFIX = /(nin|nın|nun|nün|yi|yı|yu|yü|ya|ye|da|de|ta|te|dan|den|tan|ten|i|ı|u|ü|a|e)$/;
function noun(str) {
  let tokens = norm(str).split(" ").filter(t => t && t !== "bir");
  if (tokens.length > 1 && ["bu", "o"].includes(tokens[0])) tokens = tokens.slice(1);
  if (!tokens.length || tokens.length > 4) return null;
  const parts = [];
  for (let i = 0; i < tokens.length; i++) {
    const two = tokens[i] + " " + (tokens[i + 1] || "");
    if (WORDS[two]) { parts.push(WORDS[two]); i++; continue; }
    const t = tokens[i];
    if (t === "ve") { parts.push({ ar: "و", tl: "w", label: "ve" }); continue; }
    const hit = WORDS[t] || WORDS[t.replace(SUFFIX, "")] || WORDS[t.replace(/y?[ae]$/, "")];
    if (hit) { parts.push(hit); continue; }
    const fz = t.length >= 4 && wordFuse.search(t)[0];
    if (fz && fz.score < 0.2) { parts.push(WORDS[fz.item.k]); continue; }
    return null;
  }
  return { ar: parts.map(p => p.ar.split(" / ")[0]).join(" "), tl: parts.map(p => p.tl.split(" / ")[0]).join(" "), tr: parts.map(p => p.label).join(" ") };
}

const PATTERNS = [
  { re: /^(.+?) (?:gitmek istiyorum|gitmem lazim)$/, gender: "speaker",
    make: (n, g) => ({ ar: `${g === "f" ? "عايزة" : "عايز"} أروح ${n.ar}`, tl: `${g === "f" ? "'ayza" : "'ayez"} arouh ${n.tl}` }),
    exp: "'Ayez/'ayza arouh ... = ...'e gitmek istiyorum. 'Arouh' = gideyim." },
  { re: /^(.+?) (?:istiyorum|isterim|lazim|ihtiyacim var)$/, gender: "speaker",
    make: (n, g) => ({ ar: `${g === "f" ? "عايزة" : "عايز"} ${n.ar}`, tl: `${g === "f" ? "'ayza" : "'ayez"} ${n.tl}` }),
    exp: "Kalıp: 'ayez (erkek) / 'ayza (kadın) + istediğin şey. Mısır'da en çok kullanacağın kalıp!" },
  { re: /^(.+?) (?:nerede|nerde|ne tarafta)$/,
    make: n => ({ ar: `فين ${n.ar}؟`, tl: `fein ${n.tl}?` }), exp: "Kalıp: fein + yer. Mısırcada soru kelimesi başa da sona da gelebilir: '${n} fein?'" },
  { re: /^(.+?) var mi$/,
    make: n => ({ ar: `فيه ${n.ar}؟`, tl: `fih ${n.tl}?` }), exp: "Kalıp: fih + şey = ... var mı? Cevap: 'aywa, fih' ya da 'la', mafish'." },
  { re: /^(.+?) yok$/,
    make: n => ({ ar: `مفيش ${n.ar}`, tl: `mafish ${n.tl}` }), exp: "Kalıp: mafish + şey = ... yok." },
  { re: /^(.+?) (?:kac para|kaca|ne kadar|fiyati ne)$/,
    make: n => ({ ar: `${n.ar} بكام؟`, tl: `${n.tl} bekam?` }), exp: "Kalıp: şey + bekam? = ... kaç para? Pazarlığın ilk sorusu." },
  { re: /^(.+?) sevmiyorum$/,
    make: n => ({ ar: `مبحبش ${n.ar}`, tl: `mabahebbesh ${n.tl}` }), exp: "Olumsuzluk ma-...-sh kalıbıyla: bahebb (severim) → mabahebbesh (sevmem)." },
  { re: /^(.+?) (?:seviyorum|severim)$/,
    make: n => ({ ar: `بحب ${n.ar}`, tl: `bahebb ${n.tl}` }), exp: "Kalıp: bahebb + şey = ... severim." },
  { re: /^(.+?) (?:lutfen|alabilir miyim|verir misin)$/, gender: "listener",
    make: (n, g) => ({ ar: `${n.ar} لو سمحت${g === "f" ? "ي" : ""}`, tl: `${n.tl} law samaht${g === "f" ? "i" : ""}` }),
    exp: "Kalıp: şey + law samaht (erkeğe) / law samahti (kadına)." },
  { re: /^(.+?) (?:cok guzel|harika)$/,
    make: n => ({ ar: `${n.ar} حلو أوي`, tl: `${n.tl} helw awi` }), exp: "'Helw awi' = çok güzel. Dişil kelimelerde 'helwa awi' daha doğru olur." }
];

function byPattern(q) {
  for (const p of PATTERNS) {
    const m = q.match(p.re);
    if (!m) continue;
    const n = noun(m[1]);
    if (!n) continue;
    const g = p.gender === "speaker" ? speaker : p.gender === "listener" ? listener : null;
    return { kind: "phrase", ...p.make(n, g), exp: p.exp.replace("${n}", n.tl), gender: p.gender || null, g, pattern: true };
  }
  return null;
}

// ---------- Translation ----------
function suggestions(q, n = 3) {
  const seen = new Set(), out = [];
  for (const r of phraseFuse.search(q)) {
    if (seen.has(r.item.p)) continue;
    seen.add(r.item.p); out.push(cap(r.item.p.keys[0]));
    if (out.length === n) break;
  }
  return out;
}

function translateTr(text) {
  const q = norm(text);
  if (!q) return null;
  const name = q.match(/^(?:benim )?(?:adim|ismim) ([a-z]+)$/i);
  if (name) {
    const n = text.trim().split(/\s+/).pop().replace(/[?!.,]/g, "");
    return { kind: "phrase", ar: `اسمي ${n}`, tl: `esmi ${n}`, exp: "'Esmi' = benim adım. İsimler Arapçada okunduğu gibi yazılır; isim cinsiyete göre değişmez.", gender: null };
  }
  const exact = keyIndex.find(x => x.k === q);
  if (exact) return pickForm(exact.p);
  if (WORDS[q]) return { kind: "words", single: true, parts: [{ tr: WORDS[q].label, ...WORDS[q] }] };
  const pat = byPattern(q);
  if (pat) return pat;
  const fz = phraseFuse.search(q)[0];
  if (fz && fz.score < 0.36 && Math.abs(fz.item.k.length - q.length) <= 2 + q.length * 0.2) return { ...pickForm(fz.item.p), near: fz.item.p.keys[0], also: suggestions(q).filter(s => norm(s) !== norm(fz.item.p.keys[0])) };
  const partial = keyIndex.filter(x => (q.includes(x.k) && x.k.length >= 4) || (x.k.startsWith(q) && q.length >= 4)).sort((a, b) => b.k.length - a.k.length)[0];
  if (partial) return { ...pickForm(partial.p), near: partial.p.keys[0] };
  const tokens = q.split(" ");
  const parts = [];
  for (let i = 0; i < tokens.length; i++) {
    const two = tokens[i] + " " + (tokens[i + 1] || "");
    if (WORDS[two]) { parts.push({ tr: WORDS[two].label, ...WORDS[two] }); i++; continue; }
    const t = tokens[i];
    const hit = WORDS[t] || (t.length > 3 && WORDS[t.replace(SUFFIX, "")]);
    if (hit) { parts.push({ tr: hit.label, ...hit }); continue; }
    const w = t.length >= 4 && wordFuse.search(t)[0];
    if (w && w.score < 0.2) parts.push({ tr: WORDS[w.item.k].label, ...WORDS[w.item.k] });
  }
  if (parts.length) return { kind: "words", single: parts.length === 1 && tokens.length === 1, parts, also: suggestions(q) };
  return { kind: "none", also: suggestions(q) };
}

function translateAr(text) {
  const raw = text.trim();
  if (!raw) return null;
  const a = normAr(raw), t = normTl(raw);
  const exact = revItems.find(r => (isArabic(raw) ? r.a === a : r.t === t));
  const hit = exact ? { item: exact, score: 0 } : revFuse.search(isArabic(raw) ? a : t)[0];
  if (!hit || hit.score > 0.35) return { kind: "none", also: [] };
  const r = hit.item;
  return { kind: "reverse", tr: r.tr, ar: r.ar, tl: r.tl, exp: r.exp, extra: r.extra, voice: r.voice, near: !exact && hit.score > 0.05 };
}

function pickForm(p) {
  if (!p.gender) return { kind: "phrase", ar: p.ar, tl: p.tl, exp: p.exp, gender: null };
  const g = p.gender === "speaker" ? speaker : listener;
  return { kind: "phrase", ...p[g], exp: p.exp, gender: p.gender, g };
}

// ---------- View ----------
view.innerHTML = `
  <div class="page-head">
    <div><h1 class="page-title">Mısırca Çevirmen</h1><p>Türkçe yaz; Mısır Arapçası karşılığını, okunuşunu ve kısa bir açıklamasını gör. Ya da tersine: Mısırca yaz, Türkçesini öğren.</p></div>
    <span class="chip chip--gold">${icon("sparkles", { size: 14, fill: false })} ${ALL_PHRASES.length} ifade · ${Object.keys(WORDS).length} kelime</span>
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
        <div class="tr-panel__head"><span class="lang" id="lang-in"></span><button class="btn btn--ghost btn--sm" id="clear">${icon("x", { size: 16 })}Temizle</button></div>
        <textarea class="tr-input" id="input" maxlength="120" dir="auto" aria-label="Çevrilecek metin"></textarea>
        <div class="tr-panel__head"><span class="tr-count" id="count">0/120</span><button class="btn btn--sm" id="go">Çevir ${icon("arrowRight", { size: 16 })}</button></div>
      </section>
      <button class="tr-swap" id="swap" aria-label="Çeviri yönünü değiştir" title="Yönü değiştir">${icon("swap", { size: 22, fill: false })}</button>
      <section class="card tr-panel" aria-live="polite">
        <div class="tr-panel__head"><span class="lang" id="lang-out"></span>
          <div style="display:flex;gap:8px"><button class="mini-audio" id="say" aria-label="Dinle" disabled>${icon("volume", { size: 18, fill: false })}</button><button class="mini-audio" id="copy" aria-label="Kopyala" disabled>${icon("copy", { size: 18, fill: false })}</button></div></div>
        <div class="tr-out" id="out"></div>
        <div></div>
      </section>
    </div>

    <section>
      <p class="overline" style="margin-bottom:12px">Hazır örnekler — dokun ve dene</p>
      <div class="examples" id="examples"></div>
    </section>

    <section class="card">
      <div class="card-head"><h3>Cep rehberi</h3><span class="muted" style="font-size:13px">Kategoriye göre ${ALL_PHRASES.length} hazır ifade</span></div>
      <div class="pb-tabs" role="tablist">${CATEGORIES.map(c => `<button class="example-chip" role="tab" data-cat="${c.id}" aria-selected="${c.id === cat}">${icon(c.icon, { size: 14, fill: false })} ${c.id} <small>${ALL_PHRASES.filter(p => p.cat === c.id).length}</small></button>`).join("")}</div>
      <div class="pb-grid" id="pb"></div>
    </section>

    <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(280px,1fr))">
      <section class="card"><div class="card-head"><h3>Son çevirilerin</h3></div><div class="history" id="history"></div></section>
      <section class="card demo-note">${icon("info", { size: 20, fill: false })}<div><b style="color:var(--ink)">Nasıl çalışır?</b><br>İnternete bağlanmaz, yapay zekâ kullanmaz ve asla resmi Arapça (Fusha) vermez. ${ALL_PHRASES.length} hazır Mısırca ifade, ${Object.keys(WORDS).length} kelime ve "… istiyorum / … nerede? / … var mı? / … kaç para?" gibi cümle kalıplarıyla çalışır. Yazım hatalarını <b>Fuse.js</b> bulanık arama kütüphanesiyle yakalar.</div></section>
    </div>
  </div>`;

const $ = id => document.getElementById(id);
const input = $("input"), out = $("out");
const LANG_TR = `<i class="flag">TR</i>Türkçe`, LANG_EG = `<i class="flag flag--eg">EG</i>Mısır Arapçası`;
const EX_AR = ["إزيك؟", "yalla", "ma'lesh", "عايز قهوة", "bekam?", "habibi", "mabrouk", "شكراً"];

function setDir(d) {
  dir = d;
  $("lang-in").innerHTML = d === "tr" ? LANG_TR : LANG_EG;
  $("lang-out").innerHTML = d === "tr" ? LANG_EG : LANG_TR;
  input.placeholder = d === "tr" ? "Bir şey yaz... örn. Nasılsın? ya da Su istiyorum" : "Mısırca yaz: إزيك؟ ya da Latin harfleriyle: izzayyak";
  $("swap").classList.toggle("is-rev", d === "ar");
  $("examples").innerHTML = (d === "tr" ? EXAMPLE_PHRASES.concat(["Metro nerede?", "Su istiyorum", "Taksi var mı?", "Bu çanta kaç para?"].filter(x => !EXAMPLE_PHRASES.includes(x))) : EX_AR)
    .map(p => `<button class="example-chip" ${d === "ar" ? 'dir="auto"' : ""}>${esc(p)}</button>`).join("");
  $("examples").querySelectorAll(".example-chip").forEach(b => b.addEventListener("click", () => setText(b.textContent)));
}

const chips = list => list?.length ? `<div class="tr-also"><span>Bunu mu demek istedin?</span>${list.map(s => `<button class="example-chip" data-sug="${esc(s)}">${esc(s)}</button>`).join("")}</div>` : "";

function show() {
  result = dir === "tr" ? translateTr(input.value) : translateAr(input.value);
  $("count").textContent = `${input.value.length}/120`;
  $("say").disabled = $("copy").disabled = !(result && result.kind !== "none");
  const vw = result?.voice || speaker;
  $("say").title = $("say").ariaLabel = vw === "f" ? "Kadın sesiyle dinle" : "Erkek sesiyle dinle";
  if (!result) {
    out.innerHTML = `<div class="tr-empty"><img src="assets/img/mismis-mascot.svg" alt=""><p>Çeviri burada görünecek.<br>Soldan yaz ya da aşağıdan bir örnek seç.</p></div>`;
  } else if (result.kind === "none") {
    const sug = result.also?.length ? result.also : (dir === "tr" ? EXAMPLE_PHRASES.slice(0, 4) : EX_AR.slice(0, 4));
    out.innerHTML = `<div class="tr-empty"><p><b style="color:var(--ink)">Bunu henüz bilmiyorum, ma'lesh!</b><br>${dir === "tr" ? "Daha kısa yazmayı ya da bir kalıp denemeyi unutma: “… istiyorum”, “… nerede?”" : "Demo sözlükte bu ifade yok."}</p>${chips(sug)}</div>`;
  } else if (result.kind === "reverse") {
    out.innerHTML = `
      <p class="tr-out__tr">${esc(result.tr)}</p>
      <p class="tr-out__src"><span class="ar" lang="ar">${esc(result.ar)}</span> · <i>${esc(result.tl)}</i></p>
      <div style="display:flex;gap:8px;flex-wrap:wrap">${result.extra ? `<span class="chip">${esc(result.extra)}</span>` : `<span class="chip">Herkese aynı</span>`}${result.near ? `<span class="chip">En yakın eşleşme</span>` : ""}</div>
      ${result.exp ? `<div class="tr-out__exp">${icon("info", { size: 18, fill: false })}<span>${esc(result.exp)}</span></div>` : ""}`;
  } else if (result.kind === "words") {
    out.innerHTML = `
      <div class="tr-out__exp">${icon("info", { size: 18, fill: false })}<span>${result.single ? "Tek kelime: cümle içinde kullanmak için bir kalıp dene, örn. “… istiyorum”." : "Bu cümlenin tamamı demo sözlükte yok. Tanıdığım kelimeler:"}</span></div>
      <div class="breakdown">${result.parts.map(p => `<span><span class="ar" lang="ar">${p.ar}</span><i class="tl">${esc(p.tl)}</i><b>${esc(p.tr)}</b></span>`).join("")}</div>
      ${result.single ? "" : chips(result.also)}`;
    result.ar = result.parts.map(p => p.ar).join(" ");
    result.tl = result.parts.map(p => p.tl).join(" ");
  } else {
    const gtag = result.gender ? `<span class="chip chip--${result.g === "f" ? "fem" : "masc"}">${result.g === "f" ? "Dişil" : "Eril"} · ${result.gender === "speaker" ? (result.g === "f" ? "kadın konuşuyor" : "erkek konuşuyor") : (result.g === "f" ? "kadına" : "erkeğe")}</span>` : `<span class="chip">Herkese aynı</span>`;
    out.innerHTML = `
      <p class="tr-out__ar ar" lang="ar">${esc(result.ar)}</p>
      <p class="tr-out__tl">${esc(result.tl)}</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap">${gtag}${result.pattern ? `<span class="chip chip--gold">${icon("sparkles", { size: 12, fill: false })} Kalıpla kuruldu</span>` : ""}${result.near ? `<span class="chip">“${esc(result.near)}” olarak anladım</span>` : ""}</div>
      <div class="tr-out__exp">${icon("info", { size: 18, fill: false })}<span>${esc(result.exp)}</span></div>
      ${chips(result.also)}`;
  }
  out.querySelectorAll("[data-sug]").forEach(b => b.addEventListener("click", () => { if (dir !== "tr") setDir("tr"); setText(b.dataset.sug); }));
}

function commit() {
  if (!result || result.kind === "none" || !result.ar) return;
  const key = dir + norm(input.value);
  if (key === lastCounted) return;
  lastCounted = key;
  const entry = dir === "tr" ? { tr: input.value.trim(), ar: result.ar, dir } : { tr: result.tr, ar: input.value.trim(), dir };
  const hist = [entry, ...(store.get().trHistory || []).filter(h => !(h.tr === entry.tr && h.ar === entry.ar))].slice(0, 6);
  store.set({ trHistory: hist });
  renderHistory();
  const got = store.countTranslation();
  if (got.length) celebrate(got);
}

function renderHistory() {
  const h = store.get().trHistory || [];
  $("history").innerHTML = h.length ? h.map((x, i) => `<button data-i="${i}"><span>${esc(x.tr)}</span><span class="ar" lang="ar">${esc(x.ar)}</span></button>`).join("") : `<p class="muted" style="font-size:14px">Henüz çeviri yok. İlk çevirini yap!</p>`;
  $("history").querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
    const x = h[b.dataset.i];
    setDir(x.dir === "ar" ? "ar" : "tr");
    setText(x.dir === "ar" ? x.ar : x.tr);
  }));
}

function renderPhrasebook() {
  const list = ALL_PHRASES.filter(p => p.cat === cat);
  $("pb").innerHTML = list.map((p, i) => {
    const f = p.ar ? p : p[p.gender === "speaker" ? speaker : listener];
    return `<button class="pb-item" data-i="${i}"><b>${esc(cap(p.keys[0]))}</b><span class="ar" lang="ar">${esc(f.ar)}</span><i>${esc(f.tl)}</i></button>`;
  }).join("");
  $("pb").querySelectorAll(".pb-item").forEach(b => b.addEventListener("click", () => {
    if (dir !== "tr") setDir("tr");
    setText(cap(list[b.dataset.i].keys[0]));
    $("input").scrollIntoView({ behavior: "smooth", block: "center" });
  }));
}

function setText(t) { input.value = t; show(); commit(); input.focus({ preventScroll: true }); }

let deb, commitDeb;
input.addEventListener("input", () => { clearTimeout(deb); clearTimeout(commitDeb); deb = setTimeout(show, 150); commitDeb = setTimeout(commit, 1200); });
input.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); show(); commit(); } });
$("go").addEventListener("click", () => { show(); commit(); });
$("clear").addEventListener("click", () => { input.value = ""; show(); input.focus(); });
$("swap").addEventListener("click", () => {
  const carry = result && result.kind !== "none" ? (dir === "tr" ? result.ar : result.tr) : "";
  setDir(dir === "tr" ? "ar" : "tr");
  input.value = carry || "";
  show();
});
// The user is the one talking, so the voice follows "Ben (konuşan)" — except a reverse match
// that is clearly a man's or a woman's form (e.g. "ana 'ayza" is always a woman).
$("say").addEventListener("click", () => result?.ar && speak(result.ar, { voice: result.voice || speaker }));
$("copy").addEventListener("click", async () => {
  if (!result?.ar) return;
  const text = result.kind === "reverse" ? `${result.tr}\n${result.ar} (${result.tl})` : `${result.ar}\n${result.tl}`;
  try { await navigator.clipboard.writeText(text); }
  catch { const t = document.createElement("textarea"); t.value = text; document.body.append(t); t.select(); document.execCommand("copy"); t.remove(); }
  toast(`${icon("check", { size: 16, fill: false })} Kopyalandı!`);
});
view.querySelectorAll(".pb-tabs [data-cat]").forEach(b => b.addEventListener("click", () => {
  cat = b.dataset.cat;
  view.querySelectorAll(".pb-tabs [data-cat]").forEach(x => x.setAttribute("aria-selected", x === b));
  renderPhrasebook();
}));
function segment(id, set) {
  $(id).querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
    $(id).querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
    set(b.dataset.g); show(); renderPhrasebook();
  }));
}
segment("seg-speaker", g => { speaker = g; store.set({ gender: g }); });
segment("seg-listener", g => { listener = g; });

const params = new URLSearchParams(location.search), q = params.get("q");
setDir(q && isArabic(q) ? "ar" : "tr");
if (q) setText(q); else show();
renderHistory();
renderPhrasebook();
