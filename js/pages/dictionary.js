import { LESSONS, ALL_WORDS } from "../data.js";
import { store } from "../store.js";
import { mountShell, icon, esc, speak } from "../ui.js";

mountShell("dictionary");
const view = document.getElementById("view");
let q = "", lesson = "all", filter = "all";

view.innerHTML = `
  <div class="page-head">
    <div><h1 class="page-title">Sözlük</h1><p>${ALL_WORDS.length} Mısırca kelime ve ifade. Arapça, okunuş ya da Türkçe ile ara.</p></div>
  </div>
  <div class="toolbar">
    <label class="search">${icon("search", { size: 20, fill: false })}<span class="sr-only">Ara</span><input id="q" type="search" placeholder="örn. merhaba, yalla, شكراً" autocomplete="off"></label>
    <select class="select" id="lesson" aria-label="Derse göre filtrele"><option value="all">Tüm dersler</option>${LESSONS.map(l => `<option value="${l.id}">${l.order}. ${esc(l.name)}</option>`).join("")}</select>
  </div>
  <div class="filters" role="group" aria-label="Filtre">
    ${[["all", "Hepsi"], ["gendered", "Eril / Dişil"], ["learned", "Öğrendiklerim"], ["fav", "Favoriler"]].map(([v, t]) => `<button class="filter" data-f="${v}" aria-pressed="${v === "all"}">${t}</button>`).join("")}
  </div>
  <p class="alpha-note" id="count"></p>
  <div class="dict-grid" id="grid" style="margin-top:16px"></div>`;

const $ = id => document.getElementById(id);
const norm = t => (t || "").toLocaleLowerCase("tr").replace(/['’`]/g, "").replace(/[\u064B-\u0652]/g, "");

function list() {
  const s = store.get();
  const nq = norm(q.trim());
  return ALL_WORDS.filter(w => {
    if (lesson !== "all" && w.lesson !== lesson) return false;
    if (filter === "gendered" && !w.m) return false;
    if (filter === "learned" && !s.learned.includes(w.id)) return false;
    if (filter === "fav" && !s.favorites.includes(w.id)) return false;
    if (!nq) return true;
    const hay = [w.tr, w.ar, w.tl, w.m?.ar, w.m?.tl, w.f?.ar, w.f?.tl, w.ex.tr, w.ex.tl, w.ex.ar, w.lessonName].map(norm).join(" ");
    return hay.includes(nq);
  });
}

function card(w, s) {
  const fav = s.favorites.includes(w.id);
  const learned = s.learned.includes(w.id);
  const top = `<div class="vocab__top">
      <div class="row">${w.m ? `<span class="chip chip--masc">Eril</span><span class="chip chip--fem">Dişil</span>` : `<span class="chip">${esc(w.pos)}</span>`}<span class="chip">${esc(w.lessonName)}</span></div>
      <div class="row"><button class="fav" data-fav="${w.id}" aria-pressed="${fav}" aria-label="Favorilere ekle">${icon("bookmark", { size: 20, fill: false })}</button></div>
    </div>`;
  const head = w.m ? `
      <p class="vocab__tr">${w.img ? `${w.img} ` : ""}${esc(w.tr)}</p>
      <div class="vocab__forms">
        <div class="vocab__form vocab__form--m"><div><span class="lbl">Eril · ${w.gender === "speaker" ? "erkek konuşur" : "erkeğe"}</span><br><i class="tl">${esc(w.m.tl)}</i></div><span class="ar" lang="ar">${w.m.ar}</span><button class="mini-audio" data-say="${esc(w.m.ar)}" data-voice="${w.gender === "speaker" ? "m" : ""}" aria-label="${w.gender === "speaker" ? "Erkek sesiyle dinle" : "Dinle"}">${icon("volume", { size: 16, fill: false })}</button></div>
        <div class="vocab__form vocab__form--f"><div><span class="lbl">Dişil · ${w.gender === "speaker" ? "kadın konuşur" : "kadına"}</span><br><i class="tl">${esc(w.f.tl)}</i></div><span class="ar" lang="ar">${w.f.ar}</span><button class="mini-audio" data-say="${esc(w.f.ar)}" data-voice="${w.gender === "speaker" ? "f" : ""}" aria-label="${w.gender === "speaker" ? "Kadın sesiyle dinle" : "Dinle"}">${icon("volume", { size: 16, fill: false })}</button></div>
      </div>` : `
      <div style="display:flex;align-items:center;gap:12px"><button class="mini-audio" data-say="${esc(w.ar)}" aria-label="Dinle">${icon("volume", { size: 18, fill: false })}</button><p class="vocab__word ar" lang="ar" style="flex:1">${w.ar}</p></div>
      <p class="tl">${esc(w.tl)}</p>
      <p class="vocab__tr">${w.img ? `${w.img} ` : ""}${esc(w.tr)}</p>`;
  return `<article class="card vocab">${top}${head}
      ${w.note ? `<p class="learn__note">${icon("info", { size: 16, fill: false })}${esc(w.note)}</p>` : ""}
      <div class="example"><span class="ar" lang="ar">${w.ex.ar}</span><span class="tl">${esc(w.ex.tl)}</span><small>${esc(w.ex.tr)}</small></div>
      ${learned ? `<span class="learned-dot">${icon("check", { size: 14, fill: false })} Öğrendin</span>` : ""}
    </article>`;
}

function render() {
  const s = store.get();
  const items = list();
  $("count").textContent = `${items.length} sonuç`;
  $("grid").innerHTML = items.length ? items.map(w => card(w, s)).join("") : `
    <div class="empty" style="grid-column:1/-1"><img src="assets/img/mismis-mascot.svg" alt=""><b style="color:var(--ink);font-size:18px">Hiçbir şey bulamadım, ma'lesh!</b>
    <p>${filter === "fav" ? "Henüz favorin yok. Bir kelimenin yer imine dokun." : filter === "learned" ? "Henüz kelime öğrenmedin. İlk derse başla!" : "Başka bir kelime dene ya da filtreleri temizle."}</p>
    ${filter === "learned" ? `<a class="btn" href="lesson.html?id=ahlan">İlk derse başla</a>` : `<button class="btn btn--soft" id="reset">Filtreleri temizle</button>`}</div>`;
  $("grid").querySelectorAll("[data-say]").forEach(b => b.addEventListener("click", () => speak(b.dataset.say, { voice: b.dataset.voice })));
  $("grid").querySelectorAll("[data-fav]").forEach(b => b.addEventListener("click", () => { store.toggleFavorite(b.dataset.fav); b.setAttribute("aria-pressed", store.get().favorites.includes(b.dataset.fav)); if (filter === "fav") render(); }));
  $("reset")?.addEventListener("click", () => { q = ""; lesson = "all"; filter = "all"; $("q").value = ""; $("lesson").value = "all"; setFilter("all"); });
}

function setFilter(v) { filter = v; view.querySelectorAll(".filter").forEach(b => b.setAttribute("aria-pressed", b.dataset.f === v)); render(); }

let deb;
$("q").addEventListener("input", e => { clearTimeout(deb); deb = setTimeout(() => { q = e.target.value; render(); }, 120); });
$("lesson").addEventListener("change", e => { lesson = e.target.value; render(); });
view.querySelectorAll(".filter").forEach(b => b.addEventListener("click", () => setFilter(b.dataset.f)));
render();
