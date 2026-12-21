/**
 * Poluru Onboard
 * Checklist marks, resource search, and local HR notes
 */
(function () {
  "use strict";

  const storageKey = "poluru:employee-onboarding-portal:";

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

  function showResource(title) {
    openDialog(title, [
      paragraph("eyebrow", "RESOURCE PREVIEW"),
      paragraph("small", "Sample guide on this page. No file is downloaded."),
      paragraph("", "This card opens as sample copy in the onboarding layout. Replace it with your handbook links or PDFs."),
    ]);
  }

  function field(labelText, input) {
    const label = document.createElement("label");
    label.append(document.createTextNode(labelText), input);
    return label;
  }

  function showNoteForm(title, kind) {
    const intro = paragraph(
      "small",
      kind === "Leave an HR note"
        ? "Leave a name, email, and short note. The form stays in this browser."
        : "Leave a name, email, and short note for this sample contact. The form stays in this browser."
    );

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
        kind,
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

    openDialog(title, [intro, form]);
  }

  const savedMarks = readStore("onboard", {});
  const checklist = Array.from(document.querySelectorAll('[data-action="onboard"]'));

  function updateProgress() {
    const done = checklist.filter((item) => item.getAttribute("aria-pressed") === "true").length;
    const count = document.querySelector(".onboard-count");
    if (count) count.textContent = done + " / " + checklist.length;
    const bar = document.querySelector(".onboard-progress-widget .progress");
    if (bar) {
      const pct = checklist.length ? Math.round((done / checklist.length) * 100) : 0;
      bar.style.setProperty("--progress", pct + "%");
    }
  }

  checklist.forEach((item) => {
    const key = item.dataset.key;
    if (savedMarks[key]) {
      item.setAttribute("aria-pressed", "true");
      const mark = item.querySelector(".checklist-mark");
      if (mark) mark.textContent = "✓";
    }
    item.addEventListener("click", () => {
      const active = item.getAttribute("aria-pressed") !== "true";
      item.setAttribute("aria-pressed", String(active));
      const mark = item.querySelector(".checklist-mark");
      if (mark) mark.textContent = active ? "✓" : "·";
      savedMarks[key] = active;
      if (!writeStore("onboard", savedMarks)) {
        showToast("Progress lasts for this visit. Browser storage is unavailable.");
      } else {
        showToast(active ? "Marked complete on this page." : "Marked incomplete on this page.");
      }
      updateProgress();
    });
  });
  updateProgress();

  let filter = "All";
  const searchInput = document.querySelector(".search");
  const cards = Array.from(document.querySelectorAll("[data-search]"));

  function applySearch() {
    const query = (searchInput?.value || "").trim().toLowerCase();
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
  searchInput?.addEventListener("input", applySearch);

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
      const title = button.dataset.title || "Sample note";
      const kind = button.dataset.kind || "";
      if (kind === "View resource") {
        showResource(title);
        return;
      }
      showNoteForm(title, kind);
    });
  });
})();
