/**
 * Poluru Plan — social media content calendar
 */
(function () {
  "use strict";

  var storeKey = "poluru:social-media-content-calendar:";
  var dialog = document.querySelector("dialog");
  var dialogTitle = document.getElementById("dialog-title");
  var dialogBody = document.getElementById("dialog-body");
  var toastTimer;
  var filter = "All";
  var channelFilters = ["LinkedIn", "Instagram", "X", "TikTok"];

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

  function search() {
    var query = (document.querySelector(".search")?.value || "").trim().toLowerCase();
    document.querySelectorAll("[data-search]").forEach(function (item) {
      var category = item.getAttribute("data-category");
      var channelOk = !category || filter === "All" || (channelFilters.indexOf(filter) >= 0 ? category === filter : true);
      var haystack = (item.getAttribute("data-search") || "").toLowerCase();
      item.hidden = !(channelOk && haystack.indexOf(query) >= 0);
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

  function field(labelText, name, type, extra) {
    var label = document.createElement("label");
    label.textContent = labelText;
    var input;
    if (type === "select") {
      input = document.createElement("select");
      (extra.options || []).forEach(function (option) {
        var node = document.createElement("option");
        node.value = option;
        node.textContent = option;
        input.append(node);
      });
    } else if (type === "textarea") {
      input = document.createElement("textarea");
      input.rows = extra.rows || 4;
      if (extra.placeholder) input.placeholder = extra.placeholder;
    } else {
      input = document.createElement("input");
      input.type = type;
      if (extra.value) input.value = extra.value;
      if (extra.placeholder) input.placeholder = extra.placeholder;
    }
    input.name = name;
    if (extra.required) input.required = true;
    label.append(input);
    return label;
  }

  function showPost(title) {
    showDialog(title);
    addText(dialogBody, "p", "", "This post is sample copy on Poluru Plan. Opening it does not publish anything.");
    var draft = document.createElement("button");
    draft.type = "button";
    draft.className = "primary";
    draft.textContent = "Keep a draft";
    draft.addEventListener("click", function () {
      showDraftForm(title);
    });
    dialogBody.append(draft);
  }

  function showChannel(title) {
    showDialog(title);
    addText(dialogBody, "p", "", "This channel label is layout copy. No social account is connected, and nothing is synced.");
  }

  function showCalendar() {
    showDialog("Week strip");
    addText(dialogBody, "p", "", "The seven-day strip lists nine sample slots. This page does not reschedule a live post.");
  }

  function showDraftForm(title) {
    showDialog(title === "New post" ? "Keep a draft" : title);
    var form = document.createElement("form");
    form.noValidate = true;
    form.append(
      field("Title", "title", "text", { required: true, value: title === "New post" ? "" : title, placeholder: "Post headline" }),
      field("Channel", "channel", "select", { options: ["LinkedIn", "Instagram", "X", "TikTok"] }),
      field("Date", "date", "date", { required: true }),
      field("Caption", "caption", "textarea", { placeholder: "Caption for this browser" })
    );
    var submit = document.createElement("button");
    submit.type = "submit";
    submit.className = "primary";
    submit.textContent = "Keep this draft";
    form.append(submit);
    var note = addText(form, "p", "form-note", "");
    note.hidden = true;
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      form.classList.add("was-validated");
      if (!form.checkValidity()) {
        note.hidden = false;
        note.textContent = "Fill in the required fields. Nothing was published.";
        return;
      }
      var data = new FormData(form);
      var drafts = read("drafts", []);
      drafts.unshift({
        title: String(data.get("title") || ""),
        channel: String(data.get("channel") || ""),
        date: String(data.get("date") || ""),
        caption: String(data.get("caption") || ""),
      });
      write("drafts", drafts);
      note.hidden = false;
      note.textContent = "This draft is kept in this browser. Nothing was published.";
      toast("Draft kept in this browser. Nothing was published.");
    });
    dialogBody.append(form);
  }

  function exportCsv() {
    var rows = Array.prototype.map.call(document.querySelectorAll("table tr"), function (row) {
      return Array.prototype.map.call(row.querySelectorAll("th,td"), function (cell) {
        return '"' + cell.textContent.replace(/"/g, '""') + '"';
      }).join(",");
    });
    var blob = new Blob([rows.join("\n")], { type: "text/csv;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var link = document.createElement("a");
    link.href = url;
    link.download = "poluru-plan-queue.csv";
    link.click();
    window.setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);
    toast("A CSV of the queue was kept in this browser. Nothing was sent.");
  }

  function moveCard(button) {
    var card = button.closest(".job-card");
    var column = card && card.closest(".kanban-column");
    var next = column && column.nextElementSibling;
    if (!card || !next) return;
    next.append(card);
    if (!next.nextElementSibling) {
      button.textContent = "On this board";
      button.disabled = true;
    }
    document.querySelectorAll(".kanban-column").forEach(function (col) {
      var badge = col.querySelector(".badge");
      if (badge) badge.textContent = String(col.querySelectorAll(".job-card").length);
    });
    toast("Card moved to " + (next.getAttribute("data-stage") || "the next column") + " on this page.");
  }

  document.querySelector(".close")?.addEventListener("click", function () {
    dialog?.close();
  });

  document.querySelectorAll("[data-filter]").forEach(function (button) {
    button.addEventListener("click", function () {
      filter = button.getAttribute("data-filter") || "All";
      document.querySelectorAll("[data-filter]").forEach(function (item) {
        var on = item === button;
        item.classList.toggle("active", on);
        item.setAttribute("aria-pressed", String(on));
      });
      search();
    });
  });

  document.querySelector(".search")?.addEventListener("input", search);

  document.addEventListener("click", function (event) {
    var button = event.target.closest("[data-action]");
    if (!button) return;
    var action = button.getAttribute("data-action");
    var title = button.getAttribute("data-title") || "Poluru Plan";
    var kind = button.getAttribute("data-kind") || "";
    if (action === "export") {
      exportCsv();
      return;
    }
    if (action === "move") {
      moveCard(button);
      return;
    }
    if (action !== "modal") return;
    if (kind === "View post") {
      showPost(title);
      return;
    }
    if (kind === "View channel") {
      showChannel(title);
      return;
    }
    if (kind === "View calendar") {
      showCalendar();
      return;
    }
    showDraftForm(title);
  });

  search();
})();
