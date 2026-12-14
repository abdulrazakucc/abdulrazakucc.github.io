(function () {
  "use strict";

  // ---------- Theme toggle (persists in localStorage, respects OS preference) ----------
  const STORAGE_KEY = "ar-theme";
  const root = document.documentElement;

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
  }

  function initTheme() {
    let stored = null;
    try { stored = localStorage.getItem(STORAGE_KEY); } catch (e) { /* storage blocked */ }
    if (stored === "light" || stored === "dark") {
      applyTheme(stored);
      return;
    }
    const prefersDark = !!(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
    applyTheme(prefersDark ? "dark" : "light");
  }

  initTheme();

  const toggle = document.getElementById("themeToggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      try { localStorage.setItem(STORAGE_KEY, next); } catch (e) { /* storage blocked */ }
    });
  }

  // ---------- Year in footer ----------
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // ---------- Scroll-reveal for sections ----------
  const reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  if ("IntersectionObserver" in window && !reduceMotion) {
    const targets = document.querySelectorAll(".section, .hero-stats, .timeline-item, .card, .edu-item, .contact-card");
    targets.forEach(function (el) { el.classList.add("reveal"); });

    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -5% 0px", threshold: 0 });

    targets.forEach(function (el) { io.observe(el); });
  }

  // ---------- One long page: section menu and current-section highlight ----------
  const parts = Array.prototype.slice.call(document.querySelectorAll(".part"));
  const menuBtn = document.getElementById("toMenu");
  const sheet = document.getElementById("section-sheet");
  const sheetGrid = document.getElementById("sheet-grid");
  if (!parts.length || !menuBtn || !sheet || !sheetGrid) return;

  const ids = parts.map(function (p) { return p.id; });
  const navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav a[href^="#"], .foot-nav a[href^="#"]'));
  const sheetItems = [];
  let current = -1;
  let lastFocus = null;

  parts.forEach(function (part, i) {
    const a = document.createElement("a");
    a.className = "sheet__item";
    a.href = "#" + part.id;
    a.style.setProperty("--i", i);
    const n = document.createElement("span");
    n.className = "sheet__n";
    n.textContent = (i < 9 ? "0" : "") + (i + 1);
    const t = document.createElement("span");
    t.textContent = part.getAttribute("data-title");
    a.appendChild(n);
    a.appendChild(t);
    sheetGrid.appendChild(a);
    sheetItems.push(a);
  });

  function markCurrent(i) {
    if (i < 0 || i === current) return;
    current = i;
    navLinks.forEach(function (a) {
      if (a.getAttribute("href") === "#" + ids[i]) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    sheetItems.forEach(function (a, j) {
      if (j === i) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
  }

  function scrollToPart(i) {
    const behavior = reduceMotion ? "auto" : "smooth";
    if (i <= 0) window.scrollTo({ top: 0, behavior: behavior });
    else parts[i].scrollIntoView({ behavior: behavior, block: "start" });
    markCurrent(i);
    try {
      history.replaceState(null, "", i <= 0 ? location.pathname + location.search : "#" + ids[i]);
    } catch (e) { /* ignore */ }
  }

  function openSheet() {
    lastFocus = document.activeElement;
    sheet.hidden = false;
    root.classList.add("sheet-open");
    menuBtn.setAttribute("aria-expanded", "true");
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { sheet.classList.add("is-open"); });
    });
    const target = sheet.querySelector('.sheet__item[aria-current="true"]') || sheet.querySelector(".sheet__top");
    setTimeout(function () { if (target) target.focus({ preventScroll: true }); }, 80);
  }

  function closeSheet(restoreFocus) {
    if (sheet.hidden) return;
    sheet.classList.remove("is-open");
    root.classList.remove("sheet-open");
    menuBtn.setAttribute("aria-expanded", "false");
    setTimeout(function () {
      if (!sheet.classList.contains("is-open")) sheet.hidden = true;
    }, reduceMotion ? 0 : 320);
    if (restoreFocus !== false && lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  menuBtn.addEventListener("click", function () {
    if (sheet.hidden) openSheet();
    else closeSheet();
  });

  sheet.addEventListener("click", function (e) {
    if (e.target.closest("[data-sheet-close]")) { closeSheet(); return; }
    if (e.target.closest(".sheet__top")) { closeSheet(false); scrollToPart(0); return; }
    if (e.target.closest(".sheet__cv")) { closeSheet(false); return; }
    const item = e.target.closest(".sheet__item");
    if (item) {
      e.preventDefault();
      closeSheet(false);
      scrollToPart(ids.indexOf(item.getAttribute("href").slice(1)));
    }
  });

  document.addEventListener("keydown", function (e) {
    if (sheet.hidden) return;
    if (e.key === "Escape") { closeSheet(); return; }
    if (e.key !== "Tab") return;
    // Keep keyboard focus inside the open menu
    const focusables = sheet.querySelectorAll("button, a[href]");
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  // Show the floating button once the visitor has scrolled past the top
  function onScroll() {
    menuBtn.classList.toggle("is-visible", window.scrollY > 420);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Highlight the section in view
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) markCurrent(parts.indexOf(entry.target));
      });
    }, { rootMargin: "-35% 0px -60% 0px" });
    parts.forEach(function (p) { spy.observe(p); });
  }
  markCurrent(Math.max(ids.indexOf(location.hash.slice(1)), 0));
})();
