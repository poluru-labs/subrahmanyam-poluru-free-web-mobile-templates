(function () {
  "use strict";

  var yearEl = document.getElementById("ldsYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  var header = document.querySelector(".lds-header");
  var navbar = document.querySelector(".lds-navbar");

  function onScroll() {
    if (!navbar) return;
    if (window.scrollY > 8) {
      navbar.classList.add("lds-navbar--scrolled");
    } else {
      navbar.classList.remove("lds-navbar--scrolled");
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var navCollapse = document.getElementById("ldsNav");
  if (navCollapse && header) {
    navCollapse.querySelectorAll(".nav-link").forEach(function (link) {
      link.addEventListener("click", function () {
        if (window.matchMedia("(max-width: 991.98px)").matches) {
          var instance = bootstrap.Collapse.getInstance(navCollapse);
          if (instance) {
            instance.hide();
          }
        }
      });
    });
  }

  var scheduleForm = document.getElementById("ldsPickupForm");
  var scheduleNote = document.getElementById("ldsPickupNote");
  if (scheduleForm) {
    scheduleForm.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!scheduleForm.checkValidity()) {
        scheduleForm.classList.add("was-validated");
        return;
      }
      var name = document.getElementById("ldsName");
      var who = name && name.value.trim() ? name.value.trim() : "This note";
      if (scheduleNote) {
        scheduleNote.hidden = false;
        scheduleNote.textContent = who + " was not booked. No driver was notified.";
      }
      scheduleForm.reset();
      scheduleForm.classList.remove("was-validated");
    });
  }
})();
