/* A Little Memory — vanilla JS */

/* ===== EDIT HERE: LETTER (one string per paragraph, shown exactly as written) ===== */
const LETTER = [
  "سلام رها،",
  "امیدوارم وقتی این متن رو می‌خونی حالت خوب باشه.",
  "امشب یک سال از زمانی که باهات آشنا شدم می‌گذره و می‌خوام بگم که آشنا شدن باهات بهترین اتفاق زندگیم بود.",
  "از پارسال تا الان، تو بهترین اتفاق زندگیم بودی. 🥲❤️",
  "می‌دونم ممکنه به‌خاطر درس‌هات خسته باشی، ولی می‌دونم یه روز می‌تونم ببینم که به تمام چیزهایی که می‌خواستی رسیدی.",
  "دوست داشتم یه کاری بکنم که خوشحالت کنه و بدونی همیشه به فکرت هستم.",
  "کار زیادی از دستم برنمیاد، ولی تلاشم رو کردم. کاش خوشت اومده باشه.",
  "برات آرزو می‌کنم به هر چیزی که لایقشی برسی، نتیجه‌ی تلاشت رو ببینی، به دانشگاهی که دوست داری و همون رشته‌ی موردعلاقه‌ات برسی.",
  "امیدوارم خوشحالت کرده باشم.",
  "یلدات مبارک ❤️"
];
const SENDER = "عرشیا";
/* ===== END EDITABLE SECTION ===== */

const $ = s => document.querySelector(s);
const tasks = $("#tasks");
let z = 10, letterTimer = null, playerOffered = false;
const isMobile = () => innerWidth <= 700;

/* Render letter via textContent (safe, exact) */
const letter = $("#letter");
LETTER.forEach(t => { const p = document.createElement("p"); p.textContent = t; letter.appendChild(p); });
const sig = document.createElement("span"); sig.className = "sign"; sig.textContent = SENDER; letter.lastChild.after(sig);

/* ---------- Window manager ---------- */
const wins = {};
document.querySelectorAll(".win").forEach(el => {
  const w = { el, btn: null };
  wins[el.id] = w;
  el.addEventListener("pointerdown", () => focusWin(el.id));
  el.querySelectorAll(".ctl button").forEach(b => b.addEventListener("click", e => {
    e.stopPropagation();
    ({ min: () => minWin(el.id), max: () => el.classList.toggle("max"), close: () => closeWin(el.id) })[b.dataset.act]();
  }));
  el.querySelector(".titlebar").addEventListener("dblclick", e => { if (!e.target.closest(".ctl")) el.classList.toggle("max"); });
  enableDrag(el);
});

function openWin(id, pos) {
  const w = wins[id], el = w.el;
  if (el.hidden) {
    el.hidden = false; el.classList.remove("min", "closing");
    el.style.left = pos[0] + "px"; el.style.top = pos[1] + "px";
    w.btn = document.createElement("button"); w.btn.className = "task"; w.btn.textContent = el.dataset.title;
    w.btn.onclick = () => (el.classList.contains("min") || !el.classList.contains("active")) ? restoreWin(id) : minWin(id);
    tasks.appendChild(w.btn);
  } else restoreWin(id);
  focusWin(id);
}
function focusWin(id) {
  Object.entries(wins).forEach(([k, w]) => { const on = k === id; w.el.classList.toggle("active", on); w.btn && w.btn.classList.toggle("active", on); });
  wins[id].el.style.zIndex = ++z;
}
function minWin(id) { const w = wins[id]; w.el.classList.add("min"); w.el.classList.remove("active"); w.btn.classList.remove("active"); }
function restoreWin(id) { wins[id].el.classList.remove("min"); focusWin(id); }
function closeWin(id) {
  const w = wins[id];
  w.el.classList.add("closing");
  setTimeout(() => { w.el.hidden = true; w.el.classList.remove("closing", "active", "max"); w.btn && w.btn.remove(); w.btn = null;
    if (id === "w-player") { audio.pause(); }
    if (id === "w-notepad") offerPlayer();
  }, 140);
}
function topActive() { return Object.keys(wins).filter(k => !wins[k].el.hidden && !wins[k].el.classList.contains("min")).sort((a, b) => wins[b].el.style.zIndex - wins[a].el.style.zIndex)[0]; }
function enableDrag(el) {
  const bar = el.querySelector(".titlebar");
  bar.addEventListener("pointerdown", e => {
    if (isMobile() || el.classList.contains("max") || e.target.closest(".ctl")) return;
    const dx = e.clientX - el.offsetLeft, dy = e.clientY - el.offsetTop;
    bar.setPointerCapture(e.pointerId);
    const move = ev => { el.style.left = Math.max(0, Math.min(innerWidth - 80, ev.clientX - dx)) + "px"; el.style.top = Math.max(0, Math.min(innerHeight - 60, ev.clientY - dy)) + "px"; };
    const up = () => { bar.removeEventListener("pointermove", move); bar.removeEventListener("pointerup", up); };
    bar.addEventListener("pointermove", move); bar.addEventListener("pointerup", up);
  });
}
const playerPos = () => [Math.max(0, innerWidth - 430), Math.max(0, innerHeight - 30 - 270)];
const center = (w, h, off = 0) => [Math.max(0, (innerWidth - w) / 2 + off), Math.max(0, (innerHeight - 30 - h) / 2 + off)];

/* ---------- Desktop interaction ---------- */
function onDouble(el, fn) { // reliable double-click / double-tap
  let last = 0;
  el.addEventListener("click", e => { const n = Date.now(); if (n - last < 450) { last = 0; fn(e); } else last = n; });
  el.addEventListener("keydown", e => { if (e.key === "Enter") fn(e); });
}
const folder = $("#folder-icon"), file = $("#file-icon"), openSel = $("#open-sel");
folder.addEventListener("click", () => folder.classList.add("sel"));
onDouble(folder, openExplorer);
file.addEventListener("click", () => { file.classList.add("sel"); openSel.disabled = false; });
onDouble(file, openLetter);
openSel.onclick = openLetter;
$("#desktop").addEventListener("pointerdown", e => { if (!e.target.closest(".icon,.win")) folder.classList.remove("sel"); });
$("#explorer-area").addEventListener("pointerdown", e => { if (!e.target.closest(".file")) { file.classList.remove("sel"); openSel.disabled = true; } });

function openExplorer() { openWin("w-explorer", center(520, 380, -30)); }
function openLetter() {
  openWin("w-notepad", [Math.max(0, (innerWidth - 600) / 2 - 140), Math.max(0, (innerHeight - 30 - 500) / 2)]);
  clearTimeout(letterTimer);
  letterTimer = setTimeout(offerPlayer, 2500); // player appears shortly after the letter opens
}
function offerPlayer() {
  clearTimeout(letterTimer);
  if (playerOffered) return;
  playerOffered = true;
  openWin("w-player", playerPos());
}

/* Start menu */
const sm = $("#startmenu");
$("#start").onclick = e => { e.stopPropagation(); sm.hidden = !sm.hidden; };
document.addEventListener("pointerdown", e => { if (!e.target.closest("#startmenu,#start")) sm.hidden = true; });
$("#sm-folder").onclick = () => { sm.hidden = true; folder.classList.add("sel"); openExplorer(); };

$("#sm-player").onclick = () => { sm.hidden = true; playerOffered = true; openWin("w-player", playerPos()); };

/* Escape closes the focused window */
document.addEventListener("keydown", e => { if (e.key === "Escape") { if (!sm.hidden) sm.hidden = true; else { const t = topActive(); t && closeWin(t); } } });

/* Clock */
const tick = () => $("#clock").textContent = new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
tick(); setInterval(tick, 10000);

/* ---------- Media player ---------- */
const audio = $("#audio"), seek = $("#seek"), vol = $("#vol");
const fmt = s => isFinite(s) ? Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0") : "0:00";
$("#btn-play").onclick = () => audio.play().catch(() => {});
$("#btn-pause").onclick = () => audio.pause();
audio.addEventListener("loadedmetadata", () => $("#t-dur").textContent = fmt(audio.duration));
audio.addEventListener("durationchange", () => $("#t-dur").textContent = fmt(audio.duration));
audio.addEventListener("timeupdate", () => { if (!seeking) seek.value = audio.duration ? audio.currentTime / audio.duration * 100 : 0; $("#t-cur").textContent = fmt(audio.currentTime); });
audio.addEventListener("ended", () => { seek.value = 0; audio.currentTime = 0; });
let seeking = false;
seek.addEventListener("input", () => { seeking = true; if (audio.duration) audio.currentTime = seek.value / 100 * audio.duration; });
seek.addEventListener("change", () => seeking = false);
vol.addEventListener("input", () => audio.volume = vol.value);
audio.volume = vol.value;
