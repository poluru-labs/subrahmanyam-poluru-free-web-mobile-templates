/**
 * Poluru Depot — four sample SKUs
 */
(function () {
  "use strict";

  var storeKey = "poluru:warehouse-operations-dashboard:";
  var dialog = document.querySelector("dialog");
  var dialogTitle = document.getElementById("dialog-title");
  var dialogBody = document.getElementById("dialog-body");
  var toastTimer;
  var filter = "All";
  var orderFilters = ["Picking", "Staging", "Shipped"];

  function read(name, fallback) {
    try {
      var value = JSON.parse(localStorage.getItem(storeKey + name));
      return value == null ? fallback : value;
    } catch {
      return fallback;
    }
  }

  function write(name, value) {
    try {
      localStorage.setItem(storeKey + name, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  }

  function toast(message) {
    document.querySelector(".toast")?.remove();
    var node = document.createElement("div");
    node.className = "toast";
    node.setAttribute("role", "status");
    node.textContent = message;
    document.body.append(node);
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      node.remove();
    }, 4500);
  }

  function addText(parent, tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    node.textContent = text;
    parent.append(node);
    return node;
  }

  function showDialog(title) {
    if (dialogTitle) dialogTitle.textContent = title;
    if (dialogBody) dialogBody.replaceChildren();
    dialog?.showModal();
  }

  function field(labelText, name, type, extra) {
    var label = document.createElement("label");
    label.textContent = labelText;
    var input;
    if (type === "textarea") {
      input = document.createElement("textarea");
      input.rows = extra.rows || 3;
      if (extra.placeholder) input.placeholder = extra.placeholder;
    } else {
      input = document.createElement("input");
      input.type = type;
      if (extra.placeholder) input.placeholder = extra.placeholder;
      if (extra.min) input.min = extra.min;
      if (extra.max) input.max = extra.max;
      if (extra.value) input.value = extra.value;
    }
    input.name = name;
    if (extra.required) input.required = true;
    if (extra.maxLength) input.maxLength = extra.maxLength;
    if (extra.autocomplete) input.autocomplete = extra.autocomplete;
    label.append(input);
    return label;
  }

  function search() {
    var orderInput = document.querySelector("#orders .search");
    var inventoryInput = document.querySelector("#inventory .search");
    var orderQuery = (orderInput && orderInput.value ? orderInput.value : "").trim().toLowerCase();
    var inventoryQuery = (inventoryInput && inventoryInput.value ? inventoryInput.value : "").trim().toLowerCase();
    document.querySelectorAll("#orders [data-search]").forEach(function (item) {
      var category = item.getAttribute("data-category");
      var typeOk = !category || filter === "All" || (orderFilters.indexOf(filter) >= 0 ? category === filter : true);
      var haystack = (item.getAttribute("data-search") || "").toLowerCase();
      item.hidden = !(typeOk && haystack.indexOf(orderQuery) >= 0);
    });
    document.querySelectorAll("#inventory [data-search]").forEach(function (item) {
      var haystack = (item.getAttribute("data-search") || "").toLowerCase();
      item.hidden = haystack.indexOf(inventoryQuery) < 0;
    });
    document.querySelectorAll(".empty").forEach(function (empty) {
      var scope = empty.closest(".collection");
      if (!scope) return;
      var visible = Array.prototype.filter.call(scope.querySelectorAll("[data-search]"), function (el) {
        return !el.hidden;
      }).length;
      empty.hidden = visible > 0;
    });
  }

  function safetyProgress() {
    var buttons = document.querySelectorAll('[data-action="habit"]');
    if (!buttons.length) return;
    var done = Array.prototype.filter.call(buttons, function (button) {
      return button.getAttribute("aria-pressed") === "true";
    }).length;
    var total = buttons.length;
    var text = done + " / " + total;
    ["safety-metric", "safety-inline", "safety-progress"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.textContent = text;
    });
    var bar = document.querySelector("#safety-bar span");
    if (bar) {
      var pct = Math.round((done / total) * 100);
      bar.style.width = pct + "%";
      document.getElementById("safety-bar")?.style.setProperty("--progress", pct + "%");
    }
  }

  function restoreHabits() {
    var habits = read("habits", {});
    document.querySelectorAll('[data-action="habit"]').forEach(function (button) {
      var key = button.getAttribute("data-key");
      if (key in habits) {
        button.setAttribute("aria-pressed", String(habits[key]));
        button.textContent = habits[key] ? "✓" : "·";
      }
    });
    safetyProgress();
  }

  function toggleHabit(button) {
    var habits = read("habits", {});
    var key = button.getAttribute("data-key");
    var on = button.getAttribute("aria-pressed") !== "true";
    button.setAttribute("aria-pressed", String(on));
    button.textContent = on ? "✓" : "·";
    habits[key] = on;
    if (!write("habits", habits)) toast("This check lasts for this visit. Browser storage is unavailable.");
    safetyProgress();
  }

  function moveCard(button) {
    var card = button.closest(".job-card");
    var column = card && card.closest(".kanban-column");
    var next = column && column.nextElementSibling;
    if (!card || !next || !next.classList.contains("kanban-column")) return;
    next.append(card);
    if (!next.nextElementSibling || !next.nextElementSibling.classList.contains("kanban-column")) {
      button.textContent = "On this board";
      button.disabled = true;
    } else if (next.getAttribute("data-stage") === "In progress") {
      button.textContent = "Move to staging →";
    } else if (next.getAttribute("data-stage") === "Staging") {
      button.textContent = "Move to complete →";
    }
    document.querySelectorAll(".kanban-column").forEach(function (col) {
      var badge = col.querySelector(".badge");
      if (badge) badge.textContent = String(col.querySelectorAll(".job-card").length);
    });
    toast("Wave moved to " + (next.getAttribute("data-stage") || "the next column") + " on this page. Nothing was shipped.");
  }

  function showOrder(title) {
    showDialog(title);
    addText(dialogBody, "p", "eyebrow", "Sample order");
    addText(dialogBody, "p", "small", "Sample outbound row on this page · Building 3.");
    addText(dialogBody, "h3", "", "Listed notes");
    var list = document.createElement("ul");
    ["Lines: see the order table", "Carrier listed as Poluru Freight · LTL", "Sample ship-by label: Today 5:00 PM"].forEach(function (item) {
      var li = document.createElement("li");
      li.textContent = item;
      list.append(li);
    });
    dialogBody.append(list);
    addText(dialogBody, "p", "small", "WMS integration is not connected on this page. Nothing is shipped.");
  }

  function showSku(title) {
    showDialog(title);
    addText(dialogBody, "p", "small", "Sample SKU on this page.");
    addText(dialogBody, "p", "", "Sample reorder point: 50 units. Supplier listed as Subra Industrial. Sample count date: Oct 25, 2026.");
    var note = document.createElement("button");
    note.type = "button";
    note.className = "primary";
    note.setAttribute("data-action", "modal");
    note.setAttribute("data-title", "SKU note · " + title);
    note.setAttribute("data-kind", "Keep SKU note");
    note.textContent = "Keep a SKU note";
    dialogBody.append(note);
  }

  function showAlert(title) {
    showDialog(title);
    addText(dialogBody, "p", "small", "Sample alert on this page.");
    addText(dialogBody, "p", "", "The linked order or SKU is listed on this board. Nothing is sent to a supervisor.");
    var ack = document.createElement("button");
    ack.type = "button";
    ack.className = "primary";
    ack.textContent = "Mark read on this page";
    ack.addEventListener("click", function () {
      dialog?.close();
      toast("Alert marked read on this page. Nothing was sent.");
    });
    dialogBody.append(ack);
  }

  function showAlerts() {
    showDialog("Alert list");
    addText(dialogBody, "p", "small", "Three sample alerts on this page.");
    var list = document.createElement("ul");
    ["Low stock · PLR-4420", "Dock 4 · delayed inbound", "Pick exception · WH-2291"].forEach(function (item) {
      var li = document.createElement("li");
      li.textContent = item;
      list.append(li);
    });
    dialogBody.append(list);
  }

  function attachForm(form, onValid) {
    var note = addText(form, "p", "form-note", "");
    note.hidden = true;
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      form.classList.add("was-validated");
      if (!form.checkValidity()) {
        note.hidden = false;
        note.textContent = "Fill in the required fields. Nothing was sent.";
        return;
      }
      onValid(form, note);
    });
    dialogBody.append(form);
  }

  function showWaveNote(title) {
    showDialog(title);
    addText(dialogBody, "p", "small", "Keep a wave note in this browser. Nothing is created on a warehouse system.");
    var form = document.createElement("form");
    form.noValidate = true;
    form.append(
      field("Wave name", "name", "text", { required: true, maxLength: 40, placeholder: "W-106" }),
      field("Zones", "zones", "text", { required: true, placeholder: "A, B, C" }),
      field("Listed order count", "count", "number", { required: true, min: "1", max: "500", value: "24" })
    );
    var submit = document.createElement("button");
    submit.type = "submit";
    submit.className = "primary";
    submit.textContent = "Keep this note";
    form.append(submit);
    attachForm(form, function (current, note) {
      var waves = read("waves", []);
      waves.push({
        name: current.elements.name.value,
        zones: current.elements.zones.value,
        count: current.elements.count.value,
      });
      if (!write("waves", waves)) {
        note.hidden = false;
        note.textContent = "Browser storage is unavailable. Nothing was sent.";
        return;
      }
      note.hidden = false;
      note.textContent = "Wave note kept in this browser. Nothing was shipped.";
      toast("Wave note kept in this browser. Nothing was shipped.");
    });
  }

  function showSkuNote(title) {
    showDialog(title);
    addText(dialogBody, "p", "small", "Keep a SKU note in this browser. No purchase order is created and nothing is sent.");
    var form = document.createElement("form");
    form.noValidate = true;
    form.append(
      field("Your name", "name", "text", { required: true, maxLength: 100, autocomplete: "name", placeholder: "Subra" }),
      field("Email", "email", "email", { required: true, autocomplete: "email", placeholder: "subra@example.com" }),
      field("Your note", "note", "textarea", { maxLength: 2000, placeholder: "What should this sample note cover?" })
    );
    var submit = document.createElement("button");
    submit.type = "submit";
    submit.className = "primary";
    submit.textContent = "Keep this note";
    form.append(submit);
    attachForm(form, function (current, note) {
      var requests = read("requests", []);
      requests.push({
        title: title,
        name: current.elements.name.value,
        email: current.elements.email.value,
        note: current.elements.note.value,
      });
      if (!write("requests", requests)) {
        note.hidden = false;
        note.textContent = "Browser storage is unavailable. Nothing was sent.";
        return;
      }
      note.hidden = false;
      note.textContent = "SKU note kept in this browser. No purchase order was created.";
      toast("SKU note kept in this browser. Nothing was sent.");
    });
  }

  function exportCsv() {
    var rows = Array.prototype.map.call(document.querySelectorAll("table tr"), function (row) {
      return Array.prototype.map.call(row.querySelectorAll("th,td"), function (cell) {
        return '"' + cell.textContent.replace(/"/g, '""').replace(/\s+/g, " ").trim() + '"';
      }).join(",");
    });
    var data = rows.length ? rows.join("\n") : "SKU,Description,Location,On hand";
    var url = URL.createObjectURL(new Blob([data], { type: "text/csv;charset=utf-8" }));
    var link = document.createElement("a");
    link.href = url;
    link.download = "warehouse-operations-dashboard.csv";
    link.click();
    window.setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);
    toast("A CSV of the sample tables is kept on this device. Nothing was sent.");
  }

  function openModal(button) {
    var title = button.getAttribute("data-title") || "Poluru Depot";
    var kind = button.getAttribute("data-kind") || "";
    if (kind === "View order") {
      showOrder(title);
      return;
    }
    if (kind === "View SKU") {
      showSku(title);
      return;
    }
    if (kind === "View alert") {
      showAlert(title);
      return;
    }
    if (kind === "View alerts") {
      showAlerts();
      return;
    }
    if (kind === "Keep wave note") {
      showWaveNote(title);
      return;
    }
    if (kind === "Keep SKU note") {
      showSkuNote(title);
      return;
    }
    showSkuNote(title);
  }

  document.querySelector("[data-chart-period]")?.addEventListener("change", function (event) {
    var values = event.target.selectedIndex
      ? [35, 48, 42, 58, 51, 66, 62, 78]
      : [42, 58, 51, 64, 72, 68, 55, 48];
    document.querySelectorAll(".bar").forEach(function (bar, index) {
      bar.style.setProperty("--height", values[index] + "%");
    });
    document.querySelector(".chart")?.setAttribute("aria-label", event.target.value + " sample bars for eight hour labels");
  });

  document.addEventListener("click", function (event) {
    var button = event.target.closest("[data-action], .filter, .close");
    if (!button) return;
    if (button.classList.contains("close")) {
      dialog?.close();
      return;
    }
    if (button.classList.contains("filter")) {
      filter = button.getAttribute("data-filter") || "All";
      document.querySelectorAll(".filter").forEach(function (item) {
        var on = item === button;
        item.classList.toggle("active", on);
        item.setAttribute("aria-pressed", String(on));
      });
      search();
      return;
    }
    var action = button.getAttribute("data-action");
    if (action === "habit") toggleHabit(button);
    if (action === "move") moveCard(button);
    if (action === "modal") openModal(button);
    if (action === "export") exportCsv();
  });

  document.querySelectorAll(".search").forEach(function (input) {
    input.addEventListener("input", search);
  });

  dialog?.addEventListener("click", function (event) {
    if (event.target !== dialog) return;
    var box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) {
      dialog.close();
    }
  });

  restoreHabits();
  search();
})();
