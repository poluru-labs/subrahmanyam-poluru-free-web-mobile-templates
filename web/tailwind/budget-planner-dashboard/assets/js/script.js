(function () {
  "use strict";

  var dateEl = document.getElementById("budget-date");
  if (dateEl) {
    dateEl.textContent = new Intl.DateTimeFormat("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric"
    }).format(new Date());
  }

  var toastTimer;

  function showToast(message) {
    var existing = document.querySelector(".toast");
    if (existing) {
      existing.remove();
    }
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

  function csvCell(value) {
    return '"' + String(value).replace(/"/g, '""') + '"';
  }

  function saveCsv() {
    var rows = Array.prototype.map.call(document.querySelectorAll("table tr"), function (row) {
      return Array.prototype.map.call(row.querySelectorAll("th,td"), function (cell) {
        return csvCell(cell.textContent.replace(/\s+/g, " ").trim());
      }).join(",");
    });
    var stats = Array.prototype.map.call(document.querySelectorAll(".stat"), function (card) {
      var label = card.querySelector(".small");
      var metric = card.querySelector(".metric");
      return csvCell(label ? label.textContent : "") + "," + csvCell(metric ? metric.textContent : "");
    });
    var csv = "Metric,Value\n" + stats.join("\n") + "\n\n" + rows.join("\n");
    var url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    var link = document.createElement("a");
    link.href = url;
    link.download = "subbu-balance.csv";
    link.click();
    window.setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);
    showToast("CSV saved from this browser. Nothing was sent.");
  }

  document.addEventListener("click", function (event) {
    var button = event.target.closest('[data-action="export"]');
    if (button) {
      saveCsv();
    }
  });
})();
