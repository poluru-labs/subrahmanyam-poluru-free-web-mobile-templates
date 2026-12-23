/**
 * Poluru Give — Six sample campaigns, four sample gift rows, and a local pledge note
 */
(function () {
  "use strict";

  const storageKey = "poluru:nonprofit-donation-platform:";

  const campaigns = {
    "Bright Futures scholarship": "Austin · Subra Education Trust. Sample education campaign on this page.",
    "Mobile clinic fund": "Rural Texas · Poluru Care Alliance. Sample health campaign on this page.",
    "Urban tree canopy": "Chicago · Subbu Green Works. Sample environment campaign on this page.",
    "Youth coding lab": "Denver · Poluru Tech for Good. Sample education campaign on this page.",
    "Clean water wells": "East Africa · Global Water Partners. Sample environment campaign on this page.",
    "Emergency shelter network": "Seattle · Subra Neighbors Fund. Sample community campaign on this page.",
    "Meals for Neighbors": "Austin · Poluru Community Fund. Featured sample campaign on this page."
  };

  const reports = {
    "Annual impact report": [
      "Sample program notes for the six campaigns.",
      "Sample financial highlights for this layout.",
      "No PDF is downloaded from this page."
    ],
    "Donor bill of rights": [
      "Sample privacy notes for this page.",
      "Sample opt-out notes for contact information.",
      "Nothing is sent from this template."
    ],
    "Tax receipts and records": [
      "Sample receipt notes for the gift table.",
      "No tax receipt is issued from this page.",
      "Monthly statements are sample copy only."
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

  function updatePledgeLabel() {
    const count = readStore("pledges", []).length;
    document.querySelectorAll('[data-kind="View pledges"]').forEach((button) => {
      button.textContent = "Giving · " + count;
    });
  }

  function showCampaign(title) {
    const pledge = document.createElement("button");
    pledge.className = "primary";
    pledge.type = "button";
    pledge.textContent = "Leave a pledge note";
    pledge.addEventListener("click", () => showPledgeForm(title, false));
    openDialog(title, [
      paragraph("eyebrow", "CAMPAIGN"),
      paragraph("small", campaigns[title] || "This is one of the six sample campaigns on the page."),
      paragraph("small", "No live payment or tax receipt is connected."),
      pledge
    ]);
  }

  function showReport(title) {
    openDialog(title, [
      paragraph("small", "Sample report on this page."),
      listItems(reports[title] || ["This is one of the three sample reports."]),
      paragraph("small", "No file is downloaded from this page.")
    ]);
  }

  function showPledges() {
    const pledges = readStore("pledges", []);
    if (!pledges.length) {
      openDialog("Your giving", [
        paragraph("small", "No local pledge notes yet. Open a campaign to keep a note in this browser.")
      ]);
      return;
    }
    openDialog("Your giving", [
      paragraph("small", "Local pledge notes in this browser. Nothing was charged."),
      listItems(pledges.map((item) => item.campaign + " — $" + item.amount + (item.monthly ? " / month" : "")))
    ]);
  }

  function showPledgeForm(title, monthly) {
    const form = document.createElement("form");
    form.id = "donate-form";
    form.noValidate = true;

    const amount = document.createElement("select");
    amount.name = "amount";
    amount.required = true;
    ["", "25", "50", "100", "250", "500"].forEach((value) => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = value ? "$" + value : "Select…";
      amount.append(option);
    });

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

    const monthlyBox = document.createElement("input");
    monthlyBox.type = "checkbox";
    monthlyBox.name = "monthly";
    monthlyBox.checked = monthly;

    const monthlyLabel = document.createElement("label");
    monthlyLabel.className = "row";
    monthlyLabel.append(monthlyBox, document.createTextNode(" Keep this as a monthly note"));

    const submit = document.createElement("button");
    submit.className = "primary";
    submit.type = "submit";
    submit.textContent = "Keep this pledge note";

    form.append(
      field("Amount", amount),
      field("Your name", name),
      field("Email", email),
      monthlyLabel,
      submit
    );

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      form.classList.add("was-validated");
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      const pledges = readStore("pledges", []);
      pledges.push({
        campaign: title,
        amount: amount.value,
        monthly: monthlyBox.checked,
        name: name.value
      });
      if (writeStore("pledges", pledges)) {
        dialog.close();
        updatePledgeLabel();
        showToast("Local pledge note kept in this browser. No payment was processed.");
      } else {
        showToast("Browser storage is unavailable. The note was not kept.");
      }
    });

    openDialog(title, [
      paragraph("small", "Choose an amount and keep a pledge note in this browser. Nothing is charged."),
      form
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
      const notes = readStore("requests", []);
      notes.push(title);
      if (writeStore("requests", notes)) {
        dialog.close();
        showToast("Local note kept in this browser. Nothing was sent.");
      } else {
        showToast("Browser storage is unavailable. The note was not kept.");
      }
    });

    openDialog(title, [
      paragraph("small", "Leave a name, email, and note. The form stays in this browser. Nothing is sent."),
      form
    ]);
  }

  let filter = "All";
  const causeFilters = ["Education", "Health", "Environment", "Community"];
  const heroSearch = document.getElementById("campaign-search");
  const tableSearch = document.querySelector(".filters .search");

  function currentQuery() {
    return ((heroSearch && heroSearch.value) || (tableSearch && tableSearch.value) || "").trim().toLowerCase();
  }

  function applySearch() {
    const query = currentQuery();
    document.querySelectorAll("[data-search]").forEach((item) => {
      const category = item.dataset.category;
      const causeOk = !category || filter === "All" || (causeFilters.includes(filter) ? category === filter : true);
      const queryOk = !query || (item.dataset.search || "").toLowerCase().includes(query);
      item.hidden = !(causeOk && queryOk);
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

  document.querySelector(".give-search")?.addEventListener("submit", (event) => {
    event.preventDefault();
    applySearch();
    const query = heroSearch?.value.trim();
    if (query) showToast("Showing sample campaigns matching “" + query + "”.");
  });

  const saved = readStore("favorites", []);
  document.querySelectorAll(".favorite").forEach((button) => {
    if (saved.includes(button.getAttribute("aria-label"))) {
      button.setAttribute("aria-pressed", "true");
      button.textContent = "♥";
    }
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

  function exportGifts() {
    const tableRows = Array.from(document.querySelectorAll("table tr")).map((row) =>
      Array.from(row.querySelectorAll("th, td"))
        .map((cell) => '"' + cell.textContent.replace(/"/g, '""').trim() + '"')
        .join(",")
    );
    const blob = new Blob([tableRows.join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "poluru-give.csv";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("Gift table kept as a CSV in this browser. Nothing was sent.");
  }

  document.querySelectorAll('[data-action="export"]').forEach((button) => {
    button.addEventListener("click", exportGifts);
  });

  document.querySelectorAll('[data-action="favorite"]').forEach((button) => {
    button.addEventListener("click", () => {
      const active = button.getAttribute("aria-pressed") !== "true";
      button.setAttribute("aria-pressed", String(active));
      button.textContent = active ? "♥" : "♡";
      const all = Array.from(document.querySelectorAll(".favorite"))
        .filter((item) => item.getAttribute("aria-pressed") === "true")
        .map((item) => item.getAttribute("aria-label"));
      if (!writeStore("favorites", all)) {
        showToast("Saved for this visit. Browser storage is unavailable.");
      }
    });
  });

  document.querySelectorAll('[data-action="modal"]').forEach((button) => {
    button.addEventListener("click", () => {
      const title = button.dataset.title || "Sample campaign";
      const kind = button.dataset.kind || "";
      if (kind === "View campaign") {
        showCampaign(title);
        return;
      }
      if (kind === "View report") {
        showReport(title);
        return;
      }
      if (kind === "View pledges") {
        showPledges();
        return;
      }
      if (kind === "Pledge note") {
        showPledgeForm(title, false);
        return;
      }
      if (kind === "Monthly giving") {
        showPledgeForm(title, true);
        return;
      }
      showNoteForm(title);
    });
  });

  updatePledgeLabel();
})();
