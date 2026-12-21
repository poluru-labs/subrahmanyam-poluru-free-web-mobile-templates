/**
 * Poluru Assets — Digital asset marketplace
 * Filters, favorites, local cart, and seller notes
 */
(function () {
  "use strict";

  var storageKey = "poluru:digital-asset-marketplace:";
  var toastTimer;
  var dialog = document.querySelector("dialog");
  var dialogTitle = document.getElementById("dialog-title");
  var dialogBody = document.getElementById("dialog-body");
  var filter = "All";

  function read(name, fallback) {
    try {
      var value = JSON.parse(localStorage.getItem(storageKey + name));
      return value == null ? fallback : value;
    } catch (error) {
      return fallback;
    }
  }

  function write(name, value) {
    try {
      localStorage.setItem(storageKey + name, JSON.stringify(value));
      return true;
    } catch (error) {
      return false;
    }
  }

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

  function updateCartLabel() {
    var count = read("cart", []).length;
    document.querySelectorAll('[data-kind="View cart"]').forEach(function (button) {
      var mark = button.querySelector("span");
      button.replaceChildren(document.createTextNode("Cart "));
      if (mark) button.append(mark);
      else {
        mark = document.createElement("span");
        mark.setAttribute("aria-hidden", "true");
        mark.textContent = "·";
        button.append(mark);
      }
      button.append(document.createTextNode(" " + count));
    });
  }

  function addToCart(title, button) {
    var cart = read("cart", []);
    if (!cart.includes(title)) cart.push(title);
    if (!write("cart", cart)) {
      toast("Browser storage is unavailable. The cart stayed on this visit only.");
      return;
    }
    if (button) button.textContent = "Added";
    updateCartLabel();
    toast(cart.length + " sample listing" + (cart.length === 1 ? "" : "s") + " in the local cart. Nothing was charged.");
  }

  function showAsset(title) {
    openDialog(title);
    addParagraph(dialogBody, "eyebrow", "Sample listing");
    addParagraph(dialogBody, "small", "This preview stays on this page. No payment is processed, and no file is downloaded.");
    addHeading(dialogBody, "On this card");
    addList(dialogBody, [
      "A sample title and price",
      "A local favorite control",
      "A cart note kept in this browser"
    ]);
    var add = document.createElement("button");
    add.className = "primary";
    add.type = "button";
    add.textContent = "Add to local cart";
    add.addEventListener("click", function () {
      addToCart(title, add);
    });
    dialogBody.append(add);
  }

  function showCreator(title) {
    openDialog(title);
    addParagraph(dialogBody, "small", "Sample shop card for " + title + ". This page does not open a live storefront.");
    var link = document.createElement("a");
    link.className = "text-button";
    link.href = "#browse";
    link.textContent = "Back to the sample listings";
    link.addEventListener("click", function () {
      dialog.close();
    });
    dialogBody.append(link);
  }

  function showCart() {
    openDialog("Your cart");
    var cart = read("cart", []);
    if (!cart.length) {
      addParagraph(dialogBody, "small", "The local cart is empty. Add a sample listing from the browse section.");
      return;
    }
    addParagraph(dialogBody, "small", "These titles stay in this browser. Nothing is charged, and no file is downloaded.");
    addList(dialogBody, cart);
  }

  function showSellerNote(title) {
    openDialog(title);
    addParagraph(dialogBody, "small", "Leave a name and email to review the note. Nothing is emailed, and no shop is created.");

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
      toast("Note kept on this page. Nothing was emailed, and no shop was created.");
    });
  }

  function currentQuery() {
    var hero = document.getElementById("asset-search");
    var filterInput = document.querySelector(".filters .search");
    if (filterInput && filterInput.value) return filterInput.value;
    if (hero && hero.value) return hero.value;
    return "";
  }

  function search() {
    var q = currentQuery().trim().toLowerCase();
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

  document.getElementById("asset-search")?.addEventListener("input", function (event) {
    var filterInput = document.querySelector(".filters .search");
    if (filterInput) filterInput.value = event.target.value;
    search();
  });

  document.querySelector(".filters .search")?.addEventListener("input", function (event) {
    var hero = document.getElementById("asset-search");
    if (hero) hero.value = event.target.value;
    search();
  });

  document.querySelector(".market-search")?.addEventListener("submit", function (event) {
    event.preventDefault();
    var hero = document.getElementById("asset-search");
    var filterInput = document.querySelector(".filters .search");
    if (hero && filterInput) filterInput.value = hero.value;
    search();
    document.getElementById("browse")?.scrollIntoView({ behavior: "smooth" });
  });

  var saved = read("favorites", []);
  document.querySelectorAll(".favorite").forEach(function (button) {
    if (saved.includes(button.getAttribute("aria-label"))) {
      button.setAttribute("aria-pressed", "true");
      button.textContent = "♥";
    }
  });

  document.querySelector(".close")?.addEventListener("click", function () {
    dialog?.close();
  });

  dialog?.addEventListener("click", function (event) {
    if (event.target === dialog) dialog.close();
  });

  document.addEventListener("click", function (event) {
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

    if (action === "favorite") {
      var active = button.getAttribute("aria-pressed") !== "true";
      button.setAttribute("aria-pressed", String(active));
      button.textContent = active ? "♥" : "♡";
      var all = Array.prototype.slice
        .call(document.querySelectorAll(".favorite"))
        .filter(function (item) {
          return item.getAttribute("aria-pressed") === "true";
        })
        .map(function (item) {
          return item.getAttribute("aria-label");
        });
      if (!write("favorites", all)) toast("Favorite kept for this visit. Browser storage is unavailable.");
      return;
    }

    if (action === "modal") {
      if (kind === "View asset") showAsset(title);
      else if (kind === "View creator") showCreator(title);
      else if (kind === "View cart") showCart();
      else if (kind === "Add to cart") addToCart(title, button);
      else showSellerNote(title);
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

  updateCartLabel();
})();
