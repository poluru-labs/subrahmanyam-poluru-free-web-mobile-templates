"use strict";

const $ = (selector) => document.querySelector(selector);

const categories = [
  ["Health", "heart-pulse", "Sample category"],
  ["Auto", "car-front", "Sample category"],
  ["Home", "house-door", "Sample category"],
  ["Life", "umbrella", "Sample category"],
  ["Travel", "airplane", "Sample category"],
  ["Pet", "heart", "Sample category"]
];

const policies = [
  { type: "Health", name: "Health Essential", provider: "Evergreen Insurance", id: "HLT-2048-391", price: 89, renewal: "December 1, 2026", coverage: "$250,000", color: "green" },
  { type: "Auto", name: "Auto Protect Plus", provider: "Summit Mutual", id: "AUT-2048-156", price: 62, renewal: "November 8, 2026", coverage: "$100,000", color: "blue" },
  { type: "Home", name: "Home Sweet Home", provider: "Hearth Assurance", id: "HOM-2048-728", price: 35, renewal: "October 15, 2026", coverage: "$350,000", color: "peach" }
];

const bases = { Health: 69, Auto: 42, Home: 29, Life: 24, Travel: 18, Pet: 22 };
const carriers = ["Evergreen Insurance", "Summit Mutual", "Hearth Assurance"];
const deductibles = ["$1,000", "$500", "$250"];
const views = ["overview", "policies", "compare", "claims"];
const viewLabels = { overview: "Overview", policies: "My policies", compare: "Compare plans", claims: "My claims" };

function icon(name) {
  const node = document.createElement("i");
  node.className = "bi bi-" + name;
  return node;
}

function textNode(tag, className, value) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (value != null) node.textContent = value;
  return node;
}

function iconFor(type) {
  const match = categories.find((row) => row[0] === type);
  return match ? match[1] : "shield";
}

function detailLine(label, value) {
  const row = document.createElement("div");
  row.className = "detail-line";
  row.append(textNode("span", "", label), textNode("b", "", value));
  return row;
}

function fillCategories() {
  const list = $("#categories");
  list.replaceChildren();
  categories.forEach((row, index) => {
    const button = document.createElement("button");
    button.className = "category";
    button.dataset.category = row[0];
    if (index === 0) button.appendChild(textNode("span", "popular", "SAMPLE"));
    button.append(icon(row[1]), textNode("b", "", row[0]), textNode("small", "", row[2]));
    list.appendChild(button);
  });
}

function fillPolicyList() {
  const list = $("#policy-list");
  list.replaceChildren();
  policies.forEach((policy) => {
    const button = document.createElement("button");
    button.className = "policy-row";
    button.dataset.policy = policy.type;
    const mark = textNode("span", "stat-icon " + policy.color);
    mark.appendChild(icon(iconFor(policy.type)));
    const info = document.createElement("div");
    info.className = "policy-info";
    info.append(textNode("h3", "", policy.name), textNode("p", "", policy.provider + " · " + policy.id));
    const price = document.createElement("div");
    price.className = "policy-price";
    price.append(document.createTextNode("$" + policy.price), textNode("small", "", " /mo"), textNode("span", "", "● Active"));
    button.append(mark, info, price, icon("chevron-right"));
    list.appendChild(button);
  });
}

function fillAllPolicies() {
  const list = $("#all-policies");
  list.replaceChildren();
  policies.forEach((policy) => {
    const card = document.createElement("article");
    card.className = "quote-card";
    const mark = textNode("span", "stat-icon " + policy.color);
    mark.appendChild(icon(iconFor(policy.type)));
    const facts = document.createElement("ul");
    [policy.coverage + " coverage", "Sample row"].forEach((line) => {
      const item = document.createElement("li");
      item.append(icon("check2"), document.createTextNode(line));
      facts.appendChild(item);
    });
    const button = document.createElement("button");
    button.className = "button outline full";
    button.dataset.policy = policy.type;
    button.append(document.createTextNode("Policy details "), icon("arrow-up-right"));
    card.append(
      mark,
      textNode("span", "eyebrow", policy.provider),
      textNode("h2", "", policy.name),
      priceBlock(policy.price, " / month"),
      textNode("p", "muted", "Renews " + policy.renewal),
      facts,
      button
    );
    list.appendChild(card);
  });
}

function priceBlock(amount, suffix) {
  const block = document.createElement("div");
  block.className = "price";
  block.append(document.createTextNode("$" + amount), textNode("small", "", suffix));
  return block;
}

function renderQuotes() {
  const type = $("#quote-category").value;
  const scale = Number($("#coverage-level").value);
  const level = $("#coverage-level").value === "1" ? "Standard" : "Comprehensive";
  $("#results-title").textContent = type + ": three sample prices";
  const results = $("#quote-results");
  results.replaceChildren();
  ["Essential", "Plus", "Complete"].forEach((tier, index) => {
    const price = Math.round((bases[type] + index * 24) * scale);
    const card = document.createElement("article");
    card.className = "quote-card" + (index === 1 ? " featured" : "");
    const facts = document.createElement("ul");
    [level + " label", deductibles[index] + " deductible", "No claims desk", index === 2 ? "Sample extra line" : "Sample payment line"].forEach((line) => {
      const item = document.createElement("li");
      item.append(icon("check2"), document.createTextNode(line));
      facts.appendChild(item);
    });
    const button = document.createElement("button");
    button.className = "button " + (index === 1 ? "dark" : "outline") + " full";
    button.dataset.plan = type + " " + tier;
    button.dataset.price = String(price);
    button.append(document.createTextNode("View plan "), icon("arrow-right"));
    card.append(
      textNode("span", "soft-badge", "Sample price"),
      textNode("span", "eyebrow", carriers[index]),
      textNode("h2", "", type + " " + tier),
      priceBlock(price, " / month"),
      facts,
      button
    );
    results.appendChild(card);
  });
}

function showView(name) {
  if (!views.includes(name)) return;
  document.querySelectorAll(".view").forEach((view) => {
    view.hidden = view.id !== name + "-view";
  });
  document.querySelectorAll(".side-nav [data-view]").forEach((button) => {
    button.classList.toggle("active", button.dataset.view === name);
  });
  $("#breadcrumb-current").textContent = viewLabels[name];
  closeMenu();
  $(".sidebar").classList.remove("open");
  if (location.hash !== "#" + name) history.replaceState(null, "", "#" + name);
  window.scrollTo({ top: 0, behavior: "instant" });
}

function closeMenu() {
  $("#mega-menu").hidden = true;
  $("#insurance-menu").setAttribute("aria-expanded", "false");
}

const dialog = $("#dialog");

function setDialog(fill) {
  const box = $("#dialog-content");
  box.replaceChildren();
  fill(box);
  if (!dialog.open) dialog.showModal();
  closeMenu();
}

function download(name, content) {
  const url = URL.createObjectURL(new Blob([content], { type: "text/plain" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function openPolicy(type) {
  const policy = policies.find((row) => row.type === type);
  if (!policy) return;
  setDialog((box) => {
    const heading = textNode("h2", "dialog-title", policy.name);
    const button = document.createElement("button");
    button.className = "button dark full";
    button.type = "button";
    button.append(document.createTextNode("Download policy summary "), icon("download"));
    button.addEventListener("click", () => {
      download(
        policy.id + "-summary.txt",
        [
          "COVERLY — SAMPLE POLICY SUMMARY",
          "Policyholder: Aarav Poluru",
          "Plan: " + policy.name,
          "Provider: " + policy.provider,
          "Policy: " + policy.id,
          "Monthly premium: $" + policy.price,
          "Coverage: " + policy.coverage,
          "Renewal: " + policy.renewal,
          "",
          "Sample file. Not a contract of insurance."
        ].join("\n")
      );
    });
    box.append(
      textNode("span", "soft-badge", "Sample policy"),
      heading,
      textNode("p", "", policy.provider),
      detailLine("Policyholder", "Aarav Poluru"),
      detailLine("Policy number", policy.id),
      detailLine("Coverage limit", policy.coverage),
      detailLine("Monthly premium", "$" + policy.price + ".00"),
      detailLine("Renewal date", policy.renewal),
      button
    );
  });
}

function field(labelText, control) {
  const label = document.createElement("label");
  label.append(document.createTextNode(labelText), control);
  return label;
}

function openSupport() {
  setDialog((box) => {
    const email = document.createElement("input");
    email.type = "email";
    email.required = true;
    email.placeholder = "you@example.com";
    const note = document.createElement("textarea");
    note.rows = 3;
    note.required = true;
    note.placeholder = "A note for this page";
    const form = document.createElement("form");
    const submit = document.createElement("button");
    submit.className = "button dark";
    submit.type = "submit";
    submit.append(document.createTextNode("Keep this note "), icon("arrow-right"));
    form.append(field("Your email", email), field("Note", note), submit);
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      setDialog((done) => {
        done.append(
          icon("check2-circle success-icon"),
          textNode("h2", "", "Note kept here."),
          textNode("p", "", "Nothing was sent to a support desk.")
        );
      });
    });
    const person = document.createElement("div");
    person.className = "support-person";
    person.append(textNode("span", "avatar", "NP"), textNode("div", "", "Neha Poluru"));
    box.append(textNode("h2", "", "Leave a note."), textNode("p", "", "This form does not reach a specialist."), person, form);
  });
}

function openClaim() {
  setDialog((box) => {
    const policy = document.createElement("select");
    ["Auto Protect Plus", "Health Essential", "Home Sweet Home"].forEach((name) => {
      policy.appendChild(new Option(name, name));
    });
    const date = document.createElement("input");
    date.type = "date";
    date.required = true;
    date.max = new Date().toISOString().slice(0, 10);
    const description = document.createElement("textarea");
    description.rows = 3;
    description.required = true;
    description.minLength = 10;
    const amount = document.createElement("input");
    amount.type = "number";
    amount.min = "1";
    amount.step = "0.01";
    amount.required = true;
    const form = document.createElement("form");
    const submit = document.createElement("button");
    submit.className = "button dark";
    submit.type = "submit";
    submit.append(document.createTextNode("Keep this claim "), icon("arrow-right"));
    form.append(
      field("Policy", policy),
      field("Date of incident", date),
      field("What happened?", description),
      field("Estimated amount ($)", amount),
      submit
    );
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const card = document.createElement("article");
      card.className = "panel";
      const copy = textNode("p", "claim-note", description.value);
      const status = textNode(
        "p",
        "",
        "Sample claim kept here · Incident: " + date.value + " · $" + Number(amount.value).toFixed(2) + " · No insurer was notified."
      );
      card.append(textNode("h2", "", policy.value), copy, status);
      $("#submitted-claims").prepend(card);
      dialog.close();
      showView("claims");
      notify("Sample claim kept here. No insurer was notified.");
    });
    box.append(textNode("h2", "", "Keep a sample claim."), textNode("p", "", "Nothing is sent to an insurer."), form);
  });
}

function openSettings() {
  let saved = false;
  try {
    saved = localStorage.getItem("coverly-reminders") === "true";
  } catch (error) {
    saved = false;
  }
  setDialog((box) => {
    const check = document.createElement("input");
    check.type = "checkbox";
    check.className = "remind-check";
    check.checked = saved;
    const row = document.createElement("label");
    row.className = "remind-row";
    row.append(check, document.createTextNode(" Show renewal reminders"));
    const form = document.createElement("form");
    const submit = document.createElement("button");
    submit.className = "button dark";
    submit.type = "submit";
    submit.textContent = "Save preferences";
    form.append(row, textNode("p", "", "This preference stays in this browser."), submit);
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      try {
        localStorage.setItem("coverly-reminders", String(check.checked));
        $(".renewal-banner").hidden = !check.checked;
        dialog.close();
        notify("Preference saved in this browser.");
      } catch (error) {
        notify("This browser did not store the preference.");
      }
    });
    box.append(textNode("h2", "", "Preferences"), textNode("p", "", "Nothing is sent off this page."), form);
  });
}

function openStatic(name) {
  const pages = {
    profile() {
      return ["Your sample account", "Aarav Poluru is a name on this page. Three policies are listed. Nothing is billed."];
    },
    notifications() {
      return ["Two sample dates", "October 15 is the home renewal date. September 18 is the claim note. No message was sent."];
    },
    payments() {
      return ["Three sample amounts", "The $186 figure is the sum of the three premiums. No payment method is connected."];
    },
    resources() {
      return ["Three words", "Premium is the monthly figure. Deductible is a label on the quote card. Coverage limit is the number on the policy row."];
    },
    privacy() {
      return ["Nothing leaves this page", "Quote and claim notes stay in this browser and clear on reload. No application is submitted."];
    },
    terms() {
      return ["Sample terms", "Names, insurers, prices, and claims are examples. This page does not sell or bind insurance."]
    }
  };
  if (name === "documents") {
    setDialog((box) => {
      const list = document.createElement("div");
      list.className = "resource-list";
      policies.forEach((policy) => {
        const button = document.createElement("button");
        button.dataset.policy = policy.type;
        button.append(icon("file-earmark-text"), document.createTextNode(" " + policy.name + " "), icon("arrow-up-right"));
        list.appendChild(button);
      });
      box.append(textNode("h2", "", "Three sample files"), textNode("p", "", "Each button opens the policy note. The download is a text file."), list);
    });
    return;
  }
  const page = pages[name];
  if (!page) return;
  const copy = page();
  setDialog((box) => {
    box.append(textNode("h2", "", copy[0]), textNode("p", "", copy[1]));
  });
}

function openModal(name) {
  if (name === "support") return openSupport();
  if (name === "new-claim") return openClaim();
  if (name === "settings") return openSettings();
  openStatic(name);
}

function openPlan(plan, price) {
  setDialog((box) => {
    const button = document.createElement("button");
    button.className = "button dark full";
    button.type = "button";
    button.dataset.modal = "support";
    button.append(document.createTextNode("Leave a note "), icon("arrow-right"));
    box.append(
      textNode("span", "soft-badge", "Sample price"),
      textNode("h2", "dialog-title", plan),
      textNode("p", "", "Estimated figure: $" + price + " per month. Nothing was purchased."),
      button
    );
  });
}

let toastTimer;
function notify(message) {
  clearTimeout(toastTimer);
  const toast = $("#toast");
  toast.textContent = message;
  toast.hidden = false;
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 4500);
}

fillCategories();
fillPolicyList();
fillAllPolicies();

$("#insurance-menu").addEventListener("click", () => {
  const open = $("#mega-menu").hidden;
  $("#mega-menu").hidden = !open;
  $("#insurance-menu").setAttribute("aria-expanded", String(open));
});

$(".mobile-toggle").addEventListener("click", () => {
  $(".sidebar").classList.toggle("open");
  $(".mobile-toggle").setAttribute("aria-expanded", String($(".sidebar").classList.contains("open")));
});

document.addEventListener("click", (event) => {
  const view = event.target.closest("[data-view]");
  const category = event.target.closest("[data-category]");
  const modal = event.target.closest("[data-modal]");
  const policy = event.target.closest("[data-policy]");
  const plan = event.target.closest("[data-plan]");
  if (view) showView(view.dataset.view);
  if (category) {
    $("#quote-category").value = category.dataset.category;
    renderQuotes();
    showView("compare");
  }
  if (modal) openModal(modal.dataset.modal);
  if (policy) openPolicy(policy.dataset.policy);
  if (plan) openPlan(plan.dataset.plan, plan.dataset.price);
  if (!event.target.closest(".topbar")) closeMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
    $(".sidebar").classList.remove("open");
  }
});

window.addEventListener("hashchange", () => showView(location.hash.slice(1)));

$("#quote-form").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!$("#quote-form").checkValidity()) {
    $("#quote-form").reportValidity();
    return;
  }
  renderQuotes();
  notify("Three sample prices updated. No insurer was notified.");
});

$("#quote-category").addEventListener("change", renderQuotes);
$("#coverage-level").addEventListener("change", renderQuotes);

$("#close-dialog").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  const outside = event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
  if (outside) dialog.close();
});

try {
  if (localStorage.getItem("coverly-reminders") === "false") $(".renewal-banner").hidden = true;
} catch (error) {
  /* preference stays visible */
}

renderQuotes();
showView(views.includes(location.hash.slice(1)) ? location.hash.slice(1) : "overview");
