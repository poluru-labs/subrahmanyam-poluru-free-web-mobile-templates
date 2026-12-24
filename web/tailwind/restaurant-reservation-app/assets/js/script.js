/**
 * Poluru Table — restaurant reservation page
 */
(function () {
  "use strict";

  var storeKey = "poluru:restaurant-reservation-app:";
  var dialog = document.querySelector("dialog");
  var dialogTitle = document.getElementById("dialog-title");
  var dialogBody = document.getElementById("dialog-body");
  var toastTimer;
  var filter = "All";
  var cuisineFilters = ["Italian", "Japanese", "Mexican", "American", "Fine dining"];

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
    var hero = document.getElementById("restaurant-search");
    var filterInput = document.querySelector(".filters .search");
    return ((hero && hero.value) || (filterInput && filterInput.value) || "").trim().toLowerCase();
  }

  function search() {
    var query = searchValue();
    document.querySelectorAll("[data-search]").forEach(function (item) {
      var category = item.getAttribute("data-category");
      var typeOk = !category || filter === "All" || (cuisineFilters.indexOf(filter) >= 0 ? category === filter : true);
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
    toast(on ? "Saved in this browser." : "Removed from this browser.");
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
      if (extra.required) input.required = true;
    }
    input.name = name;
    if (extra.required) input.required = true;
    label.append(input);
    return label;
  }

  function showRestaurant(title) {
    showDialog(title);
    addText(dialogBody, "p", "", "This venue is sample copy on Poluru Table. The note form keeps a record in this browser. No restaurant is contacted.");
    var actions = document.createElement("div");
    actions.className = "hero-actions";
    var book = document.createElement("button");
    book.type = "button";
    book.className = "primary";
    book.textContent = "Keep a table note";
    book.addEventListener("click", function () {
      showNoteForm(title, "Book table");
    });
    actions.append(book);
    dialogBody.append(actions);
  }

  function showNotes() {
    showDialog("Local table notes");
    var notes = read("notes", []);
    if (!notes.length) {
      addText(dialogBody, "p", "", "No table notes are saved in this browser yet.");
      return;
    }
    var list = document.createElement("ul");
    notes.forEach(function (note) {
      var item = document.createElement("li");
      item.textContent = [note.venue, note.date, note.time, note.party, note.name].filter(Boolean).join(" · ");
      list.append(item);
    });
    dialogBody.append(list);
    addText(dialogBody, "p", "small", "These notes stay in this browser. Nothing was sent to a restaurant.");
  }

  function showNoteForm(title, kind, time) {
    showDialog(title);
    var form = document.createElement("form");
    form.noValidate = true;
    form.dataset.kind = kind;
    form.dataset.venue = title;
    form.append(
      field("Name", "name", "text", { required: true }),
      field("Email", "email", "email", { required: true }),
      field("Date", "date", "date", { required: true }),
      field("Time", "time", "select", {
        options: ["5:30 PM", "6:00 PM", "6:15 PM", "7:00 PM", "7:30 PM", "8:00 PM", "8:45 PM"],
        value: time || "7:00 PM",
      }),
      field("Party size", "party", "select", { options: ["2 guests", "3 guests", "4 guests", "5+ guests"] }),
      field("Notes", "notes", "textarea", { placeholder: "Optional note for this browser" })
    );
    var submit = document.createElement("button");
    submit.type = "submit";
    submit.className = "primary";
    submit.textContent = "Keep this note";
    form.append(submit);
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
      var data = new FormData(form);
      var notes = read("notes", []);
      notes.unshift({
        venue: title,
        kind: kind,
        name: String(data.get("name") || ""),
        email: String(data.get("email") || ""),
        date: String(data.get("date") || ""),
        time: String(data.get("time") || ""),
        party: String(data.get("party") || ""),
        notes: String(data.get("notes") || ""),
      });
      write("notes", notes);
      note.hidden = false;
      note.textContent = "This note is kept in this browser. No table was booked and nothing was sent.";
      toast("Table note kept in this browser. Nothing was sent.");
    });
    dialogBody.append(form);
  }

  function showSupportForm() {
    showDialog("Support note");
    var form = document.createElement("form");
    form.noValidate = true;
    form.append(
      field("Name", "name", "text", { required: true }),
      field("Email", "email", "email", { required: true }),
      field("Message", "message", "textarea", { required: true, placeholder: "What should this page show?" })
    );
    var submit = document.createElement("button");
    submit.type = "submit";
    submit.className = "primary";
    submit.textContent = "Keep this note";
    form.append(submit);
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
      write("support", {
        name: form.elements.name.value,
        email: form.elements.email.value,
        message: form.elements.message.value,
      });
      note.hidden = false;
      note.textContent = "This support note is kept in this browser. Nothing was sent.";
      toast("Support note kept in this browser. Nothing was sent.");
    });
    dialogBody.append(form);
  }

  function openModal(button) {
    var title = button.getAttribute("data-title") || "Poluru Table";
    var kind = button.getAttribute("data-kind") || "";
    if (kind === "View reservations") {
      showNotes();
      return;
    }
    if (kind === "View restaurant") {
      showRestaurant(title);
      return;
    }
    if (kind === "Contact support") {
      showSupportForm();
      return;
    }
    showNoteForm(title, kind || "Book table", button.getAttribute("data-time"));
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
    if (action === "modal") openModal(button);
    if (action === "menu") {
      var nav = document.getElementById("mobile-nav");
      var open = nav && nav.hidden;
      if (nav) nav.hidden = !open;
      button.setAttribute("aria-expanded", String(Boolean(open)));
    }
  });

  document.querySelectorAll("input.search").forEach(function (input) {
    input.addEventListener("input", search);
  });

  document.querySelector(".dine-search")?.addEventListener("submit", function (event) {
    event.preventDefault();
    var hero = document.getElementById("restaurant-search");
    var filterInput = document.querySelector(".filters .search");
    if (hero && filterInput) filterInput.value = hero.value;
    search();
    document.getElementById("restaurants")?.scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("quickbook")?.addEventListener("submit", function (event) {
    event.preventDefault();
    var form = event.currentTarget;
    form.classList.add("was-validated");
    if (!form.checkValidity()) {
      toast("Choose a date. Nothing was sent.");
      return;
    }
    document.getElementById("availability")?.scrollIntoView({ behavior: "smooth" });
    toast("Sample times are shown below. No table was held.");
  });

  document.querySelectorAll(".mobile-nav a").forEach(function (link) {
    link.addEventListener("click", function () {
      var nav = document.getElementById("mobile-nav");
      var toggle = document.querySelector(".mobile-menu-toggle");
      if (nav) nav.hidden = true;
      if (toggle) toggle.setAttribute("aria-expanded", "false");
    });
  });

  restoreFavorites();
  search();
})();
