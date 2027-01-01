
// Advanced portfolio interactions — vanilla JavaScript
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Header, scroll progress and active navigation
const header = document.querySelector(".site-header");
const progress = document.getElementById("scrollProgress");
const navLinks = [...document.querySelectorAll(".nav-link")];
const sections = [...document.querySelectorAll("main section[id]")];

function handleScroll() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
  header.classList.toggle("scrolled", window.scrollY > 24);

  let current = "home";
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 160) {
      current = section.id;
    }
  });

  navLinks.forEach(link =>
    link.classList.toggle(
      "active",
      link.getAttribute("href") === `#${current}`
    )
  );
}

window.addEventListener("scroll", handleScroll, { passive: true });
handleScroll();

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navList = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const open = navList.classList.toggle("open");
  menuToggle.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});

navLinks.forEach(link => link.addEventListener("click", () => {
  navList.classList.remove("open");
  menuToggle.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

// Staggered reveal on scroll
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.13, rootMargin: "0px 0px -35px 0px" });

document.querySelectorAll(".reveal").forEach((el, index) => {
  el.style.transitionDelay ||= `${Math.min(index % 4, 3) * 70}ms`;
  revealObserver.observe(el);
});

// Rotating role typewriter
const roleNode = document.getElementById("typedRole");
const roles = [
  "intelligent experiences",
  "web applications",
  "AI-powered ideas",
  "data-driven solutions"
];

let roleIndex = 0;
let charIndex = roles[0].length;
let deleting = false;

function typeRole() {
  if (prefersReducedMotion) return;

  const word = roles[roleIndex];
  charIndex += deleting ? -1 : 1;
  roleNode.textContent = word.slice(0, charIndex);

  let delay = deleting ? 38 : 72;

  if (!deleting && charIndex === word.length) {
    deleting = true;
    delay = 1500;
  } else if (deleting && charIndex === 0) {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 350;
  }

  setTimeout(typeRole, delay);
}

if (!prefersReducedMotion) setTimeout(typeRole, 1200);

// Count-up stats, triggered once
const countObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    const el = entry.target;
    const target = Number(el.dataset.count);
    const duration = 1300;
    const start = performance.now();

    function frame(now) {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);

      el.textContent =
        Math.round(target * eased) + (target === 100 ? "%" : "+");

      if (t < 1) requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
    countObserver.unobserve(el);
  });
}, { threshold: .7 });

document.querySelectorAll("[data-count]").forEach(el =>
  countObserver.observe(el)
);

// Soft cursor light
const cursorGlow = document.querySelector(".cursor-glow");

if (
  window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
  !prefersReducedMotion
) {
  window.addEventListener("pointermove", event => {
    cursorGlow.style.left = `${event.clientX}px`;
    cursorGlow.style.top = `${event.clientY}px`;
    cursorGlow.style.opacity = "1";
  }, { passive: true });

  document.addEventListener("pointerleave", () =>
    cursorGlow.style.opacity = "0"
  );
}

// Gentle 3D tilt on project cards
if (
  !prefersReducedMotion &&
  window.matchMedia("(hover: hover)").matches
) {
  document.querySelectorAll("[data-tilt]").forEach(card => {
    card.addEventListener("pointermove", event => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;

      card.style.transform =
        `perspective(900px) rotateY(${x * 5}deg) ` +
        `rotateX(${-y * 5}deg) translateY(-4px)`;
    });

    card.addEventListener("pointerleave", () =>
      card.style.transform = ""
    );
  });
}

// Magnetic micro-interaction for call-to-action buttons
if (
  !prefersReducedMotion &&
  window.matchMedia("(hover: hover)").matches
) {
  document.querySelectorAll(".magnetic").forEach(button => {
    button.addEventListener("pointermove", event => {
      const rect = button.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;

      button.style.transform =
        `translate(${x * .08}px, ${y * .12}px)`;
    });

    button.addEventListener("pointerleave", () =>
      button.style.transform = ""
    );
  });
}

// Lightweight animated particle field on canvas
const canvas = document.getElementById("particleCanvas");
const ctx = canvas.getContext("2d");

let particles = [];
let width = 0;
let height = 0;
let animationFrame;

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  width = window.innerWidth;
  height = window.innerHeight;

  canvas.width = width * dpr;
  canvas.height = height * dpr;

  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const amount = Math.min(65, Math.floor(width / 20));

  particles = Array.from({ length: amount }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - .5) * .22,
    vy: (Math.random() - .5) * .22,
    r: Math.random() * 1.4 + .4,
    a: Math.random() * .38 + .12
  }));
}

function drawParticles() {
  ctx.clearRect(0, 0, width, height);

  particles.forEach((p, i) => {
    p.x += p.vx;
    p.y += p.vy;

    if (p.x < 0 || p.x > width) p.vx *= -1;
    if (p.y < 0 || p.y > height) p.vy *= -1;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(99,245,231,${p.a})`;
    ctx.fill();

    for (let j = i + 1; j < particles.length; j++) {
      const q = particles[j];
      const dx = p.x - q.x;
      const dy = p.y - q.y;
      const dist = Math.hypot(dx, dy);

      if (dist < 105) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
        ctx.strokeStyle =
          `rgba(99,245,231,${(1 - dist / 105) * .075})`;
        ctx.lineWidth = .6;
        ctx.stroke();
      }
    }
  });

  animationFrame = requestAnimationFrame(drawParticles);
}

if (!prefersReducedMotion) {
  resizeCanvas();
  drawParticles();

  window.addEventListener("resize", resizeCanvas, {
    passive: true
  });
} else {
  canvas.style.display = "none";
}

// Pause canvas when tab is hidden to save battery
document.addEventListener("visibilitychange", () => {
  if (document.hidden && animationFrame) {
    cancelAnimationFrame(animationFrame);
  } else if (!prefersReducedMotion) {
    drawParticles();
  }
});
