(function () {
  "use strict";

  // Mobile nav toggle
  var toggle = document.querySelector(".nav-toggle");
  var links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.classList.toggle("nav-open", open);
    });
    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("nav-open");
      });
    });
  }

  // Reveal-on-scroll progressive enhancement.
  // Content is visible by default; here we opt elements into a starting
  // "hidden" state right before observing them, so a stalled/failed script
  // never leaves real content invisible.
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) {
      el.classList.add("will-animate");
      io.observe(el);
      // In case layout already places it in view before the first tick.
      requestAnimationFrame(function () {
        var r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) {
          el.classList.add("is-visible");
        }
      });
    });
  }

  // Click-to-load YouTube embeds (video or playlist facade)
  var videoBlocks = document.querySelectorAll(".video-block[data-yt]");
  videoBlocks.forEach(function (block) {
    var btn = block.querySelector(".video-play");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var src = block.getAttribute("data-yt");
      var iframe = document.createElement("iframe");
      iframe.src = src;
      iframe.title = block.getAttribute("data-title") || "Video";
      iframe.allow =
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.allowFullscreen = true;
      block.innerHTML = "";
      block.appendChild(iframe);
    });
  });

  // Active nav link highlighting
  var here = (location.pathname.split("/").pop() || "index.html");
  document.querySelectorAll(".nav-links a[data-page]").forEach(function (a) {
    if (a.getAttribute("data-page") === here) {
      a.classList.add("active");
    }
  });

  var year = document.getElementById("year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }
})();
