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
  "The way you light up a room",
  "How you cheer for the people you love",
  "You're gentle, but strong",
  "The way you look at me",
  "You make ordinary days feel special",
  "Your honesty and your big heart",
  "Simply… you being you",
];
const HEART_ICONS = ["💗", "💖", "💕", "💞", "💓", "💝"];

// 🛣️ MEMORY LANE
// The day you two started. Used for the "days together" counter (YYYY-MM-DD).
// Set it to "" to hide the counter.
const START_DATE = "2026-09-01";

// Each stop on memory lane, top to bottom. Change the dates, titles and stories freely.
//  - photos: one to three pictures from the photos folder. More than one makes a little pile.
//  - A stop whose photos are all missing is hidden, so you can add stops now
//    and drop the pictures in later (5.jpg, 6.jpg, ...).
const MEMORIES = [
  // ---- before we were "us" (photos 5.jpg – 9.jpg) ----
  {
    date: "the first hello",
    pin: "👋",
    title: "Where it all started",
    photos: [{ src: "photos/5.jpg", caption: "the beginning of everything" }],
    text: "Neither of us knew it yet, but this was the start of my favorite story. I'm so glad you said hi.",
  },
  {
    date: "getting to know you",
    pin: "💬",
    title: "Small talk that meant a lot",
    photos: [{ src: "photos/6.jpg", caption: "'THE COMPLIMENT'" }],
    text: "Only the two of us know how a 'compliment' went to a much more something about us.",
  },
  {
    date: "our first hangout DOCUMENTED (!!!)",
    pin: "🍜",
    title: "The first time we went out with pictures",
    photos: [{ src: "photos/7.jpg", caption: "trying to act cool (failed)" }],
    text: "I was so nervous and tried so hard to play it cool. You made it easy right away, like we'd known each other forever.",
  },
  {
    date: "late nights",
    pin: "🌙",
    title: "\"alis ka muna riz, bebe time muna\"",
    photos: [{ src: "photos/8.jpg", caption: "one more minute… (3 hours later)" }],
    text: "The time only when rizzy knows something about us. And supported us in our late night talks. I love you so much, my libby.",
  },
  {
    date: "almost us",
    pin: "🦋",
    title: "the day before us",
    photos: [{ src: "photos/9.jpg", caption: "the \"hint\"" }],
    text: "The moment you gave our friend a hint, but my stupid ahh didn't get it lolz",
  },
  // ---- the day it became official ----
  {
    date: "09 · 01 · 26",
    pin: "🌱",
    title: "The day we became us",
    photos: [{ src: "photos/2.jpg", caption: "officially us 💕" }],
    text: "I was so clueless about what your gonna say to me. \"Yakee, Ec, Super crunch\" and then you said it. I was so happy and I think I smiled for the rest of the day.",
  },
  {
    date: "10 · 01 · 26",
    pin: "🌱",
    title: "our first official \"us day\"",
    photos: [{ src: "photos/10.jpg", caption: "1st" }],
    text: "Our first month together, and I was still smiling from the day before. I can't believe how lucky I am to have you.",
  },
  {
    date: "coffee nights",
    pin: "☕",
    title: "Coffee under the string lights",
    photos: [{ src: "photos/1.jpg", caption: "that smile tho" }],
    text: "Iced drinks, fairy lights and talking about everything and nothing until way too late. You closed your eyes and smiled like this, and I think that's when I knew I was done for.",
  },
  {
    date: "11 · 01 · 26",
    pin: "💓",
    title: "2nd month together",
    photos: [{ src: "photos/11.jpg", caption: "2nd month" }],
    text: "Two months of being together, and I'm still amazed by how much I love you.",
  },
  {
    date: "a sunny afternoon",
    pin: "🌺",
    title: "Flowers for my flower",
    photos: [{ src: "photos/4.jpg", caption: "prettier than the flowers" }],
    text: "You saw the santan and just had to pick one. You get excited over the smallest, sweetest things, and that's one of my favorite things about you.",
  },
  {
    date: "lazy days",
    pin: "😝",
    title: "Being dumb together",
    photos: [{ src: "photos/3.jpg", caption: "we're so weird and I love it" }],
    text: "No plans, no makeup, no filter, just us being complete goofballs. These are the moments I'd replay forever if I could.",
  },
  // ✨ Add more! Drop the pictures in the photos folder and fill this in:
  {
    date: "our next memory",
    pin: "📸",
    title: "photobooths and silly faces",
    photos: [
      { src: "photos/12.jpg", caption: "first photobooth" },
      { src: "photos/13.jpg", caption: "second photobooth" },
      { src: "photos/14.jpg", caption: "third photobooth" },
    ],
  },
  {
    date: "more photobooths",
    pin: "📸",
    title: "photobooths and silly faces (part 2)",
    photos: [
      { src: "photos/15.jpg", caption: "fourth photobooth" },
      { src: "photos/16.jpg", caption: "fifth photobooth" },
      { src: "photos/17.jpg", caption: "sixth photobooth" },
    ],
  },
  {
    final: true,
    pin: "💞",
    title: "to be continued…",
    text: "This is only the first few pages. I can't wait to fill this lane with a lifetime more of us. Happy birthday, my love.",
  },
];

// 🎵 OUR SONG: the Spotify track (the part of the link after /track/ and before the ?)
const SPOTIFY_TRACK = "59PCn7ObERln3cPl84CGx6";

// 🍎 iPhone-style emoji on every device (set to false to use the device's own emoji)
const APPLE_EMOJI = true;

/* ========================================================= */

const $ =(s, el = document) => el.querySelector(s);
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
  if (id === "memories") { observeStops(); updateLaneFill(); }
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
    startMusic();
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

/* ---------- memory lane ---------- */
const lane = $("#lane");
MEMORIES.forEach((m, i) => {
  const stop = document.createElement("article");
  stop.className = "stop" + (m.final ? " final" : i % 2 ? " flip" : "");

  const pin = document.createElement("span");
  pin.className = "stop-pin";
  pin.textContent = m.pin || "💗";
  stop.appendChild(pin);

  if (!m.final && m.photos && m.photos.length) {
    const pile = document.createElement("div");
    pile.className = "stop-photos";
    let missing = 0;
    m.photos.slice(0, 3).forEach((ph, idx, arr) => {
      const fig = document.createElement("figure");
      fig.className = "mem-photo";
      const img = document.createElement("img");
      img.src = ph.src;
      img.alt = ph.caption || m.title;
      img.loading = "lazy";
      img.addEventListener("error", () => {
        fig.remove();
        if (++missing === arr.length) { stop.remove(); restripeStops(); } // no photos at all → hide the stop
        updateLaneFill();
      });
      fig.appendChild(img);
      if (ph.caption) {
        const cap = document.createElement("figcaption");
        cap.textContent = ph.caption;
        fig.appendChild(cap);
      }
      fig.addEventListener("click", () => openLightbox(ph.src, ph.caption || m.title));
      pile.appendChild(fig);
    });
    stop.appendChild(pile);
  }

  const card = document.createElement("div");
  card.className = "stop-card";
  if (m.date) {
    const d = document.createElement("span");
    d.className = "stop-date";
    d.textContent = m.date;
    card.appendChild(d);
  }
  const h = document.createElement("h2");
  h.textContent = m.title;
  const p = document.createElement("p");
  p.textContent = m.text;
  card.append(h, p);
  stop.appendChild(card);
  lane.appendChild(stop);
});

// keep stops alternating left / right even when some are hidden
function restripeStops() {
  $$(".stop:not(.final)", lane).forEach((s, i) => s.classList.toggle("flip", i % 2 === 1));
}

// days-together counter
if (START_DATE) {
  const start = new Date(START_DATE + "T00:00:00");
  const days = Math.floor((Date.now() - start) / 86400000);
  if (days >= 0) {
    $("#together-count").innerHTML = `<b>${days.toLocaleString()}</b> days of us (and counting) 💕`;
  }
}

let stopObserver;
function observeStops() {
  if (stopObserver) return;
  stopObserver = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("visible");
          stopObserver.unobserve(en.target);
        }
      }),
    { threshold: 0.25 }
  );
  $$(".stop").forEach((s) => stopObserver.observe(s));
}

// the pink line "draws" itself down the lane as you scroll
function updateLaneFill() {
  if (!$("#memories").classList.contains("active")) return;
  const r = lane.getBoundingClientRect();
  const progress = Math.min(1, Math.max(0, (innerHeight * 0.6 - r.top) / r.height));
  $("#lane-fill").style.height = progress * 100 + "%";
}
addEventListener("scroll", updateLaneFill, { passive: true });
addEventListener("resize", updateLaneFill);

// tap a photo to see it big
const lightbox = $("#lightbox");
function openLightbox(src, caption) {
  $("#lightbox-img").src = src;
  $("#lightbox-cap").textContent = caption || "";
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
}
function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
}
lightbox.addEventListener("click", closeLightbox);
addEventListener("keydown", (e) => { if (e.key === "Escape") closeLightbox(); });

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

/* ---------- our song (Spotify player) ---------- */
let spotify; // set once the Spotify player is ready
const spotifyApi = document.createElement("script");

window.onSpotifyIframeApiReady = (api) => {
  api.createController(
    $("#spotify-embed"),
    { uri: "spotify:track:" + SPOTIFY_TRACK, width: "100%", height: 80 },
    (controller) => {
      controller.addListener("ready", () => {
        spotify = controller;
        if (unlocked) spotify.play();
      });
    }
  );
};
// Spotify's script couldn't load: use the plain player instead
spotifyApi.onerror = () => {
  const f = document.createElement("iframe");
  f.src = "https://open.spotify.com/embed/track/" + SPOTIFY_TRACK;
  f.title = "Our song on Spotify";
  f.width = "100%";
  f.height = 80;
  f.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
  $("#spotify-embed").replaceWith(f);
};
spotifyApi.src = "https://open.spotify.com/embed/iframe-api/v1";
document.body.appendChild(spotifyApi);

// called when she unlocks the page. If the browser blocks autoplay, she just taps play.
function startMusic() {
  document.body.classList.add("has-player");
  if (spotify) spotify.play();
}

/* ---------- iPhone-style emoji ---------- */
// Swaps every emoji on the page for Apple's emoji pictures, so it looks the same
// on Android / Windows as on an iPhone. If a picture can't load, the normal emoji stays.
const EMOJI_CDN = "https://cdn.jsdelivr.net/npm/emoji-datasource-apple@15.0.1/img/apple/64/";
const EMOJI_RE = /\p{Extended_Pictographic}(?:️|\p{Emoji_Modifier}|‍\p{Extended_Pictographic}️?)*/gu;
const EMOJI_SKIP = "script, style, textarea, input, title, .env-seal, .no-emoji";

function emojiCode(e, keepFE0F) {
  return [...e]
    .map((c) => c.codePointAt(0).toString(16))
    .filter((h) => keepFE0F || h !== "fe0f")
    .join("-");
}

const failedEmoji = new Set(); // couldn't load: leave these as normal emoji

function makeEmojiImg(e) {
  const img = document.createElement("img");
  img.className = "emoji";
  img.alt = e;
  img.draggable = false;
  img.decoding = "async";
  const withFE0F = emojiCode(e, true);
  const without = emojiCode(e, false);
  img.src = EMOJI_CDN + withFE0F + ".png";
  img.addEventListener("error", function retry() {
    if (withFE0F !== without && img.src.endsWith(withFE0F + ".png")) {
      img.src = EMOJI_CDN + without + ".png"; // some files are named without the FE0F
    } else {
      img.removeEventListener("error", retry);
      failedEmoji.add(e);
      img.replaceWith(document.createTextNode(e)); // give up → normal emoji
    }
  });
  return img;
}

function emojify(root) {
  if (root.nodeType === 3) {
    const t = root.nodeValue;
    EMOJI_RE.lastIndex = 0;
    if (!EMOJI_RE.test(t) || !root.parentNode || root.parentNode.closest?.(EMOJI_SKIP)) return;
    const frag = document.createDocumentFragment();
    let last = 0;
    t.replace(EMOJI_RE, (m, i) => {
      if (failedEmoji.has(m)) return;
      if (i > last) frag.appendChild(document.createTextNode(t.slice(last, i)));
      frag.appendChild(makeEmojiImg(m));
      last = i + m.length;
    });
    if (!frag.childNodes.length) return; // nothing to swap
    if (last < t.length) frag.appendChild(document.createTextNode(t.slice(last)));
    root.replaceWith(frag);
    return;
  }
  if (root.nodeType !== 1 || root.matches(EMOJI_SKIP)) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(emojify);
}

if (APPLE_EMOJI) {
  emojify(document.body);
  // also catch everything added later (floating hearts, messages, memory lane…)
  new MutationObserver((muts) =>
    muts.forEach((m) => {
      if (m.type === "characterData") emojify(m.target);
      else m.addedNodes.forEach(emojify);
    })
  ).observe(document.body, { childList: true, subtree: true, characterData: true });
}
