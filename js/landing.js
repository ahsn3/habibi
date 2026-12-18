// Landing page: splash, floating letters, rotating phrases, parallax, marquee,
// live translator demo, counters and scroll effects. Everything respects
// prefers-reduced-motion.
import { LESSONS } from "./data.js";
import { store } from "./store.js";
import { reveal, reduced, esc } from "./ui.js";

const calm = reduced();
const $ = id => document.getElementById(id);

// ---------- Splash (once per visit) ----------
const splash = $("splash");
if (calm || sessionStorage.getItem("habibi-splash")) splash.remove();
else {
  sessionStorage.setItem("habibi-splash", "1");
  document.body.classList.add("is-splashing");
  setTimeout(() => {
    splash.classList.add("is-done");
    document.body.classList.remove("is-splashing");
    setTimeout(() => splash.remove(), 700);
  }, 1700);
}

// ---------- Lesson teasers ----------
$("lesson-teasers").innerHTML = LESSONS.map((l, i) => `
  <a class="card card--hover lesson-teaser tilt reveal d${i % 3}" href="journey.html" style="--i:${i}">
    <span class="num-badge">${l.order}</span>
    <span class="ar" lang="ar">${l.ar}</span>
    <h3>${esc(l.name)}</h3>
    <p>${esc(l.title)} · ${l.words.length} kelime</p>
  </a>`).join("");
$("demo-btn").addEventListener("click", () => { store.loadDemo(); location.href = "dashboard.html"; });

// ---------- Header + scroll progress ----------
const header = $("l-header"), bar = $("scroll-bar");
const onScroll = () => {
  const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
  header.classList.toggle("is-scrolled", y > 40);
  bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  drawSteps();
};
addEventListener("scroll", onScroll, { passive: true });

// ---------- Floating Arabic letters ----------
const LETTERS = "حبيبي مصر يلا أهلا عايز قهوة شكرا معلش".replace(/\s/g, "");
function sprinkle(box, n) {
  if (!box || calm) return;
  box.innerHTML = Array.from({ length: n }, () => {
    const c = LETTERS[Math.floor(Math.random() * LETTERS.length)];
    return `<span style="left:${Math.random() * 100}%;--s:${18 + Math.random() * 46}px;--t:${14 + Math.random() * 16}s;--d:-${Math.random() * 30}s;--o:${.06 + Math.random() * .14};--r:${Math.random() * 40 - 20}deg">${c}</span>`;
  }).join("");
}
sprinkle($("letters"), innerWidth < 640 ? 12 : 24);
sprinkle(document.querySelector(".cta-band__letters"), 14);

// ---------- Rotating phrase in the hero ----------
const ROT = [["أهلاً", "Merhaba"], ["يلا", "Hadi!"], ["معلش", "Boş ver"], ["حبيبي", "Canım"], ["تمام", "Tamam"], ["إزيك؟", "Nasılsın?"], ["عايز قهوة", "Kahve istiyorum"], ["ماشي", "Olur"]];
let ri = 0;
const rotAr = $("rot-ar"), rotTr = $("rot-tr");
if (!calm) setInterval(() => {
  ri = (ri + 1) % ROT.length;
  [rotAr, rotTr].forEach(e => e.classList.add("is-out"));
  setTimeout(() => {
    rotAr.textContent = ROT[ri][0]; rotTr.textContent = ROT[ri][1];
    [rotAr, rotTr].forEach(e => { e.classList.remove("is-out"); e.classList.add("is-in"); });
    setTimeout(() => [rotAr, rotTr].forEach(e => e.classList.remove("is-in")), 450);
  }, 280);
}, 2400);

// ---------- Mouse parallax on the hero art ----------
const art = $("hero-art");
if (!calm && matchMedia("(pointer: fine)").matches) {
  const layers = [...art.querySelectorAll("[data-depth]")];
  let raf = 0, tx = 0, ty = 0;
  document.querySelector(".hero").addEventListener("pointermove", e => {
    tx = (e.clientX / innerWidth - .5) * 2; ty = (e.clientY / innerHeight - .5) * 2;
    if (!raf) raf = requestAnimationFrame(() => {
      raf = 0;
      layers.forEach(l => { const d = +l.dataset.depth; l.style.translate = `${-tx * d}px ${-ty * d * .6}px`; });
    });
  });
}

// ---------- Marquee of Egyptian words ----------
const MQ = [["أهلاً", "ahlan", "merhaba"], ["يلا", "yalla", "hadi"], ["معلش", "ma'lesh", "boş ver"], ["حبيبي", "habibi", "canım"], ["تمام", "tamam", "tamam"], ["إن شاء الله", "en sha' Allah", "inşallah"],
  ["عايز", "'ayez", "istiyorum"], ["فين؟", "fein?", "nerede?"], ["بكام؟", "bekam?", "kaç para?"], ["شكراً", "shukran", "teşekkürler"], ["قهوة", "ahwa", "kahve"], ["خلاص", "khalas", "bitti"],
  ["بجد؟", "bgad?", "cidden mi?"], ["أوي", "awi", "çok"], ["حلو", "helw", "güzel"], ["دلوقتي", "dilwa'ti", "şimdi"], ["ماشي", "mashi", "olur"], ["مبروك", "mabrouk", "tebrikler"]];
const chip = ([ar, tl, tr]) => `<span class="mq"><b class="ar" lang="ar">${ar}</b><i>${tl}</i><small>${tr}</small></span>`;
const half = Math.ceil(MQ.length / 2);
$("mq1").innerHTML = `<div>${MQ.slice(0, half).map(chip).join("")}</div>`.repeat(2);
$("mq2").innerHTML = `<div>${MQ.slice(half).map(chip).join("")}</div>`.repeat(2);

// ---------- Count-up numbers ----------
const counters = document.querySelectorAll("[data-count]");
const runCount = el => {
  const to = +el.dataset.count, pre = el.dataset.suffix || "";
  if (calm) { el.textContent = pre + to; return; }
  const t0 = performance.now();
  const tick = t => { const k = Math.min(1, (t - t0) / 1200); el.textContent = pre + Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
};
const cio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { runCount(e.target); cio.unobserve(e.target); } }));
counters.forEach(c => cio.observe(c));

// ---------- 3D tilt on cards ----------
if (!calm && matchMedia("(pointer: fine)").matches) {
  document.addEventListener("pointermove", e => {
    const card = e.target.closest?.(".tilt");
    if (!card) return;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    card.style.setProperty("--rx", `${-y * 8}deg`); card.style.setProperty("--ry", `${x * 10}deg`);
    card.style.setProperty("--mx", `${(x + .5) * 100}%`); card.style.setProperty("--my", `${(y + .5) * 100}%`);
  });
  document.addEventListener("pointerout", e => { const c = e.target.closest?.(".tilt"); if (c && !c.contains(e.relatedTarget)) { c.style.removeProperty("--rx"); c.style.removeProperty("--ry"); } });
}

// ---------- "How it works" path draws while scrolling ----------
const stepsEl = $("steps"), path = $("steps-path");
const len = path.getTotalLength();
path.style.strokeDasharray = `${len}`;
function drawSteps() {
  const r = stepsEl.getBoundingClientRect();
  const k = calm ? 1 : Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight * .7)));
  path.style.strokeDashoffset = `${len * (1 - k)}`;
}

// ---------- Live translator demo in the phone ----------
const DEMO = [
  { tr: "Kahve istiyorum", g: "m", ar: "عايز قهوة", tl: "'ayez ahwa", chip: "Eril · erkek konuşuyor" },
  { tr: "Kahve istiyorum", g: "f", ar: "عايزة قهوة", tl: "'ayza ahwa", chip: "Dişil · kadın konuşuyor" },
  { tr: "Yorgunum", g: "f", ar: "أنا تعبانة", tl: "ana ta'bana", chip: "Dişil · kadın konuşuyor" },
  { tr: "Metro nerede?", g: "m", ar: "فين المترو؟", tl: "fein el-metro?", chip: "Herkese aynı" },
  { tr: "Anlamıyorum", g: "m", ar: "مش فاهم", tl: "mesh fahem", chip: "Eril · erkek konuşuyor" }
];
const phIn = $("ph-in"), phAr = $("ph-ar"), phTl = $("ph-tl"), phChip = $("ph-chip"), wave = $("ph-wave");
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function playDemo() {
  for (let n = 0; ; n = (n + 1) % DEMO.length) {
    const d = DEMO[n];
    $("ph-m").classList.toggle("on", d.g === "m"); $("ph-f").classList.toggle("on", d.g === "f");
    phAr.textContent = ""; phTl.textContent = ""; phChip.textContent = ""; phChip.className = "phone__chip";
    for (let i = 1; i <= d.tr.length; i++) { phIn.innerHTML = `${esc(d.tr.slice(0, i))}<span class="caret"></span>`; await sleep(65); }
    await sleep(350);
    phAr.textContent = d.ar; phAr.classList.remove("pop"); void phAr.offsetWidth; phAr.classList.add("pop");
    phTl.textContent = d.tl; phChip.textContent = d.chip;
    phChip.className = `phone__chip ${d.chip.startsWith("Dişil") ? "f" : d.chip.startsWith("Eril") ? "m" : ""}`;
    wave.classList.add("on");
    await sleep(1600); wave.classList.remove("on");
    await sleep(1100);
  }
}
if (calm) { const d = DEMO[1]; phIn.textContent = d.tr; phAr.textContent = d.ar; phTl.textContent = d.tl; phChip.textContent = d.chip; phChip.className = "phone__chip f"; $("ph-f").classList.add("on"); }
else {
  const pio = new IntersectionObserver(es => { if (es[0].isIntersecting) { playDemo(); pio.disconnect(); } }, { threshold: .3 });
  pio.observe(document.querySelector(".phone"));
}

reveal();
onScroll();
