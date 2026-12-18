// Exercise engine shared by the lesson player and the quiz.
import { form } from "./data.js";
import { icon, esc, shuffle, speak, confetti } from "./ui.js";

const CHEERS = ["Harika!", "Aferin!", "Mükemmel!", "Süper!", "Tamam habibi!", "Gamed!"];
const OOPS = ["Neredeyse!", "Bir dahakine!", "Olsun, ma'lesh!", "Az kaldı!"];
const pick = a => a[Math.floor(Math.random() * a.length)];

// ---------- step builders ----------
const others = (word, pool, n, key) => shuffle(pool.filter(w => w.id !== word.id && key(w) !== key(word))).filter((w, i, arr) => arr.findIndex(x => key(x) === key(w)) === i).slice(0, n);
const g = w => form(w, "m");

export const build = {
  learn: word => ({ type: "learn", word }),
  mcArTr(word, pool) {
    const opts = shuffle([word, ...others(word, pool, 3, w => w.tr)]);
    return { type: "mc", title: "Bu ne demek?", word, layout: "2",
      prompt: arabicPrompt(word),
      options: opts.map(w => ({ html: `<span>${esc(w.tr)}</span>`, correct: w.id === word.id })),
      answer: `<span class="ar" lang="ar">${g(word).ar}</span> = ${esc(word.tr)}` };
  },
  mcTrAr(word, pool) {
    const opts = shuffle([word, ...others(word, pool, 3, w => g(w).ar)]);
    return { type: "mc", title: "Mısırcası hangisi?", word,
      prompt: `<div class="prompt-card prompt-card--tr">${word.img ? `<span style="font-size:44px">${word.img}</span>` : ""}<span>"${esc(word.tr)}"</span></div>`,
      options: opts.map(w => ({ html: `<span><span class="ar" lang="ar">${g(w).ar}</span><small>${esc(g(w).tl)}</small></span>`, correct: w.id === word.id })),
      answer: `<span class="ar" lang="ar">${g(word).ar}</span> <i class="tl">${esc(g(word).tl)}</i>` };
  },
  img(word, pool) {
    const opts = shuffle([word, ...others(word, pool.filter(w => w.img), 3, w => w.img)]);
    return { type: "img", title: "Doğru resmi seç", word, prompt: arabicPrompt(word),
      options: opts.map(w => ({ img: w.img, label: w.tr, correct: w.id === word.id })),
      answer: `${word.img} <span class="ar" lang="ar">${g(word).ar}</span> = ${esc(word.tr)}` };
  },
  pairs: words => ({ type: "pairs", title: "Eşleri bul", words }),
  order: (sentence, distractors = []) => ({ type: "order", title: "Cümleyi kur", sentence, tokens: shuffle([...sentence.words, ...distractors]) }),
  gender: drill => ({ type: "mc", title: "Doğru formu seç", tag: "Eril / Dişil",
    prompt: `<div class="sentence-hint"><img src="assets/img/mismis-mascot.svg" alt=""><b>${esc(drill.prompt)}</b></div>`,
    options: shuffle([{ html: `<span class="ar" lang="ar">${drill.answer}</span>`, correct: true }, { html: `<span class="ar" lang="ar">${drill.wrong}</span>`, correct: false }]),
    answer: `<span class="ar" lang="ar">${drill.answer}</span> <i class="tl">${esc(drill.tl)}</i>` })
};

function arabicPrompt(word) {
  const f = g(word);
  return `<div class="prompt-card"><button class="audio-btn" data-say="${esc(f.ar)}" data-voice="${word.gender === "speaker" ? "m" : ""}" aria-label="Dinle">${icon("volume", { size: 20, fill: false })}</button><div class="grow"><span class="ar" lang="ar">${f.ar}</span><span class="tl">${esc(f.tl)}</span></div></div>`;
}

// ---------- player ----------
export function createPlayer({ steps, body, foot, footIn, bar, xpEl, gender = "m", xpPerCorrect = 10, timer = 0, onStep, onDone }) {
  let i = 0, correct = 0, graded = 0, mistakes = 0, xp = 0, current, timerId, started = Date.now();
  const review = [];

  function setProgress() { bar.style.width = `${(i / steps.length) * 100}%`; }

  function next() {
    clearInterval(timerId);
    if (i >= steps.length) return finish();
    setProgress();
    foot.className = "player__foot";
    const step = steps[i];
    body.innerHTML = "";
    current = render[step.type](step, gender);
    body.append(current.el);
    body.querySelectorAll("[data-say]").forEach(b => b.addEventListener("click", () => speak(b.dataset.say, { voice: b.dataset.voice })));
    onStep?.(i, step);
    if (step.type === "learn") {
      footIn.innerHTML = `<span class="muted" style="font-size:14px">${icon("sparkles", { size: 16, fill: false })} Yeni kelime</span><button class="btn btn--lg" id="go">Anladım ${icon("arrowRight", { size: 18 })}</button>`;
      footIn.querySelector("#go").addEventListener("click", () => { i++; next(); });
      footIn.querySelector("#go").focus({ preventScroll: true });
      return;
    }
    footIn.innerHTML = `<button class="btn btn--ghost" id="skip">Atla</button><button class="btn btn--lg" id="go" disabled>Kontrol et</button>`;
    const go = footIn.querySelector("#go");
    current.onReady = ok => { go.disabled = !ok; };
    current.onAuto = () => check();          // pairs finish by themselves
    go.addEventListener("click", () => check());
    footIn.querySelector("#skip").addEventListener("click", () => check(true));
    if (timer) startTimer();
  }

  function startTimer() {
    let left = timer;
    const t = document.getElementById("timer");
    if (t) t.innerHTML = `${icon("clock", { size: 16, fill: false })}${left}s`;
    timerId = setInterval(() => {
      left -= 1;
      if (t) t.innerHTML = `${icon("clock", { size: 16, fill: false })}${left}s`;
      if (left <= 0) { clearInterval(timerId); check(true, "Süre doldu!"); }
    }, 1000);
  }

  function check(skipped = false, label) {
    clearInterval(timerId);
    const step = steps[i];
    const res = skipped ? { ok: false } : current.check();
    current.lock?.(res.ok);
    graded++;
    if (res.ok) { correct++; xp += xpPerCorrect; xpEl && (xpEl.textContent = xp); }
    else mistakes++;
    review.push({ step, ok: res.ok });
    foot.className = `player__foot ${res.ok ? "is-correct" : "is-wrong"}`;
    footIn.innerHTML = `
      <div class="feedback">
        <span class="feedback__icon">${icon(res.ok ? "check" : "x", { size: 28, fill: false })}</span>
        <div><b>${res.ok ? `${pick(CHEERS)} +${xpPerCorrect} XP` : label || pick(OOPS)}</b>${res.ok ? (step.word?.note ? `<p>${esc(step.word.note)}</p>` : "") : `<p>Doğru cevap: ${step.answer || res.answer || ""}</p>`}</div>
      </div>
      <button class="btn btn--lg" id="cont">${res.ok ? "Devam et" : "Anladım"}</button>`;
    if (res.ok && step.type !== "pairs") confetti(18);
    const cont = footIn.querySelector("#cont");
    cont.addEventListener("click", () => { i++; next(); });
    cont.focus({ preventScroll: true });
  }

  let finished = false;
  function finish() {
    if (finished) return;
    finished = true;
    footIn.innerHTML = "";
    document.onkeydown = null;
    bar.style.width = "100%";
    onDone({ correct, graded, mistakes, xp, seconds: Math.round((Date.now() - started) / 1000), review });
  }

  // keyboard: 1-4 choose, Enter = primary button
  document.onkeydown = e => {
    if (e.target.matches("input, textarea")) return;
    if (/^[1-4]$/.test(e.key)) { const b = body.querySelectorAll("[data-opt]")[+e.key - 1]; b?.click(); }
    if (e.key === "Enter") { const b = footIn.querySelector("#cont, #go:not(:disabled)"); if (b && document.activeElement !== b) { e.preventDefault(); b.click(); } }
  };

  next();
}

// ---------- step renderers ----------
const el = html => { const d = document.createElement("div"); d.style.display = "grid"; d.style.gap = "24px"; d.innerHTML = html; return d; };

const render = {
  learn({ word }, gender) {
    const hasForms = !!word.m;
    const f = form(word, gender);
    const node = el(`
      <article class="learn">
        <div class="learn__top">
          ${word.gender ? `<span class="chip ${word.gender === "speaker" ? "" : "chip--masc"}">${word.gender === "speaker" ? "Konuşana göre değişir" : "Dinleyene göre değişir"}</span>` : `<span class="chip">${esc(word.pos || "Kelime")}</span>`}
          <span class="learn__img" aria-hidden="true">${word.img || ""}</span>
        </div>
        ${hasForms ? `
          <p class="learn__tr">${esc(word.tr)}</p>
          <div class="learn__forms">
            <div class="learn__form learn__form--m"><span class="lbl">Eril · ${word.gender === "speaker" ? "erkek konuşur" : "erkeğe"}</span><span class="ar" lang="ar">${word.m.ar}</span><span class="tl">${esc(word.m.tl)}</span><button class="audio-btn" style="justify-self:end;width:36px;height:36px" data-say="${esc(word.m.ar)}" data-voice="${word.gender === "speaker" ? "m" : ""}" aria-label="${word.gender === "speaker" ? "Erkek sesiyle dinle" : "Eril formu dinle"}">${icon("volume", { size: 16, fill: false })}</button></div>
            <div class="learn__form learn__form--f"><span class="lbl">Dişil · ${word.gender === "speaker" ? "kadın konuşur" : "kadına"}</span><span class="ar" lang="ar">${word.f.ar}</span><span class="tl">${esc(word.f.tl)}</span><button class="audio-btn" style="justify-self:end;width:36px;height:36px" data-say="${esc(word.f.ar)}" data-voice="${word.gender === "speaker" ? "f" : ""}" aria-label="${word.gender === "speaker" ? "Kadın sesiyle dinle" : "Dişil formu dinle"}">${icon("volume", { size: 16, fill: false })}</button></div>
          </div>` : `
          <div style="display:flex;align-items:center;gap:16px"><button class="audio-btn" data-say="${esc(f.ar)}" data-voice="${word.gender === "speaker" ? gender : ""}" aria-label="Dinle">${icon("volume", { size: 20, fill: false })}</button><p class="learn__word ar" lang="ar" style="flex:1">${f.ar}</p></div>
          <p class="learn__tl">${esc(f.tl)}</p>
          <p class="learn__tr">${esc(word.tr)}</p>`}
        ${word.note ? `<p class="learn__note">${icon("info", { size: 18, fill: false })}${esc(word.note)}</p>` : ""}
        <div class="example"><span class="overline">Örnek</span><span class="ar" lang="ar">${word.ex.ar}</span><span class="tl">${esc(word.ex.tl)}</span><small>${esc(word.ex.tr)}</small></div>
      </article>`);
    return { el: node };
  },

  mc(step) {
    const node = el(`<h2 class="q-title">${esc(step.title)}</h2>${step.prompt}<div class="options ${step.layout === "2" ? "options--2" : ""}">${step.options.map((o, k) => `<button class="option" data-opt="${k}"><span class="option__key">${k + 1}</span>${o.html}</button>`).join("")}</div>`);
    let sel = null;
    const api = { el: node };
    node.querySelectorAll(".option").forEach(b => b.addEventListener("click", () => {
      if (b.disabled) return;
      node.querySelectorAll(".option").forEach(x => x.classList.remove("is-selected"));
      b.classList.add("is-selected"); sel = +b.dataset.opt; api.onReady?.(true);
    }));
    api.check = () => ({ ok: sel !== null && step.options[sel].correct });
    api.lock = ok => node.querySelectorAll(".option").forEach((b, k) => {
      b.disabled = true; b.classList.remove("is-selected");
      if (step.options[k].correct) { b.classList.add("is-correct"); b.insertAdjacentHTML("beforeend", `<span class="option__end">${icon("check", { size: 22, fill: false })}</span>`); }
      else if (k === sel) { b.classList.add("is-wrong"); b.insertAdjacentHTML("beforeend", `<span class="option__end">${icon("x", { size: 22, fill: false })}</span>`); }
    });
    return api;
  },

  img(step) {
    const node = el(`<h2 class="q-title">${esc(step.title)}</h2>${step.prompt}<div class="img-grid">${step.options.map((o, k) => `<button class="img-tile" data-opt="${k}" aria-label="${esc(o.label)}"><span aria-hidden="true">${o.img}</span></button>`).join("")}</div>`);
    let sel = null;
    const api = { el: node };
    node.querySelectorAll(".img-tile").forEach(b => b.addEventListener("click", () => {
      if (b.disabled) return;
      node.querySelectorAll(".img-tile").forEach(x => x.classList.remove("is-selected"));
      b.classList.add("is-selected"); sel = +b.dataset.opt; api.onReady?.(true);
    }));
    api.check = () => ({ ok: sel !== null && step.options[sel].correct });
    api.lock = () => node.querySelectorAll(".img-tile").forEach((b, k) => {
      b.disabled = true; b.classList.remove("is-selected");
      b.insertAdjacentHTML("beforeend", `<small>${esc(step.options[k].label)}</small>`);
      if (step.options[k].correct) b.classList.add("is-correct"); else if (k === sel) b.classList.add("is-wrong");
    });
    return api;
  },

  pairs(step) {
    const left = shuffle(step.words), right = shuffle(step.words);
    const node = el(`<h2 class="q-title">${esc(step.title)}</h2><p class="q-sub">Arapça kelimeyi anlamıyla eşleştir.</p>
      <div class="pairs"><div class="pairs__col">${left.map(w => `<button class="pair" data-side="a" data-id="${w.id}" data-voice="${w.gender === "speaker" ? "m" : ""}"><span class="ar" lang="ar">${g(w).ar}</span></button>`).join("")}</div>
      <div class="pairs__col">${right.map(w => `<button class="pair" data-side="b" data-id="${w.id}">${w.img ? `<span class="emoji" aria-hidden="true">${w.img}</span>` : ""}<span>${esc(w.tr)}</span></button>`).join("")}</div></div>`);
    let a = null, b = null, matched = 0, errors = 0;
    const api = { el: node };
    node.querySelectorAll(".pair").forEach(p => p.addEventListener("click", () => {
      if (p.classList.contains("is-matched")) return;
      if (p.dataset.side === "a") { a?.classList.remove("is-selected"); a = p; speak(p.textContent, { quiet: true, voice: p.dataset.voice }); } else { b?.classList.remove("is-selected"); b = p; }
      p.classList.add("is-selected");
      if (a && b) {
        if (a.dataset.id === b.dataset.id) {
          [a, b].forEach(x => { x.classList.remove("is-selected"); x.classList.add("is-matched"); x.disabled = true; });
          matched++;
          if (matched === step.words.length) setTimeout(() => api.onAuto?.(), 350);
        } else {
          errors++;
          const [x, y] = [a, b];
          [x, y].forEach(z => z.classList.add("is-wrong"));
          setTimeout(() => [x, y].forEach(z => z.classList.remove("is-wrong", "is-selected")), 450);
        }
        a = b = null;
      }
    }));
    api.check = () => ({ ok: matched === step.words.length && errors <= 1, answer: step.words.map(w => `<span class="ar" lang="ar">${g(w).ar}</span> = ${esc(w.tr)}`).join(" · ") });
    step.answer = step.words.map(w => `<span class="ar" lang="ar">${g(w).ar}</span> = ${esc(w.tr)}`).join(" · ");
    return api;
  },

  order(step) {
    const node = el(`<h2 class="q-title">${esc(step.title)}</h2>
      <div class="sentence-hint"><img src="assets/img/mismis-mascot.svg" alt=""><div><span class="overline">Türkçesi</span><br><b>${esc(step.sentence.tr)}</b></div></div>
      <div class="answer-line" aria-label="Cevabın" id="line"></div>
      <div class="bank" id="bank">${step.tokens.map((t, k) => `<button class="token" data-k="${k}" lang="ar">${t}</button>`).join("")}</div>`);
    const line = node.querySelector("#line");
    const api = { el: node };
    const picked = [];
    const sync = () => api.onReady?.(picked.length > 0);
    node.querySelectorAll("#bank .token").forEach(t => t.addEventListener("click", () => {
      if (t.classList.contains("is-used") || api.locked) return;
      t.classList.add("is-used");
      picked.push(+t.dataset.k);
      const chip = document.createElement("button");
      chip.className = "token"; chip.lang = "ar"; chip.textContent = t.textContent;
      chip.addEventListener("click", () => {
        if (api.locked) return;
        picked.splice(picked.indexOf(+t.dataset.k), 1); chip.remove(); t.classList.remove("is-used"); sync();
      });
      line.append(chip); speak(t.textContent, { quiet: true, voice: step.sentence.voice }); sync();
    }));
    api.check = () => ({ ok: picked.map(k => step.tokens[k]).join(" ") === step.sentence.words.join(" ") });
    api.lock = () => { api.locked = true; };
    step.answer = `<span class="ar" lang="ar">${step.sentence.words.join(" ")}</span> <i class="tl">${esc(step.sentence.tl)}</i>`;
    return api;
  }
};
