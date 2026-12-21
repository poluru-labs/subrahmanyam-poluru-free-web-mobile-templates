/**
 * Poluru Tickets
 * Event search, favorites, and a local cart
 */
(function () {
  "use strict";

  const storageKey = "poluru:event-ticketing-platform:";

  function readStore(name, fallback) {
    try {
      const raw = localStorage.getItem(storageKey + name);
      return raw == null ? fallback : JSON.parse(raw);
    } catch {
      return fallback;
    }
  }

  function writeStore(name, value) {
    try {
      localStorage.setItem(storageKey + name, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  }

  let toastTimer;
  function showToast(message) {
    document.querySelector(".toast")?.remove();
    const note = document.createElement("div");
    note.className = "toast";
    note.setAttribute("role", "status");
    note.textContent = message;
    document.body.append(note);
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => note.remove(), 4500);
  }

  const dialog = document.querySelector("dialog");
  const dialogTitle = document.getElementById("dialog-title");
  const dialogBody = document.getElementById("dialog-body");

  function openDialog(title, nodes) {
    dialogTitle.textContent = title;
    dialogBody.replaceChildren(...nodes);
    dialog.showModal();
  }

  document.querySelector(".close")?.addEventListener("click", () => dialog.close());
  dialog?.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    const outside =
      event.clientX < box.left ||
      event.clientX > box.right ||
      event.clientY < box.top ||
      event.clientY > box.bottom;
    if (outside) dialog.close();
  });

  function paragraph(className, text) {
    const node = document.createElement("p");
    if (className) node.className = className;
    node.textContent = text;
    return node;
  }

  function updateCartLabel() {
    const count = readStore("cart", []).length;
    document.querySelectorAll('[data-kind="View cart"]').forEach((button) => {
      button.textContent = "Cart · " + count;
    });
  }
  updateCartLabel();

  function addToCart(title) {
    const cart = readStore("cart", []);
    if (!cart.includes(title)) cart.push(title);
    if (writeStore("cart", cart)) {
      updateCartLabel();
      showToast(title + " is in the local cart. Nothing was charged.");
    } else {
      showToast("Browser storage is unavailable. The cart was not updated.");
    }
  }

  function showEvent(title, price) {
    const priceLine =
      Number(price) === 0
        ? "Sample RSVP listing. Adding it keeps a local cart note."
        : "Sample starting price $" + price + ". Adding it keeps a local cart note.";

    const add = document.createElement("button");
    add.className = "primary";
    add.type = "button";
    add.textContent = "Add to cart";
    add.addEventListener("click", () => {
      addToCart(title);
      dialog.close();
    });

    openDialog(title, [
      paragraph("eyebrow", "EVENT DETAILS"),
      paragraph("small", priceLine),
      add,
    ]);
  }

  function showVenue(title) {
    const link = document.createElement("a");
    link.className = "text-button";
    link.href = "#events";
    link.textContent = "Browse the sample events";
    link.addEventListener("click", () => dialog.close());

    openDialog(title, [
      paragraph("small", "Sample venue card."),
      paragraph("", "Events at " + title + " appear in the catalog on this page."),
      link,
    ]);
  }

  function listFromCart(emptyText) {
    const cart = readStore("cart", []);
    if (!cart.length) return [paragraph("small", emptyText)];
    const list = document.createElement("ul");
    cart.forEach((item) => {
      const row = document.createElement("li");
      row.textContent = item;
      list.append(row);
    });
    return [paragraph("small", "Saved in this browser."), list];
  }

  function field(labelText, input) {
    const label = document.createElement("label");
    label.append(document.createTextNode(labelText), input);
    return label;
  }

  function showOrganizerForm(title) {
    const form = document.createElement("form");
    form.id = "request-form";
    form.noValidate = true;

    const name = document.createElement("input");
    name.name = "name";
    name.autocomplete = "name";
    name.required = true;
    name.maxLength = 100;

    const email = document.createElement("input");
    email.name = "email";
    email.type = "email";
    email.autocomplete = "email";
    email.required = true;

    const note = document.createElement("textarea");
    note.name = "note";
    note.maxLength = 2000;

    const submit = document.createElement("button");
    submit.className = "primary";
    submit.type = "submit";
    submit.textContent = "Keep this note";

    form.append(
      field("Your name", name),
      field("Email address", email),
      field("Your note", note),
      submit
    );

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      form.classList.add("was-validated");
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      const notes = readStore("notes", []);
      notes.push({
        title,
        name: name.value.trim(),
        email: email.value.trim(),
        note: note.value.trim(),
      });
      if (writeStore("notes", notes)) {
        dialog.close();
        showToast("Note kept in this browser. Nothing was sent.");
      } else {
        showToast("Browser storage is unavailable. The note was not kept.");
      }
    });

    openDialog(title, [
      paragraph("small", "Leave a name, email, and short note. The form stays in this browser."),
      form,
    ]);
  }

  let filter = "All";
  const searchInputs = Array.from(document.querySelectorAll(".search"));
  const cards = Array.from(document.querySelectorAll("[data-search]"));

  function currentQuery() {
    const filled = searchInputs.find((input) => input.value.trim());
    return (filled?.value || "").trim().toLowerCase();
  }

  function applySearch() {
    const query = currentQuery();
    let visible = 0;
    cards.forEach((card) => {
      const categoryOk = filter === "All" || card.dataset.category === filter;
      const queryOk = !query || (card.dataset.search || "").toLowerCase().includes(query);
      const show = categoryOk && queryOk;
      card.hidden = !show;
      if (show) visible += 1;
    });
    document.querySelectorAll(".empty").forEach((empty) => {
      empty.hidden = visible > 0;
    });
  }

  document.querySelectorAll("[data-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      filter = button.dataset.filter || "All";
      document.querySelectorAll("[data-filter]").forEach((tab) => {
        const on = tab === button;
        tab.classList.toggle("active", on);
        tab.setAttribute("aria-pressed", String(on));
      });
      applySearch();
    });
  });

  searchInputs.forEach((input) => {
    input.addEventListener("input", () => {
      searchInputs.forEach((other) => {
        if (other !== input) other.value = input.value;
      });
      applySearch();
    });
  });

  document.querySelector(".ticket-search")?.addEventListener("submit", (event) => {
    event.preventDefault();
    applySearch();
    document.getElementById("events")?.scrollIntoView({ block: "start" });
  });

  const savedFavorites = readStore("favorites", []);
  document.querySelectorAll(".favorite").forEach((button) => {
    const label = button.getAttribute("aria-label");
    if (savedFavorites.includes(label)) {
      button.setAttribute("aria-pressed", "true");
      button.textContent = "♥";
    }
    button.addEventListener("click", () => {
      const active = button.getAttribute("aria-pressed") !== "true";
      button.setAttribute("aria-pressed", String(active));
      button.textContent = active ? "♥" : "♡";
      const all = Array.from(document.querySelectorAll(".favorite"))
        .filter((item) => item.getAttribute("aria-pressed") === "true")
        .map((item) => item.getAttribute("aria-label"));
      if (!writeStore("favorites", all)) {
        showToast("Favorite lasts for this visit. Browser storage is unavailable.");
      }
    });
  });

  const menuButton = document.querySelector('[data-action="menu"]');
  const mobileNav = document.getElementById("mobile-nav");
  menuButton?.addEventListener("click", () => {
    if (!mobileNav) return;
    const open = mobileNav.hidden;
    mobileNav.hidden = !open;
    menuButton.setAttribute("aria-expanded", String(open));
  });
  mobileNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.hidden = true;
      menuButton?.setAttribute("aria-expanded", "false");
    });
  });

  document.querySelectorAll('[data-action="modal"]').forEach((button) => {
    button.addEventListener("click", () => {
      const title = button.dataset.title || "Sample listing";
      const kind = button.dataset.kind || "";
      if (kind === "View event") {
        showEvent(title, button.dataset.price || "0");
        return;
      }
      if (kind === "View venue") {
        showVenue(title);
        return;
      }
      if (kind === "View tickets") {
        openDialog(title, listFromCart("No sample tickets yet. Add an event from the catalog."));
        return;
      }
      if (kind === "View cart") {
        openDialog(title, listFromCart("The local cart is empty."));
        return;
      }
      showOrganizerForm(title);
    });
  });
})();
