// Shared UI: icons, app shell, toasts, confetti, achievement popup, speech.
import { store } from "./store.js";
import { ACHIEVEMENTS } from "./data.js";

const P = {
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  map: '<path d="M14.1 6.1 9.9 3.9a2 2 0 0 0-1.8 0L3.6 6.2A1 1 0 0 0 3 7.1v12.3a1 1 0 0 0 1.4.9l3.7-1.9a2 2 0 0 1 1.8 0l4.2 2.2a2 2 0 0 0 1.8 0l4.5-2.3a1 1 0 0 0 .6-.9V5.1a1 1 0 0 0-1.4-.9l-3.7 1.9a2 2 0 0 1-1.8 0z"/><path d="M15 6v15M9 3v15"/>',
  languages: '<path d="m5 8 6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6"/>',
  book: '<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2zM22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
  trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.7V17c0 .6-.5 1-1 1.2C7.9 18.8 7 20.2 7 22M14 14.7V17c0 .6.5 1 1 1.2 1.1.6 2 2 2 3.8M18 2H6v7a6 6 0 0 0 12 0z"/>',
  quiz: '<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',
  zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
  flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1.1-2.1-.2-4 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.4-2.3 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
  heart: '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/>',
  star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  play: '<path d="M7 4l13 8-13 8z"/>',
  volume: '<path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>',
  arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  arrowLeft: '<path d="M19 12H5M11 18l-6-6 6-6"/>',
  copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  sparkles: '<path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z"/>',
  refresh: '<path d="M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5"/>',
  bookmark: '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',
  swap: '<path d="m16 3 4 4-4 4M20 7H4M8 21l-4-4 4-4M4 17h16"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
  hash: '<path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/>',
  message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  smile: '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>',
  crown: '<path d="M2 18 4 7l5 4 3-6 3 6 5-4 2 11z"/><path d="M2 21h20"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5"/>',
  layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>'
};
const FILLED = new Set(["zap", "flame", "heart", "star"]);

export function icon(name, { size = 20, fill, cls = "" } = {}) {
  const f = fill ?? FILLED.has(name);
  return `<svg class="ic ${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${f ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name] || ""}</svg>`;
}

export const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
export const shuffle = a => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
export const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
export const fmt = n => n.toLocaleString("tr-TR");

// ---------- Theme ----------
export function applyTheme() { document.documentElement.dataset.theme = store.get().theme || "light"; }
applyTheme();

// ---------- App shell ----------
const NAV = [
  { id: "dashboard", href: "dashboard.html", label: "Panel", icon: "home" },
  { id: "journey", href: "journey.html", label: "Yolculuk", icon: "map" },
  { id: "quiz", href: "quiz.html", label: "Quiz", icon: "quiz" },
  { id: "translator", href: "translator.html", label: "Çevirmen", icon: "languages" },
  { id: "dictionary", href: "dictionary.html", label: "Sözlük", icon: "book" },
  { id: "progress", href: "progress.html", label: "Başarılar", icon: "trophy" }
];

export function mountShell(active) {
  const header = document.getElementById("app-header");
  if (header) {
    header.className = "app-header";
    header.innerHTML = `
      <div class="container app-header__in">
        <a class="logo" href="index.html" aria-label="Habibi ana sayfa">
          <img src="assets/img/habibi-mark.svg" alt="" width="36" height="36"><span class="logo__word">habibi</span>
        </a>
        <nav class="topnav" aria-label="Ana menü">
          ${NAV.map(n => `<a href="${n.href}" class="${n.id === active ? "is-active" : ""}" ${n.id === active ? 'aria-current="page"' : ""}>${icon(n.icon, { size: 18, fill: false })}${n.label}</a>`).join("")}
        </nav>
        <div class="header-stats">
          <span class="pill pill--streak" title="Günlük seri">${icon("flame", { size: 16 })}<b data-bind="streak"></b></span>
          <span class="pill pill--xp" title="Toplam XP">${icon("zap", { size: 16 })}<b data-bind="xp"></b></span>
          <button class="icon-btn" id="theme-btn" aria-label="Temayı değiştir"></button>
          <button class="icon-btn menu-btn" id="menu-btn" aria-label="Menüyü aç" aria-expanded="false" aria-controls="mobile-menu">${icon("menu", { size: 22, fill: false })}</button>
        </div>
      </div>
      <nav class="mobile-menu" id="mobile-menu" aria-label="Menü" hidden>
        <div class="container mobile-menu__in">
          ${NAV.map(n => `<a href="${n.href}" class="${n.id === active ? "is-active" : ""}" ${n.id === active ? 'aria-current="page"' : ""}><span class="mobile-menu__ic">${icon(n.icon, { size: 20, fill: false })}</span>${n.label}${icon("arrowRight", { size: 16, fill: false })}</a>`).join("")}
        </div>
      </nav>`;
    header.querySelector("#theme-btn").addEventListener("click", () => {
      store.set({ theme: store.get().theme === "dark" ? "light" : "dark" });
      applyTheme(); bindStats();
    });
    const btn = header.querySelector("#menu-btn"), menu = header.querySelector("#mobile-menu");
    const setOpen = open => {
      menu.hidden = !open;
      btn.setAttribute("aria-expanded", open);
      btn.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
      btn.innerHTML = icon(open ? "x" : "menu", { size: 22, fill: false });
      document.body.classList.toggle("menu-open", open);
    };
    btn.addEventListener("click", e => { e.stopPropagation(); setOpen(menu.hidden); });
    document.addEventListener("click", e => { if (!menu.hidden && !menu.contains(e.target)) setOpen(false); });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && !menu.hidden) { setOpen(false); btn.focus(); } });
    matchMedia("(min-width: 961px)").addEventListener("change", e => e.matches && setOpen(false));
  }
  document.getElementById("bottom-nav")?.remove();
  // Page entrance: content slides in once per page load; buttons get a ripple.
  if (!reduced()) { document.body.classList.add("entering"); setTimeout(() => document.body.classList.remove("entering"), 1400); }
  bindStats();
  store.subscribe(bindStats);
}

export function bindStats() {
  const s = store.get();
  document.querySelectorAll('[data-bind="xp"]').forEach(e => {
    const next = fmt(s.xp), prev = e.textContent;
    e.textContent = next;
    if (prev && prev !== next && !reduced()) { const pill = e.closest(".pill"); pill?.classList.remove("bump"); void pill?.offsetWidth; pill?.classList.add("bump"); }
  });
  document.querySelectorAll('[data-bind="streak"]').forEach(e => e.textContent = store.streakAlive());
  const tb = document.getElementById("theme-btn");
  if (tb) tb.innerHTML = icon(s.theme === "dark" ? "sun" : "moon", { size: 20, fill: false });
}

// ---------- Toast ----------
export function toast(msg, kind = "") {
  let wrap = document.querySelector(".toasts");
  if (!wrap) { wrap = document.createElement("div"); wrap.className = "toasts"; wrap.setAttribute("role", "status"); document.body.append(wrap); }
  const t = document.createElement("div");
  t.className = `toast ${kind}`;
  t.innerHTML = msg;
  wrap.append(t);
  setTimeout(() => { t.classList.add("out"); setTimeout(() => t.remove(), 300); }, 2400);
}

// ---------- Confetti ----------
export function confetti(n = 80) {
  if (reduced()) return;
  const colors = ["#E7BD70", "#5BAFA5", "#C66C48", "#174D3B", "#F2E5CC"];
  const layer = document.createElement("div");
  layer.className = "confetti";
  document.body.append(layer);
  for (let i = 0; i < n; i++) {
    const p = document.createElement("i");
    const size = 6 + Math.random() * 8;
    p.style.cssText = `left:${Math.random() * 100}%;width:${size}px;height:${size * (Math.random() > .5 ? 1 : .45)}px;background:${colors[i % colors.length]};border-radius:${Math.random() > .6 ? "50%" : "2px"}`;
    layer.append(p);
    p.animate([
      { transform: `translate(0,-20px) rotate(0)`, opacity: 1 },
      { transform: `translate(${(Math.random() - .5) * 240}px, ${innerHeight + 40}px) rotate(${Math.random() * 720}deg)`, opacity: .9 }
    ], { duration: 1800 + Math.random() * 1400, easing: "cubic-bezier(.2,.6,.4,1)", delay: Math.random() * 300, fill: "forwards" });
  }
  setTimeout(() => layer.remove(), 3600);
}

// ---------- Medal ----------
export function medal(iconName, locked = false, size = 88) {
  return `<span class="medal ${locked ? "medal--locked" : ""}" style="width:${size}px;height:${size * 96 / 88}px">
    <svg class="medal__shape" viewBox="0 0 88 96" aria-hidden="true"><path class="rim" d="M44 0C60 10 80 18 88 34v28c0 18-22 30-44 34C22 92 0 80 0 62V34C8 18 28 10 44 0Z"/><path class="core" d="M44 9c13 8 30 15 36 28v24c0 14-18 24-36 27C26 85 8 75 8 61V37C14 24 31 17 44 9Z"/></svg>
    ${icon(locked ? "lock" : iconName, { size: size * .38, fill: false, cls: "medal__icon" })}</span>`;
}

// ---------- Achievement popup (queued) ----------
const queue = [];
let showing = false;
export function celebrate(ids = []) {
  ids.forEach(id => { const a = ACHIEVEMENTS.find(x => x.id === id); if (a) queue.push(a); });
  if (!showing) next();
}
function next() {
  const a = queue.shift();
  if (!a) { showing = false; return; }
  showing = true;
  const m = document.createElement("div");
  m.className = "modal";
  m.innerHTML = `<div class="modal__card achv-pop" role="dialog" aria-modal="true" aria-labelledby="achv-t">
      <p class="overline">Yeni başarı açıldı!</p>
      <div class="achv-pop__medal">${medal(a.icon, false, 120)}</div>
      <h2 id="achv-t">${esc(a.name)}</h2>
      <p class="muted">${esc(a.desc)}</p>
      <img class="achv-pop__cat" src="assets/img/mismis-mascot.svg" alt="" width="84">
      <button class="btn btn--gold btn--lg btn--block">${icon("gift", { size: 18, fill: false })}Ödülü al</button>
    </div>`;
  document.body.append(m);
  confetti(90);
  const btn = m.querySelector("button");
  btn.focus();
  const close = () => { m.classList.add("out"); setTimeout(() => { m.remove(); next(); }, 220); };
  btn.addEventListener("click", close);
  m.addEventListener("click", e => { if (e.target === m) close(); });
  m.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
}

// ---------- Speech (browser built-in, no API) ----------
// Who is talking decides the voice:
//  - a "speaker" form (ana 'ayez / ana 'ayza) is always read by a man / a woman, matching the form;
//  - everything else is read in the learner's own voice (profile: Erkeğim / Kadınım),
//    because the learner is the one who will say it — even "izzayyik?" said TO a woman.
// Browsers don't report a voice's gender, so it is detected from the voice name
// (Microsoft, Google, Apple Arabic voices). If the device has no voice of the wanted
// gender, the closest Arabic voice is used and its pitch is shifted to approximate it.
let voices = [];
const voiceListeners = new Set();
if ("speechSynthesis" in window) {
  const load = () => { voices = speechSynthesis.getVoices(); voiceListeners.forEach(f => f()); };
  load(); speechSynthesis.addEventListener?.("voiceschanged", load);
}
export const onVoices = f => { voiceListeners.add(f); return () => voiceListeners.delete(f); };

const FEMALE_NAMES = /\b(salma|hoda|zariyah|fatima|amina|laila|layla|leila|rana|sana|noura|iman|mouna|aysha|amal|amany|reem|maryam|mariam|amira|hala|huda|mona|dalia|nour|yasmin|female|woman)\b/i;
const MALE_NAMES = /\b(shakir|naayf|naayef|hamed|hamdan|ismael|ali|bassel|taim|fahed|rami|omar|jamal|abdullah|moaz|laith|hedi|saleh|maged|majed|tarik|tariq|ahmed|khaled|male|man)\b/i;
export function voiceGender(v) {
  if (FEMALE_NAMES.test(v.name)) return "f";
  if (MALE_NAMES.test(v.name)) return "m";
  return null;
}
export const arabicVoices = () => voices.filter(v => /^ar([-_]|$)/i.test(v.lang));

export function pickVoice(want) {
  // A voice the user picked by hand in Başarılar › Sesler always wins.
  const chosen = store.get().voicePick?.[want];
  const manual = chosen && arabicVoices().find(v => v.name === chosen);
  if (manual) return { voice: manual, gender: want, exact: true, pitch: 1, manual: true };
  let best = null, bestScore = -1;
  for (const v of arabicVoices()) {
    const vg = voiceGender(v);
    let s = vg === want ? 100 : vg === null ? 40 : 0;                   // right gender first
    s += /eg/i.test(v.lang) ? 30 : 10;                                     // then Egyptian accent
    if (/natural|online|neural|enhanced|premium/i.test(v.name)) s += 5;    // then nicer quality
    if (s > bestScore) { bestScore = s; best = v; }
  }
  if (!best) return null;
  const vg = voiceGender(best);
  const pitch = vg === want ? 1 : vg === null ? (want === "f" ? 1.15 : 0.8) : (want === "f" ? 1.45 : 0.62);
  return { voice: best, gender: vg, exact: vg === want, pitch };
}

export const learnerVoice = () => store.get().gender === "f" ? "f" : "m";
// Voice for a word shown in form g ("m" | "f").
export const voiceFor = (word, g) => word?.gender === "speaker" ? g : learnerVoice();

export function speak(text, opts = {}) {
  if (typeof opts === "boolean") opts = { quiet: opts };
  const { quiet = false, voice } = opts;
  if (!("speechSynthesis" in window)) return quiet || toast("Tarayıcın sesli okumayı desteklemiyor.");
  const want = voice === "f" || voice === "m" ? voice : learnerVoice();
  const p = pickVoice(want);
  if (!p) return quiet || toast(`${icon("info", { size: 16, fill: false })} Bu cihazda Arapça ses yüklü değil.`);
  if (!p.exact && !quiet && !sessionStorage.getItem("habibi-voice-warn-" + want)) {
    sessionStorage.setItem("habibi-voice-warn-" + want, "1");
    toast(`${icon("info", { size: 16, fill: false })} Bu cihazda Arapça ${want === "f" ? "kadın" : "erkek"} sesi yok, benzetilmiş ses çalıyor. <a href="progress.html#sesler" style="text-decoration:underline">Gerçek ses ekle</a>`);
  }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text.replace(/[—–]/g, "،").replace(/\s*\/\s*/g, "، "));
  u.voice = p.voice; u.lang = p.voice.lang; u.pitch = p.pitch;
  u.rate = store.get().voiceRate || .85;
  speechSynthesis.speak(u);
}

// ---------- Small renderers ----------
export function genderChip(word, g) {
  if (!word.gender) return `<span class="chip">${esc(word.pos || "Kelime")}</span>`;
  const label = g === "f" ? "Dişil" : "Eril";
  const who = word.gender === "speaker" ? (g === "f" ? "kadın konuşur" : "erkek konuşur") : (g === "f" ? "kadına" : "erkeğe");
  return `<span class="chip chip--${g === "f" ? "fem" : "masc"}">${label} · ${who}</span>`;
}

export function countUp(el, to, ms = 900) {
  if (reduced()) { el.textContent = fmt(to); return; }
  const start = performance.now();
  const step = t => { const k = Math.min(1, (t - start) / ms); el.textContent = fmt(Math.round(to * (1 - Math.pow(1 - k, 3)))); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}

// Reveal-on-scroll for elements with .reveal
export function reveal() {
  const els = document.querySelectorAll(".reveal");
  if (reduced() || !("IntersectionObserver" in window)) { els.forEach(e => e.classList.add("in")); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
  els.forEach(e => io.observe(e));
}

// Ripple on buttons and answer options — every page that loads ui.js.
if (!document.body.dataset.ripple) {
  document.body.dataset.ripple = "1";
  document.addEventListener("pointerdown", e => {
    const b = e.target.closest?.(".btn, .option, .example-chip, .pb-item, .pair, .token");
    if (!b || reduced()) return;
    const r = b.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2;
    const s = document.createElement("span");
    s.className = "ripple"; s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
    b.append(s); setTimeout(() => s.remove(), 650);
  });
}
