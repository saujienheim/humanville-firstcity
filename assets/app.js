/* 천안 휴먼빌 퍼스트시티 — shared interactions */
(function () {
  "use strict";

  /* Header: transparent over hero, solid after scroll */
  var header = document.getElementById("siteHeader");
  var isHome = document.body.classList.contains("home");
  function onScroll() {
    if (!header) return;
    if (!isHome || window.scrollY > 40) header.classList.add("solid");
    else header.classList.remove("solid");
  }
  if (isHome) {
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* Mobile overlay menu */
  var menuBtn = document.getElementById("menuBtn");
  var menuOverlay = document.getElementById("menuOverlay");
  var menuClose = document.getElementById("menuClose");
  function openMenu() {
    if (!menuOverlay) return;
    menuOverlay.hidden = false;
    document.body.classList.add("menu-open");
    if (menuBtn) menuBtn.setAttribute("aria-expanded", "true");
  }
  function closeMenu() {
    if (!menuOverlay) return;
    menuOverlay.hidden = true;
    document.body.classList.remove("menu-open");
    if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
  }
  if (menuBtn) menuBtn.addEventListener("click", function () {
    if (menuOverlay && menuOverlay.hidden) openMenu(); else closeMenu();
  });
  if (menuClose) menuClose.addEventListener("click", closeMenu);
  if (menuOverlay) {
    menuOverlay.addEventListener("click", function (e) {
      var a = e.target.closest ? e.target.closest("a") : null;
      if (a) closeMenu();
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeMenu();
      closeLightbox();
    }
  });

  /* Unit type tabs (unit.html) */
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".unit-tab"));
  var panels = Array.prototype.slice.call(document.querySelectorAll(".unit-panel"));
  function activateTab(id, updateHash) {
    if (!tabs.length) return;
    var found = false;
    tabs.forEach(function (t) { if (t.dataset.tab === id) found = true; });
    if (!found) id = tabs[0].dataset.tab;
    tabs.forEach(function (t) {
      var on = t.dataset.tab === id;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
    });
    panels.forEach(function (p) {
      p.hidden = p.dataset.panel !== id;
    });
    if (updateHash && window.history && window.history.replaceState) {
      window.history.replaceState(null, "", "#u" + id.replace("type", ""));
    }
  }
  tabs.forEach(function (t) {
    t.addEventListener("click", function () { activateTab(t.dataset.tab, true); });
    t.addEventListener("keydown", function (e) {
      var i = tabs.indexOf(t), n = null;
      if (e.key === "ArrowRight") n = tabs[(i + 1) % tabs.length];
      if (e.key === "ArrowLeft") n = tabs[(i - 1 + tabs.length) % tabs.length];
      if (n) { e.preventDefault(); n.focus(); activateTab(n.dataset.tab, true); }
    });
  });
  if (tabs.length) {
    var hash = (window.location.hash || "").toLowerCase();
    var m = hash.match(/^#(?:u|type)?(84[abcd])$/);
    activateTab(m ? "type" + m[1] : tabs[0].dataset.tab, false);
  }

  /* Lightbox for zoomable images */
  var lb = document.getElementById("lightbox");
  var lbImg = document.getElementById("lbImg");
  var lbCap = document.getElementById("lbCap");
  var lbClose = document.getElementById("lbClose");
  var lastFocus = null;
  function closeLightbox() {
    if (!lb || lb.hidden) return;
    lb.hidden = true;
    lbImg.removeAttribute("src");
    document.body.classList.remove("lb-open");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function openLightbox(img) {
    if (!lb) return;
    lastFocus = img;
    var src = img.getAttribute("data-full") || img.currentSrc || img.src;
    lbImg.src = src;
    lbImg.alt = img.alt || "";
    if (lbCap) lbCap.textContent = img.getAttribute("data-caption") || img.alt || "";
    lb.hidden = false;
    document.body.classList.add("lb-open");
    lb.querySelector(".lb-scroll").scrollTop = 0;
    lb.querySelector(".lb-scroll").scrollLeft = 0;
    if (lbClose) lbClose.focus();
  }
  Array.prototype.slice.call(document.querySelectorAll("img.zoomable")).forEach(function (img) {
    img.addEventListener("click", function () { openLightbox(img); });
    img.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLightbox(img); }
    });
  });
  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lb) lb.addEventListener("click", function (e) {
    if (e.target === lb || e.target.classList.contains("lb-scroll")) closeLightbox();
  });

  /* Scroll reveal */
  var rvs = Array.prototype.slice.call(document.querySelectorAll(".rv"));
  if (rvs.length) {
    if (!("IntersectionObserver" in window)) {
      rvs.forEach(function (el) { el.classList.add("in"); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
      rvs.forEach(function (el) { io.observe(el); });
    }
  }
})();
