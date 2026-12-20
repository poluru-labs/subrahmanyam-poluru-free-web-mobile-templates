/* Everyday Auto — service filters and demo visits stored on this device. */
(function () {
  "use strict";

  var storageKey = "bayline:visits";
  var toast = document.getElementById("arToast");
  var toastTimer = 0;
  var visits = [];
  var filter = "all";
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  try {
    var stored = JSON.parse(localStorage.getItem(storageKey) || "[]");
    visits = Array.isArray(stored) ? stored : [];
  } catch {
    visits = [];
  }

  function showToast(title, body) {
    var titleEl = document.getElementById("arToastTitle");
    var bodyEl = document.getElementById("arToastBody");
    if (titleEl) titleEl.textContent = title;
    if (bodyEl) bodyEl.textContent = body;
    if (!toast) return;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 3200);
  }

  function writeVisits() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(visits));
      return true;
    } catch {
      return false;
    }
  }

  function todayISO() {
    var now = new Date();
    var month = String(now.getMonth() + 1).padStart(2, "0");
    var day = String(now.getDate()).padStart(2, "0");
    return now.getFullYear() + "-" + month + "-" + day;
  }

  var collapseEl = document.getElementById("mainNav");
  var toggler = document.querySelector(".ar-toggler");
  var togglerIcon = toggler ? toggler.querySelector("i") : null;

  if (collapseEl && toggler && togglerIcon) {
    collapseEl.addEventListener("shown.bs.collapse", function () {
      togglerIcon.classList.replace("bi-list", "bi-x-lg");
      toggler.setAttribute("aria-label", "Close menu");
    });
    collapseEl.addEventListener("hidden.bs.collapse", function () {
      togglerIcon.classList.replace("bi-x-lg", "bi-list");
      toggler.setAttribute("aria-label", "Open menu");
    });
  }

  document.querySelectorAll("#mainNav a[href^='#']").forEach(function (link) {
    link.addEventListener("click", function () {
      if (!collapseEl || !collapseEl.classList.contains("show")) return;
      if (typeof bootstrap === "undefined") return;
      bootstrap.Collapse.getOrCreateInstance(collapseEl).hide();
    });
  });

  var cards = Array.prototype.slice.call(document.querySelectorAll(".ar-service"));
  var searchInput = document.getElementById("arSearch");
  var countEl = document.getElementById("arServiceCount");
  var emptyEl = document.getElementById("arEmpty");

  function applyFilter() {
    var query = searchInput && searchInput.value ? searchInput.value.trim().toLowerCase() : "";
    var visible = 0;

    cards.forEach(function (card) {
      var category = card.getAttribute("data-category") || "";
      var categoryOk = filter === "all" || category === filter;
      var haystack = ((card.getAttribute("data-search") || "") + " " + card.textContent).toLowerCase();
      var show = categoryOk && (!query || haystack.indexOf(query) !== -1);
      card.classList.toggle("is-hidden", !show);
      if (show) visible += 1;
    });

    if (countEl) countEl.textContent = visible + (visible === 1 ? " service" : " services");
    if (emptyEl) emptyEl.hidden = visible > 0;
  }

  document.querySelectorAll("[data-ar-filter]").forEach(function (button) {
    button.addEventListener("click", function () {
      filter = button.getAttribute("data-ar-filter") || "all";
      document.querySelectorAll("[data-ar-filter]").forEach(function (chip) {
        var active = chip === button;
        chip.classList.toggle("is-active", active);
        chip.setAttribute("aria-pressed", active ? "true" : "false");
      });
      applyFilter();
    });
  });

  if (searchInput) searchInput.addEventListener("input", applyFilter);

  var serviceSelect = document.getElementById("arService");
  var dateInput = document.getElementById("arDate");

  function setEarliestDate() {
    if (dateInput) dateInput.min = todayISO();
  }

  setEarliestDate();

  document.querySelectorAll("[data-ar-book]").forEach(function (button) {
    button.addEventListener("click", function () {
      var id = button.getAttribute("data-ar-book") || "";
      var name = button.getAttribute("data-ar-name") || "this service";
      if (serviceSelect) serviceSelect.value = id;
      var booking = document.getElementById("book");
      if (booking) {
        booking.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      }
      showToast("Service selected", name + " is on the form. Nothing is booked yet.");
    });
  });

  function updateVisitCount() {
    var badge = document.getElementById("arVisitCount");
    if (badge) badge.textContent = String(visits.length);
  }

  function renderVisits() {
    var list = document.getElementById("arVisitList");
    var empty = document.getElementById("arVisitEmpty");
    if (!list) return;

    list.replaceChildren();
    if (!visits.length) {
      if (empty) empty.hidden = false;
      updateVisitCount();
      return;
    }

    if (empty) empty.hidden = true;

    visits.slice().reverse().forEach(function (item) {
      var li = document.createElement("li");
      var top = document.createElement("div");
      top.className = "ar-appt-top";

      var title = document.createElement("strong");
      title.textContent = item.service || "";

      var remove = document.createElement("button");
      remove.type = "button";
      remove.className = "ar-linkish";
      remove.setAttribute("data-ar-remove", item.id || "");
      remove.append("Remove");
      var hiddenName = document.createElement("span");
      hiddenName.className = "visually-hidden";
      hiddenName.textContent = " " + (item.service || "visit");
      remove.append(hiddenName);

      var meta = document.createElement("p");
      meta.className = "mb-0";
      meta.textContent = [item.vehicle, item.when, item.name].filter(Boolean).join(" · ");

      top.append(title, remove);
      li.append(top, meta);
      list.append(li);
    });

    updateVisitCount();
  }

  var visitList = document.getElementById("arVisitList");
  if (visitList) {
    visitList.addEventListener("click", function (event) {
      var button = event.target.closest("[data-ar-remove]");
      if (!button) return;
      var id = button.getAttribute("data-ar-remove");
      visits = visits.filter(function (item) {
        return item.id !== id;
      });
      writeVisits();
      renderVisits();
      showToast("Removed", "That visit note left this browser.");
    });
  }

  var bookForm = document.getElementById("arBookForm");
  if (bookForm) {
    bookForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var data = new FormData(bookForm);
      var serviceId = String(data.get("service") || "");
      var option = serviceSelect
        ? serviceSelect.querySelector('option[value="' + CSS.escape(serviceId) + '"]')
        : null;

      visits.push({
        id: String(Date.now()),
        service: option ? option.textContent : serviceId,
        vehicle: String(data.get("vehicle") || "").trim(),
        when: String(data.get("date") || ""),
        name: String(data.get("name") || "").trim()
      });

      if (!writeVisits()) {
        visits.pop();
        showToast("Not stored", "Browser storage is unavailable. Nothing was sent.");
        return;
      }

      bookForm.reset();
      if (serviceSelect) serviceSelect.value = serviceId;
      setEarliestDate();
      renderVisits();
      showToast("Visit note saved", "Kept in this browser. No bay was held and the shop was not contacted.");
    });
  }

  var contactForm = document.getElementById("arContactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      contactForm.reset();
      showToast("Note kept on this page", "Nothing was emailed to the shop.");
    });
  }

  renderVisits();
  applyFilter();
})();
