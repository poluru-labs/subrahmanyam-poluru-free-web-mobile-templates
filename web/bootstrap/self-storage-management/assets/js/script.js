(function () {
  "use strict";

  var yearEl = document.getElementById("ssmYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  var navbar = document.querySelector(".ssm-navbar");

  function onScroll() {
    if (!navbar) return;
    if (window.scrollY > 8) {
      navbar.classList.add("ssm-navbar--scrolled");
    } else {
      navbar.classList.remove("ssm-navbar--scrolled");
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var navCollapse = document.getElementById("ssmNav");
  if (navCollapse) {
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

  var reserveForm = document.querySelector(".ssm-form");
  var formNote = document.getElementById("ssmFormNote");
  if (reserveForm) {
    reserveForm.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!reserveForm.checkValidity()) {
        reserveForm.classList.add("was-validated");
        if (formNote) formNote.textContent = "Add a 5-digit ZIP and an email.";
        var invalid = reserveForm.querySelector(":invalid");
        if (invalid) invalid.focus();
        return;
      }
      var zip = document.getElementById("ssmZip");
      var size = document.getElementById("ssmSize");
      var sizeLabel = size && size.selectedOptions[0] ? size.selectedOptions[0].text : "any size";
      if (formNote) {
        formNote.textContent = "Noted " + (zip ? zip.value : "") + " for " + sizeLabel + ". This page does not search a facility.";
      }
      reserveForm.reset();
      reserveForm.classList.remove("was-validated");
    });
  }
})();
