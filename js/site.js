// Shared script for every page: mobile menu toggle, header border on scroll, and the "Top" button.
(function () {
  document.documentElement.classList.remove("no-js");

  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");

  if (toggle && nav) {
    function setOpen(open) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      nav.classList.toggle("is-open", open);
    }

    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    // Close the menu after a link is chosen, on Escape, or when clicking outside it.
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });
    document.addEventListener("click", function (event) {
      if (!nav.contains(event.target) && !toggle.contains(event.target)) setOpen(false);
    });
  }

  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // Small "Top" button, bottom right, that appears after scrolling down.
  var topButton = document.createElement("button");
  topButton.type = "button";
  topButton.className = "to-top";
  topButton.textContent = "Top";
  topButton.setAttribute("aria-label", "Back to the top of the page");
  document.body.appendChild(topButton);

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  topButton.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    var skip = document.querySelector(".brand");
    if (skip) skip.focus({ preventScroll: true });
  });
  var onScrollTop = function () {
    topButton.classList.toggle("is-visible", window.scrollY > 500);
  };
  onScrollTop();
  window.addEventListener("scroll", onScrollTop, { passive: true });

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
