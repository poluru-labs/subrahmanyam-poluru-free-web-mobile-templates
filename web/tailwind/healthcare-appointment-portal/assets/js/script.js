/**
 * Poluru Care — Healthcare appointment portal
 * Provider search, visit notes, and a local form that books nothing
 */
(function () {
  "use strict";

  const storageKey = "poluru:healthcare-appointment-portal:";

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

  function showVisit(title) {
    openDialog(title, [
      paragraph("eyebrow", "VISIT DETAILS"),
      paragraph("small", "Sample visit summary for this layout."),
      listItems([
        "Check-in: arrive with photo ID",
        "Insurance: bring a member card or portal screenshot",
        "Prep: fasting is not required for this sample visit"
      ]),
      paragraph("small", "Reschedule and cancellation stay off this page.")
    ]);
  }

  function showLocation(title) {
    openDialog(title, [
      paragraph("small", "Sample clinic information."),
      paragraph("", title + " is one of the three location cards on this page."),
      paragraph("small", "Maps and live directions are not connected.")
    ]);
  }

  function showVisits() {
    const notes = readStore("visit-notes", []);
    const nodes = [
      paragraph("small", "The page lists two sample visits. Local notes stay in this browser.")
    ];
    if (notes.length) {
      nodes.push(paragraph("small", "Local visit notes:"));
      nodes.push(listItems(notes));
    } else {
      nodes.push(paragraph("small", "No local visit notes yet. Use Leave a visit note on a provider card."));
    }
    openDialog("Two sample visits", nodes);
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

    const type = document.createElement("select");
    type.name = "type";
    ["In-person", "Video"].forEach((optionText) => {
      const option = document.createElement("option");
      option.textContent = optionText;
      type.append(option);
    });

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
      field("Visit type", type),
      field("Notes", note),
      submit
    );

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      form.classList.add("was-validated");
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      const notes = readStore("visit-notes", []);
      notes.push(title + " · " + date.value + " · " + type.value);
      if (writeStore("visit-notes", notes)) {
        dialog.close();
        showToast("Local visit note kept in this browser. Nothing was booked.");
      } else {
        showToast("Browser storage is unavailable. The note was not kept.");
      }
    });

    openDialog(title, [
      paragraph("small", "Leave a name, email, and preferred date. The form stays in this browser. Nothing is booked with a clinic."),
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

  document.querySelector(".care-search")?.addEventListener("submit", (event) => {
    event.preventDefault();
    applySearch();
    document.getElementById("providers")?.scrollIntoView({ block: "start" });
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
      if (kind === "View visit") {
        showVisit(title);
        return;
      }
      if (kind === "View location") {
        showLocation(title);
        return;
      }
      if (kind === "My visits") {
        showVisits();
        return;
      }
      showLocalForm(title);
    });
  });
})();
