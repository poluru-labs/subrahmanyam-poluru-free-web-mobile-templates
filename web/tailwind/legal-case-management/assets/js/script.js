/**
 * Poluru Legal — Five sample matters, three client cards, and a local matter note
 */
(function () {
  "use strict";

  const storageKey = "poluru:legal-case-management:";

  const matters = {
    "Poluru v. Harbor LLC": {
      client: "Poluru Holdings",
      lead: "Subra Poluru",
      stage: "Discovery",
      note: "Sample litigation file. Discovery response is listed for Oct 27."
    },
    "Subra Contract Dispute": {
      client: "Subra Digital",
      lead: "Poluru",
      stage: "Hearing",
      note: "Sample contract file. Motion hearing is listed for Oct 30."
    },
    "Subbu Estate Planning": {
      client: "Subbu Family Trust",
      lead: "Subbu",
      stage: "Active",
      note: "Sample estate file. Client strategy call is listed for Oct 28."
    },
    "Poluru Labs Incorporation": {
      client: "Poluru Labs",
      lead: "Subra Poluru",
      stage: "Active",
      note: "Sample corporate file for the incorporation row on this docket."
    },
    "Harbor Lease Renewal": {
      client: "Harbor Retail",
      lead: "Poluru",
      stage: "Closed",
      note: "Sample lease file marked closed on this docket."
    },
    "Settlement conference": {
      client: "Subra Digital",
      lead: "Poluru",
      stage: "Resolution",
      note: "Sample board card. Mediation is listed for Nov 2."
    }
  };

  const clients = {
    "Poluru Holdings": "Listed on the sample docket for Poluru v. Harbor LLC.",
    "Subra Digital": "Listed on the sample docket for Subra Contract Dispute.",
    "Subbu Family Trust": "Listed on the sample docket for Subbu Estate Planning."
  };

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

  function showMatter(title) {
    const matter = matters[title];
    const nodes = [
      paragraph("eyebrow", "MATTER FILE"),
      paragraph("small", "Sample matter on this docket.")
    ];
    if (matter) {
      nodes.push(listItems([
        "Client: " + matter.client,
        "Lead: " + matter.lead,
        "Stage: " + matter.stage,
        matter.note
      ]));
    } else {
      nodes.push(paragraph("", "This sample matter is one of the five rows on the page."));
    }
    const addNote = document.createElement("button");
    addNote.className = "primary";
    addNote.type = "button";
    addNote.textContent = "Leave a matter note";
    addNote.addEventListener("click", () => showNoteForm("Note · " + title));
    nodes.push(addNote);
    nodes.push(paragraph("small", "Nothing is filed with a court from this page."));
    openDialog(title, nodes);
  }

  function showClient(title) {
    openDialog(title, [
      paragraph("small", "Sample client card."),
      paragraph("", clients[title] || "This is one of the three client cards on the page."),
      paragraph("small", "No client record is created from this page.")
    ]);
  }

  function showCalendar() {
    openDialog("Three sample deadlines", [
      paragraph("small", "Dates listed on this page."),
      listItems([
        "Oct 27 — Discovery response due · Poluru v. Harbor LLC",
        "Oct 28 — Client strategy call · Subbu Estate Planning",
        "Oct 30 — Motion hearing · Subra Contract Dispute"
      ]),
      paragraph("small", "A live calendar is not connected.")
    ]);
  }

  function showNoteForm(title) {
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
      const notes = readStore("matter-notes", []);
      notes.push(title);
      if (writeStore("matter-notes", notes)) {
        dialog.close();
        showToast("Local matter note kept in this browser. Nothing was filed.");
      } else {
        showToast("Browser storage is unavailable. The note was not kept.");
      }
    });

    openDialog(title, [
      paragraph("small", "Leave a name, email, and note. The form stays in this browser. Nothing is filed with a court."),
      form
    ]);
  }

  let filter = "All";
  const searchInput = document.querySelector(".search");
  const rows = Array.from(document.querySelectorAll("[data-search]"));

  function applySearch() {
    const query = (searchInput?.value || "").trim().toLowerCase();
    rows.forEach((row) => {
      const categoryOk = filter === "All" || row.dataset.category === filter;
      const queryOk = !query || (row.dataset.search || "").toLowerCase().includes(query);
      row.hidden = !(categoryOk && queryOk);
    });
    document.querySelectorAll(".empty").forEach((empty) => {
      const scope = empty.closest(".collection");
      if (!scope) return;
      const visible = Array.from(scope.querySelectorAll("[data-search]")).filter((el) => !el.hidden).length;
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

  function refreshBoardCounts() {
    document.querySelectorAll(".kanban-column").forEach((column) => {
      const badge = column.querySelector(".badge");
      if (badge) badge.textContent = String(column.querySelectorAll(".job-card").length);
    });
  }

  function moveCard(button) {
    const card = button.closest(".job-card");
    const column = card?.closest(".kanban-column");
    const next = column?.nextElementSibling;
    if (!card || !column || !next) return;
    next.append(card);
    const badge = card.querySelector(".badge");
    if (badge) badge.textContent = next.dataset.stage || "";
    if (!next.nextElementSibling) {
      button.textContent = "At resolution";
      button.disabled = true;
    }
    refreshBoardCounts();
    showToast("Card moved to " + (next.dataset.stage || "the next column") + " on this page.");
  }

  function exportDocket() {
    const tableRows = Array.from(document.querySelectorAll("table tr")).map((row) =>
      Array.from(row.querySelectorAll("th, td"))
        .map((cell) => '"' + cell.textContent.replace(/"/g, '""').trim() + '"')
        .join(",")
    );
    const blob = new Blob([tableRows.join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "poluru-legal-docket.csv";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("Docket table kept as a CSV in this browser. Nothing was sent.");
  }

  document.querySelectorAll('[data-action="export"]').forEach((button) => {
    button.addEventListener("click", exportDocket);
  });

  document.querySelectorAll('[data-action="move"]').forEach((button) => {
    button.addEventListener("click", () => moveCard(button));
  });

  document.querySelectorAll('[data-action="modal"]').forEach((button) => {
    button.addEventListener("click", () => {
      const title = button.dataset.title || "Sample matter";
      const kind = button.dataset.kind || "";
      if (kind === "View matter") {
        showMatter(title);
        return;
      }
      if (kind === "View client") {
        showClient(title);
        return;
      }
      if (kind === "View calendar") {
        showCalendar();
        return;
      }
      showNoteForm(title);
    });
  });
})();
