/* =========================================================================
   HolyGrade — interactions
   Vanilla JS, no dependencies. Everything degrades gracefully without it:
   buy buttons are real links, sections are visible, FAQ uses native <details>.
   ========================================================================= */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------------- Before / After slider ---------------------- */
  function initSlider(root) {
    var media  = root.querySelector(".ba__media");
    var handle = root.querySelector(".ba__handle");
    if (!media || !handle) return;

    var pos = 50; // percent

    function set(p) {
      pos = Math.max(0, Math.min(100, p));
      media.style.setProperty("--pos", pos + "%");
      handle.setAttribute("aria-valuenow", Math.round(pos));
    }

    function posFromEvent(clientX) {
      var r = media.getBoundingClientRect();
      return ((clientX - r.left) / r.width) * 100;
    }

    var dragging = false;

    function onDown(e) {
      dragging = true;
      media.setPointerCapture && e.pointerId != null && media.setPointerCapture(e.pointerId);
      set(posFromEvent(e.clientX));
      e.preventDefault();
    }
    function onMove(e) {
      if (!dragging) return;
      set(posFromEvent(e.clientX));
    }
    function onUp() { dragging = false; }

    // Pointer events unify mouse + touch + pen.
    media.addEventListener("pointerdown", onDown);
    media.addEventListener("pointermove", onMove);
    media.addEventListener("pointerup", onUp);
    media.addEventListener("pointercancel", onUp);
    media.addEventListener("lostpointercapture", onUp);

    // Keyboard on the handle (role="slider").
    handle.addEventListener("keydown", function (e) {
      var step = e.shiftKey ? 10 : 2;
      switch (e.key) {
        case "ArrowLeft":  case "ArrowDown":  set(pos - step); break;
        case "ArrowRight": case "ArrowUp":    set(pos + step); break;
        case "Home": set(0); break;
        case "End":  set(100); break;
        default: return;
      }
      e.preventDefault();
    });

    set(pos);
  }

  var sliders = document.querySelectorAll("[data-ba]");
  for (var i = 0; i < sliders.length; i++) initSlider(sliders[i]);

  /* --------------------------- Launch banner --------------------------- */
  var banner = document.querySelector(".banner");
  if (banner) {
    var close = banner.querySelector(".banner__close");
    // Respect a prior dismissal for this session.
    try {
      if (sessionStorage.getItem("hg_banner_dismissed") === "1") {
        document.documentElement.setAttribute("data-banner", "off");
      }
    } catch (_) {}
    if (close) {
      close.addEventListener("click", function () {
        document.documentElement.setAttribute("data-banner", "off");
        try { sessionStorage.setItem("hg_banner_dismissed", "1"); } catch (_) {}
      });
    }
  }

  /* --------------------------- Scroll reveal --------------------------- */
  var reveals = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    for (var r = 0; r < reveals.length; r++) reveals[r].classList.add("is-in");
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.08 });
    for (var k = 0; k < reveals.length; k++) io.observe(reveals[k]);
  }
})();
