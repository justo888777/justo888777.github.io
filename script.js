(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js-ready");

  var header = document.querySelector(".site-header");
  var heroStage = document.querySelector(".hero-stage");
  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll('.site-header nav a[href^="#"]')
  );

  function updateHeaderState() {
    if (!header) return;
    var threshold = heroStage
      ? Math.max(40, heroStage.offsetHeight - header.offsetHeight - 16)
      : 60;
    if (window.scrollY > threshold) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
  }

  updateHeaderState();
  window.addEventListener("scroll", updateHeaderState, { passive: true });
  window.addEventListener("resize", updateHeaderState, { passive: true });

  var prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var revealTargets = Array.prototype.slice.call(
    document.querySelectorAll(".reveal")
  );

  if (!prefersReducedMotion && "IntersectionObserver" in window && revealTargets.length) {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    revealTargets.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealTargets.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  if ("IntersectionObserver" in window && navLinks.length) {
    var sectionMap = [];
    navLinks.forEach(function (link) {
      var id = link.getAttribute("href").slice(1);
      var target = document.getElementById(id);
      if (target) {
        sectionMap.push({ link: link, target: target });
      }
    });

    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          sectionMap.forEach(function (item) {
            if (item.target === entry.target) {
              item.link.setAttribute("aria-current", "location");
            } else {
              item.link.removeAttribute("aria-current");
            }
          });
        });
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0 }
    );

    sectionMap.forEach(function (item) {
      navObserver.observe(item.target);
    });
  }
})();
