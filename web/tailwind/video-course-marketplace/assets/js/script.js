/**
 * Reeldesk — eight sample courses
 */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  var savedKey = "reeldesk:saved";
  var noteKey = "reeldesk:notes";
  var contactKey = "reeldesk:contact";
  var toastEl = document.getElementById("vdToast");
  var toastTimer;
  var category = "all";
  var savedOnly = false;
  var saved = [];
  var notes = [];

  var courseTitles = {
    "modern-web": "Modern web foundations",
    "ui-systems": "UI systems in Figma",
    "product-launch": "Product launch playbook",
    "motion-basics": "Motion for product teams",
    "python-data": "Python for data stories",
    accessibility: "Accessible interface patterns",
    "team-leads": "Leading small product teams",
    "video-edit": "Course video editing",
  };

  var paceLabels = {
    weekend: "Weekend sprint",
    evenings: "Evenings · 2 hrs/week",
    month: "One chapter per week",
  };

  try {
    saved = JSON.parse(localStorage.getItem(savedKey) || "[]") || [];
  } catch {
    saved = [];
  }

  try {
    notes = JSON.parse(localStorage.getItem(noteKey) || "[]") || [];
  } catch {
    notes = [];
  }

  function showToast(title, body) {
    var titleEl = document.getElementById("vdToastTitle");
    var bodyEl = document.getElementById("vdToastBody");
    if (titleEl) titleEl.textContent = title;
    if (bodyEl) bodyEl.textContent = body;
    toastEl?.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toastEl?.classList.remove("is-visible");
    }, 3200);
  }

  function writeList(key, list) {
    try {
      localStorage.setItem(key, JSON.stringify(list));
      return true;
    } catch {
      return false;
    }
  }

  function field(form, id) {
    return form.querySelector("#" + id)?.value?.trim() || "";
  }

  function setNote(id, text) {
    var el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  var navToggle = document.getElementById("vdNavToggle");
  var navPanel = document.getElementById("vdNavPanel");

  function setNavOpen(open) {
    navPanel?.classList.toggle("is-open", open);
    navToggle?.setAttribute("aria-expanded", open ? "true" : "false");
    navToggle?.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    var icon = navToggle?.querySelector("i");
    if (icon) {
      icon.classList.toggle("bi-list", !open);
      icon.classList.toggle("bi-x-lg", open);
    }
  }

  navToggle?.addEventListener("click", function () {
    setNavOpen(!navPanel?.classList.contains("is-open"));
  });

  document.querySelectorAll("#vdNavPanel a[href^='#']").forEach(function (link) {
    link.addEventListener("click", function () {
      setNavOpen(false);
    });
  });

  var header = document.getElementById("vdHeader");
  function onScroll() {
    if (!header) return;
    var scrolled = window.scrollY > 6;
    header.classList.toggle("shadow-sm", scrolled);
    header.classList.toggle("border-line", scrolled);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  if ("IntersectionObserver" in window) {
    var revealObs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            revealObs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    document.querySelectorAll(".vd-reveal").forEach(function (el) {
      revealObs.observe(el);
    });
  } else {
    document.querySelectorAll(".vd-reveal").forEach(function (el) {
      el.classList.add("is-in");
    });
  }

  function updateSavedCount() {
    document.querySelectorAll("[data-vd-saved-count]").forEach(function (el) {
      el.textContent = String(saved.length);
    });
  }

  function syncSaveButtons() {
    document.querySelectorAll(".vd-save").forEach(function (btn) {
      var id = btn.getAttribute("data-id");
      var on = saved.indexOf(id) !== -1;
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      var icon = btn.querySelector("i");
      if (icon) {
        icon.classList.toggle("bi-bookmark-fill", on);
        icon.classList.toggle("bi-bookmark", !on);
      }
    });
  }

  var cards = Array.prototype.slice.call(document.querySelectorAll(".vd-course"));
  var searchInput = document.getElementById("vdSearch");
  var savedToggle = document.getElementById("vdSavedToggle");

  function applyFilters() {
    var query = (searchInput?.value || "").trim().toLowerCase();
    var visible = 0;
    cards.forEach(function (card) {
      var id = card.getAttribute("data-id");
      var type = card.getAttribute("data-category") || "";
      var tags = (card.getAttribute("data-tags") || "").toLowerCase();
      var title = card.querySelector("h3")?.textContent?.toLowerCase() || "";
      var matchCat = category === "all" || type === category;
      var matchQuery = !query || tags.indexOf(query) !== -1 || title.indexOf(query) !== -1;
      var matchSaved = !savedOnly || saved.indexOf(id) !== -1;
      var show = matchCat && matchQuery && matchSaved;
      card.classList.toggle("is-hidden", !show);
      if (show) visible += 1;
    });
    var countEl = document.getElementById("vdCourseCount");
    if (countEl) {
      countEl.textContent = visible + (visible === 1 ? " course" : " courses");
    }
  }

  document.getElementById("vdCourseFilters")?.addEventListener("click", function (event) {
    var chip = event.target.closest(".vd-chip");
    if (!chip) return;
    category = chip.getAttribute("data-filter") || "all";
    document.querySelectorAll("#vdCourseFilters .vd-chip").forEach(function (el) {
      var active = el === chip;
      el.classList.toggle("is-active", active);
      el.setAttribute("aria-pressed", active ? "true" : "false");
    });
    applyFilters();
  });

  searchInput?.addEventListener("input", applyFilters);

  savedToggle?.addEventListener("click", function () {
    savedOnly = !savedOnly;
    savedToggle.setAttribute("aria-pressed", savedOnly ? "true" : "false");
    applyFilters();
  });

  document.getElementById("vdCourseGrid")?.addEventListener("click", function (event) {
    var btn = event.target.closest(".vd-save");
    if (!btn) return;
    var id = btn.getAttribute("data-id");
    if (!id) return;
    var idx = saved.indexOf(id);
    if (idx === -1) {
      saved.push(id);
      showToast("Pinned", (courseTitles[id] || "Course") + " is pinned in this browser.");
    } else {
      saved.splice(idx, 1);
      showToast("Removed", "Course left the pin list.");
    }
    writeList(savedKey, saved);
    updateSavedCount();
    syncSaveButtons();
    applyFilters();
  });

  function emptyNote(text) {
    var item = document.createElement("li");
    item.className = "rounded-xl border border-dashed border-line px-3 py-4 text-center text-muted";
    item.textContent = text;
    return item;
  }

  function renderNotes() {
    var list = document.getElementById("vdEnrollList");
    if (!list) return;
    list.replaceChildren();
    if (!notes.length) {
      list.appendChild(emptyNote("No course notes yet."));
      return;
    }
    notes
      .slice()
      .reverse()
      .forEach(function (item, index) {
        var realIndex = notes.length - 1 - index;
        var row = document.createElement("li");
        row.className = "rounded-xl border border-line bg-brand-soft px-3 py-2";
        var head = document.createElement("div");
        head.className = "flex justify-between gap-2";
        var name = document.createElement("strong");
        name.className = "font-display text-sm text-ink";
        name.textContent = item.name;
        var remove = document.createElement("button");
        remove.type = "button";
        remove.className = "font-ui text-xs font-bold text-brand-ink vd-remove-enroll";
        remove.setAttribute("data-index", String(realIndex));
        remove.textContent = "Remove";
        head.append(name, remove);
        var meta = document.createElement("span");
        meta.className = "text-xs text-muted";
        meta.textContent =
          (courseTitles[item.course] || item.course) + " · " + (item.paceLabel || item.pace);
        row.append(head, meta);
        list.appendChild(row);
      });
  }

  document.getElementById("vdEnrollList")?.addEventListener("click", function (event) {
    var btn = event.target.closest(".vd-remove-enroll");
    if (!btn) return;
    var index = Number(btn.getAttribute("data-index"));
    if (Number.isNaN(index)) return;
    notes.splice(index, 1);
    writeList(noteKey, notes);
    renderNotes();
    showToast("Removed", "Course note left this browser.");
  });

  document.getElementById("vdEnrollForm")?.addEventListener("submit", function (event) {
    event.preventDefault();
    var form = event.currentTarget;
    form.classList.add("was-validated");
    if (!form.checkValidity()) {
      setNote("vdEnrollNote", "Fill in the required fields. Nothing was sent.");
      return;
    }
    notes.push({
      name: field(form, "vdEnrollName"),
      email: field(form, "vdEnrollEmail"),
      course: form.querySelector("#vdEnrollCourse")?.value || "",
      pace: form.querySelector("#vdEnrollPace")?.value || "",
      paceLabel: paceLabels[form.querySelector("#vdEnrollPace")?.value] || "",
      at: new Date().toISOString(),
    });
    writeList(noteKey, notes);
    renderNotes();
    form.reset();
    form.classList.remove("was-validated");
    setNote("vdEnrollNote", "Note kept in this browser. Nothing was enrolled and nothing was sent.");
    showToast("Note kept", "Course note stayed in this browser. Nothing was sent.");
  });

  document.getElementById("vdContactForm")?.addEventListener("submit", function (event) {
    event.preventDefault();
    var form = event.currentTarget;
    form.classList.add("was-validated");
    if (!form.checkValidity()) {
      setNote("vdContactNote", "Fill in the required fields. Nothing was emailed.");
      return;
    }
    var stored = [];
    try {
      stored = JSON.parse(localStorage.getItem(contactKey) || "[]") || [];
    } catch {
      stored = [];
    }
    stored.push({
      name: field(form, "vdContactName"),
      email: field(form, "vdContactEmail"),
      message: field(form, "vdContactMsg"),
      at: new Date().toISOString(),
    });
    writeList(contactKey, stored);
    form.reset();
    form.classList.remove("was-validated");
    setNote("vdContactNote", "Note kept in this browser. Nothing was emailed.");
    showToast("Note kept", "Contact note stayed in this browser. Nothing was emailed.");
  });

  updateSavedCount();
  syncSaveButtons();
  renderNotes();
  applyFilters();
})();
