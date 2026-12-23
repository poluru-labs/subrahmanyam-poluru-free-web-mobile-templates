/**
 * Subra Studio — Freelancer invoicing
 * Local CSV of the three sample invoices on this page
 */
(function () {
  "use strict";

  var toastTimer;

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

  function csvCell(text) {
    return '"' + String(text).replace(/"/g, '""') + '"';
  }

  function exportTable() {
    var rows = Array.prototype.slice.call(document.querySelectorAll("table tr")).map(function (row) {
      return Array.prototype.slice.call(row.querySelectorAll("th,td")).map(function (cell) {
        return csvCell(cell.textContent.replace(/\s+/g, " ").trim());
      }).join(",");
    });
    var url = URL.createObjectURL(new Blob([rows.join("\n")], { type: "text/csv;charset=utf-8" }));
    var link = document.createElement("a");
    link.href = url;
    link.download = "subra-studio-sample-invoices.csv";
    link.click();
    window.setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);
    toast("Local invoice table copy kept in this browser. Nothing was sent to a client.");
  }

  document.addEventListener("click", function (event) {
    var button = event.target.closest("[data-action]");
    if (!button) return;
    if (button.getAttribute("data-action") === "export") exportTable();
  });
})();
