/* Poluru Studio — sample projects, journal, and page markup. */

const BRAND = "Poluru Studio";
const DEFAULT_ROUTE = "home";
const disciplines = ["Branding", "Web Design", "Photography", "Editorial", "Art Direction"];
const services = ["Brand Identity", "Website Design", "Photography", "Editorial Design", "Art Direction"];
const serviceCopy = [
  "Positioning, visual identity, packaging, and guidelines.",
  "Research, interface design, responsive prototypes, and handover.",
  "Art direction, location planning, edited photographs, and usage guide.",
  "Publication concepts, grids, typography, and print-ready files.",
  "Campaign concepts, visual narratives, and production direction."
];

const projectSeed = [
  ["Subbu Coffee", "Branding", "coffee", "An identity for everyday rituals."],
  ["Subra Living", "Photography", "studio", "Quiet spaces, seen in a new light."],
  ["Poluru Objects", "Web Design", "objects", "A considered digital home for useful objects."],
  ["Anu Journal", "Editorial", "journal", "Independent stories with room to breathe."],
  ["Ravi Atelier", "Art Direction", "portrait", "A new perspective on contemporary craft."],
  ["Northline Studio", "Web Design", "studio", "A digital experience built around the work."],
  ["Meadow Editions", "Editorial", "journal", "A collection of voices, thoughtfully arranged."],
  ["Cedar Supply", "Branding", "objects", "An honest identity for things made to last."],
  ["Harbor Spaces", "Photography", "studio", "Architectural details and the life between them."],
  ["Common Ground", "Art Direction", "conference", "An open invitation to come together."],
  ["Still Morning", "Photography", "coffee", "Finding a story in the everyday."],
  ["Summit Works", "Branding", "objects", "A flexible identity for an evolving practice."]
];

const projects = projectSeed.map((item, index) => ({
  id: slug(item[0]),
  name: item[0],
  discipline: item[1],
  image: item[2],
  summary: item[3],
  year: 2026 - (index % 3),
  client: item[0],
  role: index % 2 ? "Photography & direction" : "Strategy & design",
  collaborators: [names[index % 4], names[(index + 1) % 4]]
}));

const journalTitles = [
  "Start with a better question",
  "Photographing the space between",
  "A useful identity is a living system",
  "Why we make room for white space",
  "From first sketch to final handover",
  "A slower approach to creative work"
];

const articleBodies = [
  [
    ["Begin with the decision", "A brief becomes useful when it describes a decision somebody needs to make. Before choosing a color or a typeface, we ask who the work is for, what they already understand, and where they get stuck. A coffee label, for example, should help someone choose a roast before it asks them to admire the design."],
    ["Listen before making", "We collect language from conversations and look for differences between how a team describes its work and how customers describe it. Those differences often reveal the real design problem. We turn our notes into a short list of priorities that everyone can discuss."],
    ["Make the question visible", "Our first presentation includes the question we are trying to answer. Returning to it keeps feedback useful: does this direction make the product easier to understand? A clear question gives the team a shared way to judge the result."]
  ],
  [
    ["Look beyond the room", "Architectural photography is about more than recording walls. The way light meets a doorway, a chair pulled away from a table, and the view through an adjoining room can explain how a space feels. We walk through without a camera first and notice where we naturally pause."],
    ["Let light set the pace", "A location changes throughout the day. We plan a simple sequence around the available light, leaving time to revisit important views. Keeping the camera height consistent helps the final set read as one story while allowing the details to remain individual."],
    ["Edit as a sequence", "A wide view establishes the room; a closer image explains the material; a quiet detail offers a pause. We choose photographs together, rather than selecting only the strongest individual frame. That rhythm is what lets a viewer move through a place."]
  ],
  [
    ["Design for daily use", "A brand identity has to survive ordinary work: a small label, an invoice, an email signature, a presentation. We begin with these applications because they reveal where a concept needs clearer rules. An identity that only works on a large poster is not yet a complete system."],
    ["Separate rules from choices", "Typography and color need a small set of reliable defaults. Photography and composition can leave more room for judgment. We explain which choices should stay consistent and which can respond to the situation, so the team can make new material confidently."],
    ["Test the handover", "Before delivery, someone outside the design team uses the templates. Their questions show us what the guide has missed. We revise the instructions and include actual examples, making the handover part of the design process rather than a final administrative task."]
  ],
  [
    ["Space creates a hierarchy", "White space helps a reader understand what belongs together. A larger gap can signal a new idea, while a smaller one connects a caption to an image. In editorial work, these relationships are often more useful than adding another line or box."],
    ["Work at reading size", "We test layouts at the size people will actually see them. A page that feels balanced on a large monitor may be crowded in print or too small on a phone. Checking early helps us adjust line length, caption size, and margins before the layout becomes difficult to change."],
    ["Give each spread a purpose", "Not every page needs the same amount of space. Some introduce a topic; others carry a detailed argument. A consistent underlying grid lets those pages differ without making the publication feel disconnected. The result should support reading, not simply look minimal."]
  ],
  [
    ["Make a shared starting point", "We translate the brief into a small set of sketches that explore genuinely different structures. Each sketch has a reason behind it, so discussion can move beyond personal preference. We agree on a direction before investing in a polished execution."],
    ["Review in useful stages", "Our reviews separate structure, visual language, and finishing details. This prevents a conversation about a headline color from obscuring a more important question about navigation. We keep a short decision log so the whole team understands what has changed."],
    ["Deliver for the next person", "A project is complete when the client can use it. We organize files by purpose, include clear export settings, and walk through the templates together. We also document decisions that future collaborators are likely to revisit, reducing the need to reverse-engineer the work."]
  ],
  [
    ["Protect time for observation", "A busy studio can become very good at answering familiar questions quickly. We make time to look at printed matter, walk through unfamiliar places, and discuss work outside our own discipline. Observation gives a project more possibilities than immediately opening a design file."],
    ["Make small experiments", "A quick paper mockup or a short photographic study can answer a question more directly than a long discussion. We keep experiments small enough to discard. Their value is in what they teach us, including when a promising idea does not work."],
    ["Leave room to return", "We build a little distance into the schedule before final review. Looking again after a break makes awkward language and inconsistent spacing easier to see. Slowing down at these moments helps the work become clearer without adding unnecessary complexity."]
  ]
];

const articles = journalTitles.map((title, index) => ({
  id: slug(title),
  title,
  category: ["Design Thinking", "Photography", "Project Stories", "Studio Practices"][index % 4],
  author: names[index % 4],
  image: ["journal", "studio", "objects", "coffee"][index % 4],
  body: articleBodies[index]
}));

let workState = read("studio-work-v2", { q: "", discipline: "All", layout: "grid" });
let journalState = { q: "", category: "All" };
let photoCategory = "All";
let lightboxIndex = 0;

function projectCards(list) {
  return list
    .map(
      (project) =>
        `<article class="card image-card"><a href="#/project/${project.id}">${photo(project.image, project.summary)}</a><div class="content"><div class="d-flex justify-content-between"><h3>${link("project/" + project.id, project.name)}</h3><small>${project.year}</small></div><p class="muted">${project.discipline} · ${project.summary}</p></div></article>`
    )
    .join("");
}

function serviceCards() {
  return services
    .map(
      (service, index) =>
        `<article class="card"><span class="eyebrow">0${index + 1}</span><h3>${service}</h3><p>${serviceCopy[index]}</p>${link("contact?service=" + encodeURIComponent(service), "Discuss this service", "btn btn-outline-primary")}</article>`
    )
    .join("");
}

function articleCards(list) {
  return list
    .map(
      (article) =>
        `<article class="card image-card">${photo(article.image, article.title)}<div class="content">${badge(article.category)}<h3>${link("journal/" + article.id, article.title)}</h3><p class="small muted">${article.author}</p><p>${article.body[0][1].split(". ")[0]}.</p></div></article>`
    )
    .join("");
}

function renderPage(current) {
  let html = "";

  if (current === "home") {
    html = `<section class="hero"><div><span class="eyebrow">Fictional studio · twelve sample projects</span><h1>Twelve sample projects on this site</h1><div class="d-flex flex-wrap justify-content-between gap-4"><p class="lead">Poluru Studio is a fictional practice. This page lists sample identity, web, photography, editorial, and art-direction work. The inquiry form stays in the browser.</p><div class="actions">${link("work", "See the twelve projects", "btn btn-primary")}${link("contact", "Open inquiry form", "btn btn-outline-primary")}</div></div></div></section><section><div class="section-head"><h2>Four projects from the sample list</h2>${link("work", "All twelve projects")}</div><div class="grid two">${projectCards(projects.slice(0, 4))}</div></section><section class="section"><div class="section-head"><h2>Four people on the sample team</h2>${link("about", "Meet the studio")}</div><p class="lead">The about page lists four fictional roles. Names on this site are sample credits, not a live studio roster.</p></section><section class="section"><h2>Five sample services</h2><div class="grid">${serviceCards()}</div></section><section class="section"><h2>Two sample notes</h2><div class="grid two"><blockquote class="card"><p>“The process gave our team a clear direction and an identity we enjoy using every day.”</p><cite>Subbu · Subbu Coffee · Fictional client testimonial</cite></blockquote><blockquote class="card"><p>“The photographs capture the quiet details that make each room feel like home.”</p><cite>Subra · Subra Living · Fictional client testimonial</cite></blockquote></div></section>`;
  } else if (current === "work") {
    html =
      heading("Twelve sample projects", "Filter by discipline or search a title.") +
      `<div class="toolbar"><input id="work-search" class="form-control" aria-label="Search projects" placeholder="Search title or client" value="${safe(workState.q)}">${select("discipline", "Discipline", ["All", ...disciplines], workState.discipline)}${select("layout", "Layout", ["grid", "editorial"], workState.layout)}</div><div id="projects"></div>`;
  } else if (current.startsWith("project/")) {
    const project = projects.find((item) => item.id === current.split("/")[1]);
    if (!project) {
      html = notFound();
    } else {
      const index = projects.indexOf(project);
      const next = projects[(index + 1) % projects.length];
      const previous = projects[(index + projects.length - 1) % projects.length];
      html = `${link("work", "← Back to work")}<div class="hero"><div><span class="eyebrow">${project.discipline} / ${project.year}</span><h1>${project.name}</h1><p class="lead">${project.summary}</p></div></div><button class="btn p-0 w-100" data-action="lightbox:${index}" aria-label="Open ${project.name} image">${photo(project.image, project.summary)}</button><div class="grid four section">${[
        ["Client", project.client],
        ["Discipline", project.discipline],
        ["Role", project.role],
        ["Collaborators", project.collaborators.join(", ")]
      ]
        .map(([label, value]) => `<div><span class="eyebrow">${label}</span><p>${value}</p></div>`)
        .join("")}</div><div class="article section"><h2>The brief</h2><p>${project.name} needed a coherent way to share its work with a new audience. The brief asked us to bring clarity to the presentation while keeping the character of the people behind it.</p><h2>Our approach</h2><p>We began with conversations and a review of the existing material. Working with ${project.collaborators.join(" and ")}, we established a clear visual hierarchy and tested it across a small set of everyday applications. Regular reviews kept the direction grounded in the client’s needs.</p><h2>The result</h2><p>The final collection brings together a consistent visual language, carefully edited imagery, and practical guidance for future use. The team received organized source files and a walkthrough of the system. This fictional case study describes a sample creative process; photography is licensed illustrative imagery.</p></div><div class="grid two section">${[project, next]
        .map(
          (item, figureIndex) =>
            `<figure><button class="btn p-0" data-action="lightbox:${projects.indexOf(item)}">${photo(item.image, item.summary)}</button><figcaption class="small muted">${figureIndex ? "Context and material study" : "Selected view"} · ${item.name}</figcaption></figure>`
        )
        .join("")}</div><div class="section-head section">${link("project/" + previous.id, "← " + previous.name)}${link("contact", "Open inquiry form", "btn btn-primary")}${link("project/" + next.id, next.name + " →")}</div><h2>Related work</h2><div class="grid">${projectCards(projects.filter((item) => item.id !== project.id && item.discipline === project.discipline))}</div>`;
    }
  } else if (current === "about") {
    html =
      heading("Four people on this sample team", "Fictional studio for identity, digital, and photography.") +
      `<div class="hero">${photo("studio", "Light-filled collaborative studio")}<div><h2>Four sample roles</h2><p>This fictional studio lists four people and a short sample timeline. The profile button saves a text file from this browser. Nothing is sent.</p><p>The twelve project pages describe sample work. Photographs are licensed illustrative images.</p>${button("Save studio profile", "profile-download")}${link("contact", "Open inquiry form", "btn btn-primary ms-2")}</div></div><div class="grid four">${names
        .slice(0, 4)
        .map(
          (name, index) =>
            `<article class="card image-card">${photo("person-" + index, "Illustrative portrait for " + name)}<div class="content"><h3>${name}</h3><p>${["Creative Director", "Brand Designer", "Photographer", "Digital Designer"][index]}</p><p class="small">Sample role for ${["strategy and creative direction", "identities and visual systems", "light, spaces, and everyday stories", "useful digital experiences"][index]}.</p></div></article>`
        )
        .join("")}</div><section class="section"><h2>Sample timeline</h2>${table(
        ["Year", "Milestone"],
        [
          ["2018", "Poluru begins an independent design practice."],
          ["2020", "Subbu joins to develop brand identity projects."],
          ["2022", "Photography becomes a dedicated studio discipline."],
          ["2026", "A four-person practice with connected digital and editorial work."]
        ]
      )}<p class="mt-4">Selected fictional collaborations: Subbu Coffee, Subra Living, Northline Studio, and Anu Journal.</p></section>`;
  } else if (current === "services") {
    html =
      heading("Five sample services", "Brand identity, website design, photography, editorial design, and art direction.") +
      `<div class="grid">${serviceCards()}</div><section class="section"><h2>Four sample steps</h2><div class="grid four">${[
        "We listen, research, and agree on the problem.",
        "We set the brief, scope, schedule, and direction.",
        "We explore, test, and refine the selected concept.",
        "We prepare the files, guidelines, and handover."
      ]
        .map((step, index) => `<div class="card"><span class="eyebrow">0${index + 1}</span><p>${step}</p></div>`)
        .join("")}</div></section><section class="section article"><h2>Four sample answers</h2>${faq([
        ["How do we collaborate?", "The sample copy describes a lead contact, a review rhythm, and a shared working space. This page does not start a live project."],
        ["How many revisions are included?", "The sample copy mentions two focused revision rounds. Nothing on this page is a contract."],
        ["When can a project begin?", "The form preview can hold a brief and preferred dates. Nothing is sent from this site."],
        ["What happens at handover?", "The sample copy lists organized exports, source files, usage guidance, and a handover conversation."]
      ])}</section>`;
  } else if (current === "photography") {
    html =
      heading("Sample photographs from the twelve projects", "Filter by collection.") +
      `<div class="toolbar">${select("photo-category", "Collection", ["All", "Portraits", "Architecture", "Products", "Lifestyle"], photoCategory)}</div><div id="photos" class="masonry"></div>`;
  } else if (current === "journal") {
    html =
      heading("Six sample journal articles", "Search by title or category.") +
      `<div class="toolbar"><input class="form-control" id="journal-search" placeholder="Search stories" aria-label="Search journal">${select("journal-category", "Category", ["All", "Design Thinking", "Photography", "Project Stories", "Studio Practices"])}</div><div class="grid" id="articles"></div>`;
  } else if (current.startsWith("journal/")) {
    const article = articles.find((item) => item.id === current.split("/")[1]);
    html = article
      ? `<article class="article">${link("journal", "← Journal")}<p class="mt-4">${badge(article.category)}</p><h1>${article.title}</h1><p class="muted">${article.author} · September 1, 2026</p><figure>${photo(article.image, article.title)}<figcaption class="small">Illustrative studio reference photograph.</figcaption></figure>${article.body
          .map(([headingText, paragraph]) => `<h2>${headingText}</h2><p>${paragraph}</p>`)
          .join("")}<h2>Keep reading</h2>${articles
          .filter((item) => item.id !== article.id)
          .slice(0, 2)
          .map((item) => `<p>${link("journal/" + item.id, item.title)}</p>`)
          .join("")}</article>`
      : notFound();
  } else if (current === "contact") {
    html =
      heading("Inquiry preview", "The form stays on this page. Nothing is sent.") +
      `<div class="grid two"><div class="card">${inquiry(
        services,
        select("budget", "Budget range", ["Under $5,000", "$5,000–$15,000", "$15,000–$30,000", "$30,000+"]) +
          select("timeline", "Preferred timeline", ["Flexible", "1–3 months", "3–6 months", "6+ months"]) +
          field("attachment", "Optional attachment · PDF, JPG, PNG, up to 5 MB", "", "file", 'accept=".pdf,.jpg,.jpeg,.png"'),
        "studio@example.com"
      )}</div><div><h2>Email link for your own mail app</h2><p><a href="mailto:studio@example.com">studio@example.com</a></p><button class="btn btn-outline-primary" data-action="copy-email" data-email="studio@example.com">Copy email</button><p class="mt-4">Chicago, Illinois · Remote collaborations welcome.<br>Monday–Friday, 9 am–5 pm Central Time.</p><p class="muted">Please share only project information. You can add a link to a current website or a short brief.</p>${link("privacy", "How we handle your information")}</div></div>`;
  } else if (current === "privacy") {
    html =
      heading("What this demo stores") +
      `<div class="article"><p>This fictional studio website has no inquiry backend. Form previews are not transmitted or saved. Your gallery preferences stay in this browser. Email links open your own email service, which handles any message you choose to send.</p><p>Google Fonts supplies the typefaces; other interface assets are served with this website. No analytics are configured. Sample photography is licensed from Pexels; see the project’s image credits.</p></div>`;
  } else if (current === "confirmation") {
    html =
      heading("No inquiry has been submitted.") +
      "<p>This site provides a form preview. A submission reference is available only after a connected service accepts an inquiry.</p>" +
      link("contact", "Return to contact", "btn btn-primary");
  } else {
    html = notFound();
  }

  $("#app").innerHTML = html;

  if (current === "work") {
    renderWork();
    $("#work-search").oninput = (event) => {
      workState.q = event.target.value;
      renderWork();
    };
    $("#f-discipline").onchange = (event) => {
      workState.discipline = event.target.value;
      renderWork();
    };
    $("#f-layout").onchange = (event) => {
      workState.layout = event.target.value;
      renderWork();
    };
  }

  if (current === "journal") {
    renderArticles();
    $("#journal-search").oninput = (event) => {
      journalState.q = event.target.value;
      renderArticles();
    };
    $("#f-journal-category").onchange = (event) => {
      journalState.category = event.target.value;
      renderArticles();
    };
  }

  if (current === "photography") {
    renderPhotos();
    $("#f-photo-category").onchange = (event) => {
      photoCategory = event.target.value;
      renderPhotos();
    };
  }
}

function renderWork() {
  save("studio-work-v2", workState);
  const list = projects.filter((project) => {
    const haystack = (project.name + " " + project.client).toLowerCase();
    const matchesQuery = haystack.includes(workState.q.toLowerCase());
    const matchesDiscipline = workState.discipline === "All" || project.discipline === workState.discipline;
    return matchesQuery && matchesDiscipline;
  });
  $("#projects").className = "grid two " + (workState.layout === "editorial" ? "editorial" : "");
  $("#projects").innerHTML = list.length
    ? projectCards(list)
    : '<p class="empty">No projects match. Try another title or discipline.</p>';
}

function renderArticles() {
  const list = articles.filter((article) => {
    const matchesQuery = article.title.toLowerCase().includes(journalState.q.toLowerCase());
    const matchesCategory = journalState.category === "All" || article.category === journalState.category;
    return matchesQuery && matchesCategory;
  });
  $("#articles").innerHTML = list.length
    ? articleCards(list)
    : '<p class="empty">No stories match your search.</p>';
}

function renderPhotos() {
  const collections = {
    coffee: "Lifestyle",
    studio: "Architecture",
    objects: "Products",
    journal: "Products",
    portrait: "Portraits",
    conference: "Lifestyle"
  };
  const list = projects.filter(
    (project) => photoCategory === "All" || collections[project.image] === photoCategory
  );
  $("#photos").innerHTML = list.length
    ? list
        .map(
          (project) =>
            `<figure class="card image-card"><button class="btn p-0" data-action="lightbox:${projects.indexOf(project)}">${photo(project.image, project.summary, "preview")}</button><figcaption class="content">${project.name} · ${project.summary}</figcaption></figure>`
        )
        .join("")
    : '<p class="empty">No photographs in this collection.</p>';
}

function showLightbox(index) {
  lightboxIndex = (index + projects.length) % projects.length;
  const project = projects[lightboxIndex];
  if ($("#dialog").open) closeModal();
  modal(
    project.name,
    `<div class="lightbox">${photo(project.image, project.summary, "high")}<p>${project.summary}</p><div class="actions">${button("← Previous", "lightbox:" + ((lightboxIndex + projects.length - 1) % projects.length))}${button("Next →", "lightbox:" + ((lightboxIndex + 1) % projects.length))}</div></div>`
  );
}

document.addEventListener("keydown", (event) => {
  if ($("#dialog").open && $(".lightbox") && ["ArrowLeft", "ArrowRight"].includes(event.key)) {
    event.preventDefault();
    showLightbox(lightboxIndex + (event.key === "ArrowLeft" ? -1 : 1));
  }
});

function handleAction(action) {
  if (action.startsWith("lightbox:")) showLightbox(+action.split(":")[1]);
  if (action === "profile-download") {
    downloadFile(
      "poluru-studio-profile.txt",
      "POLURU STUDIO\nFictional studio sample.\n\nBrand Identity · Website Design · Photography · Editorial Design · Art Direction\n\nSample steps: Discover, Define, Create, Deliver.\nTeam: Poluru, Subbu, Subra, Anu.\nContact: studio@example.com\nFictional studio profile. Nothing was sent.\n"
    );
    toast("Profile text file saved from this browser. Nothing was sent.");
  }
}

render();
