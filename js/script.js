/* ============================================
   SCROLL PROGRESS BAR
   ============================================ */
const progressBar = document.getElementById("progressBar");

function updateProgress() {
  if (!progressBar) return;
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressBar.style.width = percent + "%";
  document.querySelector(".nav-wrap")?.classList.toggle("scrolled", scrollTop > 10);
}

window.addEventListener("scroll", updateProgress);
updateProgress();

/* ============================================
   THEME TOGGLE
   ============================================ */
const themeToggle = document.getElementById("themeToggle");
const rootEl = document.documentElement;

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const current = rootEl.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";

    // Set the attribute first — this is what actually flips the colors.
    rootEl.setAttribute("data-theme", next);

    // Saving the preference is a nice-to-have; never let it block the toggle itself.
    try {
      localStorage.setItem("theme", next);
    } catch (err) {
      console.warn("Could not save theme preference:", err);
    }
  });
}

/* ============================================
   MOBILE NAV TOGGLE
   ============================================ */
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });
}

/* ============================================
   ACTIVE NAV LINK ON SCROLL
   ============================================ */
const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-link");

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navItems.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      }
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);

sections.forEach((section) => navObserver.observe(section));

/* ============================================
   SCROLL REVEAL
   ============================================ */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll("[data-reveal]").forEach((el) => revealObserver.observe(el));

/* ============================================
   HERO ROLE TYPEWRITER
   ============================================ */
const roles = ["Python", "FastAPI", "PostgreSQL", "REST APIs", "Machine Learning", "Generative AI", "RAG & LLMs"];
const roleEl = document.getElementById("roleCycle");
let roleIndex = 0;
let charPos = 0;
let deleting = false;

function tickRole() {
  if (!roleEl) return;
  const current = roles[roleIndex];

  if (!deleting) {
    charPos++;
    roleEl.textContent = current.slice(0, charPos);
    if (charPos === current.length) {
      deleting = true;
      setTimeout(tickRole, 1400);
      return;
    }
  } else {
    charPos--;
    roleEl.textContent = current.slice(0, charPos);
    if (charPos === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }

  setTimeout(tickRole, deleting ? 40 : 80);
}

tickRole();

/* ============================================
   PROJECT CARD TILT
   ============================================ */
document.querySelectorAll(".project-card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(700px) rotateX(${y * -4}deg) rotateY(${x * 4}deg) translateY(-4px)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

/* ============================================
   HERO PARALLAX (photo and cards drift with the mouse)
   ============================================ */
const heroVisual = document.getElementById("heroVisual");
const hero = document.querySelector(".hero");

if (heroVisual && hero) {
  hero.addEventListener("mousemove", (e) => {
    const rect = heroVisual.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) / window.innerWidth;
    const y = (e.clientY - (rect.top + rect.height / 2)) / window.innerHeight;
    heroVisual.style.setProperty("--px", (x * 2).toFixed(3));
    heroVisual.style.setProperty("--py", (y * 2).toFixed(3));
  });
  hero.addEventListener("mouseleave", () => {
    heroVisual.style.setProperty("--px", 0);
    heroVisual.style.setProperty("--py", 0);
  });
}

/* ============================================
   CURSOR SPOTLIGHT ON CARDS
   ============================================ */
document.querySelectorAll(".project-card, .skill-group, .cert-card, .contact-card").forEach((card) => {
  card.classList.add("spot");
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    card.style.setProperty("--my", `${e.clientY - rect.top}px`);
  });
});

/* ============================================
   STAGGERED CHIP INDEX
   ============================================ */
document.querySelectorAll(".chip-row").forEach((row) => {
  row.querySelectorAll(".chip").forEach((chip, i) => chip.style.setProperty("--i", i));
});