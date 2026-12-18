import { LESSONS, ACHIEVEMENTS, ALL_WORDS } from "../data.js";
import { store, dayKey } from "../store.js";
import { mountShell, icon, esc, medal, toast, fmt, speak, pickVoice, arabicVoices, onVoices } from "../ui.js";

mountShell("progress");
const view = document.getElementById("view");
const DAYS = ["Paz", "Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"];

function render() {
  const s = store.get();
  const earned = ACHIEVEMENTS.filter(a => s.achievements[a.id]).length;
  const week = [...Array(7)].map((_, i) => { const d = new Date(Date.now() - (6 - i) * 86400000); const k = dayKey(d); return { label: i === 6 ? "Bugün" : DAYS[d.getDay()], xp: s.history[k] || 0, today: i === 6 }; });
  const max = Math.max(50, ...week.map(w => w.xp));
  const weekTotal = week.reduce((a, b) => a + b.xp, 0);

  view.innerHTML = `
    <section class="card profile">
      <div class="avatar"><img src="assets/img/mismis-mascot.svg" alt=""></div>
      <div>
        <label class="sr-only" for="name">Adın</label>
        <input class="name-input" id="name" value="${esc(s.name)}" placeholder="Adını yaz" maxlength="20">
        <p class="muted" style="margin-top:4px">Mısırca öğrencisi · ${fmt(s.xp)} XP</p>
        <div class="level-row"><span class="level-badge">Seviye ${store.level()}</span><div class="progress progress--gold"><div class="progress__fill" style="width:${store.levelProgress()}%"></div></div><span class="muted" style="font-size:13px;white-space:nowrap">${100 - store.levelProgress()} XP kaldı</span></div>
      </div>
      <div><span class="seg-label">Ben</span><div class="seg" role="group" aria-label="Cinsiyet" id="gender">
        <button data-g="m" aria-pressed="${s.gender !== "f"}">Erkeğim</button><button data-g="f" aria-pressed="${s.gender === "f"}">Kadınım</button></div>
        <p class="muted" style="font-size:12px;margin-top:6px;max-width:220px">Örnek cümleler ve tebrikler buna göre seçilir.</p></div>
    </section>

    <section class="grid stats" style="margin-top:var(--space-6)">
      <div class="card stat"><span class="stat__icon" style="background:var(--fem-soft);color:var(--accent)">${icon("flame", { size: 22 })}</span><b>${store.streakAlive()}</b><span>günlük seri</span></div>
      <div class="card stat"><span class="stat__icon" style="background:#F8EBCF;color:var(--gold-deep)">${icon("zap", { size: 22 })}</span><b>${fmt(weekTotal)}</b><span>bu hafta XP</span></div>
      <div class="card stat"><span class="stat__icon" style="background:var(--success-soft);color:var(--success)">${icon("book", { size: 22, fill: false })}</span><b>${s.learned.length}/${ALL_WORDS.length}</b><span>kelime</span></div>
      <div class="card stat"><span class="stat__icon" style="background:var(--surface-raised);color:var(--brand)">${icon("trophy", { size: 22, fill: false })}</span><b>${earned}/${ACHIEVEMENTS.length}</b><span>rozet</span></div>
    </section>

    <div class="prog-grid">
      <section class="card">
        <div class="card-head"><h3>Haftalık XP</h3><span class="chip">${fmt(weekTotal)} XP</span></div>
        <div class="chart" role="img" aria-label="Son 7 günün XP grafiği">${week.map((w, i) => `<div class="bar"><div class="bar__col ${w.today ? "today" : ""}" style="height:${Math.max(4, Math.round(w.xp / max * 150))}px;animation-delay:${i * 60}ms">${w.xp ? `<b>${w.xp}</b>` : ""}</div><span>${w.label}</span></div>`).join("")}</div>
      </section>
      <section class="card">
        <div class="card-head"><h3>Dersler</h3><a class="link" href="journey.html">Yolculuk ${icon("arrowRight", { size: 16 })}</a></div>
        <div class="lesson-rows">${LESSONS.map(l => { const c = s.completed[l.id]; return `
          <a class="lesson-row" href="${store.isUnlocked(l) ? `lesson.html?id=${l.id}` : "journey.html"}">
            <span class="lesson-icon ${c ? "lesson-icon--gold" : ""}" style="${store.isUnlocked(l) ? "" : "background:var(--surface-raised);color:var(--ink-muted);box-shadow:0 3px 0 var(--line)"}">${icon(c ? "check" : store.isUnlocked(l) ? l.icon : "lock", { size: 20, fill: false })}</span>
            <span><b>${esc(l.name)}</b><small>${esc(l.title)}${c ? ` · ${c.score}/${c.total}` : ""}</small></span>
            <span class="stars">${[1, 2, 3].map(i => icon("star", { size: 16, cls: c && i <= c.stars ? "" : "off" })).join("")}</span>
          </a>`; }).join("")}</div>
      </section>
    </div>

    <section style="margin-top:var(--space-12)">
      <div class="page-head" style="margin-bottom:var(--space-6)"><div><h2 class="page-title" style="font-size:28px">Rozetler</h2><p>${earned} / ${ACHIEVEMENTS.length} rozet kazandın.</p></div></div>
      <div class="achv-grid">${ACHIEVEMENTS.map(a => { const d = s.achievements[a.id]; return `
        <div class="card achv ${d ? "" : "locked"}">${medal(a.icon, !d, 80)}<b>${esc(a.name)}</b><span>${esc(a.desc)}</span>${d ? `<small>${icon("check", { size: 12, fill: false })} ${new Date(d + "T12:00").toLocaleDateString("tr-TR", { day: "numeric", month: "long" })}</small>` : ""}</div>`; }).join("")}</div>
    </section>

    <section class="card voice-card" style="margin-top:var(--space-12)">
      <div class="card-head"><h3>${icon("volume", { size: 20, fill: false })} Sesler</h3></div>
      <p class="muted voice-card__lead">Konuşan kadınsa kadın sesi, erkekse erkek sesi duyarsın. "Ana 'ayza" gibi kadının söylediği formlar her zaman kadın sesiyle, "ana 'ayez" gibi erkeğin söylediği formlar her zaman erkek sesiyle okunur. Diğer her şey senin sesinle (yukarıdaki <b>Ben</b> seçimi) okunur, çünkü onları sen söyleyeceksin.</p>
      <div class="voice-card__grid">
        <div class="voice-slot" id="vs-f"></div>
        <div class="voice-slot" id="vs-m"></div>
      </div>
      <div class="voice-card__row">
        <div><span class="seg-label">Okuma hızı</span><div class="seg" role="group" aria-label="Okuma hızı" id="rate">
          <button data-r="0.85" aria-pressed="${(s.voiceRate || .85) > .7}">Normal</button><button data-r="0.6" aria-pressed="${(s.voiceRate || .85) <= .7}">Yavaş</button></div></div>
        <p class="muted" style="font-size:12px;max-width:380px" id="voice-help"></p>
      </div>
    </section>
    <section class="card demo-note" style="margin-top:var(--space-12);align-items:center;justify-content:space-between;flex-wrap:wrap">
      <div style="display:flex;gap:12px;align-items:flex-start">${icon("info", { size: 20, fill: false })}<span><b style="color:var(--ink)">Demo araçları</b><br>İlerlemen yalnızca bu tarayıcıda saklanır. Sunum için hazır profil yükleyebilir ya da her şeyi sıfırlayabilirsin.</span></div>
      <div class="demo-tools">
        <button class="btn btn--sm btn--soft" id="unlock">${s.unlockAll ? "Kilitleri geri getir" : "Tüm dersleri aç"}</button>
        <button class="btn btn--sm btn--gold" id="demo">Demo profili yükle</button>
        <button class="btn btn--sm btn--ghost" id="reset">${icon("refresh", { size: 16, fill: false })}Sıfırla</button>
      </div>
    </section>`;

  const $ = id => document.getElementById(id);
  $("name").addEventListener("change", e => { store.set({ name: e.target.value.trim() }); toast(`${icon("check", { size: 16, fill: false })} Ahlan ya ${esc(e.target.value.trim() || "habibi")}!`); });
  $("gender").querySelectorAll("button").forEach(b => b.addEventListener("click", () => { store.set({ gender: b.dataset.g }); render(); }));
  $("unlock").addEventListener("click", () => { store.set({ unlockAll: !store.get().unlockAll }); toast(store.get().unlockAll ? "Tüm dersler açıldı" : "Kilitler geri geldi"); render(); });
  $("demo").addEventListener("click", () => { store.loadDemo(); toast("Demo profili yüklendi"); render(); });
  $("reset").addEventListener("click", () => { if (confirm("Tüm ilerlemen silinecek. Emin misin?")) { store.reset(); toast("İlerleme sıfırlandı"); render(); } });
  renderVoices();
}

// ---------- Voice settings ----------
const shortName = n => n.replace(/^(Microsoft|Google)\s+/, "").split(/\s+(?:Online|-|\()/)[0];
const SAMPLE = { f: ["أهلاً! أنا عايزة قهوة لو سمحت.", "Kadın sesi"], m: ["أهلاً! أنا عايز قهوة لو سمحت.", "Erkek sesi"] };
function renderVoices() {
  const box = id => document.getElementById(id);
  if (!box("vs-f")) return;
  const hasSpeech = "speechSynthesis" in window, any = hasSpeech && arabicVoices().length > 0;
  for (const g of ["f", "m"]) {
    const p = any ? pickVoice(g) : null;
    const status = !hasSpeech ? "Tarayıcı sesli okumayı desteklemiyor"
      : !p ? "Bu cihazda Arapça ses yok"
      : p.exact ? `${esc(shortName(p.voice.name))} · ${esc(p.voice.lang)}`
      : `Ayrı ${g === "f" ? "kadın" : "erkek"} sesi yok: ${esc(shortName(p.voice.name))} sesi ${g === "f" ? "inceltilerek" : "kalınlaştırılarak"} kullanılıyor`;
    box(`vs-${g}`).className = `voice-slot voice-slot--${g} ${p?.exact ? "is-ok" : p ? "is-approx" : "is-none"}`;
    box(`vs-${g}`).innerHTML = `
      <div class="voice-slot__ic">${icon(p?.exact ? "check" : p ? "info" : "x", { size: 18, fill: false })}</div>
      <div class="grow"><b>${SAMPLE[g][1]}</b><span>${status}</span></div>
      <button class="mini-audio" data-g="${g}" aria-label="${SAMPLE[g][1]}ni dene" ${p ? "" : "disabled"}>${icon("volume", { size: 18, fill: false })}</button>`;
    box(`vs-${g}`).querySelector("button").addEventListener("click", () => speak(SAMPLE[g][0], { voice: g }));
  }
  const exactBoth = any && pickVoice("f").exact && pickVoice("m").exact;
  box("voice-help").innerHTML = exactBoth ? "Cihazında hem kadın hem erkek Arapça ses var. Harika!"
    : "En doğal Mısır sesleri için <b>Microsoft Edge</b> tarayıcısını kullan (Salma ve Shakir). Windows'ta: Ayarlar › Saat ve dil › Konuşma › Ses ekle › <b>Arapça (Mısır)</b>. Telefonda: metin okuma ayarlarından Arapça ses paketini indir.";
  document.querySelectorAll("#rate button").forEach(b => b.onclick = () => {
    store.set({ voiceRate: +b.dataset.r });
    document.querySelectorAll("#rate button").forEach(x => x.setAttribute("aria-pressed", x === b));
    speak(SAMPLE[store.get().gender === "f" ? "f" : "m"][0]);
  });
}
onVoices(renderVoices);
render();
