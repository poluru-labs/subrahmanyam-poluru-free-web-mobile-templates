/**
 * PlateHarbor
 * Dish filters, favorites, and a local cart count
 */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  const toastEl = document.getElementById("fdToast");
  let toastTimer;
  const cartKey = "plateharbor:cart-count";
  const favKey = "plateharbor:favorites";
  let cartCount = 0;
  let favorites = [];

  try {
    cartCount = parseInt(localStorage.getItem(cartKey) || "0", 10) || 0;
    favorites = JSON.parse(localStorage.getItem(favKey) || "[]") || [];
  } catch {
    cartCount = 0;
    favorites = [];
  }

  const cartBadge = document.getElementById("fdCartCount");
  function updateCartBadge() {
    if (cartBadge) cartBadge.textContent = String(cartCount);
  }
  updateCartBadge();

  function showToast(title, body) {
    const titleEl = document.getElementById("fdToastTitle");
    const bodyEl = document.getElementById("fdToastBody");
    if (titleEl) titleEl.textContent = title;
    if (bodyEl) bodyEl.textContent = body;
    toastEl?.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toastEl?.classList.remove("is-visible");
    }, 3200);
  }

  function setHeartIcon(button, filled) {
    const icon = document.createElement("i");
    icon.className = filled ? "bi bi-heart-fill" : "bi bi-heart";
    button.replaceChildren(icon);
  }

  const navToggle = document.getElementById("fdNavToggle");
  const navPanel = document.getElementById("fdNavPanel");
  navToggle?.addEventListener("click", function () {
    const open = navPanel?.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    const icon = navToggle.querySelector("i");
    if (icon) {
      icon.classList.toggle("bi-list", !open);
      icon.classList.toggle("bi-x-lg", open);
    }
  });

  document.querySelectorAll("#fdNavPanel a[href^='#']").forEach(function (link) {
    link.addEventListener("click", function () {
      navPanel?.classList.remove("is-open");
      navToggle?.setAttribute("aria-expanded", "false");
      const icon = navToggle?.querySelector("i");
      if (icon) {
        icon.classList.add("bi-list");
        icon.classList.remove("bi-x-lg");
      }
    });
  });

  const header = document.getElementById("fdHeader");
  function onScroll() {
    if (!header) return;
    header.classList.toggle("shadow-sm", window.scrollY > 6);
    header.classList.toggle("border-line", window.scrollY > 6);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  document.querySelectorAll("[data-fd-fav]").forEach(function (btn) {
    const id = btn.getAttribute("data-fd-fav") || "";
    if (favorites.indexOf(id) >= 0) {
      btn.setAttribute("aria-pressed", "true");
      setHeartIcon(btn, true);
    }
    btn.addEventListener("click", function () {
      const active = btn.getAttribute("aria-pressed") !== "true";
      btn.setAttribute("aria-pressed", active ? "true" : "false");
      setHeartIcon(btn, active);
      if (active && favorites.indexOf(id) < 0) favorites.push(id);
      if (!active) {
        favorites = favorites.filter(function (item) {
          return item !== id;
        });
      }
      try {
        localStorage.setItem(favKey, JSON.stringify(favorites));
      } catch {
        /* storage may be blocked */
      }
      showToast(
        active ? "Saved" : "Removed",
        active ? "Favorite kept in this browser." : "Removed from favorites."
      );
    });
  });

  let filter = "all";
  const searchInput = document.getElementById("fdSearch");
  const cards = Array.prototype.slice.call(document.querySelectorAll(".fd-restaurant"));

  function applyFilter() {
    const q = (searchInput && searchInput.value ? searchInput.value : "").trim().toLowerCase();
    let visible = 0;
    cards.forEach(function (card) {
      const cat = card.getAttribute("data-category") || "";
      const catOk = filter === "all" || cat === filter;
      const hay = (card.getAttribute("data-search") || "") + " " + card.textContent;
      const queryOk = !q || hay.toLowerCase().includes(q);
      const show = catOk && queryOk;
      card.classList.toggle("is-hidden", !show);
      if (show) visible += 1;
    });
    const count = document.getElementById("fdResultCount");
    const empty = document.getElementById("fdEmpty");
    if (count) count.textContent = visible + " dish" + (visible === 1 ? "" : "es");
    if (empty) empty.hidden = visible > 0;
  }

  document.querySelectorAll("[data-fd-filter]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      filter = btn.getAttribute("data-fd-filter") || "all";
      document.querySelectorAll("[data-fd-filter]").forEach(function (other) {
        const active = other === btn;
        other.setAttribute("aria-pressed", active ? "true" : "false");
        other.classList.toggle("bg-brand", active);
        other.classList.toggle("border-brand", active);
        other.classList.toggle("text-white", active);
        other.classList.toggle("border-line", !active);
        other.classList.toggle("bg-white", !active);
        other.classList.toggle("text-muted", !active);
      });
      applyFilter();
    });
  });

  searchInput?.addEventListener("input", applyFilter);

  document.querySelectorAll("[data-fd-add]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const name = btn.getAttribute("data-fd-add") || "Dish";
      cartCount += 1;
      try {
        localStorage.setItem(cartKey, String(cartCount));
      } catch {
        /* storage may be blocked */
      }
      updateCartBadge();
      showToast("Added to cart", name + " is in the local cart. Nothing was ordered.");
    });
  });

  document.getElementById("fdHeroForm")?.addEventListener("submit", function (event) {
    event.preventDefault();
    const addr = document.getElementById("fdAddress")?.value || "";
    if (searchInput) searchInput.value = addr;
    applyFilter();
    document.getElementById("restaurants")?.scrollIntoView({ behavior: "smooth", block: "start" });
    showToast(
      "Search copied",
      addr.trim() ? "Showing dishes that match “" + addr.trim() + "”." : "Showing the six sample dishes."
    );
  });

  function bindLocalForm(formId, savedTitle, savedBody) {
    const form = document.getElementById(formId);
    if (!form) return;
    form.noValidate = true;
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      form.classList.add("was-validated");
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      form.reset();
      form.classList.remove("was-validated");
      showToast(savedTitle, savedBody);
    });
  }

  bindLocalForm("fdContactForm", "Note kept", "The support note stays on this page. Nothing was sent.");
  bindLocalForm("fdPartnerForm", "Note kept", "The kitchen note stays on this page. Nothing was sent.");

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".fd-reveal").forEach(function (el) {
      observer.observe(el);
    });
  } else {
    document.querySelectorAll(".fd-reveal").forEach(function (el) {
      el.classList.add("is-in");
    });
  }

  applyFilter();
})();
