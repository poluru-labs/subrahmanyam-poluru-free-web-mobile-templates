(function () {
  var yearEl = document.getElementById("wpwYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  var navbar = document.querySelector(".wpw-navbar");

  function onScroll() {
    if (!navbar) return;
    navbar.classList.toggle("wpw-navbar--scrolled", window.scrollY > 8);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var navCollapse = document.getElementById("wpwNav");
  if (navCollapse) {
    navCollapse.querySelectorAll(".nav-link, .wpw-btn").forEach(function (link) {
      link.addEventListener("click", function () {
        if (!window.matchMedia("(max-width: 991.98px)").matches) return;
        var instance = bootstrap.Collapse.getInstance(navCollapse);
        if (instance) instance.hide();
      });
    });
  }

  var consultForm = document.querySelector(".wpw-form");
  var note = document.getElementById("wpwFormNote");
  if (consultForm) {
    consultForm.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!consultForm.checkValidity()) {
        consultForm.classList.add("was-validated");
        if (note) note.textContent = "Add both names, a date, and an email.";
        return;
      }
      var names = document.getElementById("wpwNames");
      if (note) {
        note.textContent = "Request noted for " + (names ? names.value.trim() : "you") + ". This page does not send email.";
      }
      consultForm.reset();
      consultForm.classList.remove("was-validated");
    });
  }
})();
