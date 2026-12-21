/**
 * Poluru Seller — Ecommerce seller dashboard
 * Product filters, sample chart bars, order notes, and a local table copy
 */
(function () {
  "use strict";

  var toastTimer;
  var dialog = document.querySelector("dialog");
  var dialogTitle = document.getElementById("dialog-title");
  var dialogBody = document.getElementById("dialog-body");
  var filter = "All";

  function toast(message) {
    document.querySelector(".toast")?.remove();
    var note = document.createElement("div");
    note.className = "toast";
    note.setAttribute("role", "status");
    note.textContent = message;
    document.body.append(note);
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      note.remove();
    }, 4500);
  }

  function addParagraph(parent, className, text) {
    var p = document.createElement("p");
    if (className) p.className = className;
    p.textContent = text;
    parent.append(p);
    return p;
  }

  function addHeading(parent, text) {
    var h3 = document.createElement("h3");
    h3.textContent = text;
    parent.append(h3);
  }

  function addList(parent, items) {
    var list = document.createElement("ul");
    items.forEach(function (item) {
      var li = document.createElement("li");
      li.textContent = item;
      list.append(li);
    });
    parent.append(list);
  }

  function openDialog(title) {
    if (!dialog || !dialogTitle || !dialogBody) return;
    dialogTitle.textContent = title;
    dialogBody.replaceChildren();
    dialog.showModal();
  }

  function showOrder(title) {
    openDialog(title);
    addParagraph(dialogBody, "small", "Sample order note for this layout. No live fulfillment is connected.");
    addHeading(dialogBody, "On this row");
    addList(dialogBody, [
      "A sample customer name",
      "A sample item count and amount",
      "A status label from the table"
    ]);
    addParagraph(dialogBody, "small", "Tracking and notifications stay off this page.");
  }

  function showOrders() {
    openDialog("Three sample orders");
    addParagraph(dialogBody, "small", "The dashboard lists the three sample orders on this page. There is no live store history.");
    var link = document.createElement("a");
    link.className = "text-button";
    link.href = "#orders";
    link.textContent = "Back to the sample orders";
    link.addEventListener("click", function () {
      dialog.close();
    });
    dialogBody.append(link);
  }

  function search() {
    var input = document.querySelector(".search");
    var q = (input && input.value ? input.value : "").trim().toLowerCase();
    var items = document.querySelectorAll("[data-search]");
    var visible = 0;
    items.forEach(function (item) {
      var category = item.getAttribute("data-category") || "";
      var hay = (item.getAttribute("data-search") || "").toLowerCase();
      var match = (filter === "All" || category === filter) && hay.includes(q);
      item.hidden = !match;
      if (match) visible += 1;
    });
    document.querySelectorAll(".empty").forEach(function (node) {
      node.hidden = visible > 0 || !items.length;
    });
  }

  document.querySelectorAll("[data-filter]").forEach(function (button) {
    button.addEventListener("click", function () {
      filter = button.getAttribute("data-filter") || "All";
      document.querySelectorAll("[data-filter]").forEach(function (tab) {
        var active = tab === button;
        tab.classList.toggle("active", active);
        tab.setAttribute("aria-pressed", String(active));
      });
      search();
    });
  });

  document.querySelector(".search")?.addEventListener("input", search);

  document.querySelector("[data-chart-period]")?.addEventListener("change", function (event) {
    var values = event.target.selectedIndex
      ? [27, 32, 38, 45, 42, 51, 48, 60, 64, 69, 72, 78]
      : [35, 48, 42, 58, 51, 66, 62, 78, 69, 83, 76, 90];
    document.querySelectorAll(".bar").forEach(function (bar, index) {
      bar.style.setProperty("--height", values[index] + "%");
    });
    document.querySelector(".chart")?.setAttribute(
      "aria-label",
      event.target.value + " sample bars: " + values.join(", ")
    );
  });

  document.querySelector(".close")?.addEventListener("click", function () {
    dialog?.close();
  });

  dialog?.addEventListener("click", function (event) {
    if (event.target === dialog) dialog.close();
  });

  document.addEventListener("click", function (event) {
    var button = event.target.closest("[data-action]");
    if (!button) return;
    var action = button.getAttribute("data-action");
    var title = button.getAttribute("data-title") || "Sample dialog";
    var kind = button.getAttribute("data-kind") || "";

    if (action === "export") {
      var rows = Array.prototype.slice.call(document.querySelectorAll("table tr")).map(function (row) {
        return Array.prototype.slice.call(row.querySelectorAll("th,td")).map(function (cell) {
          return '"' + cell.textContent.replace(/"/g, '""') + '"';
        }).join(",");
      });
      var data = rows.join("\n");
      var url = URL.createObjectURL(new Blob([data], { type: "text/csv;charset=utf-8" }));
      var link = document.createElement("a");
      link.href = url;
      link.download = "poluru-seller-sample-tables.csv";
      link.click();
      window.setTimeout(function () {
        URL.revokeObjectURL(url);
      }, 1000);
      toast("Local table copy kept in this browser. Nothing was sent to a live store.");
      return;
    }

    if (action === "modal") {
      if (kind === "View order") showOrder(title);
      else if (kind === "View orders") showOrders();
    }
  });
})();
