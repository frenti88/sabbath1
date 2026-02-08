const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const topbar = document.querySelector(".topbar");
window.addEventListener("scroll", () => {
  topbar.classList.toggle("scrolled", window.scrollY > 12);
});

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");
if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });
}

const reveals = document.querySelectorAll("[data-reveal]");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);
reveals.forEach((el) => revealObserver.observe(el));

const dots = Array.from(document.querySelectorAll(".dot"));
const quotes = Array.from(document.querySelectorAll(".quote"));
let current = 0;

function activateSlide(index) {
  quotes.forEach((q, i) => q.classList.toggle("active", i === index));
  dots.forEach((d, i) => d.classList.toggle("active", i === index));
  current = index;
}

dots.forEach((dot, index) => {
  dot.addEventListener("click", () => activateSlide(index));
});

if (dots.length > 1) {
  setInterval(() => {
    const next = (current + 1) % dots.length;
    activateSlide(next);
  }, 5000);
}

const faqs = document.querySelectorAll(".faq");
faqs.forEach((faq) => {
  const button = faq.querySelector(".faq-q");
  button.addEventListener("click", () => {
    faq.classList.toggle("open");
  });
});
