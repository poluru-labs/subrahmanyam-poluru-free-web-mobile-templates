/**
 * Poluru Serve — four sample volunteer roles
 */
(function () {
  "use strict";

  var storeKey = "poluru:volunteer-coordination-platform:";
  var dialog = document.querySelector("dialog");
  var dialogTitle = document.getElementById("dialog-title");
  var dialogBody = document.getElementById("dialog-body");
  var toastTimer;
  var filter = "All";
  var causeFilters = ["Community", "Environment", "Education", "Events"];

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

  function field(labelText, name, type, extra) {
    var label = document.createElement("label");
    label.textContent = labelText;
    var input;
    if (type === "textarea") {
      input = document.createElement("textarea");
      input.rows = extra.rows || 3;
      if (extra.placeholder) input.placeholder = extra.placeholder;
    } else {
      input = document.createElement("input");
      input.type = type;
      if (extra.placeholder) input.placeholder = extra.placeholder;
      if (extra.min) input.min = extra.min;
    }
    input.name = name;
    if (extra.required) input.required = true;
    if (extra.maxLength) input.maxLength = extra.maxLength;
    if (extra.autocomplete) input.autocomplete = extra.autocomplete;
    label.append(input);
    return label;
  }

  function searchValue() {
    var hero = document.getElementById("vol-search");
    var filterInput = document.querySelector(".filters .search");
    return ((hero && hero.value) || (filterInput && filterInput.value) || "").trim().toLowerCase();
  }

  function search() {
    var query = searchValue();
    document.querySelectorAll("[data-search]").forEach(function (item) {
      var category = item.getAttribute("data-category");
      var causeOk = !category || filter === "All" || (causeFilters.indexOf(filter) >= 0 ? category === filter : true);
      var haystack = (item.getAttribute("data-search") || "").toLowerCase();
      item.hidden = !(causeOk && haystack.indexOf(query) >= 0);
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

  function updateNoteLabel() {
    var count = read("notes", []).length;
    document.querySelectorAll('[data-kind="View notes"]').forEach(function (button) {
      button.textContent = "Notes · " + count;
    });
  }

  function habitTotals() {
    var buttons = document.querySelectorAll('[data-action="habit"]');
    if (!buttons.length) return;
    var done = Array.prototype.filter.call(buttons, function (button) {
      return button.getAttribute("aria-pressed") === "true";
    }).length;
    var el = document.getElementById("onboard-progress");
    if (el) el.textContent = done + " / " + buttons.length;
  }

  function restoreHabits() {
    var habits = read("habits", {});
    document.querySelectorAll('[data-action="habit"]').forEach(function (button) {
      var key = button.getAttribute("data-key");
      if (key in habits) {
        button.setAttribute("aria-pressed", String(habits[key]));
        button.textContent = habits[key] ? "✓" : "·";
      }
    });
    habitTotals();
  }

  function toggleHabit(button) {
    var habits = read("habits", {});
    var key = button.getAttribute("data-key");
    var on = button.getAttribute("aria-pressed") !== "true";
    button.setAttribute("aria-pressed", String(on));
    button.textContent = on ? "✓" : "·";
    habits[key] = on;
    if (!write("habits", habits)) toast("This check lasts for this visit. Browser storage is unavailable.");
    habitTotals();
  }

  function showOpportunity(title) {
    showDialog(title);
    addText(dialogBody, "p", "eyebrow", "Sample role");
    addText(dialogBody, "p", "small", "Sample listing on this page. Coordinator: Poluru.");
    addText(dialogBody, "h3", "", "What this card lists");
    var list = document.createElement("ul");
    ["On-site orientation listed as 15 minutes", "Closed-toe shoes listed on the card", "Sample age note: 16 with a guardian waiver"].forEach(function (item) {
      var li = document.createElement("li");
      li.textContent = item;
      list.append(li);
    });
    dialogBody.append(list);
    var note = document.createElement("button");
    note.type = "button";
    note.className = "primary";
    note.setAttribute("data-action", "modal");
    note.setAttribute("data-title", title);
    note.setAttribute("data-kind", "Keep shift note");
    note.textContent = "Keep a shift note";
    dialogBody.append(note);
    addText(dialogBody, "p", "small", "Background checks and live scheduling are not connected on this page.");
  }

  function showShift(title) {
    showDialog(title);
    addText(dialogBody, "p", "small", "Sample shift row on this page.");
    addText(dialogBody, "h3", "", "Listed names");
    var list = document.createElement("ul");
    ["Poluru · listed", "Subra · listed", "Subbu · listed"].forEach(function (item) {
      var li = document.createElement("li");
      li.textContent = item;
      list.append(li);
    });
    dialogBody.append(list);
    addText(dialogBody, "p", "small", "Keep a CSV from the header if you want a copy of the table. Nothing is sent.");
  }

  function showNotes() {
    showDialog("Shift notes");
    var list = read("notes", []);
    if (!list.length) {
      addText(dialogBody, "p", "small", "No shift notes yet. Open a role and keep a note in this browser.");
      return;
    }
    addText(dialogBody, "p", "small", "Shift notes kept in this browser. No shift is reserved.");
    var ul = document.createElement("ul");
    list.forEach(function (item) {
      var li = document.createElement("li");
      li.textContent = (item.shift || "Shift") + " · " + (item.date || "") + " · " + (item.name || "");
      ul.append(li);
    });
    dialogBody.append(ul);
  }

  function attachForm(form, onValid) {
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
      onValid(form, note);
    });
    dialogBody.append(form);
  }

  function showShiftNote(title) {
    showDialog(title);
    addText(dialogBody, "p", "small", "Keep a note for " + title + " in this browser. No shift is reserved.");
    var form = document.createElement("form");
    form.noValidate = true;
    var today = new Date().toLocaleDateString("en-CA");
    form.append(
      field("Your name", "name", "text", { required: true, maxLength: 100, autocomplete: "name", placeholder: "Subra" }),
      field("Email", "email", "email", { required: true, autocomplete: "email", placeholder: "subra@example.com" }),
      field("Phone (optional)", "phone", "tel", { maxLength: 30, autocomplete: "tel", placeholder: "+1 555 0100" }),
      field("Preferred date", "date", "date", { required: true, min: today }),
      field("Notes", "note", "textarea", { maxLength: 500, placeholder: "Accessibility needs, carpool…" })
    );
    var submit = document.createElement("button");
    submit.type = "submit";
    submit.className = "primary";
    submit.textContent = "Keep this note";
    form.append(submit);
    attachForm(form, function (current, note) {
      var notes = read("notes", []);
      notes.push({
        shift: title,
        name: current.elements.name.value,
        email: current.elements.email.value,
        phone: current.elements.phone.value,
        date: current.elements.date.value,
        note: current.elements.note.value,
      });
      if (!write("notes", notes)) {
        note.hidden = false;
        note.textContent = "Browser storage is unavailable. Nothing was sent.";
        return;
      }
      updateNoteLabel();
      note.hidden = false;
      note.textContent = "Note kept in this browser. No shift is reserved and nothing was sent.";
      toast("Shift note kept in this browser. No shift is reserved.");
    });
  }

  function showTeamNote(title) {
    showDialog(title);
    addText(dialogBody, "p", "small", "Keep a team note in this browser. Nothing is emailed.");
    var form = document.createElement("form");
    form.noValidate = true;
    form.append(field("Message", "body", "textarea", { required: true, maxLength: 1000, placeholder: "Question about a sample shift…" }));
    var submit = document.createElement("button");
    submit.type = "submit";
    submit.className = "primary";
    submit.textContent = "Keep this note";
    form.append(submit);
    attachForm(form, function (current, note) {
      if (!write("msg:" + title, current.elements.body.value)) {
        note.hidden = false;
        note.textContent = "Browser storage is unavailable. Nothing was sent.";
        return;
      }
      note.hidden = false;
      note.textContent = "Team note kept in this browser. Nothing was emailed.";
      toast("Team note kept in this browser. Nothing was emailed.");
    });
  }

  function showOrgNote(title) {
    showDialog(title);
    addText(dialogBody, "p", "small", "Keep an organization note in this browser. Nothing is sent and no call is scheduled.");
    var form = document.createElement("form");
    form.noValidate = true;
    form.append(
      field("Your name", "name", "text", { required: true, maxLength: 100, autocomplete: "name", placeholder: "Subra" }),
      field("Email", "email", "email", { required: true, autocomplete: "email", placeholder: "subra@example.com" }),
      field("Organization (optional)", "org", "text", { maxLength: 120, placeholder: "Sample nonprofit" }),
      field("Your note", "note", "textarea", { maxLength: 2000, placeholder: "What should this sample note cover?" })
    );
    var submit = document.createElement("button");
    submit.type = "submit";
    submit.className = "primary";
    submit.textContent = "Keep this note";
    form.append(submit);
    attachForm(form, function (current, note) {
      var requests = read("requests", []);
      requests.push({
        title: title,
        name: current.elements.name.value,
        email: current.elements.email.value,
        org: current.elements.org.value,
        note: current.elements.note.value,
      });
      if (!write("requests", requests)) {
        note.hidden = false;
        note.textContent = "Browser storage is unavailable. Nothing was sent.";
        return;
      }
      note.hidden = false;
      note.textContent = "Organization note kept in this browser. Nothing was sent.";
      toast("Organization note kept in this browser. Nothing was sent.");
    });
  }

  function exportCsv() {
    var rows = Array.prototype.map.call(document.querySelectorAll("table tr"), function (row) {
      return Array.prototype.map.call(row.querySelectorAll("th,td"), function (cell) {
        return '"' + cell.textContent.replace(/"/g, '""').replace(/\s+/g, " ").trim() + '"';
      }).join(",");
    });
    var data = rows.length ? rows.join("\n") : "Date,Shift,Lead,Listed";
    var url = URL.createObjectURL(new Blob([data], { type: "text/csv;charset=utf-8" }));
    var link = document.createElement("a");
    link.href = url;
    link.download = "volunteer-coordination-platform.csv";
    link.click();
    window.setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);
    toast("A CSV of the sample table is kept on this device. Nothing was sent.");
  }

  function openModal(button) {
    var title = button.getAttribute("data-title") || "Poluru Serve";
    var kind = button.getAttribute("data-kind") || "";
    if (kind === "Keep shift note") {
      showShiftNote(title);
      return;
    }
    if (kind === "View opportunity") {
      showOpportunity(title);
      return;
    }
    if (kind === "View shift") {
      showShift(title);
      return;
    }
    if (kind === "View notes") {
      showNotes();
      return;
    }
    if (kind === "Keep team note") {
      showTeamNote(title);
      return;
    }
    if (kind === "Org note") {
      showOrgNote(title);
      return;
    }
    showOrgNote(title);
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
    if (action === "habit") toggleHabit(button);
    if (action === "modal") openModal(button);
    if (action === "export") exportCsv();
    if (action === "menu") {
      var nav = document.getElementById("mobile-nav");
      var open = nav && nav.hidden;
      if (nav) nav.hidden = !open;
      button.setAttribute("aria-expanded", String(Boolean(open)));
    }
  });

  document.querySelectorAll("input.search").forEach(function (input) {
    input.addEventListener("input", function () {
      var hero = document.getElementById("vol-search");
      var filterInput = document.querySelector(".filters .search");
      if (input.id === "vol-search" && filterInput) filterInput.value = input.value;
      if (input.classList.contains("search") && input.closest(".filters") && hero) hero.value = input.value;
      search();
    });
  });

  document.querySelector(".vol-search")?.addEventListener("submit", function (event) {
    event.preventDefault();
    var hero = document.getElementById("vol-search");
    var filterInput = document.querySelector(".filters .search");
    if (hero && filterInput) filterInput.value = hero.value;
    search();
    document.getElementById("opportunities")?.scrollIntoView({ behavior: "smooth" });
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
  restoreHabits();
  updateNoteLabel();
  search();
})();
