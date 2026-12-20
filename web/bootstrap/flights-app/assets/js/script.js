// Liberty Air — navbar shadow, from/to swap, back-to-top, and page notes
document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.getElementById("laNavbar");
  const backToTop = document.getElementById("laBackToTop");
  const searchStatus = document.getElementById("laSearchStatus");
  const noteForm = document.getElementById("laNoteForm");
  const noteStatus = document.getElementById("laNoteStatus");

  window.addEventListener(
    "scroll",
    () => {
      const scrolled = window.scrollY > 10;
      navbar?.classList.toggle("la-scrolled", scrolled);
      backToTop?.classList.toggle("show", window.scrollY > 400);
    },
    { passive: true }
  );

  backToTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  document.querySelectorAll(".la-swap-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const form = btn.closest("form");
      const [from, to] = form.querySelectorAll('input[type="text"]');
      if (from && to) {
        [from.value, to.value] = [to.value, from.value];
      }
    });
  });

  document.querySelectorAll(".la-search-form").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (searchStatus) {
        searchStatus.textContent = "Search stayed on this page. Nothing was booked.";
      }
    });
  });

  noteForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!noteForm.checkValidity()) {
      noteForm.reportValidity();
      return;
    }
    if (noteStatus) {
      noteStatus.textContent = "Email kept on this page. Nothing was sent.";
    }
    noteForm.reset();
  });
});
