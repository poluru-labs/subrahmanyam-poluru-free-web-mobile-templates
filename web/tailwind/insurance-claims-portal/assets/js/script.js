/**
 * Poluru Claims — Insurance claims portal
 * Three sample claims, six sample guides, and a local claim note
 */
(function () {
  "use strict";

  const storageKey = "poluru:insurance-claims-portal:";

  const claims = {
    "CLM-2026-1842": {
      type: "Auto",
      status: "In review",
      filed: "Oct 20, 2026",
      note: "Minor collision. Sample photos and a repair estimate are on this claim.",
      activity: [
        "Oct 20 — Report submitted",
        "Oct 22 — Documents received",
        "Oct 26 — Adjuster review in progress"
      ]
    },
    "CLM-2026-1798": {
      type: "Home",
      status: "Open",
      filed: "Oct 12, 2026",
      note: "Water damage in a sample kitchen. Waiting on the first inspection note.",
      activity: [
        "Oct 12 — Report submitted",
        "Oct 14 — Photos added to the sample file"
      ]
    },
    "CLM-2026-1602": {
      type: "Auto",
      status: "Closed",
      filed: "Aug 3, 2026",
      note: "Glass replacement. Sample file closed after the repair note.",
      activity: [
        "Aug 3 — Report submitted",
        "Aug 8 — Repair note received",
        "Aug 12 — Sample file closed"
      ]
    }
  };

  const guides = {
    "After an accident": [
      "Photograph the vehicles and the scene.",
      "Call police when the sample checklist asks for a report.",
      "Keep the claim number on this page."
    ],
    "Home damage first steps": [
      "Limit further loss where it is safe to do so.",
      "Photograph the damage before cleanup.",
      "Keep receipts for temporary repairs."
    ],
    "Uploading documents": [
      "Use clear photos of the damage.",
      "PDF and image files are the sample types on this page.",
      "Nothing is uploaded to a carrier from this template."
    ],
    "Deductibles and coverage": [
      "A deductible is the sample amount you pay first.",
      "Rental coverage is listed on the sample policy card.",
      "Read the sample policy language before treating this as coverage."
    ],
    "Health claim basics": [
      "Keep the sample explanation of benefits.",
      "Note whether the visit is in or out of network.",
      "This page does not submit a health claim."
    ],
    "Working with your adjuster": [
      "Include the claim number in every note.",
      "List the photos you already added.",
      "The support form on this page stays in the browser."
    ]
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

  function claimIdFromTitle(title) {
    const match = String(title).match(/CLM-\d{4}-\d{4}/);
    return match ? match[0] : "";
  }

  function showClaim(title) {
    const id = claimIdFromTitle(title);
    const claim = claims[id];
    const nodes = [
      paragraph("eyebrow", "CLAIM NOTE"),
      paragraph("small", "Sample claim file. Policy PL-8842. Adjuster: Poluru.")
    ];
    if (claim) {
      nodes.push(paragraph("", claim.type + " · " + claim.status + " · Filed " + claim.filed));
      nodes.push(paragraph("", claim.note));
      nodes.push(listItems(claim.activity));
    } else {
      nodes.push(paragraph("", "This sample claim is one of the three rows on the page."));
    }
    const upload = document.createElement("button");
    upload.className = "primary";
    upload.type = "button";
    upload.textContent = "Leave a document note";
    upload.addEventListener("click", () => showLocalForm("Document note for " + (id || title), "upload"));
    nodes.push(upload);
    nodes.push(paragraph("small", "No claim is filed and no payment is sent from this page."));
    openDialog(title, nodes);
  }

  function showGuide(title) {
    const steps = guides[title] || [
      "Read the sample checklist.",
      "Gather the notes listed on this page.",
      "Nothing is filed with a carrier."
    ];
    openDialog(title, [
      paragraph("small", "Sample guide for this portal."),
      listItems(steps),
      paragraph("small", "Replace this copy with your own checklists if you reuse the layout.")
    ]);
  }

  function showLocalForm(title, kind) {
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
      const notes = readStore("claim-notes", []);
      notes.push(title);
      if (writeStore("claim-notes", notes)) {
        dialog.close();
        const message = kind === "support"
          ? "Local support note kept in this browser. Nothing was sent."
          : kind === "upload"
            ? "Local document note kept in this browser. Nothing was uploaded."
            : "Local claim note kept in this browser. Nothing was filed.";
        showToast(message);
      } else {
        showToast("Browser storage is unavailable. The note was not kept.");
      }
    });

    const intro = kind === "support"
      ? "Leave a name, email, and note. The form stays in this browser. Nothing is sent to member services."
      : kind === "upload"
        ? "Leave a name, email, and note about the documents. Nothing is uploaded to a carrier."
        : "Leave a name, email, and note. The form stays in this browser. Nothing is filed with a carrier.";

    openDialog(title, [paragraph("small", intro), form]);
  }

  let filter = "All";
  const searchInputs = Array.from(document.querySelectorAll(".search"));
  const items = Array.from(document.querySelectorAll("[data-search]"));

  function currentQuery() {
    const filled = searchInputs.find((input) => input.value.trim());
    return (filled?.value || "").trim().toLowerCase();
  }

  function applySearch() {
    const query = currentQuery();
    items.forEach((item) => {
      const category = item.dataset.category;
      const statusOk = !category || filter === "All" || category === filter;
      const queryOk = !query || (item.dataset.search || "").toLowerCase().includes(query);
      item.hidden = !(statusOk && queryOk);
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

  searchInputs.forEach((input) => {
    input.addEventListener("input", () => {
      searchInputs.forEach((other) => {
        if (other !== input) other.value = input.value;
      });
      applySearch();
    });
  });

  document.querySelector(".claims-lookup")?.addEventListener("submit", (event) => {
    event.preventDefault();
    applySearch();
    document.getElementById("claims")?.scrollIntoView({ block: "start" });
  });

  function exportClaims() {
    const rows = Array.from(document.querySelectorAll("table tr")).map((row) =>
      Array.from(row.querySelectorAll("th, td"))
        .map((cell) => '"' + cell.textContent.replace(/"/g, '""').trim() + '"')
        .join(",")
    );
    const blob = new Blob([rows.join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "poluru-claims.csv";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("Claims table kept as a CSV in this browser. Nothing was sent.");
  }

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

  document.querySelectorAll('[data-action="export"]').forEach((button) => {
    button.addEventListener("click", exportClaims);
  });

  document.querySelectorAll('[data-action="modal"]').forEach((button) => {
    button.addEventListener("click", () => {
      const title = button.dataset.title || "Sample claim";
      const kind = button.dataset.kind || "";
      if (kind === "View claim") {
        showClaim(title);
        return;
      }
      if (kind === "View guide") {
        showGuide(title);
        return;
      }
      if (kind === "Contact support") {
        showLocalForm(title, "support");
        return;
      }
      showLocalForm(title, "claim");
    });
  });
})();
