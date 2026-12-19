/* Amanuel Misganaw's portfolio: interactions.
   Bootstrap's JavaScript runs the sidebar (offcanvas), the project details (collapse), and the scrollspy.
   My code handles:
   1. Greeting by time of day      5. Contact form validation
   2. Dark/light theme             6. Closing the mobile sidebar after a click
   3. Project filter               7. Scroll progress line
   4. Skill bars with count-up numbers */

document.addEventListener("DOMContentLoaded", () => {
  /* 1. Greeting */
  const hour = new Date().getHours();
  const part = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  document.getElementById("greeting").textContent = `${part}, and welcome to my portfolio.`;
  document.getElementById("year").textContent = new Date().getFullYear();

  /* 2. Theme with Bootstrap's data-bs-theme, saved in localStorage */
  const root = document.documentElement;
  const themeBtn = document.getElementById("themeBtn");

  function applyTheme(theme) {
    root.setAttribute("data-bs-theme", theme);
    const isLight = theme === "light";
    themeBtn.textContent = isLight ? "Dark mode" : "Light mode";
    themeBtn.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
  }

  let saved = null;
  try { saved = localStorage.getItem("amanuel-theme"); } catch (e) { /* storage unavailable */ }
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(saved || (prefersDark ? "dark" : "light"));

  themeBtn.addEventListener("click", () => {
    const next = root.getAttribute("data-bs-theme") === "light" ? "dark" : "light";
    applyTheme(next);
    try { localStorage.setItem("amanuel-theme", next); } catch (e) { /* ignore */ }
  });

  /* 3. Project filter (d-none hides a card) */
  const filterButtons = document.querySelectorAll(".filter");
  const projects = document.querySelectorAll(".project");

  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const type = btn.dataset.filter;
      filterButtons.forEach(b => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-pressed", String(b === btn));
      });
      projects.forEach(card => {
        const match = type === "all" || card.dataset.category.split(" ").includes(type);
        card.classList.toggle("d-none", !match);
      });
    });
  });

  /* 4. Skill bars: width grows and the percentage counts up when scrolled into view */
  const rows = document.querySelectorAll(".skill-row");

  function animateRow(row) {
    const bar = row.querySelector(".progress-bar");
    const pct = row.querySelector(".pct");
    const target = Number(pct.dataset.target);
    bar.style.width = target + "%";
    let current = 0;
    const timer = setInterval(() => {
      current += 1;
      pct.textContent = current;
      if (current >= target) clearInterval(timer);
    }, 1200 / target);
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { animateRow(entry.target); obs.unobserve(entry.target); }
      });
    }, { threshold: 0.5 });
    rows.forEach(r => observer.observe(r));
  } else {
    rows.forEach(animateRow);
  }

  /* 5. Contact form validation (Bootstrap is-invalid shows each message) */
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  const message = document.getElementById("message");
  const count = document.getElementById("count");

  const rules = {
    name:    { min: 2,  empty: "Enter your full name.", short: "Your name must have at least 2 characters." },
    email:   { empty: "Enter your email address." },
    subject: { min: 3,  empty: "Enter a subject.",      short: "The subject must have at least 3 characters." },
    message: { min: 10, empty: "Write a message.",      short: "The message must have at least 10 characters." }
  };

  function validateField(id) {
    const input = document.getElementById(id);
    const error = document.getElementById(id + "Error");
    const rule = rules[id];
    const value = input.value.trim();
    let text = "";

    if (!value) text = rule.empty;
    else if (rule.min && value.length < rule.min) text = rule.short;
    else if (id === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      text = "Enter a valid email address, for example name@example.com.";
    }

    error.textContent = text;
    input.classList.toggle("is-invalid", Boolean(text));
    input.classList.toggle("is-valid", !text);
    input.setAttribute("aria-invalid", String(Boolean(text)));
    return !text;
  }

  Object.keys(rules).forEach(id => {
    const input = document.getElementById(id);
    input.addEventListener("blur", () => validateField(id));
    input.addEventListener("input", () => {
      if (input.classList.contains("is-invalid")) validateField(id);
    });
  });

  message.addEventListener("input", () => { count.textContent = `${message.value.length}/500`; });

  form.addEventListener("submit", e => {
    e.preventDefault();
    status.textContent = "";
    const results = Object.keys(rules).map(validateField);
    if (results.includes(false)) {
      form.querySelector(".is-invalid").focus();
      return;
    }
    // No server is connected, so nothing is sent.
    status.textContent = "Thank you. Your message passed validation (demo form, nothing was sent).";
    form.reset();
    form.querySelectorAll(".is-valid").forEach(el => el.classList.remove("is-valid"));
    count.textContent = "0/500";
  });

  /* 6. Close the mobile sidebar after a menu link is clicked */
  const sidebar = document.getElementById("sidebar");
  sidebar.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
      if (sidebar.classList.contains("show") && window.bootstrap) {
        bootstrap.Offcanvas.getOrCreateInstance(sidebar).hide();
      }
    });
  });

  /* 7. Thin progress line showing how far the page has been scrolled */
  const line = document.getElementById("scrollLine");
  window.addEventListener("scroll", () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    line.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
  });
});
