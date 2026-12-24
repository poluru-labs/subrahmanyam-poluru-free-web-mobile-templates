/**
 * Poluru Forms — survey form builder
 */
(function () {
  "use strict";

  var storeKey = "poluru:survey-form-builder:";
  var dialog = document.querySelector("dialog");
  var dialogTitle = document.getElementById("dialog-title");
  var dialogBody = document.getElementById("dialog-body");
  var toastTimer;
  var filter = "All";
  var surveyFilters = ["Feedback", "NPS", "Research", "HR"];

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

  function searchValue() {
    var hero = document.getElementById("survey-search");
    var filterInput = document.querySelector(".filters .search");
    return ((hero && hero.value) || (filterInput && filterInput.value) || "").trim().toLowerCase();
  }

  function search() {
    var query = searchValue();
    document.querySelectorAll("[data-search]").forEach(function (item) {
      var category = item.getAttribute("data-category");
      var typeOk = !category || filter === "All" || (surveyFilters.indexOf(filter) >= 0 ? category === filter : true);
      var haystack = (item.getAttribute("data-search") || "").toLowerCase();
      item.hidden = !(typeOk && haystack.indexOf(query) >= 0);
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

  function restoreFavorites() {
    var saved = read("favorites", []);
    document.querySelectorAll(".favorite").forEach(function (button) {
      var on = saved.indexOf(button.getAttribute("aria-label")) >= 0;
      button.setAttribute("aria-pressed", String(on));
      button.textContent = on ? "♥" : "♡";
    });
  }

  function toggleFavorite(button) {
    var name = button.getAttribute("aria-label");
    var saved = read("favorites", []);
    var index = saved.indexOf(name);
    if (index >= 0) saved.splice(index, 1);
    else saved.push(name);
    write("favorites", saved);
    var on = saved.indexOf(name) >= 0;
    button.setAttribute("aria-pressed", String(on));
    button.textContent = on ? "♥" : "♡";
    toast(on ? "Pinned in this browser." : "Pin removed from this browser.");
  }

  function questionCount() {
    var extra = read("extra-questions", []).length;
    var base = document.querySelectorAll(".builder-canvas .question-block").length;
    var el = document.getElementById("question-count");
    if (el) el.textContent = (base + extra) + " questions on this canvas";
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
      if (extra.value) input.value = extra.value;
    } else if (type === "textarea") {
      input = document.createElement("textarea");
      input.rows = extra.rows || 3;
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

  function showSurvey(title) {
    showDialog(title);
    addText(dialogBody, "p", "eyebrow", "SAMPLE SURVEY");
    addText(dialogBody, "p", "small", "Three sample questions sit on this card. Nothing is published.");
    var list = document.createElement("ul");
    ["Overall satisfaction (scale)", "Open feedback (text)", "NPS follow-up"].forEach(function (item) {
      var li = document.createElement("li");
      li.textContent = item;
      list.append(li);
    });
    dialogBody.append(list);
    var preview = document.createElement("button");
    preview.type = "button";
    preview.className = "primary";
    preview.textContent = "View sample form";
    preview.addEventListener("click", function () {
      showPreview(title);
    });
    dialogBody.append(preview);
  }

  function showPreview(title) {
    showDialog(title);
    addText(dialogBody, "p", "small", "This is the sample respondent view on this page.");
    addText(dialogBody, "p", "", "A header, three questions, and a thank-you line would sit on this card. No answers are collected.");
    var share = document.createElement("button");
    share.type = "button";
    share.className = "primary";
    share.textContent = "Show sample link";
    share.addEventListener("click", function () {
      showShare(title);
    });
    dialogBody.append(share);
  }

  function showShare(title) {
    showDialog(title);
    addText(dialogBody, "p", "small", "Sample link on this page only.");
    var slug = title.toLowerCase().replace(/\s+/g, "-").slice(0, 24);
    addText(dialogBody, "p", "", "Link: https://forms.poluru.demo/" + slug);
    addText(dialogBody, "p", "small", "This link is sample copy. Nothing is hosted and nothing is sent.");
  }

  function showResponse(title) {
    showDialog(title);
    addText(dialogBody, "p", "eyebrow", "SAMPLE RESPONSE");
    addText(dialogBody, "p", "small", "One sample row from the table on this page.");
    var list = document.createElement("ul");
    ["Q1: 5 / 5", "Q2: “The sample board is easy to scan.”", "Q3: NPS 9"].forEach(function (item) {
      var li = document.createElement("li");
      li.textContent = item;
      list.append(li);
    });
    dialogBody.append(list);
  }

  function showSurveyForm(title) {
    showDialog(title);
    addText(dialogBody, "p", "small", "Keep a survey note in this browser. Nothing is published.");
    var form = document.createElement("form");
    form.noValidate = true;
    form.append(
      field("Survey title", "title", "text", {
        required: true,
        value: title === "Untitled survey" ? "" : title,
      }),
      field("Type", "type", "select", { options: ["Feedback", "NPS", "Research", "HR"] }),
      field("Description", "desc", "textarea", { placeholder: "What should this sample form ask?" })
    );
    var submit = document.createElement("button");
    submit.type = "submit";
    submit.className = "primary";
    submit.textContent = "Keep this note";
    form.append(submit);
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
      var surveys = read("surveys", []);
      surveys.push({
        title: form.elements.title.value,
        type: form.elements.type.value,
        desc: form.elements.desc.value,
      });
      write("surveys", surveys);
      note.hidden = false;
      note.textContent = "This survey note is kept in this browser. Nothing was published.";
      toast("Survey note kept in this browser. Nothing was published.");
    });
    dialogBody.append(form);
  }

  function addQuestion(title) {
    var extra = read("extra-questions", []);
    extra.push(title);
    if (!write("extra-questions", extra)) {
      toast("Browser storage is unavailable. The count was not saved.");
      return;
    }
    questionCount();
    toast("“" + title + "” is counted on this canvas. Nothing was published.");
  }

  function exportCsv() {
    var rows = Array.prototype.map.call(document.querySelectorAll("table tr"), function (row) {
      return Array.prototype.map.call(row.querySelectorAll("th,td"), function (cell) {
        return '"' + cell.textContent.replace(/"/g, '""') + '"';
      }).join(",");
    });
    var data = rows.length ? rows.join("\n") : "Survey,Respondent,Score,Listed";
    var url = URL.createObjectURL(new Blob([data], { type: "text/csv;charset=utf-8" }));
    var link = document.createElement("a");
    link.href = url;
    link.download = "survey-form-builder.csv";
    link.click();
    window.setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);
    toast("A CSV of the sample table is kept on this device. Nothing was sent.");
  }

  function openModal(button) {
    var title = button.getAttribute("data-title") || "Poluru Forms";
    var kind = button.getAttribute("data-kind") || "";
    if (kind === "View survey") {
      showSurvey(title);
      return;
    }
    if (kind === "Preview survey") {
      showPreview(title);
      return;
    }
    if (kind === "Share survey") {
      showShare(title);
      return;
    }
    if (kind === "View response") {
      showResponse(title);
      return;
    }
    if (kind === "Add question") {
      addQuestion(title);
      return;
    }
    if (kind === "Create survey" || kind === "Use template") {
      showSurveyForm(kind === "Use template" ? title : "Untitled survey");
      return;
    }
    showSurveyForm(title);
  }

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
    if (action === "favorite") toggleFavorite(button);
    if (action === "modal") openModal(button);
    if (action === "export") exportCsv();
    if (action === "menu") {
      var nav = document.getElementById("mobile-nav");
      var open = nav && nav.hidden;
      if (nav) nav.hidden = !open;
      button.setAttribute("aria-expanded", String(Boolean(open)));
    }
  });

  document.querySelectorAll("input.search").forEach(function (input) {
    input.addEventListener("input", search);
  });

  document.querySelector(".forms-search")?.addEventListener("submit", function (event) {
    event.preventDefault();
    var hero = document.getElementById("survey-search");
    var filterInput = document.querySelector(".filters .search");
    if (hero && filterInput) filterInput.value = hero.value;
    search();
    document.getElementById("surveys")?.scrollIntoView({ behavior: "smooth" });
  });

  document.querySelectorAll(".mobile-nav a").forEach(function (link) {
    link.addEventListener("click", function () {
      var nav = document.getElementById("mobile-nav");
      var toggle = document.querySelector(".mobile-menu-toggle");
      if (nav) nav.hidden = true;
      if (toggle) toggle.setAttribute("aria-expanded", "false");
    });
  });

  dialog?.addEventListener("click", function (event) {
    if (event.target !== dialog) return;
    var box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) {
      dialog.close();
    }
  });

  restoreFavorites();
  questionCount();
  search();
})();
