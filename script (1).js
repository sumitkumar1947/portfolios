/* ================================
   SUMIT KUMAR PORTFOLIO — SCRIPT.JS
================================ */

// =============================
// PARTICLE CANVAS — PHYSICS BG
// =============================
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');

let particles = [];
let connections = [];
let animFrame;
let mouse = { x: null, y: null, radius: 150 };

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

window.addEventListener('resize', () => {
  resizeCanvas();
  initParticles();
});

window.addEventListener('mousemove', (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

resizeCanvas();

class Particle {
  constructor() {
    this.reset();
  }

  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.vx = (Math.random() - 0.5) * 0.4;
    this.vy = (Math.random() - 0.5) * 0.4;
    this.radius = Math.random() * 1.5 + 0.5;
    this.alpha = Math.random() * 0.5 + 0.1;
    this.color = Math.random() > 0.7 ? '#00e5ff' : '#0066ff';
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;

    // Mouse interaction
    if (mouse.x && mouse.y) {
      const dx = this.x - mouse.x;
      const dy = this.y - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < mouse.radius) {
        const force = (mouse.radius - dist) / mouse.radius;
        this.x += dx * force * 0.02;
        this.y += dy * force * 0.02;
      }
    }

    if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
    if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
  }

  draw() {
    ctx.save();
    ctx.globalAlpha = this.alpha;
    ctx.fillStyle = this.color;
    ctx.shadowBlur = 6;
    ctx.shadowColor = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function initParticles() {
  const count = Math.floor((canvas.width * canvas.height) / 12000);
  particles = Array.from({ length: Math.min(count, 120) }, () => new Particle());
}

function drawConnections() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const maxDist = 140;

      if (dist < maxDist) {
        const alpha = (1 - dist / maxDist) * 0.12;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = '#00e5ff';
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
        ctx.restore();
      }
    }
  }
}

// Draw floating equations
const equations = [
  'E = mc²', 'ψ = Σcₙφₙ', 'ΔxΔp ≥ ℏ/2',
  '∇·E = ρ/ε₀', 'F = qE + qv×B',
  'Ĥψ = Eψ', 'i·ℏ·∂ψ/∂t = Ĥψ',
  'S = k ln Ω', '∇²φ = -ρ/ε₀'
];

const floatingEqs = equations.map((eq, i) => ({
  text: eq,
  x: (i * 170 + Math.random() * 100) % canvas.width,
  y: Math.random() * canvas.height,
  vy: -(0.2 + Math.random() * 0.3),
  alpha: 0.04 + Math.random() * 0.06,
  fontSize: 11 + Math.random() * 4
}));

function drawEquations() {
  floatingEqs.forEach(eq => {
    ctx.save();
    ctx.globalAlpha = eq.alpha;
    ctx.fillStyle = '#00e5ff';
    ctx.font = `${eq.fontSize}px 'Space Mono', monospace`;
    ctx.fillText(eq.text, eq.x, eq.y);
    ctx.restore();
    eq.y += eq.vy;
    if (eq.y < -30) {
      eq.y = canvas.height + 30;
      eq.x = Math.random() * canvas.width;
    }
  });
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawEquations();
  particles.forEach(p => { p.update(); p.draw(); });
  drawConnections();
  animFrame = requestAnimationFrame(animate);
}

initParticles();
animate();

// =============================
// NAVBAR SCROLL BEHAVIOR
// =============================
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// =============================
// HAMBURGER MENU
// =============================
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.classList.toggle('active');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('active');
  });
});

// =============================
// TYPED TEXT EFFECT
// =============================
const phrases = [
  'ECE Engineer @ MRIIRS',
  'Physics & Math Enthusiast',
  'Machine Learning Explorer',
  'Arduino & Raspberry Pi Dev',
  'Quantum Computing Learner',
  'Cloud Computing Practitioner',
  'Building the Future, One Bit at a Time'
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typedEl = document.getElementById('typedText');

function typeEffect() {
  const current = phrases[phraseIndex];

  if (isDeleting) {
    typedEl.textContent = current.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typedEl.textContent = current.substring(0, charIndex + 1);
    charIndex++;
  }

  let speed = isDeleting ? 40 : 75;

  if (!isDeleting && charIndex === current.length) {
    speed = 1800;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    speed = 400;
  }

  setTimeout(typeEffect, speed);
}

typeEffect();

// =============================
// SCROLL REVEAL
// =============================
const revealEls = document.querySelectorAll('.skill-category, .project-card, .timeline-item, .cert-card, .contact-item, .about-card, .about-text');

revealEls.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach(el => revealObserver.observe(el));

// =============================
// SKILL BARS ANIMATION
// =============================
const skillFills = document.querySelectorAll('.skill-fill');

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fill = entry.target;
      const width = fill.getAttribute('data-width');
      setTimeout(() => {
        fill.style.width = width + '%';
      }, 200);
      skillObserver.unobserve(fill);
    }
  });
}, { threshold: 0.3 });

skillFills.forEach(fill => skillObserver.observe(fill));

// =============================
// ACTIVE NAV HIGHLIGHT
// =============================
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(link => link.classList.remove('active'));
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => navObserver.observe(s));

// =============================
// CONTACT FORM
// =============================
const form = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    formNote.style.color = '#f87171';
    formNote.textContent = 'Please fill in all fields.';
    return;
  }

  // Simulate sending (replace with actual backend / EmailJS)
  const btn = form.querySelector('button[type="submit"]');
  btn.textContent = 'Sending...';
  btn.disabled = true;

  setTimeout(() => {
    formNote.style.color = '#22c55e';
    formNote.textContent = '✓ Message received! I\'ll get back to you soon.';
    form.reset();
    btn.textContent = 'Send Message →';
    btn.disabled = false;
    setTimeout(() => formNote.textContent = '', 5000);
  }, 1200);
});

// =============================
// SMOOTH ANCHOR SCROLL
// =============================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// =============================
// CURSOR GLOW EFFECT
// =============================
const cursorGlow = document.createElement('div');
cursorGlow.style.cssText = `
  position: fixed;
  width: 300px;
  height: 300px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(0,229,255,0.05) 0%, transparent 70%);
  pointer-events: none;
  z-index: 0;
  transform: translate(-50%, -50%);
  transition: left 0.1s, top 0.1s;
`;
document.body.appendChild(cursorGlow);

window.addEventListener('mousemove', (e) => {
  cursorGlow.style.left = e.clientX + 'px';
  cursorGlow.style.top = e.clientY + 'px';
});

// =============================
// STAGGER REVEAL — SKILLS GRID
// =============================
document.querySelectorAll('.skill-category').forEach((el, i) => {
  el.style.transitionDelay = `${i * 0.08}s`;
});

document.querySelectorAll('.project-card').forEach((el, i) => {
  el.style.transitionDelay = `${i * 0.06}s`;
});

document.querySelectorAll('.cert-card').forEach((el, i) => {
  el.style.transitionDelay = `${i * 0.05}s`;
});

// =============================
// CONSOLE EASTER EGG
// =============================
console.log(`
%c⚛ Sumit Kumar Portfolio
%cECE Engineer | Physics Enthusiast | MRIIRS
%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Built with: HTML · CSS · JavaScript
Contact: sumitkumar122630@gmail.com
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
"The universe is under no obligation to make sense to you." 
— Neil deGrasse Tyson
`,
'color:#00e5ff; font-size:18px; font-weight:bold;',
'color:#7a9abf; font-size:12px;',
'color:#3d5a7a; font-size:11px;'
);
