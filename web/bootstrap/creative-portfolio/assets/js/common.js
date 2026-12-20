/* Poluru Studio — shared helpers for the sample pages. */

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const safe = (value) =>
  String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[char]));

const read = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};

const save = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    toast("Browser storage is unavailable. Changes last for this session.");
    return false;
  }
};

let toastTimer;

function toast(message) {
  const el = $("#toast");
  if (!el) return;
  el.textContent = message;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.textContent = "";
  }, 5000);
}

function downloadFile(name, contents, type = "text/plain") {
  const url = URL.createObjectURL(new Blob([contents], { type }));
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const slug = (value) =>
  String(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const link = (route, label, cls = "") =>
  `<a class="${cls}" href="#/${route}">${safe(label)}</a>`;

const button = (label, action, cls = "btn-outline-primary") =>
  `<button class="btn ${cls}" data-action="${safe(action)}">${safe(label)}</button>`;

const badge = (value) => `<span class="badge">${safe(value)}</span>`;

const field = (name, label, value = "", type = "text", attrs = "") =>
  `<div><label for="f-${name}">${safe(label)}</label><input class="form-control" id="f-${name}" name="${name}" type="${type}" value="${safe(value)}" ${attrs}></div>`;

const select = (name, label, values, value = "", attrs = "") =>
  `<div><label for="f-${name}">${safe(label)}</label><select class="form-select" id="f-${name}" name="${name}" ${attrs}>${values
    .map((item) => {
      const [optionValue, optionLabel] = Array.isArray(item) ? item : [item, item];
      const selected = String(optionValue) === String(value) ? "selected" : "";
      return `<option value="${safe(optionValue)}" ${selected}>${safe(optionLabel)}</option>`;
    })
    .join("")}</select></div>`;

const area = (name, label, value = "", attrs = "") =>
  `<div class="full"><label for="f-${name}">${safe(label)}</label><textarea class="form-control" id="f-${name}" name="${name}" ${attrs}>${safe(value)}</textarea></div>`;

const table = (heads, rows) =>
  rows.length
    ? `<div class="table-wrap"><table class="table"><thead><tr>${heads
        .map((head) => `<th scope="col">${safe(head)}</th>`)
        .join("")}</tr></thead><tbody>${rows
        .map((row) => `<tr>${row.map((cell) => `<td>${cell ?? "—"}</td>`).join("")}</tr>`)
        .join("")}</tbody></table></div>`
    : `<div class="empty">No matching records.</div>`;

const heading = (title, sub = "", action = "") =>
  `<div class="section-head"><div><h1>${safe(title)}</h1>${sub ? `<p class="muted">${safe(sub)}</p>` : ""}</div>${action}</div>`;

const photoDimensions = {
  venue: [1400, 934],
  coffee: [1400, 2100],
  portrait: [1400, 2099],
  conference: [1400, 933],
  studio: [1400, 935],
  journal: [1400, 2099],
  objects: [1400, 2099],
  "person-4": [1000, 1499],
  "person-5": [1000, 1500],
  "person-1": [1000, 1500],
  "person-0": [1000, 1500],
  "person-2": [1000, 1500],
  "person-3": [1000, 1400]
};

const photo = (id, alt, cls = "") => {
  const [width, height] = photoDimensions[id] || [1400, 1000];
  const src = `assets/images/${id}${cls === "high" ? "" : "-small"}.jpg`;
  const srcset = ["high", "preview"].includes(cls)
    ? ""
    : `srcset="assets/images/${id}-small.jpg 600w, assets/images/${id}.jpg ${width}w" sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 650px"`;
  const loading = cls === "high" ? "eager" : "lazy";
  return `<img class="${cls}" src="${src}" ${srcset} alt="${safe(alt)}" width="${width}" height="${height}" loading="${loading}">`;
};

function modal(title, html) {
  if ($("#dialog").open) closeModal();
  $("#dialog-title").textContent = title;
  $("#dialog-body").innerHTML = html;
  $("#dialog").showModal();
}

function closeModal() {
  $("#dialog").close();
}

function previewForm(inner, email = "hello@example.com") {
  return `<div class="notice">Form preview. No sending service is connected. Your information is not saved or sent. Email <a href="mailto:${email}">${email}</a> to use your own email application.</div><form data-preview>${inner}<p class="mt-3"><button class="btn btn-primary" type="submit">Review inquiry</button></p><p role="status" class="preview-result"></p></form>`;
}

function inquiry(serviceOptions, extra = "", email = "hello@example.com") {
  const selected = new URLSearchParams(location.hash.split("?")[1]).get("service") || "";
  return previewForm(
    `<div class="form-grid">${field("name", "Name *", "", "text", 'required maxlength="100"')}${field("email", "Email *", "", "email", "required")}${select("service", "Service", serviceOptions, selected)}${field("company", "Company (optional)")}${extra}${area("message", "Tell us about your project *", "", 'required minlength="15" maxlength="5000"')}</div>`,
    email
  );
}

const faq = (items) =>
  items
    .map(([question, answer]) => `<details><summary>${safe(question)}</summary><p>${safe(answer)}</p></details>`)
    .join("");

const names = ["Poluru", "Subbu", "Subra", "Anu", "Ravi", "Meera"];

const route = () => location.hash.replace(/^#\/?/, "").split("?")[0] || DEFAULT_ROUTE;

function render() {
  const current = route();
  const title = current
    .split("/")
    .map((part) => part.replaceAll("-", " "))
    .join(" · ");
  document.title = title.charAt(0).toUpperCase() + title.slice(1) + " | " + BRAND;
  $('meta[name="description"]').content = BRAND + " — " + title;
  $$(".nav-links a").forEach((anchor) => {
    const active = anchor.hash.split("/")[1] === current.split("/")[0];
    anchor.classList.toggle("active", active);
    if (active) anchor.setAttribute("aria-current", "page");
    else anchor.removeAttribute("aria-current");
  });
  renderPage(current);
  const headingEl = $("#app h1");
  if (headingEl) document.title = headingEl.textContent + " | " + BRAND;
  const description =
    $("#app .lead")?.textContent ||
    $("#app .section-head .muted")?.textContent ||
    BRAND + " — " + title;
  $('meta[name="description"]').content = description;
  $('meta[property="og:title"]').content = document.title;
  $('meta[property="og:description"]').content = description;
}

window.addEventListener("hashchange", () => {
  if ($("#dialog").open) closeModal();
  render();
  window.scrollTo(0, 0);
  $("#navigation").classList.remove("open");
  $('[data-action="menu"]').setAttribute("aria-expanded", "false");
  $("#main").focus({ preventScroll: true });
});

document.addEventListener("click", async (event) => {
  if (event.target.closest("[data-close]")) closeModal();
  const control = event.target.closest("[data-action]");
  if (!control) return;
  const action = control.dataset.action;
  if (action === "menu") {
    const open = $("#navigation").classList.toggle("open");
    control.setAttribute("aria-expanded", String(open));
    return;
  }
  if (action === "copy-email") {
    try {
      await navigator.clipboard.writeText(control.dataset.email || "hello@example.com");
      toast("Email address copied.");
    } catch {
      toast("Copy unavailable. Select the displayed email address.");
    }
    return;
  }
  handleAction(action, control);
});

document.addEventListener("submit", (event) => {
  if (!event.target.matches("[data-preview]")) return;
  event.preventDefault();
  const file = event.target.querySelector("[type=file]")?.files[0];
  if (file && (file.size > 5 * 1024 * 1024 || !["application/pdf", "image/jpeg", "image/png"].includes(file.type))) {
    $(".preview-result", event.target).textContent = "Choose a PDF, JPG, or PNG up to 5 MB.";
    return;
  }
  $(".preview-result", event.target).textContent =
    "Preview reviewed. Nothing was sent or booked. Use the email link above to continue.";
});

function notFound() {
  return `<div class="article"><span class="eyebrow">404</span><h1>This page was not found.</h1><p>That address is not one of the sample routes on this site.</p>${link(DEFAULT_ROUTE, "Return home", "btn btn-primary")}</div>`;
}
