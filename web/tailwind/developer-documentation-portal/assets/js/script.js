/**
 * Poluru DevDocs — Developer documentation portal
 * Guide filters, sample dialogs, code copy, and a local key note
 */
(function () {
  "use strict";

  var toastTimer;
  var dialog = document.querySelector("dialog");
  var dialogTitle = document.getElementById("dialog-title");
  var dialogBody = document.getElementById("dialog-body");
  var filter = "All";

  function toast(message) {
    document.querySelector(".toast")?.remove();
    var note = document.createElement("div");
    note.className = "toast";
    note.setAttribute("role", "status");
    note.textContent = message;
    document.body.append(note);
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      note.remove();
    }, 4500);
  }

  function addParagraph(parent, className, text) {
    var p = document.createElement("p");
    if (className) p.className = className;
    p.textContent = text;
    parent.append(p);
    return p;
  }

  function addHeading(parent, text) {
    var h3 = document.createElement("h3");
    h3.textContent = text;
    parent.append(h3);
  }

  function addList(parent, items) {
    var list = document.createElement("ul");
    items.forEach(function (item) {
      var li = document.createElement("li");
      li.textContent = item;
      list.append(li);
    });
    parent.append(list);
  }

  function openDialog(title) {
    if (!dialog || !dialogTitle || !dialogBody) return;
    dialogTitle.textContent = title;
    dialogBody.replaceChildren();
    dialog.showModal();
  }

  function showGuide(title) {
    openDialog(title);
    addParagraph(dialogBody, "eyebrow", "Sample guide");
    addParagraph(dialogBody, "small", "This preview stays on this page. The full article is not connected.");
    addHeading(dialogBody, "On this card");
    addList(dialogBody, [
      "A short sample description",
      "The category used by the filter",
      "A local note that nothing is fetched from a live docs site"
    ]);
  }

  function showSdk(title) {
    openDialog(title);
    addParagraph(dialogBody, "small", "Sample SDK card for this layout.");
    addHeading(dialogBody, "Install line");
    addParagraph(dialogBody, "", "Use the command on the card. Package registries are not connected.");
    addHeading(dialogBody, "On this card");
    addList(dialogBody, [
      "A sample package name",
      "A sample runtime note",
      "A local preview with no live docs"
    ]);
  }

  function showKeyNote(title) {
    openDialog(title);
    addParagraph(dialogBody, "small", "Leave a name and email to review the note. Nothing is emailed, and no API key is issued.");

    var form = document.createElement("form");
    form.id = "request-form";
    form.noValidate = true;

    var nameLabel = document.createElement("label");
    nameLabel.textContent = "Your name";
    var nameInput = document.createElement("input");
    nameInput.name = "name";
    nameInput.autocomplete = "name";
    nameInput.required = true;
    nameInput.maxLength = 100;
    nameLabel.append(nameInput);

    var emailLabel = document.createElement("label");
    emailLabel.textContent = "Email address";
    var emailInput = document.createElement("input");
    emailInput.name = "email";
    emailInput.type = "email";
    emailInput.autocomplete = "email";
    emailInput.required = true;
    emailLabel.append(emailInput);

    var noteLabel = document.createElement("label");
    noteLabel.textContent = "Your note";
    var noteInput = document.createElement("textarea");
    noteInput.name = "note";
    noteInput.maxLength = 2000;
    noteLabel.append(noteInput);

    var submit = document.createElement("button");
    submit.className = "primary";
    submit.type = "submit";
    submit.textContent = "Review note";

    var status = document.createElement("p");
    status.className = "small";
    status.textContent = "Nothing is emailed. The note stays on this page.";

    form.append(nameLabel, emailLabel, noteLabel, submit, status);
    dialogBody.append(form);

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      form.classList.add("was-validated");
      if (!form.checkValidity()) {
        status.textContent = "Enter a name and email to review the note. Nothing is emailed.";
        return;
      }
      dialog.close();
      toast("Note kept on this page. Nothing was emailed, and no API key was issued.");
    });
  }

  function search() {
    var input = document.querySelector(".docs-search-input") || document.querySelector(".search");
    var q = (input && input.value ? input.value : "").trim().toLowerCase();
    var items = document.querySelectorAll("[data-search]");
    var visible = 0;
    items.forEach(function (item) {
      var category = item.getAttribute("data-category") || "";
      var hay = (item.getAttribute("data-search") || "").toLowerCase();
      var match = (filter === "All" || category === filter) && hay.includes(q);
      item.hidden = !match;
      if (match) visible += 1;
    });
    document.querySelectorAll(".empty").forEach(function (node) {
      node.hidden = visible > 0;
    });
  }

  document.querySelectorAll("[data-filter]").forEach(function (button) {
    button.addEventListener("click", function () {
      filter = button.getAttribute("data-filter") || "All";
      document.querySelectorAll("[data-filter]").forEach(function (tab) {
        var active = tab === button;
        tab.classList.toggle("active", active);
        tab.setAttribute("aria-pressed", String(active));
      });
      search();
    });
  });

  document.querySelector(".docs-search-input")?.addEventListener("input", search);
  document.querySelector(".docs-search")?.addEventListener("submit", function (event) {
    event.preventDefault();
    search();
  });

  document.querySelector(".close")?.addEventListener("click", function () {
    dialog?.close();
  });

  dialog?.addEventListener("click", function (event) {
    if (event.target === dialog) dialog.close();
  });

  document.addEventListener("click", async function (event) {
    var button = event.target.closest("[data-action]");
    if (!button) return;
    var action = button.getAttribute("data-action");
    var title = button.getAttribute("data-title") || "Sample dialog";
    var kind = button.getAttribute("data-kind") || "";

    if (action === "menu") {
      var nav = document.getElementById("mobile-nav");
      if (!nav) return;
      var open = nav.hidden;
      nav.hidden = !open;
      button.setAttribute("aria-expanded", String(open));
      return;
    }

    if (action === "copy-code") {
      var id = button.getAttribute("data-copy-target");
      var el = id ? document.getElementById(id) : null;
      var text = el && el.textContent ? el.textContent.trim() : "";
      if (!text) {
        toast("Nothing to copy.");
        return;
      }
      try {
        await navigator.clipboard.writeText(text);
        toast("Copied the sample snippet in this browser.");
      } catch (error) {
        toast("Copy is unavailable in this browser.");
      }
      return;
    }

    if (action === "modal") {
      if (kind === "Open guide") showGuide(title);
      else if (kind === "View SDK") showSdk(title);
      else showKeyNote(title);
    }
  });

  document.querySelectorAll("#mobile-nav a").forEach(function (link) {
    link.addEventListener("click", function () {
      var nav = document.getElementById("mobile-nav");
      var toggle = document.querySelector("[data-action='menu']");
      if (nav) nav.hidden = true;
      if (toggle) toggle.setAttribute("aria-expanded", "false");
    });
  });
})();
