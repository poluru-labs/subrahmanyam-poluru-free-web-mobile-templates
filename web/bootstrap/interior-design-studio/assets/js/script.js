(function () {
  "use strict";

  var yearEl = document.getElementById("ids-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  var navLinks = document.querySelectorAll(".ids-nav-link[href^='#']");
  var sections = [];

  navLinks.forEach(function (link) {
    var id = link.getAttribute("href");
    if (id && id.length > 1) {
      var section = document.querySelector(id);
      if (section) {
        sections.push({ id: id.slice(1), el: section });
      }
    }
  });

  function setActiveNav() {
    var scrollY = window.scrollY + 100;
    var current = "home";

    sections.forEach(function (item) {
      if (item.el.offsetTop <= scrollY) {
        current = item.id;
      }
    });

    navLinks.forEach(function (link) {
      var href = link.getAttribute("href");
      var match = href === "#" + current || (current === "home" && href === "#home");
      link.classList.toggle("active", match);
    });
  }

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      var collapse = document.getElementById("idsNav");
      if (collapse && collapse.classList.contains("show")) {
        var toggler = document.querySelector(".ids-nav-toggle");
        if (toggler && window.bootstrap) {
          window.bootstrap.Collapse.getOrCreateInstance(collapse).hide();
        }
      }
    });
  });

  var contactForm = document.getElementById("idsNoteForm");
  var contactNote = document.getElementById("idsNote");
  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!contactForm.checkValidity()) {
        contactForm.classList.add("was-validated");
        return;
      }
      var name = document.getElementById("contact-name");
      var who = name && name.value.trim() ? name.value.trim() : "This note";
      if (contactNote) {
        contactNote.hidden = false;
        contactNote.textContent = who + " was not booked. No mail was sent.";
      }
      contactForm.reset();
      contactForm.classList.remove("was-validated");
    });
  }

  window.addEventListener("scroll", setActiveNav, { passive: true });
  setActiveNav();
})();
