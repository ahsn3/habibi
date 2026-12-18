import { LESSONS, form } from "../data.js";
import { store } from "../store.js";
import { mountShell, icon, esc, toast } from "../ui.js";

mountShell("journey");
const view = document.getElementById("view");

function render() {
  const s = store.get();
  const current = store.currentLesson();
  const doneCount = Object.keys(s.completed).length;
  view.innerHTML = `
    <div class="page-head">
      <div><h1 class="page-title">Öğrenme Yolculuğun</h1><p>Nil boyunca 5 durak. Her dersi bitirdiğinde bir sonraki kapı açılır.</p></div>
      <div style="min-width:220px"><p class="overline" style="margin-bottom:8px">${doneCount}/${LESSONS.length} ders tamamlandı</p><div class="progress"><div class="progress__fill" style="width:${doneCount / LESSONS.length * 100}%"></div></div></div>
    </div>
    <div class="map" id="map">
      <svg class="map__path" id="path" aria-hidden="true"><path d=""/></svg>
      ${LESSONS.map(l => {
        const c = s.completed[l.id];
        const unlocked = store.isUnlocked(l);
        const state = c ? "done" : !unlocked ? "locked" : l.id === current.id ? "current" : "open";
        const ic = state === "done" ? icon("star", { size: 36 }) : state === "locked" ? icon("lock", { size: 32, fill: false }) : icon(l.icon, { size: 36, fill: false });
        const stars = c ? `<span class="node__stars">${[1, 2, 3].map(i => icon("star", { size: 18, cls: i <= c.stars ? "" : "off" })).join("")}</span>` : "";
        return `
        <div class="stop">
          <button class="node node--${state}" data-id="${l.id}" aria-label="${esc(l.name)}: ${state === "done" ? "tamamlandı" : state === "locked" ? "kilitli" : "başla"}">
            ${state === "current" ? '<span class="start-tag">Buradan başla</span>' : ""}${ic}${stars}
          </button>
          <div class="stop__info">
            <p class="ar" lang="ar">${l.ar}</p>
            <h3>${l.order}. ${esc(l.name)}</h3>
            <p>${esc(l.title)} — ${esc(l.description)}</p>
            <div class="stop__meta"><span class="chip">${icon("clock", { size: 14, fill: false })}${l.minutes} dk</span><span class="chip chip--gold">+${l.xp} XP</span><span class="chip">${l.words.length} kelime</span></div>
          </div>
        </div>`;
      }).join("")}
      <div class="map__finish">
        <img src="assets/img/cairo-skyline.svg" alt="Kahire silueti">
        <h3 style="font:800 22px/28px var(--font-sans)">Son durak: Kahire!</h3>
        <p class="muted">5 dersi bitir, <b>Firavun</b> rozetini kazan.</p>
      </div>
    </div>`;
  drawPath();
  view.querySelectorAll(".node").forEach(n => n.addEventListener("click", () => openSheet(n.dataset.id)));
}

function drawPath() {
  const map = document.getElementById("map");
  const svg = document.getElementById("path");
  const box = map.getBoundingClientRect();
  const pts = [...map.querySelectorAll(".node")].map(n => { const r = n.getBoundingClientRect(); return [r.left - box.left + r.width / 2, r.top - box.top + r.height / 2]; });
  svg.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], my = (y0 + y1) / 2;
    d += ` C${x0} ${my}, ${x1} ${my}, ${x1} ${y1}`;
  }
  svg.querySelector("path").setAttribute("d", d);
}
addEventListener("resize", drawPath);

function openSheet(id) {
  document.querySelector(".sheet")?.remove();
  const l = LESSONS.find(x => x.id === id);
  const s = store.get();
  if (!store.isUnlocked(l)) {
    const prev = LESSONS.find(x => x.order === l.order - 1);
    toast(`${icon("lock", { size: 16, fill: false })} Önce "${esc(prev.name)}" dersini bitir.`);
    return;
  }
  const c = s.completed[id];
  const sheet = document.createElement("div");
  sheet.className = "sheet";
  sheet.innerHTML = `<div class="sheet__card" role="dialog" aria-label="${esc(l.name)}">
    <div class="card-head" style="margin:0"><div><p class="overline">Ders ${l.order} · ${esc(l.title)}</p><h3 style="font:800 24px/30px var(--font-sans)">${esc(l.name)} <span class="ar" lang="ar" style="color:var(--brand);font-size:22px">${l.ar}</span></h3></div>
    <button class="icon-btn" aria-label="Kapat" data-close>${icon("x", { size: 18 })}</button></div>
    <p class="muted">${esc(l.description)}</p>
    <div class="sheet__words">${l.words.slice(0, 6).map(w => `<span class="ar" lang="ar">${form(w, s.gender).ar}</span>`).join("")}<span>+${l.words.length - 6}</span></div>
    ${c ? `<p class="chip chip--gold" style="justify-self:start">${icon("star", { size: 14 })} ${c.stars}/3 yıldız · en iyi skor ${c.score}/${c.total}</p>` : ""}
    <a class="btn btn--lg btn--block" href="lesson.html?id=${l.id}">${icon("play", { size: 18 })}${c ? "Tekrar oyna" : "Derse başla"} · +${l.xp} XP</a>
  </div>`;
  document.body.append(sheet);
  sheet.querySelector("[data-close]").addEventListener("click", () => sheet.remove());
  sheet.querySelector("a").focus();
}
document.addEventListener("keydown", e => { if (e.key === "Escape") document.querySelector(".sheet")?.remove(); });

render();
document.fonts?.ready.then(drawPath);
