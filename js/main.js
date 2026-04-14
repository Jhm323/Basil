// ─── CUSTOM CURSOR
const cursor = document.querySelector(".cursor");
const cursorRing = document.querySelector(".cursor-ring");
let mouseX = 0,
  mouseY = 0,
  ringX = 0,
  ringY = 0;

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + "px";
  cursor.style.top = mouseY + "px";
});

function animateRing() {
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;
  cursorRing.style.left = ringX + "px";
  cursorRing.style.top = ringY + "px";
  requestAnimationFrame(animateRing);
}
animateRing();

document.querySelectorAll("a, button, [data-hover]").forEach((el) => {
  el.addEventListener("mouseenter", () => {
    cursor.style.transform = "translate(-50%, -50%) scale(2)";
    cursorRing.style.width = "56px";
    cursorRing.style.height = "56px";
    cursorRing.style.opacity = "0.5";
  });
  el.addEventListener("mouseleave", () => {
    cursor.style.transform = "translate(-50%, -50%) scale(1)";
    cursorRing.style.width = "36px";
    cursorRing.style.height = "36px";
    cursorRing.style.opacity = "1";
  });
});

// ─── SCROLL FADE-IN
const fadeEls = document.querySelectorAll(".fade-in");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        observer.unobserve(e.target);
      }
    });
  },
  { threshold: 0.1 },
);
fadeEls.forEach((el) => observer.observe(el));

// ─── PRODUCTION SIDEBAR
document.querySelectorAll(".prod-category").forEach((cat) => {
  cat.addEventListener("click", () => {
    const sub = cat.nextElementSibling;
    const isOpen = sub && sub.classList.contains("open");
    document
      .querySelectorAll(".prod-subcats")
      .forEach((s) => s.classList.remove("open"));
    document
      .querySelectorAll(".prod-category")
      .forEach((c) => c.classList.remove("active"));
    if (!isOpen && sub) {
      sub.classList.add("open");
      cat.classList.add("active");
    } else {
      cat.classList.add("active");
    }
  });
});

// ─── WRITING TABS  ──
const writingNavItems = document.querySelectorAll(".writing-nav-item");
const writingGrids = document.querySelectorAll(".writing-grid-panel");
writingNavItems.forEach((item, i) => {
  item.addEventListener("click", () => {
    writingNavItems.forEach((n) => n.classList.remove("active"));
    item.classList.add("active");
    writingGrids.forEach((g) => (g.style.display = "none"));
    if (writingGrids[i]) writingGrids[i].style.display = "grid";
  });
});

// ─── NAV ACTIVE STATE ON SCROLL
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll("nav a");
window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach((sec) => {
    if (window.scrollY >= sec.offsetTop - 200) current = sec.id;
  });
  navLinks.forEach((link) => {
    link.style.opacity =
      link.getAttribute("href") === `#${current}` ? "1" : "0.4";
  });
});

// ─── SMOOTH SECTION TRANSITIONS
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute("href"));
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

// ─── ORBS FLOAT STAGGER
document.querySelectorAll(".art-orb").forEach((orb, i) => {
  orb.style.animationDuration = 4 + i * 0.7 + "s";
  orb.style.animationDelay = i * 0.3 + "s";
});
