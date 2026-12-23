/**
 * Poluru Homes — real estate listings page
 */
(function () {
  "use strict";

  var storeKey = "poluru:real-estate-listings:";
  var dialog = document.querySelector("dialog");
  var dialogTitle = document.getElementById("dialog-title");
  var dialogBody = document.getElementById("dialog-body");
  var toastTimer;
  var filter = "All";
  var listingFilters = ["Buy", "Rent", "New"];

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
    var hero = document.getElementById("listing-search");
    var filterInput = document.querySelector(".filters .search");
    return ((hero && hero.value) || (filterInput && filterInput.value) || "").trim().toLowerCase();
  }

  function search() {
    var query = searchValue();
    document.querySelectorAll("[data-search]").forEach(function (item) {
      var category = item.getAttribute("data-category");
      var typeOk = !category || filter === "All" || (listingFilters.indexOf(filter) >= 0 ? category === filter : true);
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

  function field(form, labelText, control) {
    var label = document.createElement("label");
    label.append(document.createTextNode(labelText), control);
    form.append(label);
  }

  function keepNoteForm(title, intro, submitLabel, successTitle) {
    showDialog(title);
    addText(dialogBody, "p", "small", intro);
    var form = document.createElement("form");
    form.id = "request-form";
    form.noValidate = true;

    var name = document.createElement("input");
    name.name = "name";
    name.autocomplete = "name";
    name.required = true;
    name.maxLength = 100;
    field(form, "Your name", name);

    var email = document.createElement("input");
    email.name = "email";
    email.type = "email";
    email.autocomplete = "email";
    email.required = true;
    field(form, "Email address", email);

    var note = document.createElement("textarea");
    note.name = "note";
    note.maxLength = 2000;
    field(form, "Your note", note);

    var submit = document.createElement("button");
    submit.className = "primary";
    submit.type = "submit";
    submit.textContent = submitLabel;
    form.append(submit);
    dialogBody.append(form);

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      form.classList.add("was-validated");
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var data = Object.fromEntries(new FormData(form));
      var requests = read("requests", []);
      requests.push({ title: title, name: data.name, email: data.email, note: data.note });
      if (write("requests", requests)) {
        dialog.close();
        toast(successTitle);
      } else {
        toast("Browser storage is unavailable.");
      }
    });
  }

  function tourForm(title) {
    showDialog(title);
    addText(dialogBody, "p", "small", "The tour note stays in this browser. Nothing is booked, and no agent is contacted.");
    var form = document.createElement("form");
    form.id = "request-form";
    form.noValidate = true;

    var name = document.createElement("input");
    name.name = "name";
    name.autocomplete = "name";
    name.required = true;
    name.maxLength = 100;
    field(form, "Your name", name);

    var email = document.createElement("input");
    email.name = "email";
    email.type = "email";
    email.autocomplete = "email";
    email.required = true;
    field(form, "Email address", email);

    var date = document.createElement("input");
    date.type = "date";
    date.name = "date";
    date.required = true;
    date.min = new Date().toLocaleDateString("en-CA");
    field(form, "Preferred date", date);

    var type = document.createElement("select");
    type.name = "type";
    ["In-person", "Video walkthrough"].forEach(function (label) {
      var option = document.createElement("option");
      option.textContent = label;
      type.append(option);
    });
    field(form, "Tour type", type);

    var note = document.createElement("textarea");
    note.name = "note";
    note.maxLength = 2000;
    field(form, "Your note", note);

    var submit = document.createElement("button");
    submit.className = "primary";
    submit.type = "submit";
    submit.textContent = "Keep this tour note";
    form.append(submit);
    dialogBody.append(form);

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      form.classList.add("was-validated");
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var data = Object.fromEntries(new FormData(form));
      var requests = read("requests", []);
      requests.push({
        listing: title,
        name: data.name,
        email: data.email,
        date: data.date,
        type: data.type,
        note: data.note
      });
      if (write("requests", requests)) {
        dialog.close();
        toast("Tour note kept in this browser. Nothing was booked.");
      } else {
        toast("Browser storage is unavailable.");
      }
    });
  }

  function showProperty(title) {
    showDialog(title);
    addText(dialogBody, "p", "eyebrow", "LISTING DETAIL");
    addText(dialogBody, "p", "small", "Sample listing on Poluru Homes");
    addText(dialogBody, "h3", "", "Notes on this card");
    var list = document.createElement("ul");
    ["Sample rooms and size are listed on the card", "Sample price is labeled on the card", "This page has no live MLS feed"].forEach(function (item) {
      addText(list, "li", "", item);
    });
    dialogBody.append(list);
    var tour = document.createElement("button");
    tour.className = "primary";
    tour.type = "button";
    tour.setAttribute("data-action", "modal");
    tour.setAttribute("data-title", title);
    tour.setAttribute("data-kind", "Keep tour note");
    tour.textContent = "Keep a tour note";
    dialogBody.append(tour);
  }

  function showSaved(title) {
    showDialog(title);
    var labels = read("favorites", []);
    if (labels.length) {
      addText(dialogBody, "p", "small", "Homes you saved with a heart in this browser.");
      var list = document.createElement("ul");
      labels.forEach(function (label) {
        addText(list, "li", "", String(label).replace(/^Save /, ""));
      });
      dialogBody.append(list);
    } else {
      addText(dialogBody, "p", "small", "No saved homes yet. Use the heart on a listing to keep it here.");
    }
  }

  function showNeighborhood(title) {
    showDialog(title);
    addText(dialogBody, "p", "small", "Sample neighborhood note on this page.");
    addText(dialogBody, "p", "", title + " is one of the three sample notes on this board. There is no live market feed.");
  }

  document.querySelector(".close")?.addEventListener("click", function () {
    dialog?.close();
  });

  dialog?.addEventListener("click", function (event) {
    if (event.target !== dialog) return;
    var rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) {
      dialog.close();
    }
  });

  document.querySelectorAll("[data-filter]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      filter = btn.getAttribute("data-filter") || "All";
      document.querySelectorAll("[data-filter]").forEach(function (other) {
        other.classList.toggle("active", other === btn);
        other.setAttribute("aria-pressed", String(other === btn));
      });
      search();
    });
  });

  document.getElementById("listing-search")?.addEventListener("input", function (event) {
    var filterInput = document.querySelector(".filters .search");
    if (filterInput) filterInput.value = event.target.value;
    search();
  });

  document.querySelector(".filters .search")?.addEventListener("input", function (event) {
    var hero = document.getElementById("listing-search");
    if (hero) hero.value = event.target.value;
    search();
  });

  document.querySelector(".estate-search")?.addEventListener("submit", function (event) {
    event.preventDefault();
    search();
    var query = document.getElementById("listing-search")?.value.trim();
    if (query) toast("Showing listings for “" + query + "”.");
  });

  var saved = read("favorites", []);
  document.querySelectorAll(".favorite").forEach(function (btn) {
    if (saved.indexOf(btn.getAttribute("aria-label")) >= 0) {
      btn.setAttribute("aria-pressed", "true");
      btn.textContent = "♥";
    }
  });

  document.addEventListener("click", function (event) {
    var btn = event.target.closest("[data-action]");
    if (!btn) return;
    var action = btn.getAttribute("data-action");
    var title = btn.getAttribute("data-title") || "";

    if (action === "favorite") {
      var active = btn.getAttribute("aria-pressed") !== "true";
      btn.setAttribute("aria-pressed", String(active));
      btn.textContent = active ? "♥" : "♡";
      var all = Array.prototype.filter
        .call(document.querySelectorAll(".favorite"), function (item) {
          return item.getAttribute("aria-pressed") === "true";
        })
        .map(function (item) {
          return item.getAttribute("aria-label");
        });
      if (!write("favorites", all)) toast("Saved for this visit; browser storage is unavailable.");
      return;
    }

    if (action === "menu") {
      var nav = document.getElementById("mobile-nav");
      if (!nav) return;
      var open = nav.hidden;
      nav.hidden = !open;
      btn.setAttribute("aria-expanded", String(open));
      return;
    }

    if (action !== "modal") return;
    var kind = btn.getAttribute("data-kind") || "";

    if (kind === "View property") {
      showProperty(title);
      return;
    }

    if (kind === "Keep tour note") {
      tourForm(title);
      return;
    }

    if (kind === "View saved") {
      showSaved(title);
      return;
    }

    if (kind === "View neighborhood") {
      showNeighborhood(title);
      return;
    }

    if (kind === "Contact agent") {
      keepNoteForm(
        title,
        "The note stays in this browser. Nothing is sent, and no agent is contacted.",
        "Keep this contact note",
        "Contact note kept in this browser. Nothing was sent."
      );
    }
  });
})();
