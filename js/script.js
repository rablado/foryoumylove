/* ===== PERSONALISE HERE ===== */
const CONFIG = {
  birthday: "2027-01-01T00:00:00+03:00", // Riyadh time
  greeting: "And just like that, another year of you exists in this world.\nHappy Birthday, my love.",
  letter: `happy birthday my nehan

i pray to god this year will bring you so much joy and fulfillment, to surround you only with kind hearted and good people who will appreciate you and care for you; to give you strength to battle every challenge that comes your way. may Allah bless you and protect you from every harm
i cannot wait to be part of it all, this year and every one after. you are my everything. i love you beyond the bounds of love

love now and always
   your wife ♡`,
  wish: "And if I could make one wish today, it would be to celebrate countless more birthdays with you."
};
const story1 = `We were so young when we met,
still discovering who we were,
and slowly learning what love truly meant.

It wasn’t always easy. I wasn’t strong enough to hold us together,
and at times, everything came crashing down, tearing us apart.

Yet somehow… even when I was farthest from you,
my heart never forgot you.
I carried a quiet homesickness for a place that no longer felt like mine—
until you returned to me, even through the ugly and the broken.`;
const story2 = `And now, my heart is finally home.
Back to you.

I dare to ask something of you once again:

Will you stay by my side through it all? will you be patient?
Will you face whatever comes with me?
for the rest of this life
and every one beyond it?`;
const poem = `Unable are the Loved to die
For Love is Immortality,
Nay, it is Deity.
— Emily Dickinson

And so your soul shall never fade,
for my love will cradle you through eternity.
I love you Nehan.

yours, Aisha.`;

const $ = id => document.getElementById(id);
const show = id => document.querySelectorAll(".scene").forEach(s => s.classList.toggle("active", s.id === id));

/* typewriter (a new call cancels the old one on the same element) */
const timers = {};
function type(el, text, done) {
  clearTimeout(timers[el.id]); el.textContent = ""; let i = 0;
  (function step() {
    el.textContent = text.slice(0, ++i);
    if (i < text.length) timers[el.id] = setTimeout(step, 35); else done && done();
  })();
}

/* music */
const bg = $("bgMusic"), song2 = $("song2"), voice = $("voice"), song3 = $("song3"), song4 = $("song4");
let current = bg, unlocked = false;
bg.volume = .5; const canFade = bg.volume === .5; // false on iPhone
function fade(el, to, ms = 1500) {
  clearInterval(el.f);
  const from = el.volume; let n = 0;
  el.f = setInterval(() => {
    el.volume = Math.min(1, Math.max(0, from + (to - from) * ++n / 25));
    if (n >= 25) { clearInterval(el.f); if (!to) el.pause(); }
  }, ms / 25);
}
function start() { if (current.paused) current.play().catch(() => {}); }
bg.volume = .8; start(); // browsers may block this until the first tap
document.addEventListener("click", () => {
  if (unlocked) return; unlocked = true;
  [bg, song2, song3, song4, voice].filter(a => a !== current).forEach(a => { a.muted = true; a.play().then(() => { a.pause(); a.currentTime = 0; a.muted = false; }).catch(() => {}); });
  start();
});
// second birthday song follows the first
song2.onended = () => {
  if (current !== song2) return;
  current = song3; song3.muted = false;
  if (canFade) song3.volume = song2.volume;
  if (canFade || voice.paused) start(); // iPhone: wait until the voice message ends
};
function secondSong() {
  current = song2; song2.muted = false;
  if (canFade) { fade(bg, 0); song2.volume = 0; start(); fade(song2, .8); }
  else { bg.pause(); start(); }
}

/* ===== particles: stars, snow, fireworks, meteors ===== */
const cv = $("fx"), c = cv.getContext("2d");
let W, H, mode = "stars", bits = [], sparks = [];
function size() { W = cv.width = innerWidth; H = cv.height = innerHeight; }
addEventListener("resize", size); size();
function setMode(m) {
  mode = m;
  bits = Array.from({ length: 110 }, () => ({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 2 + .6, s: Math.random() * .8 + .2 }));
}
function dot(x, y, r, col, a = 1) { c.globalAlpha = a; c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
function burst(x, y) {
  const col = `hsl(${Math.random() * 360},90%,70%)`;
  for (let i = 0; i < 60; i++) {
    const a = Math.random() * 6.28, v = Math.random() * 4 + 1;
    sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, col, g: .04 });
  }
}
function meteors() {
  for (let i = 0; i < 25; i++) setTimeout(() => sparks.push({ x: Math.random() * W * 1.3, y: -10, vx: -7, vy: 7, life: 1.5, col: "#fff3c4", g: 0, tail: true }), i * 160);
}
(function draw(t = 0) {
  c.clearRect(0, 0, W, H);
  for (const p of bits) {
    p.y += mode === "snow" ? p.s * 1.4 : mode === "gold" ? -p.s : p.s * .15;
    p.x += Math.sin(t / 1500 + p.r * 9) * .3;
    if (p.y > H) p.y = 0; if (p.y < 0) p.y = H;
    dot(p.x, p.y, p.r, mode === "gold" ? "#ffd56b" : "#fff", mode === "snow" ? .8 : .5 + .5 * Math.sin(t / 600 + p.x));
  }
  sparks = sparks.filter(s => s.life > 0);
  for (const s of sparks) {
    s.x += s.vx; s.y += s.vy; s.vy += s.g; s.life -= .012;
    dot(s.x, s.y, 2.2, s.col, Math.min(1, s.life));
    if (s.tail) for (let k = 1; k < 12; k++) dot(s.x - s.vx * k, s.y - s.vy * k, 2, s.col, Math.max(0, s.life - k / 12));
  }
  requestAnimationFrame(draw);
})();
setMode("stars");

/* ===== countdown ===== */
const test = new URLSearchParams(location.search).get("test"); // ?test=10
const target = test ? Date.now() + test * 1000 : new Date(CONFIG.birthday).getTime();
let done = false;
function tick() {
  const s = Math.max(0, Math.ceil((target - Date.now()) / 1000));
  $("count").innerHTML = [[s / 86400, "days"], [s / 3600 % 24, "hours"], [s / 60 % 60, "minutes"], [s % 60, "seconds"]]
    .map(([v, l]) => `<div><b>${Math.floor(v)}</b>${l}</div>`).join("");
  if (!s && !done) {
    done = true; secondSong();
    $("gift").disabled = false; $("gift").textContent = "Click me, birthday boy";
    const fw = setInterval(() => burst(Math.random() * W, Math.random() * H * .6), 350);
    setTimeout(() => clearInterval(fw), 7000);
  }
}
tick(); setInterval(tick, 500);

/* ===== envelope and your letter ===== */
$("envelope").onclick = () => {
  $("envelope").classList.add("open");
  setTimeout(() => {
    $("letterWindow").hidden = false; $("choices").hidden = true; $("continueBtn").hidden = false;
    type($("story"), story1);
  }, 900);
};
$("closeLetter").onclick = () => { $("letterWindow").hidden = true; $("envelope").classList.remove("open"); };
$("continueBtn").onclick = () => { type($("story"), story2); $("continueBtn").hidden = true; $("choices").hidden = false; };
$("no").onpointerenter = $("no").onclick = e => {
  e.target.style.left = Math.random() * 160 - 80 + "px";
  e.target.style.top = Math.random() * 80 - 40 + "px";
};
$("yes").onclick = () => { $("choices").hidden = true; type($("story"), poem); for (let i = 0; i < 5; i++) burst(Math.random() * W, Math.random() * H); };

/* ===== chapters ===== */
$("gift").onclick = () => { $("letterWindow").hidden = true; show("reveal"); setMode("gold"); type($("greeting"), CONFIG.greeting); };

let stage = "walking";
const sc = $("street"), later = (ms, f) => setTimeout(f, ms);
const arm = d => $("arm").setAttribute("d", d);
const step = (...k) => sc.classList.add(...k);
const hint = t => $("hint").textContent = t;

// she leans in from the hips; her arm follows her shoulder
function lean(on) {
  sc.classList.toggle("lean", on);
  $("herArm").setAttribute("d", on ? "M234 333L236 358L236 370" : "M218 327L224 355L236 370");
}

/* scenery */
let city = "", trees = "", blooms = "";
for (let i = -6; i < 14; i++) {
  const x = i * 62, y = 250 + Math.abs(i * 37 % 90);
  city += `<path d="M${x} 430V${y}l29-22 29 22V430Z" fill="#171d45"/><path d="M${x} ${y}l29-22 29 22" stroke="#cdd6ff" stroke-width="4" fill="none"/>`;
  for (let r = 0; r < 4; r++) for (let k = 0; k < 2; k++)
    city += `<rect x="${x + 12 + k * 24}" y="${y + 14 + r * 30}" width="10" height="15" fill="${(i + r * 3 + k) % 3 ? "#0d1233" : "#ffcf7d"}"/>`;
}
[-90, 8, 108, 345, 430].forEach(x => { for (let i = 0; i < 4; i++) trees += `<path d="M${x} ${285 + i * 28}l-${18 + i * 8} 50h${36 + i * 16}Z" fill="#10233a" stroke="#b9c6ee" stroke-width="1.5"/>`; });
[[-13,-40],[0,-48],[13,-39],[-6,-32],[7,-30]].forEach(([x, y]) => blooms += `<circle cx="${x}" cy="${y}" r="8" fill="#4f7dff"/><path d="M${x - 4} ${y}a4 4 0 1 1 4 4a2 2 0 1 1 0-4" stroke="#bcd0ff" fill="none"/>`);
$("city").innerHTML = city; $("trees").innerHTML = trees; $("blooms").innerHTML = blooms;

$("toStreet").onclick = () => {
  show("street"); setMode("snow"); step("far");
  later(1600, () => sc.classList.remove("far"));
  later(7800, () => { stage = "arrived"; hint("Tap the cake"); });
};

/* he takes the flowers, sits with the cake, then blows */
let stream, audioCtx, micReady;
$("cake").onclick = async () => {
  if (stage !== "arrived") return;
  stage = "moving"; hint("");
  if (canFade) fade(current, .25);
  step("zoom", "take"); arm("M264 325L230 345L190 352");
  later(1800, () => { step("put"); arm("M264 325L290 355L308 372"); });
  later(3600, () => { step("sit"); arm("M264 325L284 357L264 364"); });
  later(5200, () => { stage = "cake"; listenForBlow(); });
  later(11000, () => { if (stage === "cake") $("manual").hidden = false; });
  audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  audioCtx.resume();
  micReady = navigator.mediaDevices
    ? navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } }).catch(() => null)
    : Promise.resolve(null);
};
async function listenForBlow() {
  hint("Waiting for the microphone…");
  stream = await micReady; // waits, even if "Allow" is tapped late
  if (stage !== "cake") return stream && stream.getTracks().forEach(t => t.stop());
  if (!stream) { $("manual").hidden = false; return hint("Microphone blocked. Use the button."); }
  if (canFade) fade(current, .08, 500);
  start();
  await audioCtx.resume();
  const an = audioCtx.createAnalyser(); an.fftSize = 1024;
  audioCtx.createMediaStreamSource(stream).connect(an);
  const data = new Float32Array(an.fftSize);
  let frames = 0, base = 0, hits = 0;
  (function listen() {
    if (stage !== "cake") return;
    an.getFloatTimeDomainData(data);
    const level = Math.sqrt(data.reduce((a, v) => a + v * v, 0) / data.length); // loudness
    if (frames++ < 60) base += level / 60; // first second: background noise
    else {
      const need = Math.min(.2, Math.max(.04, base * 2.5)); // lower these if still too hard
      hits = level > need ? hits + 1 : Math.max(0, hits - 1);
      const n = Math.min(8, Math.round(level / need * 8));
      hint("Make a wish, then blow " + "●".repeat(n) + "○".repeat(8 - n));
    }
    if (hits > 8) blowOut(); else requestAnimationFrame(listen);
  })();
}
$("manual").onclick = blowOut;
function blowOut() {
  if (stage !== "cake") return;
  stage = "blown"; $("manual").hidden = true;
  stream && stream.getTracks().forEach(t => t.stop());
  step("out"); meteors(); hint("");
  later(4000, () => { stage = "letter"; if (canFade) fade(current, .8); hint("Now tap the letter"); });
}

/* he reaches out and opens the letter */
$("note").onclick = () => {
  if (stage !== "letter") return;
  stage = "reading"; hint(""); step("down"); arm("M264 325L292 350L310 370");
  later(1300, () => { step("read"); arm("M264 325L282 355L272 362"); });
  later(3200, () => { $("modal").hidden = false; type($("bdayText"), CONFIG.letter); });
};
$("toBench").onclick = () => {
  stage = "bench"; $("modal").hidden = true;
  sc.classList.remove("read"); step("rest"); lean(true); arm("M264 325L254 355L240 368");
  later(2500, () => hint("Tap the little heart"));
};

/* voice message, then they stay together */
$("heart").onclick = () => {
  if (stage !== "bench") return;
  stage = "voice"; lean(false); hint("");
  if (canFade) fade(current, .12); else current.pause();
  voice.currentTime = 0;
  voice.play().catch(() => { stage = "bench"; hint("Voice message not found"); });
};
voice.onended = () => {
  stage = "bench"; lean(true);
  clearInterval(current.f); current.pause(); // next: the song after your voice
  current = song4; song4.muted = false;
  if (canFade) song4.volume = .8;
  start();
  later(20000, () => $("toFinal").hidden = false);
};
// the last wish appears line by line, behind the bench
$("toFinal").onclick = () => {
  $("toFinal").hidden = true; hint("");
  const lines = CONFIG.wish.match(/.{1,28}(\s|$)|\S+(\s|$)/g);
  $("skyWish").innerHTML = lines.map((l, i) =>
    `<text x="222" y="${140 + i * 30}" style="animation-delay:${i * 1.2}s">${l.trim().replace(/&/g, "&amp;").replace(/</g, "&lt;")}</text>`).join("");
};
