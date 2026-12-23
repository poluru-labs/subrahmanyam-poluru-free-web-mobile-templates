/**
 * Poluru Track — Five sample shipments, six sample guides, and a local shipment note
 */
(function () {
  "use strict";

  const storageKey = "poluru:logistics-shipment-tracker:";

  const shipments = {
    "PLR-8842-Subra": {
      route: "Dallas → Chicago",
      carrier: "Poluru Freight",
      status: "In transit",
      eta: "Oct 27, 2026",
      scans: [
        "Oct 24 — Label created",
        "Oct 25 — Picked up at Dallas hub",
        "Oct 26 — In transit at Memphis sort"
      ]
    },
    "PLR-9011-Subbu": {
      route: "Austin → Denver",
      carrier: "SwiftLine",
      status: "Out for delivery",
      eta: "Oct 26, 2026",
      scans: [
        "Oct 24 — Label created",
        "Oct 25 — Left Austin hub",
        "Oct 26 — Out for delivery in Denver"
      ]
    },
    "PLR-7720-Poluru": {
      route: "Seattle → Portland",
      carrier: "Northwest Cargo",
      status: "Delivered",
      eta: "Oct 24, 2026",
      scans: [
        "Oct 22 — Label created",
        "Oct 23 — In transit",
        "Oct 24 — Delivered in Portland"
      ]
    },
    "PLR-6602-Subra": {
      route: "Miami → Customs hold",
      carrier: "GlobalPost",
      status: "Exception",
      eta: "Pending",
      scans: [
        "Oct 23 — Label created",
        "Oct 25 — Arrived Miami customs",
        "Oct 26 — Sample hold listed on this board"
      ]
    },
    "PLR-8103-Subbu": {
      route: "Atlanta → Charlotte",
      carrier: "Poluru Freight",
      status: "In transit",
      eta: "Oct 28, 2026",
      scans: [
        "Oct 25 — Label created",
        "Oct 26 — Picked up at Atlanta hub",
        "Oct 26 — In transit toward Charlotte"
      ]
    }
  };

  const guides = {
    "Printing labels": [
      "Choose ZPL or PDF for the sample printer.",
      "Calibrate the printer before a reprint.",
      "Reprint a damaged barcode from the sample label list."
    ],
    "Customs paperwork": [
      "Keep a commercial invoice with the sample shipment.",
      "List the HS code on the sample form.",
      "Escalate a hold to a broker when the sample checklist asks."
    ],
    "Proof of delivery": [
      "Capture a signature or a photo on the sample delivery note.",
      "Record a failed delivery on the sample board.",
      "This page does not collect a live POD."
    ],
    "SLA scorecards": [
      "A sample on-time review is listed on the guide card.",
      "Export the shipment table from this page.",
      "No live carrier score is calculated here."
    ],
    "Reverse logistics": [
      "Print a sample RMA label.",
      "Inspect the returned item on the sample checklist.",
      "Restock timing is listed as sample copy only."
    ],
    "Tracking webhooks": [
      "A sample event payload is described on this guide.",
      "Retries are listed as sample copy.",
      "No webhook is sent from this template."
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

  function showShipment(title) {
    const shipment = shipments[title];
    const nodes = [
      paragraph("eyebrow", "SHIPMENT DETAIL"),
      paragraph("small", "Sample tracking row on this board.")
    ];
    if (shipment) {
      nodes.push(listItems([
        "Route: " + shipment.route,
        "Carrier: " + shipment.carrier,
        "Status: " + shipment.status,
        "ETA: " + shipment.eta
      ].concat(shipment.scans)));
    } else {
      nodes.push(paragraph("", "This sample shipment is one of the five rows on the page."));
    }
    const note = document.createElement("button");
    note.className = "primary";
    note.type = "button";
    note.textContent = "Leave a shipment note";
    note.addEventListener("click", () => showNoteForm("Note · " + title, true));
    nodes.push(note);
    nodes.push(paragraph("small", "No live carrier data is connected."));
    openDialog(title, nodes);
  }

  function showGuide(title) {
    openDialog(title, [
      paragraph("small", "Sample guide on this page."),
      listItems(guides[title] || ["This is one of the six sample guides."]),
      paragraph("small", "Nothing is sent to a warehouse from this page.")
    ]);
  }

  function showNoteForm(title, withDate) {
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

    const fields = [field("Your name", name), field("Email address", email)];
    if (withDate) {
      const date = document.createElement("input");
      date.type = "date";
      date.name = "date";
      date.required = true;
      fields.push(field("Preferred date", date));
    }
    fields.push(field("Your note", note), submit);
    form.append(...fields);

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      form.classList.add("was-validated");
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      const notes = readStore("shipment-notes", []);
      notes.push(title);
      if (writeStore("shipment-notes", notes)) {
        dialog.close();
        showToast("Local shipment note kept in this browser. Nothing was booked.");
      } else {
        showToast("Browser storage is unavailable. The note was not kept.");
      }
    });

    openDialog(title, [
      paragraph("small", "Leave a name, email, and note. The form stays in this browser. Nothing is booked with a carrier."),
      form
    ]);
  }

  let filter = "All";
  const statusFilters = ["In transit", "Out for delivery", "Delivered", "Exception"];
  const heroSearch = document.getElementById("track-search");
  const tableSearch = document.querySelector(".filters .search");

  function currentQuery() {
    return ((heroSearch && heroSearch.value) || (tableSearch && tableSearch.value) || "").trim().toLowerCase();
  }

  function applySearch() {
    const query = currentQuery();
    document.querySelectorAll("[data-search]").forEach((item) => {
      const category = item.dataset.category;
      const statusOk = !category || filter === "All" || (statusFilters.includes(filter) ? category === filter : true);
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

  heroSearch?.addEventListener("input", () => {
    if (tableSearch) tableSearch.value = heroSearch.value;
    applySearch();
  });

  tableSearch?.addEventListener("input", () => {
    if (heroSearch) heroSearch.value = tableSearch.value;
    applySearch();
  });

  document.querySelector(".logistics-lookup")?.addEventListener("submit", (event) => {
    event.preventDefault();
    applySearch();
    const query = heroSearch?.value.trim();
    if (query) showToast("Showing sample rows matching “" + query + "” on this board.");
  });

  const mobileToggle = document.querySelector('[data-action="menu"]');
  const mobileNav = document.getElementById("mobile-nav");
  mobileToggle?.addEventListener("click", () => {
    if (!mobileNav) return;
    const open = mobileNav.hidden;
    mobileNav.hidden = !open;
    mobileToggle.setAttribute("aria-expanded", String(open));
  });

  mobileNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.hidden = true;
      mobileToggle?.setAttribute("aria-expanded", "false");
    });
  });

  function exportShipments() {
    const tableRows = Array.from(document.querySelectorAll("table tr")).map((row) =>
      Array.from(row.querySelectorAll("th, td"))
        .map((cell) => '"' + cell.textContent.replace(/"/g, '""').trim() + '"')
        .join(",")
    );
    const blob = new Blob([tableRows.join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "poluru-track.csv";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("Shipment table kept as a CSV in this browser. Nothing was sent.");
  }

  document.querySelectorAll('[data-action="export"]').forEach((button) => {
    button.addEventListener("click", exportShipments);
  });

  document.querySelectorAll('[data-action="modal"]').forEach((button) => {
    button.addEventListener("click", () => {
      const title = button.dataset.title || "Sample shipment";
      const kind = button.dataset.kind || "";
      if (kind === "View shipment") {
        showShipment(title);
        return;
      }
      if (kind === "View guide") {
        showGuide(title);
        return;
      }
      showNoteForm(title, kind === "Create shipment");
    });
  });
})();
