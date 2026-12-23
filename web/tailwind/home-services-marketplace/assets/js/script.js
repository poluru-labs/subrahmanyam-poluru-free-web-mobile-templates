/**
 * Poluru Home — Home services marketplace
 * Service search, favorites, and a local note that books nothing
 */
(function () {
  "use strict";

  const storageKey = "poluru:home-services-marketplace:";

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

  function listItems(items) {
    const list = document.createElement("ul");
    items.forEach((item) => {
      const row = document.createElement("li");
      row.textContent = item;
      list.append(row);
    });
    return list;
  }

  function field(labelText, input) {
    const label = document.createElement("label");
    label.append(document.createTextNode(labelText), input);
    return label;
  }

  function showService(title) {
    const note = document.createElement("button");
    note.className = "primary";
    note.type = "button";
    note.textContent = "Leave a local note";
    note.addEventListener("click", () => showLocalForm(title));

    openDialog(title, [
      paragraph("eyebrow", "SERVICE DETAILS"),
      paragraph("small", "Sample listing on this page."),
      listItems([
        "Typical duration: 2–4 hours",
        "Materials: the sample card lists standard supplies",
        "The form below stays in this browser"
      ]),
      note,
      paragraph("small", "Nothing is booked or paid from this page.")
    ]);
  }

  function showPro(title) {
    openDialog(title, [
      paragraph("small", "Sample pro card."),
      paragraph("", title + " is one of the three sample pros on this page."),
      paragraph("small", "Licenses and insurance badges stay off this layout.")
    ]);
  }

  function showLocalForm(title) {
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

    const date = document.createElement("input");
    date.name = "date";
    date.type = "date";
    date.min = new Date().toLocaleDateString("en-CA");
    date.required = true;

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
      field("Preferred date", date),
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
        date: date.value,
        note: note.value.trim()
      });
      if (writeStore("notes", notes)) {
        dialog.close();
        showToast("Local note kept in this browser. Nothing was booked or paid.");
      } else {
        showToast("Browser storage is unavailable. The note was not kept.");
      }
    });

    openDialog(title, [
      paragraph("small", "Leave a name, email, and preferred date. The form stays in this browser. Nothing is booked or paid."),
      form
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

  document.querySelector(".hs-search")?.addEventListener("submit", (event) => {
    event.preventDefault();
    applySearch();
    document.getElementById("services")?.scrollIntoView({ block: "start" });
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
      if (kind === "View service") {
        showService(title);
        return;
      }
      if (kind === "View pro") {
        showPro(title);
        return;
      }
      showLocalForm(title);
    });
  });
})();
