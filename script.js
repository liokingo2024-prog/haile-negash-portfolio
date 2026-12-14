const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(pointer: fine)").matches;

// Mobile nav toggle
const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.getElementById("site-nav");

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const open = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!open));
    siteNav.classList.toggle("open", !open);
  });

  siteNav.addEventListener("click", (e) => {
    if (e.target.closest("a")) {
      navToggle.setAttribute("aria-expanded", "false");
      siteNav.classList.remove("open");
    }
  });
}

// Reveal-on-scroll
const revealEls = document.querySelectorAll(".reveal");

if (prefersReducedMotion) {
  revealEls.forEach((el) => el.classList.add("in-view"));
} else {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          revealObserver.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  revealEls.forEach((el) => revealObserver.observe(el));
}

// Active nav link based on visible section
const navLinks = [...document.querySelectorAll(".site-nav a")];
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if (sections.length) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        navLinks.forEach((link) =>
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`)
        );
      }
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );
  sections.forEach((section) => sectionObserver.observe(section));
}

// Scroll progress bar + header shadow
const header = document.querySelector(".site-header");
const progress = document.querySelector(".scroll-progress");
let ticking = false;

function onScroll() {
  const doc = document.documentElement;
  const max = doc.scrollHeight - window.innerHeight;
  const y = window.scrollY || doc.scrollTop;
  if (progress) {
    progress.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
  }
  if (header) header.classList.toggle("scrolled", y > 8);
  ticking = false;
}

window.addEventListener(
  "scroll",
  () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(onScroll);
    }
  },
  { passive: true }
);
onScroll();

// Hero role rotator
const rotatorWord = document.getElementById("rotator-word");
const roles = ["web apps", "Flutter mobile apps", "Godot games"];

if (rotatorWord && !prefersReducedMotion) {
  let index = 0;
  setInterval(() => {
    rotatorWord.classList.add("out");
    setTimeout(() => {
      index = (index + 1) % roles.length;
      rotatorWord.textContent = roles[index];
      rotatorWord.classList.remove("out");
    }, 280);
  }, 2800);
}

// Hero spotlight follows the cursor
const hero = document.querySelector(".hero");
const spotlight = document.querySelector(".hero-spotlight");

if (hero && spotlight && !prefersReducedMotion && finePointer) {
  hero.addEventListener("pointermove", (e) => {
    const rect = hero.getBoundingClientRect();
    spotlight.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    spotlight.style.setProperty("--my", `${e.clientY - rect.top}px`);
  });
}

// Portrait 3D tilt
const frame = document.getElementById("photo-frame");

if (frame && !prefersReducedMotion && finePointer) {
  const MAX_DEG = 7;
  frame.addEventListener("pointermove", (e) => {
    const rect = frame.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    frame.style.transform = `perspective(900px) rotateX(${(-py * MAX_DEG).toFixed(2)}deg) rotateY(${(px * MAX_DEG).toFixed(2)}deg)`;
  });
  frame.addEventListener("pointerleave", () => {
    frame.style.transform = "";
  });
}

// Footer year
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
