/**
 * Poluru Cast — podcast discovery page
 */
(function () {
  "use strict";

  var storeKey = "poluru:podcast-discovery-app:";
  var dialog = document.querySelector("dialog");
  var dialogTitle = document.getElementById("dialog-title");
  var dialogBody = document.getElementById("dialog-body");
  var toastTimer;
  var filter = "All";
  var genreFilters = ["Technology", "Business", "Culture", "Science", "News"];
  var audioCtx;
  var oscillators = [];
  var playing = false;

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

  function clearDialog() {
    if (dialogBody) dialogBody.replaceChildren();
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
    clearDialog();
    dialog?.showModal();
  }

  function setNowPlaying(label) {
    if (!label) return;
    var featured = document.getElementById("track-name");
    if (featured) featured.textContent = label;
    document.querySelectorAll(".cast-now-playing").forEach(function (el) {
      el.textContent = label;
    });
  }

  function searchValue() {
    var hero = document.getElementById("podcast-search");
    var filterInput = document.querySelector(".filters .search");
    return ((hero && hero.value) || (filterInput && filterInput.value) || "").trim().toLowerCase();
  }

  function search() {
    var query = searchValue();
    document.querySelectorAll("[data-search]").forEach(function (item) {
      var category = item.getAttribute("data-category");
      var genreOk = !category || filter === "All" || (genreFilters.indexOf(filter) >= 0 ? category === filter : true);
      var haystack = (item.getAttribute("data-search") || "").toLowerCase();
      item.hidden = !(genreOk && haystack.indexOf(query) >= 0);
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

  function stopPreview() {
    oscillators.forEach(function (osc) {
      try {
        osc.stop();
      } catch {
        /* already stopped */
      }
    });
    oscillators = [];
    playing = false;
    if (audioCtx) audioCtx.suspend();
    document.querySelectorAll('[data-action="play"]').forEach(function (btn) {
      if (btn.classList.contains("cast-player-btn")) btn.textContent = "▶ Play";
      else if (!btn.classList.contains("episode-play")) btn.textContent = "▶ Play preview";
    });
  }

  async function playPreview(trigger) {
    try {
      if (playing) {
        stopPreview();
        toast("Preview paused.");
        return;
      }
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      await audioCtx.resume();
      [130.81, 164.81, 196].forEach(function (freq) {
        var osc = audioCtx.createOscillator();
        var gain = audioCtx.createGain();
        osc.frequency.value = freq;
        osc.type = "sine";
        gain.gain.value = 0.022;
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        oscillators.push(osc);
      });
      playing = true;
      document.querySelectorAll('[data-action="play"]').forEach(function (btn) {
        if (btn.classList.contains("cast-player-btn")) btn.textContent = "Ⅱ Pause";
        else if (!btn.classList.contains("episode-play")) btn.textContent = "Ⅱ Pause";
      });
      var label = trigger && trigger.dataset ? trigger.dataset.title : "";
      var showName = trigger && trigger.dataset ? trigger.dataset.show : "";
      if (label && showName) setNowPlaying(showName + " · " + label);
      else if (label) setNowPlaying(label);
      toast("Local preview started. Nothing was billed.");
    } catch {
      toast("Audio is unavailable in this browser.");
    }
  }

  function showHostNote(title) {
    showDialog(title);
    addText(dialogBody, "p", "small", "The note stays in this browser. Nothing is sent, and no show is published.");
    var form = document.createElement("form");
    form.id = "request-form";
    form.noValidate = true;

    function field(labelText, control) {
      var label = document.createElement("label");
      label.append(document.createTextNode(labelText), control);
      form.append(label);
    }

    var name = document.createElement("input");
    name.name = "name";
    name.autocomplete = "name";
    name.required = true;
    name.maxLength = 100;
    field("Your name", name);

    var email = document.createElement("input");
    email.name = "email";
    email.type = "email";
    email.autocomplete = "email";
    email.required = true;
    field("Email address", email);

    var note = document.createElement("textarea");
    note.name = "note";
    note.maxLength = 2000;
    field("Your note", note);

    var submit = document.createElement("button");
    submit.className = "primary";
    submit.type = "submit";
    submit.textContent = "Keep this host note";
    form.append(submit);
    dialogBody.append(form);

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      form.classList.add("was-validated");
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var data = Object.fromEntries(new FormData(form));
      var requests = read("requests", []);
      requests.push({ title: title, name: data.name, email: data.email, note: data.note });
      if (write("requests", requests)) {
        dialog.close();
        toast("Host note kept in this browser. Nothing was sent.");
      } else {
        toast("Browser storage is unavailable.");
      }
    });
  }

  function showShow(title) {
    showDialog(title);
    addText(dialogBody, "p", "eyebrow", "SHOW");
    addText(dialogBody, "p", "small", "Sample listing on Poluru Cast");
    addText(dialogBody, "h3", "", "About this show");
    addText(dialogBody, "p", "", "This dialog lists the sample show name. There is no RSS feed or account on this page.");
    var follow = document.createElement("button");
    follow.className = "primary";
    follow.type = "button";
    follow.setAttribute("data-action", "modal");
    follow.setAttribute("data-title", title);
    follow.setAttribute("data-kind", "Subscribe");
    follow.textContent = "Follow show";
    dialogBody.append(follow);
  }

  function showLibrary(title) {
    showDialog(title);
    addText(dialogBody, "p", "small", "Your library in this browser.");
    addText(dialogBody, "h3", "", "Following");
    var subs = read("subscriptions", []);
    if (subs.length) {
      var subList = document.createElement("ul");
      subs.forEach(function (item) {
        addText(subList, "li", "", item);
      });
      dialogBody.append(subList);
    } else {
      addText(dialogBody, "p", "small", "No follows yet.");
    }
    addText(dialogBody, "h3", "", "Queue");
    var queue = read("queue", []);
    if (queue.length) {
      var queueList = document.createElement("ul");
      queue.forEach(function (item) {
        addText(queueList, "li", "", item.show + " · " + item.episode);
      });
      dialogBody.append(queueList);
    } else {
      addText(dialogBody, "p", "small", "Queue is empty.");
    }
    addText(dialogBody, "h3", "", "Saved from hearts");
    var favs = Array.prototype.filter
      .call(document.querySelectorAll(".favorite"), function (btn) {
        return btn.getAttribute("aria-pressed") === "true";
      })
      .map(function (btn) {
        return (btn.getAttribute("aria-label") || "").replace(/^Follow /, "");
      });
    if (favs.length) {
      var favList = document.createElement("ul");
      favs.forEach(function (item) {
        addText(favList, "li", "", item);
      });
      dialogBody.append(favList);
    } else {
      addText(dialogBody, "p", "small", "No saved shows yet.");
    }
  }

  function showPlaylist(title) {
    showDialog(title);
    addText(dialogBody, "p", "small", "Sample list on this page.");
    var list = document.createElement("ol");
    ["Roadmaps without drama", "Q3 burn rate check", "Neuroscience of focus"].forEach(function (item) {
      addText(list, "li", "", item);
    });
    dialogBody.append(list);
  }

  function showCreator(title) {
    showDialog(title);
    addText(dialogBody, "p", "eyebrow", "CREATOR");
    addText(dialogBody, "p", "small", "Sample host on Poluru Cast");
    addText(dialogBody, "p", "", title + " is listed with the sample shows on this page.");
  }

  document.querySelector(".close")?.addEventListener("click", function () {
    dialog?.close();
  });

  dialog?.addEventListener("click", function (event) {
    if (event.target !== dialog) return;
    var rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) {
      dialog.close();
    }
  });

  document.querySelectorAll("[data-filter]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      filter = btn.getAttribute("data-filter") || "All";
      document.querySelectorAll("[data-filter]").forEach(function (other) {
        other.classList.toggle("active", other === btn);
        other.setAttribute("aria-pressed", String(other === btn));
      });
      search();
    });
  });

  document.getElementById("podcast-search")?.addEventListener("input", function (event) {
    var filterInput = document.querySelector(".filters .search");
    if (filterInput) filterInput.value = event.target.value;
    search();
  });

  document.querySelector(".filters .search")?.addEventListener("input", function (event) {
    var hero = document.getElementById("podcast-search");
    if (hero) hero.value = event.target.value;
    search();
  });

  document.querySelector(".cast-search")?.addEventListener("submit", function (event) {
    event.preventDefault();
    search();
    var query = document.getElementById("podcast-search")?.value.trim();
    if (query) toast("Showing results for “" + query + "”.");
  });

  var saved = read("favorites", []);
  document.querySelectorAll(".favorite").forEach(function (btn) {
    if (saved.indexOf(btn.getAttribute("aria-label")) >= 0) {
      btn.setAttribute("aria-pressed", "true");
      btn.textContent = "♥";
    }
  });

  document.addEventListener("click", async function (event) {
    var btn = event.target.closest("[data-action]");
    if (!btn) return;
    var action = btn.getAttribute("data-action");
    var title = btn.getAttribute("data-title") || "";

    if (action === "favorite") {
      var active = btn.getAttribute("aria-pressed") !== "true";
      btn.setAttribute("aria-pressed", String(active));
      btn.textContent = active ? "♥" : "♡";
      var all = Array.prototype.filter
        .call(document.querySelectorAll(".favorite"), function (item) {
          return item.getAttribute("aria-pressed") === "true";
        })
        .map(function (item) {
          return item.getAttribute("aria-label");
        });
      if (!write("favorites", all)) toast("Saved for this visit; browser storage is unavailable.");
      return;
    }

    if (action === "play") {
      await playPreview(btn);
      return;
    }

    if (action === "menu") {
      var nav = document.getElementById("mobile-nav");
      if (!nav) return;
      var open = nav.hidden;
      nav.hidden = !open;
      btn.setAttribute("aria-expanded", String(open));
      return;
    }

    if (action !== "modal") return;
    var kind = btn.getAttribute("data-kind") || "";

    if (kind === "View show") {
      showShow(title);
      return;
    }

    if (kind === "Play episode") {
      var showName = btn.getAttribute("data-show") || "Poluru Cast";
      var queue = read("queue", []);
      queue.push({ episode: title, show: showName });
      if (write("queue", queue)) toast("“" + title + "” was added to the local queue.");
      else toast("Browser storage is unavailable.");
      setNowPlaying(showName + " · " + title);
      if (!playing) await playPreview({ dataset: { title: title, show: showName } });
      return;
    }

    if (kind === "Subscribe") {
      var subs = read("subscriptions", []);
      if (subs.indexOf(title) < 0) subs.push(title);
      if (write("subscriptions", subs)) toast("Follow for " + title + " kept in this browser.");
      else toast("Browser storage is unavailable.");
      return;
    }

    if (kind === "View library") {
      showLibrary(title);
      return;
    }

    if (kind === "View playlist") {
      showPlaylist(title);
      return;
    }

    if (kind === "View creator") {
      showCreator(title);
      return;
    }

    if (kind === "Contact team") {
      showHostNote(title);
    }
  });
})();
