/**
 * Poluru Trips — travel itinerary planner
 */
(function () {
  "use strict";

  var storeKey = "poluru:travel-itinerary-planner:";
  var dialog = document.querySelector("dialog");
  var dialogTitle = document.getElementById("dialog-title");
  var dialogBody = document.getElementById("dialog-body");
  var toastTimer;
  var filter = "All";
  var tripFilters = ["Leisure", "Business", "Family"];
  var packed = read("habits", {});

  function read(name, fallback) {
    try {
      var value = JSON.parse(localStorage.getItem(storeKey + name));
      return value == null ? fallback : value;
    } catch {
      return fallback;
    }
  }

  function write(name, value) {
    try {
      localStorage.setItem(storeKey + name, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  }

  function toast(message) {
    document.querySelector(".toast")?.remove();
    var node = document.createElement("div");
    node.className = "toast";
    node.setAttribute("role", "status");
    node.textContent = message;
    document.body.append(node);
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      node.remove();
    }, 4500);
  }

  function addText(parent, tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    node.textContent = text;
    parent.append(node);
    return node;
  }

  function showDialog(title) {
    if (dialogTitle) dialogTitle.textContent = title;
    if (dialogBody) dialogBody.replaceChildren();
    dialog?.showModal();
  }

  function searchValue() {
    var hero = document.getElementById("trip-search");
    var filterInput = document.querySelector(".filters .search");
    return ((hero && hero.value) || (filterInput && filterInput.value) || "").trim().toLowerCase();
  }

  function search() {
    var query = searchValue();
    document.querySelectorAll("[data-search]").forEach(function (item) {
      var category = item.getAttribute("data-category");
      var typeOk = !category || filter === "All" || (tripFilters.indexOf(filter) >= 0 ? category === filter : true);
      var haystack = (item.getAttribute("data-search") || "").toLowerCase();
      item.hidden = !(typeOk && haystack.indexOf(query) >= 0);
    });
    document.querySelectorAll(".empty").forEach(function (empty) {
      var scope = empty.closest(".collection");
      if (!scope) return;
      var visible = Array.prototype.filter.call(scope.querySelectorAll("[data-search]"), function (el) {
        return !el.hidden;
      }).length;
      empty.hidden = visible > 0;
    });
  }

  function restoreFavorites() {
    var saved = read("favorites", []);
    document.querySelectorAll(".favorite").forEach(function (button) {
      var on = saved.indexOf(button.getAttribute("aria-label")) >= 0;
      button.setAttribute("aria-pressed", String(on));
      button.textContent = on ? "♥" : "♡";
    });
  }

  function toggleFavorite(button) {
    var name = button.getAttribute("aria-label");
    var saved = read("favorites", []);
    var index = saved.indexOf(name);
    if (index >= 0) saved.splice(index, 1);
    else saved.push(name);
    write("favorites", saved);
    var on = saved.indexOf(name) >= 0;
    button.setAttribute("aria-pressed", String(on));
    button.textContent = on ? "♥" : "♡";
    toast(on ? "Pinned in this browser." : "Pin removed from this browser.");
  }

  function packTotals() {
    var buttons = document.querySelectorAll('[data-action="habit"]');
    var packedCount = Array.prototype.filter.call(buttons, function (button) {
      return button.getAttribute("aria-pressed") === "true";
    }).length;
    var el = document.getElementById("pack-progress");
    if (el) el.textContent = packedCount + " / " + buttons.length;
  }

  function restorePack() {
    document.querySelectorAll('[data-action="habit"]').forEach(function (button) {
      var key = button.getAttribute("data-key");
      var on = Boolean(packed[key]);
      button.setAttribute("aria-pressed", String(on));
      button.textContent = on ? "✓" : "·";
    });
    packTotals();
  }

  function togglePack(button) {
    var key = button.getAttribute("data-key");
    var on = button.getAttribute("aria-pressed") !== "true";
    button.setAttribute("aria-pressed", String(on));
    button.textContent = on ? "✓" : "·";
    packed[key] = on;
    if (!write("habits", packed)) {
      toast("This check lasts for this visit. Browser storage is unavailable.");
    }
    packTotals();
  }

  function field(labelText, name, type, extra) {
    var label = document.createElement("label");
    label.textContent = labelText;
    var input;
    if (type === "select") {
      input = document.createElement("select");
      (extra.options || []).forEach(function (option) {
        var node = document.createElement("option");
        node.value = option;
        node.textContent = option;
        input.append(node);
      });
      if (extra.value) input.value = extra.value;
    } else if (type === "textarea") {
      input = document.createElement("textarea");
      input.rows = extra.rows || 3;
      if (extra.placeholder) input.placeholder = extra.placeholder;
    } else {
      input = document.createElement("input");
      input.type = type;
      if (extra.value) input.value = extra.value;
      if (extra.placeholder) input.placeholder = extra.placeholder;
      if (extra.min) input.min = extra.min;
      if (extra.max) input.max = extra.max;
    }
    input.name = name;
    if (extra.required) input.required = true;
    label.append(input);
    return label;
  }

  function today() {
    return new Date().toLocaleDateString("en-CA");
  }

  function showTrip(title) {
    showDialog(title);
    addText(dialogBody, "p", "eyebrow", "SAMPLE TRIP");
    addText(dialogBody, "p", "small", "This trip is sample copy on Poluru Trips. Nothing is booked.");
    var list = document.createElement("ul");
    ["Day 1 — Arrival and neighborhood walk", "Day 2 — Museums and local food", "Day 3 — Day trip and sunset views"].forEach(function (item) {
      var li = document.createElement("li");
      li.textContent = item;
      list.append(li);
    });
    dialogBody.append(list);
    var jump = document.createElement("button");
    jump.type = "button";
    jump.className = "primary";
    jump.textContent = "Jump to timeline";
    jump.addEventListener("click", function () {
      dialog?.close();
      document.getElementById("itinerary")?.scrollIntoView({ behavior: "smooth" });
    });
    dialogBody.append(jump);
  }

  function showActivity(title) {
    showDialog(title);
    addText(dialogBody, "p", "small", "Sample activity on this page.");
    addText(dialogBody, "p", "", "Location: listed on the Tokyo day-1 timeline. Duration: about 2 hours. Notes: bring walking shoes and a water bottle.");
    addText(dialogBody, "p", "small", "Maps and attachments are sample copy. Nothing is booked.");
  }

  function showGuide(title) {
    showDialog(title);
    addText(dialogBody, "p", "small", "Sample guide on Poluru Trips.");
    addText(dialogBody, "p", "", "These notes sit on this page for the sample board.");
    var list = document.createElement("ul");
    ["Check entry notes before you travel", "Save offline maps for transit hubs", "Keep copies of sample confirmations on this page"].forEach(function (item) {
      var li = document.createElement("li");
      li.textContent = item;
      list.append(li);
    });
    dialogBody.append(list);
  }

  function showShare(title) {
    showDialog(title);
    addText(dialogBody, "p", "small", "Sample link on this page only.");
    var label = document.createElement("label");
    label.textContent = "Link";
    var input = document.createElement("input");
    input.readOnly = true;
    input.value = "https://poluru.trips/demo/" + encodeURIComponent(title);
    label.append(input);
    dialogBody.append(label);
    addText(dialogBody, "p", "small", "This link is sample copy. Nothing is hosted and nothing is sent.");
    var copy = document.createElement("button");
    copy.type = "button";
    copy.className = "primary";
    copy.textContent = "Copy sample link";
    copy.addEventListener("click", function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(input.value).then(
          function () {
            toast("Sample link copied in this browser. Nothing was sent.");
          },
          function () {
            toast("Copy the sample link from the field. Nothing was sent.");
          }
        );
        return;
      }
      toast("Copy the sample link from the field. Nothing was sent.");
    });
    dialogBody.append(copy);
  }

  function showSaved() {
    showDialog("Saved trips");
    addText(dialogBody, "p", "small", "These notes stay in this browser.");
    addText(dialogBody, "h3", "", "Trip notes");
    var trips = read("trips", []);
    if (!trips.length) {
      addText(dialogBody, "p", "small", "No trip notes are saved in this browser yet.");
    } else {
      var tripList = document.createElement("ul");
      trips.forEach(function (trip) {
        var item = document.createElement("li");
        item.textContent = [trip.name || "Untitled", trip.type, trip.start].filter(Boolean).join(" · ");
        tripList.append(item);
      });
      dialogBody.append(tripList);
    }
    addText(dialogBody, "h3", "", "Pinned trips");
    var favs = read("favorites", []);
    if (!favs.length) {
      addText(dialogBody, "p", "small", "Pin a trip card to keep it here.");
    } else {
      var favList = document.createElement("ul");
      favs.forEach(function (name) {
        var item = document.createElement("li");
        item.textContent = name;
        favList.append(item);
      });
      dialogBody.append(favList);
    }
  }

  function bindNoteForm(form, onValid) {
    var note = addText(form, "p", "form-note", "");
    note.hidden = true;
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      form.classList.add("was-validated");
      if (!form.checkValidity()) {
        note.hidden = false;
        note.textContent = "Fill in the required fields. Nothing was sent.";
        return;
      }
      onValid(note);
    });
  }

  function showPlanForm(title) {
    showDialog(title);
    addText(dialogBody, "p", "small", "Keep a trip note in this browser. Nothing is booked.");
    var form = document.createElement("form");
    form.noValidate = true;
    form.append(
      field("Trip name", "name", "text", {
        required: true,
        value: title === "New trip" ? "" : title,
        placeholder: "Barcelona · Spring",
      }),
      field("Start date", "start", "date", { required: true, min: today() }),
      field("End date", "end", "date", { required: true, min: today() }),
      field("Type", "type", "select", { options: ["Leisure", "Business", "Family"] }),
      field("Travelers", "travelers", "number", { required: true, min: "1", max: "20", value: "2" }),
      field("Notes", "note", "textarea", { placeholder: "Destinations or sample notes" })
    );
    var submit = document.createElement("button");
    submit.type = "submit";
    submit.className = "primary";
    submit.textContent = "Keep this note";
    form.append(submit);
    bindNoteForm(form, function (note) {
      var trips = read("trips", []);
      trips.push({
        name: form.elements.name.value,
        start: form.elements.start.value,
        end: form.elements.end.value,
        type: form.elements.type.value,
        travelers: form.elements.travelers.value,
        note: form.elements.note.value,
      });
      write("trips", trips);
      note.hidden = false;
      note.textContent = "This trip note is kept in this browser. Nothing was booked.";
      toast("Trip note kept in this browser. Nothing was booked.");
    });
    dialogBody.append(form);
  }

  function showActivityForm(title) {
    showDialog(title);
    addText(dialogBody, "p", "small", "Keep an activity note in this browser. Nothing is booked.");
    var form = document.createElement("form");
    form.noValidate = true;
    form.append(
      field("Title", "title", "text", { required: true, placeholder: "Coffee at a local cafe" }),
      field("Time", "time", "time", { required: true }),
      field("Notes", "note", "textarea", { placeholder: "Address or sample note" })
    );
    var submit = document.createElement("button");
    submit.type = "submit";
    submit.className = "primary";
    submit.textContent = "Keep this note";
    form.append(submit);
    bindNoteForm(form, function (note) {
      var activities = read("activities", []);
      activities.push({
        day: title,
        title: form.elements.title.value,
        time: form.elements.time.value,
        note: form.elements.note.value,
      });
      write("activities", activities);
      note.hidden = false;
      note.textContent = "This activity note is kept in this browser. Nothing was booked.";
      toast("Activity note kept in this browser. Nothing was booked.");
    });
    dialogBody.append(form);
  }

  function openModal(button) {
    var title = button.getAttribute("data-title") || "Poluru Trips";
    var kind = button.getAttribute("data-kind") || "";
    if (kind === "Plan trip") {
      showPlanForm(title);
      return;
    }
    if (kind === "View trip") {
      showTrip(title);
      return;
    }
    if (kind === "View activity") {
      showActivity(title);
      return;
    }
    if (kind === "Add activity") {
      showActivityForm(title);
      return;
    }
    if (kind === "View guide") {
      showGuide(title);
      return;
    }
    if (kind === "Share trip") {
      showShare(title);
      return;
    }
    if (kind === "View saved") {
      showSaved();
      return;
    }
    showPlanForm(title);
  }

  document.addEventListener("click", function (event) {
    var button = event.target.closest("[data-action], .filter, .close");
    if (!button) return;
    if (button.classList.contains("close")) {
      dialog?.close();
      return;
    }
    if (button.classList.contains("filter")) {
      filter = button.getAttribute("data-filter") || "All";
      document.querySelectorAll(".filter").forEach(function (item) {
        var on = item === button;
        item.classList.toggle("active", on);
        item.setAttribute("aria-pressed", String(on));
      });
      search();
      return;
    }
    var action = button.getAttribute("data-action");
    if (action === "favorite") toggleFavorite(button);
    if (action === "habit") togglePack(button);
    if (action === "modal") openModal(button);
    if (action === "menu") {
      var nav = document.getElementById("mobile-nav");
      var open = nav && nav.hidden;
      if (nav) nav.hidden = !open;
      button.setAttribute("aria-expanded", String(Boolean(open)));
    }
  });

  document.querySelectorAll("input.search").forEach(function (input) {
    input.addEventListener("input", function () {
      var hero = document.getElementById("trip-search");
      var filterInput = document.querySelector(".filters .search");
      if (input === hero && filterInput) filterInput.value = hero.value;
      if (input === filterInput && hero) hero.value = filterInput.value;
      search();
    });
  });

  document.querySelector(".trip-search")?.addEventListener("submit", function (event) {
    event.preventDefault();
    var hero = document.getElementById("trip-search");
    var filterInput = document.querySelector(".filters .search");
    if (hero && filterInput) filterInput.value = hero.value;
    search();
    document.getElementById("trips")?.scrollIntoView({ behavior: "smooth" });
  });

  document.querySelectorAll(".mobile-nav a").forEach(function (link) {
    link.addEventListener("click", function () {
      var nav = document.getElementById("mobile-nav");
      var toggle = document.querySelector(".mobile-menu-toggle");
      if (nav) nav.hidden = true;
      if (toggle) toggle.setAttribute("aria-expanded", "false");
    });
  });

  dialog?.addEventListener("click", function (event) {
    if (event.target !== dialog) return;
    var box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) {
      dialog.close();
    }
  });

  restoreFavorites();
  restorePack();
  search();
})();
