/* Secure Sight Surveillance — progressive enhancement only.
   The site works fully with JS off: all WhatsApp links are hardcoded in HTML,
   FAQ uses <details>, videos have controls/posters. This script only adds:
   mobile nav, 3D tilt on the hero monitor, fast reveal, lazy video play. */
(function () {
  "use strict";
  document.documentElement.classList.remove("no-js");

  /* Footer year */
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  /* Mobile nav */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") nav.classList.remove("open");
    });
  }

  /* Subtle 3D tilt on the hero monitor (desktop, pointer-fine only) */
  var mon = document.querySelector(".monitor");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (mon && !reduce && window.matchMedia("(pointer: fine)").matches) {
    var wrap = mon.closest(".monitor-wrap");
    if (wrap) {
      wrap.addEventListener("mousemove", function (e) {
        var r = wrap.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        mon.style.transform =
          "rotateY(" + (x * 7).toFixed(2) + "deg) rotateX(" + (-y * 6).toFixed(2) + "deg)";
      });
      wrap.addEventListener("mouseleave", function () { mon.style.transform = ""; });
    }
  }

  /* Services accordion: one open at a time (Bravo-style) */
  var heads = document.querySelectorAll(".acc-head");
  heads.forEach(function (head) {
    head.addEventListener("click", function () {
      var row = head.closest(".acc-row");
      var wasOpen = row.classList.contains("open");
      document.querySelectorAll(".acc-row.open").forEach(function (r) {
        r.classList.remove("open");
        var b = r.querySelector(".acc-head");
        if (b) { b.setAttribute("aria-expanded", "false"); var p = b.querySelector(".acc-plus"); if (p) p.textContent = "+"; }
      });
      if (!wasOpen) {
        row.classList.add("open");
        head.setAttribute("aria-expanded", "true");
        var plus = head.querySelector(".acc-plus"); if (plus) plus.textContent = "–";
      }
    });
  });

  /* Fast reveal: elements are visible by default in CSS when JS is off;
     with JS on, .reveal starts hidden and fades in quickly (max 0.45s). */
  var revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length) {
    if ("IntersectionObserver" in window && !reduce) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
        });
      }, { threshold: 0.12 });
      revealEls.forEach(function (el) { io.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add("in"); });
    }
  }

  /* Camera-view videos: play only when visible, pause when scrolled away */
  var vids = document.querySelectorAll(".cam video, video[data-lazy-play]");
  if (vids.length && "IntersectionObserver" in window) {
    var vio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var v = en.target;
        if (en.isIntersecting) {
          if (v.preload === "none") v.preload = "metadata";
          var p = v.play();
          if (p && p.catch) p.catch(function () {});
        } else {
          v.pause();
        }
      });
    }, { threshold: 0.35 });
    vids.forEach(function (v) { vio.observe(v); });
  }
})();
