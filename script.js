/* =========================================================
   ✏️ PERSONALIZE HERE
   ========================================================= */
const HER_NAME = "my libby";      // ← put her name or nickname here
const PASSWORD = "090126";

// "Little things I love about you" — add, remove or edit freely
const REASONS = [
  "The way you care for everyone around you",
  "How you always remember the little things",
  "Your laugh (it's contagious)",
  "How patient you are with me",
  "The way you make strangers feel welcome",
  "Your hugs fix everything",
  "How you cheer for the people you love",
  "You're gentle, but strong",
  "The way you look at me",
  "You make ordinary days feel special",
  "Your honesty and your big heart",
  "Simply… you being you",
];
const HEART_ICONS = ["💗", "💖", "💕", "💞", "💓", "💝"];

/* ========================================================= */

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

// Fill in her name everywhere (except greeting placeholders that say "You"/"love")
$$(".her-name").forEach((el) => {
  if (el.textContent === "My Love") el.textContent = HER_NAME;
});

/* ---------- screen navigation ---------- */
let unlocked = false;
function show(id) {
  if (!unlocked && id !== "gate") return;
  $$(".screen").forEach((s) => s.classList.remove("active"));
  $("#" + id).classList.add("active");
  window.scrollTo({ top: 0, behavior: "instant" });
  if (id === "scrapbook") observeSpreads();
}
document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-go]");
  if (btn) show(btn.dataset.go);
});

/* ---------- floating hearts ---------- */
const heartsBg = $("#hearts-bg");
function spawnHeart() {
  const h = document.createElement("span");
  h.className = "float-heart";
  h.textContent = HEART_ICONS[Math.floor(Math.random() * HEART_ICONS.length)];
  h.style.left = Math.random() * 100 + "vw";
  h.style.fontSize = 14 + Math.random() * 22 + "px";
  h.style.animationDuration = 7 + Math.random() * 7 + "s";
  heartsBg.appendChild(h);
  setTimeout(() => h.remove(), 15000);
}
setInterval(spawnHeart, 700);

/* ---------- password gate ---------- */
const boxes = $$("#pin-boxes input");
boxes[0].focus();

boxes.forEach((box, i) => {
  box.addEventListener("input", () => {
    box.value = box.value.replace(/\D/g, "").slice(-1);
    if (box.value && i < boxes.length - 1) boxes[i + 1].focus();
    if (boxes.every((b) => b.value)) $("#pw-form").requestSubmit();
  });
  box.addEventListener("keydown", (e) => {
    if (e.key === "Backspace" && !box.value && i > 0) boxes[i - 1].focus();
  });
  box.addEventListener("paste", (e) => {
    e.preventDefault();
    const digits = (e.clipboardData.getData("text") || "").replace(/\D/g, "").slice(0, 6);
    digits.split("").forEach((d, j) => (boxes[j].value = d));
    boxes[Math.min(digits.length, 5)].focus();
    if (digits.length === 6) $("#pw-form").requestSubmit();
  });
});

const wrongMsgs = [
  "Hmm, not quite 🙈",
  "Nope! Think harder, cutie 😘",
  "Close your eyes and remember 💭",
  "Hint: day · month · year 📅",
];
let tries = 0;

$("#pw-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const code = boxes.map((b) => b.value).join("");
  const card = $(".lock-card");
  if (code === PASSWORD) {
    unlocked = true;
    $(".lock-icon").textContent = "🔓";
    $(".lock-icon").style.transform = "scale(1.3)";
    $("#pw-msg").textContent = "Welcome, birthday girl 💖";
    setTimeout(() => show("surprise"), 900);
  } else {
    $("#pw-msg").textContent = wrongMsgs[Math.min(tries, wrongMsgs.length - 1)];
    tries++;
    card.classList.remove("shake");
    void card.offsetWidth;
    card.classList.add("shake");
    boxes.forEach((b) => (b.value = ""));
    boxes[0].focus();
  }
});

/* ---------- gift reveal ---------- */
$("#gift").addEventListener("click", () => {
  const gift = $("#gift");
  if (gift.classList.contains("opened")) return;
  gift.classList.add("opened");
  $(".tap-text", $("#surprise")).style.visibility = "hidden";
  burstConfetti();
  setTimeout(() => {
    gift.style.display = "none";
    $(".tap-text", $("#surprise")).style.display = "none";
    $("#reveal").classList.add("show");
  }, 900);
});

/* ---------- confetti ---------- */
const canvas = $("#confetti");
const ctx = canvas.getContext("2d");
let pieces = [];
function sizeCanvas() {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
}
sizeCanvas();
addEventListener("resize", sizeCanvas);

function burstConfetti() {
  const colors = ["#ff8fab", "#fb6f92", "#ffd6e0", "#e0c3fc", "#ffe066", "#ffffff"];
  for (let i = 0; i < 180; i++) {
    pieces.push({
      x: innerWidth / 2,
      y: innerHeight / 2,
      vx: (Math.random() - 0.5) * 16,
      vy: Math.random() * -16 - 4,
      size: 6 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * 360,
      vr: (Math.random() - 0.5) * 12,
      life: 0,
    });
  }
  if (pieces.length === 180) requestAnimationFrame(tick);
}
function tick() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  pieces.forEach((p) => {
    p.vy += 0.35;
    p.vx *= 0.99;
    p.x += p.vx;
    p.y += p.vy;
    p.rot += p.vr;
    p.life++;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate((p.rot * Math.PI) / 180);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
    ctx.restore();
  });
  pieces = pieces.filter((p) => p.y < canvas.height + 40 && p.life < 400);
  if (pieces.length) requestAnimationFrame(tick);
  else ctx.clearRect(0, 0, canvas.width, canvas.height);
}

/* ---------- scrapbook ---------- */
// photo fallbacks: show a cute placeholder if the image file isn't there
$$(".polaroid img").forEach((img) => {
  const fallback = () => {
    const ph = document.createElement("div");
    ph.className = "ph";
    ph.textContent = img.dataset.fallback || "💗";
    img.replaceWith(ph);
  };
  if (img.complete && img.naturalWidth === 0) fallback();
  else img.addEventListener("error", fallback);
});

let spreadObserver;
function observeSpreads() {
  if (spreadObserver) return;
  spreadObserver = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("visible");
          spreadObserver.unobserve(en.target);
        }
      }),
    { threshold: 0.2 }
  );
  $$(".spread").forEach((s) => spreadObserver.observe(s));
}

// little hearts that pop out of a card when it flips
function heartBurst(card) {
  for (let i = 0; i < 8; i++) {
    const h = document.createElement("span");
    h.className = "mini-heart";
    h.textContent = HEART_ICONS[Math.floor(Math.random() * HEART_ICONS.length)];
    const angle = (Math.PI * 2 * i) / 8 + Math.random() * 0.4;
    const dist = 70 + Math.random() * 40;
    h.style.setProperty("--dx", Math.cos(angle) * dist + "px");
    h.style.setProperty("--dy", Math.sin(angle) * dist + "px");
    card.appendChild(h);
    setTimeout(() => h.remove(), 950);
  }
}

const grid = $("#reason-grid");
REASONS.forEach((text, i) => {
  const b = document.createElement("button");
  b.className = "reason";
  b.innerHTML = `
    <div class="reason-inner">
      <div class="reason-front">${HEART_ICONS[i % HEART_ICONS.length]}</div>
      <div class="reason-back"></div>
    </div>`;
  $(".reason-back", b).textContent = text;
  b.addEventListener("click", () => {
    b.classList.toggle("flipped");
    if (b.classList.contains("flipped")) heartBurst(b);
  });
  grid.appendChild(b);
});

/* ---------- letter ---------- */
$("#letter-date").textContent = new Date().toLocaleDateString(undefined, {
  year: "numeric", month: "long", day: "numeric",
});

function dropPetals(count, spread) {
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const p = document.createElement("span");
      p.className = "petal";
      p.style.left = Math.random() * 100 + "vw";
      p.style.setProperty("--drift", (Math.random() - 0.5) * 200 + "px");
      p.style.animationDuration = 6 + Math.random() * 5 + "s";
      p.style.background = Math.random() < 0.5 ? "#ffb7c8" : "#ffd1dc";
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 12000);
    }, Math.random() * spread);
  }
}

$("#envelope").addEventListener("click", () => {
  const env = $("#envelope");
  if (env.classList.contains("open")) return;

  // 1. seal pops + flap opens
  env.classList.add("open");
  // 2. letter slides out of the envelope
  setTimeout(() => env.classList.add("pull"), 650);
  // 3. envelope drifts away
  setTimeout(() => $("#envelope-wrap").classList.add("leaving"), 1700);
  // 4. letter unfolds, then each paragraph fades in like fresh ink
  setTimeout(() => {
    $("#envelope-wrap").style.display = "none";
    const paper = $("#letter-paper");
    const paras = $$("p", paper);
    paras.forEach((p) => p.classList.add("ink"));
    paper.classList.add("show");
    window.scrollTo({ top: 0 });

    let t = 1100;
    paras.forEach((p) => {
      setTimeout(() => p.classList.add("in"), t);
      // longer paragraphs take a bit longer before the next one appears
      t += Math.min(2200, 600 + p.textContent.length * 7);
    });
    dropPetals(40, t);
  }, 2300);
});
