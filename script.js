/* =============================================
   Bible Reminder — script.js
   Features: typewriter effect, time greeting,
   rotating verses, particle canvas, confetti,
   blessing generator, cross click animation
   ============================================= */

/* ─────────────────────────────────────────────
   1. DATA  (Arrays & Objects)
───────────────────────────────────────────── */

// Bible verses array — each object holds text and reference
const verses = [
  { text: "For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you, plans to give you hope and a future.", ref: "Jeremiah 29:11" },
  { text: "I can do all things through Christ who strengthens me.", ref: "Philippians 4:13" },
  { text: "The Lord is my shepherd; I shall not want.", ref: "Psalm 23:1" },
  { text: "Trust in the Lord with all your heart and lean not on your own understanding.", ref: "Proverbs 3:5" },
  { text: "Be strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go.", ref: "Joshua 1:9" },
  { text: "And we know that in all things God works for the good of those who love him.", ref: "Romans 8:28" },
  { text: "The Lord is close to the brokenhearted and saves those who are crushed in spirit.", ref: "Psalm 34:18" },
  { text: "For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life.", ref: "John 3:16" },
  { text: "Your word is a lamp for my feet, a light on my path.", ref: "Psalm 119:105" },
  { text: "Come to me, all you who are weary and burdened, and I will give you rest.", ref: "Matthew 11:28" },
];

// Blessings array — shown when button is clicked
const blessings = [
  "May the peace of God, which surpasses all understanding, guard your heart and mind. 🕊️",
  "The Lord bless you and keep you; the Lord make his face shine on you and be gracious to you. ✨",
  "May you be rooted and established in love, and know how wide and long and high and deep is the love of Christ. 💛",
  "May the God of hope fill you with all joy and peace as you trust in him. 🌟",
  "May grace and peace be multiplied to you in the knowledge of God and of Jesus our Lord. 🙏",
  "Go in peace, Precious. You are seen, known, and deeply loved by the Almighty. ❤️",
];

/* ─────────────────────────────────────────────
   2. DOM REFERENCES
───────────────────────────────────────────── */
const greetingEl      = document.getElementById('greeting');
const messageEl       = document.getElementById('message');
const cursorEl        = document.getElementById('cursor');
const subtitleEl      = document.getElementById('subtitle');
const verseCard       = document.getElementById('verse-card');
const verseTextEl     = document.getElementById('verse-text');
const verseRefEl      = document.getElementById('verse-ref');
const verseProgress   = document.getElementById('verse-progress');
const btnBlessing     = document.getElementById('btn-blessing');
const blessingToast   = document.getElementById('blessing-toast');
const blessingText    = document.getElementById('blessing-text');
const crossWrap       = document.getElementById('cross-wrap');
const particleCanvas  = document.getElementById('particles');
const confettiCanvas  = document.getElementById('confetti-canvas');

/* ─────────────────────────────────────────────
   3. GREETING — changes based on time of day
───────────────────────────────────────────── */
function setGreeting() {
  const hour = new Date().getHours();
  let text = '';

  if (hour >= 5 && hour < 12) {
    text = 'Good morning, Precious! ☀️';
  } else if (hour >= 12 && hour < 17) {
    text = 'Good afternoon, Precious! 🌤️';
  } else if (hour >= 17 && hour < 21) {
    text = 'Good evening, Precious! 🌅';
  } else {
    text = 'Still up, Precious? 🌙';
  }

  greetingEl.textContent = text;
}

/* ─────────────────────────────────────────────
   4. TYPEWRITER EFFECT
───────────────────────────────────────────── */
const FULL_MESSAGE = 'Go and Read your Bible, Precious!';
const SUBTITLE_TEXT = 'His Word is light, life, and love for your soul.';

let charIndex = 0;
let typingDone = false;

function typeWriter() {
  if (charIndex < FULL_MESSAGE.length) {
    const char = FULL_MESSAGE[charIndex];

    // When we reach "Precious!" wrap it in a gold span
    if (charIndex === FULL_MESSAGE.indexOf('Precious!')) {
      // Close normal text, open gold span
      messageEl.innerHTML =
        FULL_MESSAGE.slice(0, charIndex) +
        '<span class="precious">' +
        FULL_MESSAGE.slice(charIndex, charIndex + 1) +
        '</span>';
    } else if (charIndex > FULL_MESSAGE.indexOf('Precious!')) {
      const base = FULL_MESSAGE.slice(0, FULL_MESSAGE.indexOf('Precious!'));
      const gold = FULL_MESSAGE.slice(FULL_MESSAGE.indexOf('Precious!'), charIndex + 1);
      messageEl.innerHTML = base + '<span class="precious">' + gold + '</span>';
    } else {
      messageEl.textContent = FULL_MESSAGE.slice(0, charIndex + 1);
    }

    charIndex++;
    // Vary the typing speed slightly for a natural feel
    const delay = char === ',' || char === '!' ? 180 : 60 + Math.random() * 40;
    setTimeout(typeWriter, delay);

  } else {
    // Typing complete — hide cursor, show subtitle
    typingDone = true;
    cursorEl.classList.add('hidden');
    showSubtitle();
    showVerseCard();
  }
}

/* ─────────────────────────────────────────────
   5. SUBTITLE — fades in after typewriter done
───────────────────────────────────────────── */
function showSubtitle() {
  let i = 0;
  subtitleEl.textContent = '';
  subtitleEl.classList.add('visible');

  const interval = setInterval(() => {
    subtitleEl.textContent += SUBTITLE_TEXT[i];
    i++;
    if (i >= SUBTITLE_TEXT.length) clearInterval(interval);
  }, 35);
}

/* ─────────────────────────────────────────────
   6. ROTATING VERSES
───────────────────────────────────────────── */
let verseIndex     = 0;
let verseProgress$ = 0;
const VERSE_DURATION = 8000;  // ms per verse
let verseTimer     = null;
let progressTimer  = null;

function showVerseCard() {
  verseCard.classList.add('visible');
  showVerse(verseIndex);
  startVerseProgress();
}

function showVerse(index) {
  // Fade out
  verseTextEl.classList.add('fade');
  verseRefEl.classList.add('fade');

  setTimeout(() => {
    verseTextEl.textContent = verses[index].text;
    verseRefEl.textContent  = '— ' + verses[index].ref;
    // Fade back in
    verseTextEl.classList.remove('fade');
    verseRefEl.classList.remove('fade');
  }, 400);
}

function startVerseProgress() {
  verseProgress$ = 0;
  verseProgress.style.width = '0%';

  clearInterval(progressTimer);
  clearTimeout(verseTimer);

  // Animate the progress bar smoothly using setInterval
  const steps    = 100;
  const interval = VERSE_DURATION / steps;

  progressTimer = setInterval(() => {
    verseProgress$ += 1;
    verseProgress.style.width = verseProgress$ + '%';

    if (verseProgress$ >= 100) {
      clearInterval(progressTimer);
    }
  }, interval);

  // After duration, move to next verse
  verseTimer = setTimeout(() => {
    verseIndex = (verseIndex + 1) % verses.length;
    showVerse(verseIndex);
    startVerseProgress();
  }, VERSE_DURATION);
}

/* ─────────────────────────────────────────────
   7. BLESSING BUTTON
───────────────────────────────────────────── */
let blessingIndex = 0;

function showBlessing() {
  blessingText.textContent = blessings[blessingIndex];
  blessingToast.classList.remove('hidden');

  // Re-trigger animation
  blessingToast.style.animation = 'none';
  void blessingToast.offsetWidth;
  blessingToast.style.animation = '';

  blessingIndex = (blessingIndex + 1) % blessings.length;
  launchConfetti();
}

/* ─────────────────────────────────────────────
   8. CROSS CLICK — ring animation + mini verse jump
───────────────────────────────────────────── */
function handleCrossClick() {
  // Ring animation
  crossWrap.classList.remove('ring');
  void crossWrap.offsetWidth;
  crossWrap.classList.add('ring');

  // Jump to next verse immediately
  clearInterval(progressTimer);
  clearTimeout(verseTimer);
  verseIndex = (verseIndex + 1) % verses.length;
  showVerse(verseIndex);
  startVerseProgress();

  // Mini burst of particles
  burstParticles(5);
}

/* ─────────────────────────────────────────────
   9. PARTICLE BACKGROUND (canvas)
───────────────────────────────────────────── */
const pCtx    = particleCanvas.getContext('2d');
let particles = [];

function resizeParticleCanvas() {
  particleCanvas.width  = window.innerWidth;
  particleCanvas.height = window.innerHeight;
}

// Each particle is an object with position, velocity, size, opacity
function createParticle() {
  return {
    x:       Math.random() * particleCanvas.width,
    y:       Math.random() * particleCanvas.height,
    size:    Math.random() * 2 + 0.5,
    speedX:  (Math.random() - 0.5) * 0.3,
    speedY:  -Math.random() * 0.5 - 0.1,
    opacity: Math.random() * 0.6 + 0.1,
    color:   Math.random() > 0.5 ? '#c9a84c' : '#fdf6e3',
  };
}

function initParticles() {
  particles = [];
  // Use a loop to create initial particles
  for (let i = 0; i < 80; i++) {
    particles.push(createParticle());
  }
}

function burstParticles(count) {
  for (let i = 0; i < count; i++) {
    particles.push(createParticle());
  }
}

function animateParticles() {
  pCtx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);

  // Loop through each particle to update and draw it
  particles.forEach((p, index) => {
    p.x += p.speedX;
    p.y += p.speedY;
    p.opacity -= 0.0008;

    // If particle fades out or goes off screen, recycle it
    if (p.opacity <= 0 || p.y < -10) {
      particles[index] = createParticle();
      particles[index].y = particleCanvas.height + 5;
    }

    pCtx.beginPath();
    pCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    pCtx.fillStyle = p.color;
    pCtx.globalAlpha = p.opacity;
    pCtx.fill();
  });

  pCtx.globalAlpha = 1;
  requestAnimationFrame(animateParticles);
}

/* ─────────────────────────────────────────────
   10. CONFETTI (canvas)
───────────────────────────────────────────── */
const cCtx      = confettiCanvas.getContext('2d');
let confettis   = [];
let confettiRunning = false;

function resizeConfettiCanvas() {
  confettiCanvas.width  = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}

const CONFETTI_COLORS = ['#c9a84c', '#e8c97a', '#fdf6e3', '#a78bfa', '#c97a7a', '#7adfc9'];

function createConfettiPiece() {
  return {
    x:       Math.random() * confettiCanvas.width,
    y:       -10,
    w:       Math.random() * 8 + 4,
    h:       Math.random() * 4 + 2,
    color:   CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
    speedY:  Math.random() * 3 + 1.5,
    speedX:  (Math.random() - 0.5) * 2,
    angle:   Math.random() * Math.PI * 2,
    spin:    (Math.random() - 0.5) * 0.15,
    opacity: 1,
  };
}

function launchConfetti() {
  confettis = [];
  // Loop to create confetti pieces
  for (let i = 0; i < 80; i++) {
    const piece = createConfettiPiece();
    piece.y = -Math.random() * 200;  // stagger start heights
    confettis.push(piece);
  }

  if (!confettiRunning) {
    confettiRunning = true;
    animateConfetti();
  }
}

function animateConfetti() {
  cCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

  let allDone = true;

  confettis.forEach(p => {
    if (p.y < confettiCanvas.height + 20) {
      allDone = false;
      p.y      += p.speedY;
      p.x      += p.speedX;
      p.angle  += p.spin;
      p.opacity = Math.max(0, p.opacity - 0.005);

      cCtx.save();
      cCtx.translate(p.x, p.y);
      cCtx.rotate(p.angle);
      cCtx.globalAlpha = p.opacity;
      cCtx.fillStyle   = p.color;
      cCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      cCtx.restore();
    }
  });

  if (!allDone) {
    requestAnimationFrame(animateConfetti);
  } else {
    confettiRunning = false;
    cCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  }
}

/* ─────────────────────────────────────────────
   11. EVENT LISTENERS
───────────────────────────────────────────── */
btnBlessing.addEventListener('click', showBlessing);
crossWrap.addEventListener('click', handleCrossClick);

window.addEventListener('resize', () => {
  resizeParticleCanvas();
  resizeConfettiCanvas();
});

/* ─────────────────────────────────────────────
   12. INIT — kick everything off
───────────────────────────────────────────── */
function init() {
  resizeParticleCanvas();
  resizeConfettiCanvas();
  setGreeting();
  initParticles();
  animateParticles();

  // Start typewriter after a short delay
  setTimeout(typeWriter, 800);
}

init();