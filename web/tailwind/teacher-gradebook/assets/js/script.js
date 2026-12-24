/**
 * Ledger — Teacher gradebook
 * Hash views, section switcher, scores, attendance, report cards
 */
(function () {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const titles = {
    dashboard: "Dashboard",
    classes: "Classes",
    scores: "Scores",
    attendance: "Attendance",
    reports: "Report cards",
  };

  const toastEl = document.getElementById("gbToast");
  const storeKey = "poluru:teacher-gradebook:";
  let toastTimer;

  function read(name, fallback) {
    try {
      const value = JSON.parse(localStorage.getItem(storeKey + name));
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

  function showToast(title, body) {
    const titleEl = document.getElementById("gbToastTitle");
    const bodyEl = document.getElementById("gbToastBody");
    if (titleEl) titleEl.textContent = title;
    if (bodyEl) bodyEl.textContent = body;
    toastEl?.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toastEl?.classList.remove("is-visible"), 3200);
  }

  const sidebar = document.getElementById("gbSidebar");
  const overlay = document.getElementById("gbOverlay");

  function setSidebar(open) {
    sidebar?.classList.toggle("is-open", open);
    overlay?.classList.toggle("is-visible", open);
    document.body.style.overflow = open && window.innerWidth < 1024 ? "hidden" : "";
  }

  document.getElementById("gbMenuBtn")?.addEventListener("click", () => setSidebar(true));
  document.getElementById("gbSidebarClose")?.addEventListener("click", () => setSidebar(false));
  overlay?.addEventListener("click", () => setSidebar(false));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setSidebar(false);
  });

  const views = Array.from(document.querySelectorAll(".gb-view"));
  const navLinks = Array.from(document.querySelectorAll(".gb-nav-link[data-view]"));
  const crumb = document.getElementById("gbCrumb");

  function showView(name) {
    const id = titles[name] ? name : "dashboard";
    views.forEach((view) => {
      const active = view.id === `view-${id}`;
      view.classList.toggle("is-active", active);
      view.hidden = !active;
    });
    navLinks.forEach((link) => {
      const on = link.getAttribute("data-view") === id;
      link.classList.toggle("is-active", on);
      if (on) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    if (crumb) crumb.textContent = titles[id];
    if (window.location.hash !== `#${id}`) {
      history.replaceState(null, "", `#${id}`);
    }
    if (window.innerWidth < 1024) setSidebar(false);
    document.getElementById("main-content")?.focus({ preventScroll: true });
  }

  document.querySelectorAll("[data-view]").forEach((el) => {
    el.addEventListener("click", (event) => {
      const name = el.getAttribute("data-view");
      if (!name || !titles[name]) return;
      event.preventDefault();
      showView(name);
    });
  });

  document.querySelectorAll("[data-view-jump]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const name = btn.getAttribute("data-view-jump");
      const section = btn.getAttribute("data-section");
      showView(name);
      if (section) setSection(section);
    });
  });

  window.addEventListener("hashchange", () => {
    showView(window.location.hash.replace("#", ""));
  });
  showView(window.location.hash.replace("#", "") || "dashboard");

  const clock = document.getElementById("gbClock");
  if (clock) {
    const fmt = new Intl.DateTimeFormat("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
    });
    clock.textContent = fmt.format(new Date());
  }

  let currentSection = "lit11a";
  const sectionLabel = document.getElementById("gbSectionLabel");
  const sectionNames = {
    lit11a: "Literature 11A",
    lit11b: "Literature 11B",
    homeroom: "Homeroom 11",
  };

  function setSection(id) {
    currentSection = sectionNames[id] ? id : "lit11a";
    document.querySelectorAll("[data-section-chip]").forEach((chip) => {
      chip.classList.toggle("is-active", chip.getAttribute("data-section-chip") === currentSection);
    });
    if (sectionLabel) sectionLabel.textContent = sectionNames[currentSection];
    document.querySelectorAll("[data-section-row]").forEach((block) => {
      block.classList.toggle("is-hidden", block.getAttribute("data-section-row") !== currentSection);
    });
    applyScoreFilter();
    applyAttendFilter();
  }

  document.querySelectorAll("[data-section-chip]").forEach((chip) => {
    chip.addEventListener("click", () => setSection(chip.getAttribute("data-section-chip")));
  });

  const scoreQuery = () => (document.getElementById("gbTopSearch")?.value || "").trim().toLowerCase();

  function applyScoreFilter() {
    const q = scoreQuery();
    let visible = 0;
    document.querySelectorAll("#gbScoreBody tr").forEach((row) => {
      const sectionOk = row.getAttribute("data-section") === currentSection;
      const queryOk = !q || row.textContent.toLowerCase().includes(q);
      const show = sectionOk && queryOk;
      row.classList.toggle("is-hidden", !show);
      if (show) visible += 1;
    });
    const count = document.getElementById("gbScoreCount");
    if (count) count.textContent = `${visible} student${visible === 1 ? "" : "s"}`;
  }

  function applyAttendFilter() {
    const q = scoreQuery();
    document.querySelectorAll("#gbAttendBody tr").forEach((row) => {
      const sectionOk = row.getAttribute("data-section") === currentSection;
      const queryOk = !q || row.textContent.toLowerCase().includes(q);
      row.classList.toggle("is-hidden", !(sectionOk && queryOk));
    });
  }

  const savedScores = read("scores", {});
  document.querySelectorAll(".gb-score").forEach((input) => {
    const key = `${input.getAttribute("data-student")}:${input.getAttribute("data-work")}`;
    if (Object.prototype.hasOwnProperty.call(savedScores, key)) {
      input.value = savedScores[key];
    }
    input.addEventListener("change", () => {
      const name = input.getAttribute("data-student") || "Student";
      const work = input.getAttribute("data-work") || "assignment";
      savedScores[key] = input.value;
      write("scores", savedScores);
      showToast("Score note kept", `${name} · ${work} is ${input.value} in this browser. Nothing was sent.`);
    });
  });

  const savedAttend = read("attendance", {});

  function markAttend(row, status) {
    const cell = row?.querySelector(".gb-status");
    if (cell) {
      cell.className = `gb-status is-${status}`;
      cell.textContent = status.charAt(0).toUpperCase() + status.slice(1);
    }
  }

  document.querySelectorAll("#gbAttendBody tr").forEach((row) => {
    const name = row.querySelector("[data-student]")?.getAttribute("data-student");
    const section = row.getAttribute("data-section");
    const key = `${section}:${name}`;
    if (savedAttend[key]) markAttend(row, savedAttend[key]);
  });

  document.querySelectorAll("[data-attend]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const row = btn.closest("tr");
      const status = btn.getAttribute("data-attend");
      const name = btn.getAttribute("data-student") || "Student";
      const section = row?.getAttribute("data-section") || currentSection;
      markAttend(row, status);
      savedAttend[`${section}:${name}`] = status;
      write("attendance", savedAttend);
      showToast("Attendance note kept", `${name} marked ${status} in this browser. Nothing was posted.`);
    });
  });

  document.getElementById("gbSaveAttend")?.addEventListener("click", () => {
    write("attendance", savedAttend);
    showToast("Roster note kept", `${sectionNames[currentSection]} marks stay in this browser. Nothing was posted.`);
  });

  const savedComments = read("comments", {});
  document.querySelectorAll("[data-publish]").forEach((btn) => {
    const name = btn.getAttribute("data-publish");
    const card = btn.closest(".gb-report");
    const area = card?.querySelector("textarea");
    if (name && savedComments[name] && area) area.value = savedComments[name];
    btn.addEventListener("click", () => {
      if (name && area) {
        savedComments[name] = area.value;
        write("comments", savedComments);
      }
      showToast("Comment kept", `${name}’s draft stays in this browser. Nothing was published.`);
    });
  });

  document.getElementById("gbTopSearchForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const q = document.getElementById("gbTopSearch")?.value || "";
    showView("scores");
    applyScoreFilter();
    showToast("Search", q.trim() ? `Filtered for “${q.trim()}”.` : "Showing the current section.");
  });

  document.getElementById("gbBellBtn")?.addEventListener("click", () => {
    showView("scores");
    showToast("To grade", "Three sample items still need a mark in Literature 11A.");
  });

  document.getElementById("gbExportBtn")?.addEventListener("click", () => {
    const rows = Array.from(document.querySelectorAll("#gbScoreBody tr")).filter((row) => !row.classList.contains("is-hidden"));
    const lines = [["Student", "Essay 1", "Quiz 3", "Talk", "Midterm", "Current"].join(",")];
    rows.forEach((row) => {
      const cells = Array.from(row.querySelectorAll("td")).map((cell) => {
        const input = cell.querySelector("input");
        const text = input ? input.value : cell.textContent.trim().replace(/\s+/g, " ");
        return `"${text.replace(/"/g, '""')}"`;
      });
      lines.push(cells.join(","));
    });
    const url = URL.createObjectURL(new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "teacher-gradebook.csv";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("CSV kept", "A CSV of the visible score rows is on this device. Nothing was sent.");
  });

  setSection("lit11a");

  if (reduceMotion) {
    document.documentElement.style.scrollBehavior = "auto";
  }
})();
