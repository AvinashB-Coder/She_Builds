(function () {
  "use strict";

  var toggle = document.querySelector("[data-nav-toggle]");
  var links = document.getElementById("nav-links");

  if (!toggle || !links) {
    return;
  }

  function setOpen(open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Toggle menu");
    if (open) {
      links.setAttribute("data-open", "");
    } else {
      links.removeAttribute("data-open");
    }
  }

  toggle.addEventListener("click", function () {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  links.addEventListener("click", function (event) {
    if (event.target.closest("a")) {
      setOpen(false);
    }
  });

  document.addEventListener("click", function (event) {
    var header = document.querySelector(".site-header");
    if (header && !header.contains(event.target)) {
      setOpen(false);
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      toggle.focus();
    }
  });

  // Scroll reveal
  var revealEls = document.querySelectorAll("[data-reveal]");

  function revealAll() {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -7% 0px" }
    );
    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealAll();
  }

  // Scroll spy for nav links
  var spySections = document.querySelectorAll("[data-spy]");
  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll(".site-nav__links a")
  );

  if (spySections.length && navLinks.length) {
    var ticking = false;

    function updateSpy() {
      var pos = window.scrollY + window.innerHeight * 0.32;
      var current = spySections[0];
      spySections.forEach(function (section) {
        if (pos >= section.offsetTop) {
          current = section;
        }
      });

      navLinks.forEach(function (link) {
        var active = current && link.getAttribute("href") === "#" + current.id;
        link.classList.toggle("is-active", active);
        if (active) {
          link.setAttribute("aria-current", "true");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    function onScroll() {
      if (!ticking) {
        window.requestAnimationFrame(function () {
          updateSpy();
          ticking = false;
        });
        ticking = true;
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    updateSpy();
  }

  // Infinite community carousel
  var carouselTrack = document.querySelector("[data-carousel-track]");
  var carouselGroup = carouselTrack
    ? carouselTrack.querySelector(".community__group")
    : null;

  if (carouselTrack && carouselGroup) {
    var groupClone = carouselGroup.cloneNode(true);
    groupClone.setAttribute("aria-hidden", "true");
    carouselTrack.appendChild(groupClone);
  }

  // Join form
  var joinForm = document.querySelector(".join__form");

  if (joinForm) {
    joinForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var button = joinForm.querySelector('button[type="submit"]');
      if (button) {
        var original = button.textContent;
        button.textContent = "You're on the list \u2713";
        button.disabled = true;
        window.setTimeout(function () {
          button.textContent = original;
          button.disabled = false;
        }, 2500);
      }
      joinForm.reset();
    });
  }
})();
