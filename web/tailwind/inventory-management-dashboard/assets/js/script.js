/**
 * Poluru Stock — Inventory management dashboard
 * Six sample SKUs, three warehouse cards, and a local restock note
 */
(function () {
  "use strict";

  const storageKey = "poluru:inventory-management-dashboard:";

  const skus = {
    "SKU-8842": {
      name: "USB-C hub · 7-port",
      onHand: "12",
      reserved: "4",
      status: "Low",
      bin: "Austin · A-14-02"
    },
    "SKU-2201": {
      name: "Organic cotton tee · M",
      onHand: "840",
      reserved: "120",
      status: "Healthy",
      bin: "Dallas · B-03-11"
    },
    "SKU-3310": {
      name: "Work gloves · L",
      onHand: "48",
      reserved: "12",
      status: "Low",
      bin: "Austin · C-08-04"
    },
    "SKU-1099": {
      name: "HEPA filter · 3-pack",
      onHand: "6",
      reserved: "2",
      status: "Critical",
      bin: "Houston · D-02-09"
    },
    "SKU-5500": {
      name: "Wireless mouse · graphite",
      onHand: "1,240",
      reserved: "86",
      status: "Healthy",
      bin: "Austin · A-09-18"
    },
    "SKU-7712": {
      name: "Ceramic planter set",
      onHand: "215",
      reserved: "18",
      status: "Healthy",
      bin: "Dallas · E-01-06"
    }
  };

  const warehouses = {
    "Austin · Central": "Primary fulfillment site. Sample bins for the six SKUs on this table.",
    "Dallas · North": "Overflow site. Sample bins for bulk rows.",
    "Houston · Gulf": "Regional site. Sample bins for the Gulf card."
  };

  const thisYear = [35, 48, 42, 58, 51, 66, 62, 78, 69, 83, 76, 90];
  const lastYear = [27, 32, 38, 45, 42, 51, 48, 60, 64, 69, 72, 78];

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

  function skuIdFromTitle(title) {
    const match = String(title).match(/SKU-\d{4}/);
    return match ? match[0] : "";
  }

  function showSku(title) {
    const id = skuIdFromTitle(title);
    const sku = skus[id];
    const nodes = [
      paragraph("eyebrow", "SKU NOTE"),
      paragraph("small", "Sample inventory row on this table.")
    ];
    if (sku) {
      nodes.push(paragraph("", sku.name));
      nodes.push(listItems([
        "On hand: " + sku.onHand,
        "Reserved: " + sku.reserved,
        "Status: " + sku.status,
        "Sample bin: " + sku.bin,
        "Last count: Oct 24, 2026"
      ]));
    } else {
      nodes.push(paragraph("", "This sample SKU is one of the six rows on the page."));
    }
    const restock = document.createElement("button");
    restock.className = "primary";
    restock.type = "button";
    restock.textContent = "Leave a restock note";
    restock.addEventListener("click", () => showRestockForm("Restock " + (id || title)));
    nodes.push(restock);
    nodes.push(paragraph("small", "No purchase order is created from this page."));
    openDialog(title, nodes);
  }

  function showWarehouse(title) {
    openDialog(title, [
      paragraph("small", "Sample warehouse card."),
      paragraph("", warehouses[title] || "This is one of the three warehouse cards on the page."),
      paragraph("small", "Bin maps are not connected.")
    ]);
  }

  function showTask(title, kind) {
    const copy = kind === "View shipment"
      ? "Sample shipment note for PO-4481. Live tracking is not connected."
      : "Sample cycle-count note for Aisle B. No task is assigned from this page.";
    openDialog(title, [
      paragraph("small", copy),
      paragraph("small", "The three alert rows stay on this page.")
    ]);
  }

  function showRestockForm(title) {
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
      const notes = readStore("restock-notes", []);
      notes.push(title);
      if (writeStore("restock-notes", notes)) {
        dialog.close();
        showToast("Local restock note kept in this browser. Nothing was ordered.");
      } else {
        showToast("Browser storage is unavailable. The note was not kept.");
      }
    });

    openDialog(title, [
      paragraph("small", "Leave a name, email, and note. The form stays in this browser. Nothing is ordered from a supplier."),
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

  document.querySelector("[data-chart-period]")?.addEventListener("change", (event) => {
    const values = event.target.selectedIndex ? lastYear : thisYear;
    document.querySelectorAll(".bar").forEach((bar, index) => {
      bar.style.setProperty("--height", values[index] + "%");
    });
    document.querySelector(".chart")?.setAttribute(
      "aria-label",
      event.target.value + " sample inventory bars: " + values.join(", ")
    );
  });

  function exportStock() {
    const tableRows = Array.from(document.querySelectorAll("table tr")).map((row) =>
      Array.from(row.querySelectorAll("th, td"))
        .map((cell) => '"' + cell.textContent.replace(/"/g, '""').trim() + '"')
        .join(",")
    );
    const blob = new Blob([tableRows.join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "poluru-stock.csv";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("Stock table kept as a CSV in this browser. Nothing was sent.");
  }

  document.querySelectorAll('[data-action="export"]').forEach((button) => {
    button.addEventListener("click", exportStock);
  });

  document.querySelectorAll('[data-action="modal"]').forEach((button) => {
    button.addEventListener("click", () => {
      const title = button.dataset.title || "Sample SKU";
      const kind = button.dataset.kind || "";
      if (kind === "View SKU") {
        showSku(title);
        return;
      }
      if (kind === "View warehouse") {
        showWarehouse(title);
        return;
      }
      if (kind === "View shipment" || kind === "View task") {
        showTask(title, kind);
        return;
      }
      showRestockForm(title);
    });
  });
})();
