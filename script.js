/* ==========================================================================
   PORTFOLIO SCRIPT
   Part 1 (top):    your content. This is the only part you need to edit.
   Part 2 (bottom): the code that builds the page. Leave it alone.
   ========================================================================== */


/* ==========================================================================
   PART 1: YOUR CONTENT
   ========================================================================== */

/* Resume: a file or link, e.g. "resume.pdf" or a full URL. Used by every resume button.
   Leave it as "#" and the resume buttons stay hidden until you have one. */
const RESUME = "assets/Ong_Wei_An_Resume.pdf";

/* Your contact details. Used by every email and social link on the page.
   Leave LINKEDIN or GITHUB as "" (or "#") to hide that link. */
/* Built from pieces so scrapers reading the file do not see a plain address. */
const EMAIL = ["ongweian1234", "gmail.com"].join("@");
const LINKEDIN = "https://www.linkedin.com/in/ong-wei-an-424a68269/";
const GITHUB = "https://github.com/Aqours66";

/* WhatsApp number with country code and no + or spaces (for example, Malaysia 012-345 6789 becomes 60123456789).
   Leave "" to hide every WhatsApp button. */
const WHATSAPP = ["6019", "792", "8805"].join("");
const WHATSAPP_MESSAGE = "Hi Ong, I saw your portfolio and I'd like to talk about a website.";


/* Availability badge in the hero. Change the text, or leave "" to hide the badge. */
const AVAILABILITY = "Open to freelance and full-time work";


/* Months worked before your current job (internship: Oct to Dec 2023).
   "Years of experience" adds these to the time in your current job, so gaps are not counted. */
const PAST_MONTHS = 3;

/* When you started your current job (used for the date in the Experience section) */
const CURRENT_JOB_START = "2024-10-01";

/* How many projects show on the home page at most (the rest are on the "All projects" page). Put your best ones first in the list. */
const FEATURED_COUNT = 8;


/* Projects
   Copy one block, edit it, and the cards, filters and popup update by themselves.

   type     "wordpress" or "code" (WordPress projects are one group, pure code another)
   title    project name
   cat      category name (a new name creates a new filter button)
   summary  one line shown on the card
   problem  optional, shown in the popup (leave out to hide)
   did      list of things you did
   next     optional, one line on what you would improve next (leave out to hide)
   tricky   optional, a { issue, fix } pair shown as "A tricky part" (leave out to hide)
   result   optional, shown in the popup (leave out to hide)
   tags     small labels shown in the popup
   img      optional cover screenshot URL (leave "" to show a gradient)
   video    optional video file, shown with play controls on the project page
   shots    optional list of screenshot URLs: 2 or more show a gallery, the first is the cover
   url      optional live site link (leave "" to hide the button)
   repo     optional GitHub link (shows a "View on GitHub" button)
   g        optional gradient colours for the cover when there is no image, e.g. "#1B2B6B,#2F6BFF"

*/
const PROJECTS = [
  {
    type: "code",
    title: "Smash Yard",
    cat: "Websites",
    summary: "Badminton court booking site with a live slot grid, price total and saved bookings.",
    problem: "Players need to see which courts are free and what it costs before they book.",
    did: [
      "Built four linked pages in plain HTML, CSS and JavaScript, no framework",
      "Made a booking grid for four courts across 14 days, with daytime and peak prices",
      "Added a running total, booking form and a My bookings page with cancel",
      "Saved bookings in the browser, so booked slots show as taken",
      "Added a sticky header, a mobile burger menu and light animations",
    ],
    tricky: {
      issue: "A selected slot can stop being free before the form is sent, for example when its start time passes.",
      fix: "Checked every selected slot again on submit, and asked the visitor to pick again if one is gone.",
    },
    next: "Store bookings on a server so every visitor sees the same free courts.",
    result: "A demo site published on GitHub Pages that works on phone and desktop.",
    tags: ["HTML", "CSS", "JavaScript", "Responsive"],
    alts: [
      "Smash Yard home page with the hero and today’s free courts",
      "Court facilities section with photos",
      "Court rates and booking steps",
      "Frequently asked questions section",
      "Call to book a court and the footer",
      "Booking page with the date picker, court grid and summary",
      "My bookings page with totals and a booking ticket",
      "Rates and house rules page",
    ],
    shots: [
      "assets/images/smash-yard/smash-yard-01-home.webp",
      "assets/images/smash-yard/smash-yard-02-courts.webp",
      "assets/images/smash-yard/smash-yard-03-rates.webp",
      "assets/images/smash-yard/smash-yard-04-faq.webp",
      "assets/images/smash-yard/smash-yard-05-join.webp",
      "assets/images/smash-yard/smash-yard-06-booking.webp",
      "assets/images/smash-yard/smash-yard-07-my-bookings.webp",
      "assets/images/smash-yard/smash-yard-08-info.webp",
    ],
    url: "https://aqours66.github.io/Aqo-Badminton/",
    repo: "https://github.com/Aqours66/Aqo-Badminton",
  },
  {
    type: "wordpress",
    title: "Akari Izakaya",
    video: "assets/videos/akari-preview.mp4",
    cat: "Elementor sites",
    summary: "Demo project: a Japanese izakaya website with a full-screen menu, dish carousel and table booking form.",
    problem: "An izakaya website needs to show the food and atmosphere, and make it easy to read the menu and request a table.",
    did: [
      "Built the home, menu, about, gallery and reservation pages in Elementor",
      "Added a full-screen navigation with Japanese and English labels",
      "Laid out a food menu with category tabs and prices",
      "Added a dish carousel, photo gallery and table request form",
    ],
    // tricky: { issue: "", fix: "" },   // fill in with a real problem you solved, then remove the //
    result: "A five-page demo site built in Elementor, with the menu, gallery and table request form in one consistent style.",
    next: "Put it online so visitors can click through it.",
    tags: ["WordPress", "Elementor"],
    alts: [
      "Akari home page",
      "Full-screen navigation with Japanese and English labels",
      "Food menu page",
      "Our story page",
      "Photo gallery page",
      "Table reservation page",
    ],
    shots: [
      "assets/images/akari/akari-01-home.webp",
      "assets/images/akari/akari-02-navigation.webp",
      "assets/images/akari/akari-03-menu.webp",
      "assets/images/akari/akari-04-about.webp",
      "assets/images/akari/akari-05-gallery.webp",
      "assets/images/akari/akari-06-reserve.webp",
    ],
  },
  {
    type: "wordpress",
    title: "Speedlane Cache",
    cat: "Plugins",
    summary: "WordPress cache plugin that saves ready-made pages, shrinks files and works with Elementor.",
    problem: "Elementor sites were slow, and the usual fix was a paid cache plugin. I wanted a free one that works well with Elementor and is safe to use without technical knowledge.",
    did: [
      "Wrote the plugin in PHP, with a JavaScript and CSS admin screen, and built it up in small versions (now at 1.46)",
      "Saved pages as static HTML that Apache serves without loading PHP, with a PHP fallback and automatic clearing when content changes",
      "Added file optimisation: minify, defer and delay JavaScript, critical CSS, lazy loading and WebP images",
      "Added Cloudflare purge, CDN rewrite, Nginx rules and WP-CLI commands",
      "Built safety features: Safe mode, a per-page safety net, and a check that undoes a settings change if it breaks the home page",
      "Redesigned the dashboard with a Simple and Advanced view and a one-click Quick setup (Basic, Recommended, Advanced)",
    ],
    tricky: {
      issue: "A cache or optimisation setting can break a site, and a non-technical owner might not notice.",
      fix: "Added Safe mode, a per-page safety net, and a check that undoes a settings change if the home page stops working.",
    },
    next: "Test it on more hosting setups beyond Apache, and add automatic tests for the cache-clearing rules.",
    result: "Published on GitHub as version 1.46.0. It saves pages for fast delivery, shrinks files and loads images only when needed, with a dashboard that non-technical users can follow.",
    tags: ["PHP", "WordPress", "JavaScript", "Elementor"],
    alts: [
      "Speedlane Cache Quick setup screen with Basic, Recommended and Advanced presets",
      "File optimisation settings for minify, defer, delay and lazy loading",
      "Status and actions panel showing cache state and one-click tools",
      "Dashboard overview with the Simple and Advanced view switch",
    ],
    shots: [
      "assets/images/speedlane-cache/speedlane-cache-01-quick-setup.webp",
      "assets/images/speedlane-cache/speedlane-cache-02-file-optimization.webp",
      "assets/images/speedlane-cache/speedlane-cache-03-status-and-actions.webp",
      "assets/images/speedlane-cache/speedlane-cache-04-dashboard.webp",
    ],
    url: "",
    repo: "https://github.com/Aqours66/Aqo-Cache-Plugin",
  },
  {
    type: "wordpress",
    title: "Elementor Addon",
    cat: "Plugins",
    summary: "WordPress plugin that adds 100+ widgets and extensions to the Elementor page builder.",
    problem: "Elementor sites often need extra widgets, effects and shop features, which can mean installing several separate plugins.",
    did: [
      "Built custom Elementor widgets for galleries, scroll effects, content, navigation, forms and maps",
      "Added extensions in the Advanced tab for animation, hover effects and display rules",
      "Built WooCommerce widgets, shop page templates and cart features",
      "Made an admin dashboard to switch widgets on or off, so unused ones load no code",
      "Added a Custom JS & PHP manager for site snippets",
    ],
    // tricky: { issue: "", fix: "" },   // fill in with a real problem you solved, then remove the //
    result: "One plugin with widgets, templates, shop features and form entries, published on GitHub.",
    tags: ["PHP", "WordPress", "Elementor", "WooCommerce", "JavaScript", "CSS"],
    alts: [
      "Elementor Addon dashboard with widget, extension and template counts",
      "Widgets screen with search, filters and on/off switches",
      "Widget list grouped by category",
      "WooCommerce page template settings",
      "Custom JS and PHP script manager",
    ],
    shots: [
      "assets/images/elementor-addon/elementor-addon-01-dashboard.webp",
      "assets/images/elementor-addon/elementor-addon-02-widgets.webp",
      "assets/images/elementor-addon/elementor-addon-03-widget-list.webp",
      "assets/images/elementor-addon/elementor-addon-04-woocommerce.webp",
      "assets/images/elementor-addon/elementor-addon-05-custom-code.webp",
    ],
    url: "",
    repo: "https://github.com/Aqours66/Aqo-Elementor-Addon",
  },
  {
    type: "code",
    title: "Petal & Stem",
    cat: "Websites",
    summary: "Florist landing page with a live bouquet builder and WhatsApp ordering.",
    problem: "A local florist wanted a single page where customers can pick a bouquet and order without calling.",
    did: [
      "Wrote the page in plain HTML, CSS and JavaScript, no framework",
      "Built a bouquet builder: size, style and extras update the price and the preview photo",
      "Designed a photo-led layout with looping carousels and light animations",
      "Added delivery area, date and address, with the fee in the total and Sundays blocked",
      "Sent the finished order to WhatsApp as a ready-made message",
      "Added opening hours, delivery areas and an FAQ, and made it work on phone and desktop",
    ],
    tricky: {
      issue: "An order sent through WhatsApp has to carry the whole bouquet, the delivery details and the price.",
      fix: "Built the message from the builder's choices, so the florist receives a ready-made order instead of a loose chat.",
    },
    next: "Let customers save a half-built bouquet, and add a confirmation step before the WhatsApp message is sent.",
    result: "Built and published live on GitHub Pages. Customers can build a bouquet, see the price and preview update, and send the order to WhatsApp from one page that works on phone and desktop, with no frameworks or libraries.",
    tags: ["HTML", "CSS", "JavaScript", "Responsive"],
    alts: [
      "Petal & Stem home page hero with a bouquet photo and order button",
      "Ready-made bouquet section with prices",
      "Bouquet builder with size, style, extras and delivery options",
      "How it works section explaining the ordering steps",
      "Customer reviews section",
      "Visit section with opening hours and delivery areas",
      "Frequently asked questions section",
    ],
    shots: [
      "assets/images/petal-and-stem/petal-and-stem-01-hero.webp",
      "assets/images/petal-and-stem/petal-and-stem-02-ready-made.webp",
      "assets/images/petal-and-stem/petal-and-stem-07-builder.webp",
      "assets/images/petal-and-stem/petal-and-stem-03-how-it-works.webp",
      "assets/images/petal-and-stem/petal-and-stem-04-reviews.webp",
      "assets/images/petal-and-stem/petal-and-stem-05-visit.webp",
      "assets/images/petal-and-stem/petal-and-stem-06-faq.webp",
    ],
    url: "https://aqours66.github.io/Aqo-Petal-Stem/",
    repo: "https://github.com/Aqours66/Aqo-Petal-Stem",
  },
  {
    type: "code",
    title: "Northwind Cycles",
    cat: "Websites",
    summary: "Seven-page bike shop site with a filterable bike list, rental price calculator and service booking form.",
    problem: "A bike shop needed customers to browse stock by type and budget, and request a repair slot online.",
    did: [
      "Built seven linked pages with one shared stylesheet and script",
      "Wrote bike filters for type and maximum price, plus sorting",
      "Added a rental price calculator and a tips page with topic filters",
      "Added a service booking form with checks for name, phone and date",
      "Drew a different bike in SVG for each type, with a details pop-up for every bike",
      "Saved service requests in the browser so visitors can see and cancel them",
      "Added a contact form that fills in the bike name, then made every page responsive",
    ],
    tricky: {
      issue: "The site has no server, but visitors still need to see and cancel the service requests they send.",
      fix: "Saved the requests in the browser, so visitors can review and cancel them on the same device.",
    },
    next: "Store service requests on a server so the shop can see them, instead of only in the visitor's browser.",
    result: "Built and published live on GitHub Pages. Visitors can filter and sort bikes, work out a rental price, and send a service request across seven linked pages that work on phone and desktop, with no frameworks or libraries.",
    tags: ["HTML", "CSS", "JavaScript", "Responsive"],
    alts: [
      "Northwind Cycles home page",
      "Popular bikes section on the home page",
      "Customer reviews section",
      "Shop information and footer",
      "Bikes page with type and price filters",
      "Bike list with prices",
      "Bike details popup with full specs",
      "Rentals page with the rental price calculator",
      "Service page with the booking form",
      "Tips page with topic filters",
      "About page",
      "Contact page with the enquiry form",
    ],
    shots: [
      "assets/images/northwind-cycles/northwind-cycles-01-home.webp",
      "assets/images/northwind-cycles/northwind-cycles-02-popular-bikes.webp",
      "assets/images/northwind-cycles/northwind-cycles-03-reviews.webp",
      "assets/images/northwind-cycles/northwind-cycles-04-shop-footer.webp",
      "assets/images/northwind-cycles/northwind-cycles-05-bikes.webp",
      "assets/images/northwind-cycles/northwind-cycles-06-bike-list.webp",
      "assets/images/northwind-cycles/northwind-cycles-07-bike-details.webp",
      "assets/images/northwind-cycles/northwind-cycles-08-rentals.webp",
      "assets/images/northwind-cycles/northwind-cycles-09-service.webp",
      "assets/images/northwind-cycles/northwind-cycles-10-tips.webp",
      "assets/images/northwind-cycles/northwind-cycles-11-about.webp",
      "assets/images/northwind-cycles/northwind-cycles-12-contact.webp",
    ],
    url: "https://aqours66.github.io/Aqo-Cycles/",
    repo: "https://github.com/Aqours66/Aqo-Cycles",
  },
];


/* Experience (text in [brackets] is a placeholder) */
const WORK = [
  {
    role: "WordPress Developer",
    org: "Imagint (Web and Mobile App Design & Development), Johor Bahru",
    when: monthYear(CURRENT_JOB_START) + " to Present",
    did: [
      "Build and maintain client WordPress websites, mostly with Elementor",
      "Write custom CSS, JavaScript and PHP where the page builder isn't enough",
      "Build and customise WooCommerce stores",
    ],
  },
  {
    role: "Web Developer Intern",
    org: "Xantec (Software & Web Development)",
    when: "Oct 2023 to Dec 2023",
    did: [
      "Helped improve the company's software and the user experience",
      "Gave technical support for over 10 websites",
      "Built website features with HTML, CSS, JavaScript and WordPress",
      "Worked with clients on requirements and project updates",
    ],
  },
];

const EDUCATION = [
  {
    org: "Southern University College, Malaysia",
    what: "Diploma in Information Technology",
    when: "2021 - 2024",
    note: "Relevant coursework: Software Engineering, Operating Systems, Project Management, Web Based Design, Database Systems, System Analysis and Design, Web Development.",
  },
];

const CERTIFICATIONS = [
  {
    org: "FreeCodeCamp",
    items: ["Responsive Web Design", "JavaScript Algorithms and Data Structures"],
  },
];


/* FAQ: edit the answers to match how you really work. Copy a block to add a question. */
const FAQ = [
  { group: "The work", q: "What do you build?", a: "WordPress sites with Elementor, WooCommerce stores, and simple HTML, CSS and JavaScript sites. When Elementor can't do something on its own, I add custom CSS, JavaScript or PHP." },
  { group: "The work", q: "Do you do the design?", a: "I mainly build from a design you give me, such as Figma, images or a reference site. If you don't have one, I can make the design with AI tools, as long as you're happy with that approach. If something in the design is unclear, I ask before I build it." },
  { group: "Price and time", q: "How do you price a project?", a: "Per project, after I have seen the design and the list of pages and features. Small fixes and changes can be priced separately. Send me the details and I'll reply with a quote." },
  { group: "Price and time", q: "How long will it take?", a: "It depends on the number of pages and how much custom work there is. A simple landing page takes less time than a store with custom features. I'll give you a time estimate once I have seen the design." },
  { group: "The work", q: "Do you handle hosting and domains?", a: "No. I prefer to build on your own server so you stay in control. If I build locally first, I can move the site over when it's ready." },
  { group: "Price and time", q: "How many rounds of changes are included?", a: "One or two rounds of changes after the first build. We agree the number before I start. Bigger changes to the design or scope are quoted separately." },
  { group: "Start and support", q: "Do you offer support after the site is live?", a: "I'll fix problems with what I built after hand-over. Ongoing updates and maintenance can be arranged separately." },
  { group: "Start and support", q: "How do we start?", a: "Send me a short note by email or WhatsApp with your design and what you need. I'll reply with questions or a quote." },
];


/* Skills: core: true gives a group the accent colour */
const SKILLS = [
  { group: "WordPress and Elementor", core: true, items: ["WordPress", "Elementor", "WooCommerce"] },
  { group: "Front end", items: ["HTML", "CSS", "JavaScript", "Responsive layouts"] },
  { group: "Back end", items: ["PHP", "Shortcodes"] },
];


/* Turns "2024-10-28" into "Oct 2024" */
function monthYear(dateString) {
  return new Date(dateString).toLocaleDateString("en-GB", { month: "short", year: "numeric" });
}

/* Whole years worked: past months plus the current job so far */
function yearsWorked(now = new Date()) {
  const start = new Date(CURRENT_JOB_START);
  let months = (now.getFullYear() - start.getFullYear()) * 12 + now.getMonth() - start.getMonth();
  if (now.getDate() < start.getDate()) months--;
  return Math.floor((months + PAST_MONTHS) / 12);
}


/* ==========================================================================
   PART 2: PAGE CODE (no need to edit below this line)
   ========================================================================== */

const PROJECT_TYPES = [
  ["All", "All projects"],
  ["wordpress", "WordPress"],
  ["code", "Pure code"],
];
const DEFAULT_GRADIENT = "#1B2B6B,#2F6BFF";

const $ = (id) => document.getElementById(id);
const els = {
  grid: $("grid"),
  categories: $("filters"),
  types: $("types"),
  detail: $("detail"),
  all: $("all"),
  main: document.querySelector("main"),
};

/* ---------- Small helpers ---------- */

/* Escape text before putting it into HTML */
function esc(value) {
  const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return String(value).replace(/[&<>"']/g, (ch) => map[ch]);
}

function listItems(items) {
  return items.map((item) => `<li>${esc(item)}</li>`).join("");
}

function coverUrl(project) {
  return project.img || (project.shots && project.shots[0]) || "";
}


/* ---------- Resume buttons ---------- */

const hasResume = RESUME && RESUME !== "#";
document.querySelectorAll("[data-resume]").forEach((link) => {
  if (!hasResume) {
    (link.closest("li") || link).hidden = true;   // no dead buttons while there is no resume
    return;
  }
  link.href = RESUME;
  if (/\.pdf($|\?)/i.test(RESUME) || /^https?:/i.test(RESUME)) {
    link.target = "_blank";
    link.rel = "noopener";
  }
});


/* ---------- Email and social links ---------- */

document.querySelectorAll('a[href^="mailto:"]').forEach((link) => {
  link.href = "mailto:" + EMAIL;
  if (link.hasAttribute("data-email") || link.id === "mail") link.textContent = EMAIL;
});

document.querySelectorAll("[data-social]").forEach((link) => {
  const url = { linkedin: LINKEDIN, github: GITHUB }[link.dataset.social];
  if (!url || url === "#") {
    (link.closest("li") || link).hidden = true;
    return;
  }
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener";
});


/* WhatsApp buttons */
document.querySelectorAll("[data-whatsapp]").forEach((link) => {
  if (!WHATSAPP) {
    (link.closest("li") || link).hidden = true;
    return;
  }
  link.href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(WHATSAPP_MESSAGE);
  link.target = "_blank";
  link.rel = "noopener";
});


/* ---------- Projects: cards and filters ---------- */

/* Cover image, or a gradient with the title when there is no screenshot */
function coverHTML(project) {
  const image = coverUrl(project);
  if (image) {
    return `<div class="shot" style="background-image:url('${esc(image)}')"></div>`;
  }
  const n = [...project.title].reduce((a, ch) => a + ch.charCodeAt(0), 0) % 3;
  return `<div class="shot ph c${n}">${esc(project.title)}</div>`;
}

/* "Visit site" and "View on GitHub" buttons, for the cards and the project page */
function linksHTML(project, className) {
  if (!project.url && !project.repo) return "";
  return `<div class="${className}">
      ${project.url ? `<a class="btn primary" href="${esc(project.url)}" target="_blank" rel="noopener">Visit site</a>` : ""}
      ${project.repo ? `<a class="btn" href="${esc(project.repo)}" target="_blank" rel="noopener">View on GitHub</a>` : ""}
    </div>`;
}

function cardHTML(project, index) {
  return `
    <article class="card">
      ${coverHTML(project)}
      <h3><a class="card-link" href="#/project/${index}">${esc(project.title)}</a></h3>
      <p>${esc(project.summary)}</p>
      <span class="cat">${esc(project.cat)}</span>
      ${linksHTML(project, "cact")}
    </article>`;
}

function filterButtonHTML(label, attr, value, pressed) {
  return `<button type="button" ${attr}="${esc(value)}" aria-pressed="${pressed}">${esc(label)}</button>`;
}

/* A project browser: a type row, a category row and a grid of cards.
   The home page and the "All projects" page each get their own (limit = most cards to show, 0 = no limit) */
function setupBrowser({ typesEl, catsEl, gridEl, limit = 0 }) {
  let type = "All";
  let category = "All";
  const inType = (p) => type === "All" || p.type === type;

  function render() {
    // Categories offered depend on the chosen type
    const categories = ["All"];
    PROJECTS.filter(inType).forEach((p) => {
      if (!categories.includes(p.cat)) categories.push(p.cat);
    });
    if (!categories.includes(category)) category = "All";

    const matches = PROJECTS
      .map((project, index) => ({ project, index }))
      .filter(({ project }) => inType(project) && (category === "All" || project.cat === category));
    const shown = limit ? matches.slice(0, limit) : matches;

    gridEl.innerHTML = shown.length
      ? shown.map(({ project, index }) => cardHTML(project, index)).join("")
      : "<p>No projects here yet.</p>";

    catsEl.innerHTML = categories
      .map((name) => filterButtonHTML(name, "data-c", name, name === category))
      .join("");

    [...typesEl.children].forEach((button) => {
      button.setAttribute("aria-pressed", button.dataset.t === type);
    });
  }

  // Render, then glide the cards that stay on screen from their old place to the new one
  function renderMoving() {
    const key = (card) => card.querySelector(".card-link").getAttribute("href");
    const before = new Map([...gridEl.querySelectorAll(".card")].map((c) => [key(c), c.getBoundingClientRect()]));
    render();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gridEl.querySelectorAll(".card").forEach((card) => {
      const old = before.get(key(card));
      if (!old) return;   // a new card fades in with the usual scroll reveal
      card.setAttribute("data-r", "");
      card.classList.add("in");
      card.querySelector(".shot").style.animation = "none";
      const now = card.getBoundingClientRect();
      card.animate({ transform: [`translate(${old.left - now.left}px, ${old.top - now.top}px)`, "none"] },
        { duration: 450, easing: "cubic-bezier(.2, .7, .2, 1)" });
    });
  }

  typesEl.innerHTML = PROJECT_TYPES
    .map(([value, label]) => `<button type="button" data-t="${value}">${esc(label)} <small>${PROJECTS.filter((p) => value === "All" || p.type === value).length}</small></button>`)
    .join("");

  typesEl.addEventListener("click", (e) => {
    const button = e.target.closest("[data-t]");
    if (!button) return;
    type = button.dataset.t;
    category = "All";
    typesEl.style.setProperty("--i", [...typesEl.children].indexOf(button));   // slides the pill
    renderMoving();
  });

  catsEl.addEventListener("click", (e) => {
    const picked = e.target.dataset.c;
    if (!picked) return;
    category = picked;
    render();
  });

  render();
}


/* ---------- Project popup ---------- */

/* One cover, or a main image with thumbnails when there are 2+ screenshots */
function galleryHTML(project) {
  const shots = project.shots || [];
  if (shots.length < 2) return coverHTML(project);

  const alts = project.alts || [];
  const altFor = (i) => alts[i] || `${project.title} screenshot ${i + 1}`;
  const thumbs = shots
    .map((url, i) => `
      <button type="button" class="th" data-u="${esc(url)}" data-a="${esc(altFor(i))}" aria-label="Show: ${esc(altFor(i))}" aria-pressed="${i === 0}">
        <img src="${esc(url)}" alt="" loading="lazy">
      </button>`)
    .join("");

  return `
    <div class="gal">
      <div class="gview" tabindex="0" role="region" aria-label="Screenshot, scroll to see more">
        <img id="gmain" src="${esc(shots[0])}" alt="${esc(altFor(0))}">
      </div>
      <div class="thumbs">${thumbs}</div>
    </div>`;
}

/* Short facts shown under the summary on a project page */
function metaHTML(project) {
  const type = project.type === "code" ? "Pure code project" : "WordPress project";
  let status = "Built and run locally, no live link";
  if (project.url && project.repo) status = "Live site and GitHub";
  else if (project.url) status = "Live site";
  else if (project.repo) status = "Open source on GitHub";
  const built = (project.tags || []).join(", ");
  const items = [["Type", type], ["Status", status], built && ["Built with", built]].filter(Boolean);
  return `<dl class="meta">${items.map(([label, value]) => `<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`).join("")}</dl>`;
}

function detailHTML(project, index) {
  const prev = PROJECTS[index - 1], next = PROJECTS[index + 1];
  return `
    <a class="back" href="${listSpot ? esc(listSpot.hash || "#") : "#/projects"}">&larr; Back to projects</a>
    <span class="cat">${esc(project.cat)}</span>
    <h1 id="dtitle" tabindex="-1">${esc(project.title)}</h1>
    <p class="lede">${esc(project.summary)}</p>
    ${metaHTML(project)}
    ${galleryHTML(project)}
    ${project.problem ? `<h4>The problem</h4><p>${esc(project.problem)}</p>` : ""}
    ${project.video ? `<h4>Video preview</h4><video class="pvideo" controls muted playsinline preload="metadata" src="${esc(project.video)}"></video>` : ""}
    <h4>What I did</h4>
    <ul class="did">${listItems(project.did)}</ul>
    ${project.tricky ? `<h4>A tricky part</h4><div class="tricky"><p><strong>The issue:</strong> ${esc(project.tricky.issue)}</p><p><strong>How I solved it:</strong> ${esc(project.tricky.fix)}</p></div>` : ""}
    ${project.result ? `<h4>The result</h4><p>${esc(project.result)}</p>` : ""}
    ${project.next ? `<h4>What I'd improve next</h4><p>${esc(project.next)}</p>` : ""}
    <ul class="tags">${listItems(project.tags)}</ul>
    ${linksHTML(project, "dact")}
    <nav class="pn" aria-label="More projects">
      ${prev ? `<a href="#/project/${index - 1}">&larr; ${esc(prev.title)}</a>` : "<span></span>"}
      ${next ? `<a href="#/project/${index + 1}">${esc(next.title)} &rarr;</a>` : "<span></span>"}
    </nav>`;
}

// Switch screenshot
els.detail.addEventListener("click", (e) => {
  const thumb = e.target.closest(".th");
  if (!thumb) return;
  $("gmain").parentNode.scrollTop = 0;
  $("gmain").src = thumb.dataset.u;
  $("gmain").alt = thumb.dataset.a;
  els.detail.querySelectorAll(".th").forEach((t) => t.setAttribute("aria-pressed", t === thumb));
});

/* Each project has its own page: #/project/2. Back and forward buttons work, and the link can be shared. */
const BASE_TITLE = document.title;

/* Move keyboard and screen-reader focus to the new page's heading */
function focusHeading(heading) {
  if (!heading) return;
  heading.tabIndex = -1;
  heading.focus({ preventScroll: true });
}
/* Where you were in a list when you opened a project, so "Back" can return there */
let listSpot = null;
if ("scrollRestoration" in history) history.scrollRestoration = "manual";

function route(event) {
  const from = event && event.oldURL ? new URL(event.oldURL).hash : null;
  const fromProject = from !== null && from.startsWith("#/project/");
  const m = location.hash.match(/^#\/project\/(\d+)$/);
  const project = m && PROJECTS[m[1]];
  const isAll = location.hash === "#/projects";
  if (project && from !== null && !fromProject) {
    // Read the position now, while the list is still on screen
    listSpot = { hash: from, y: scrollY, card: location.hash };
  }
  [...els.main.children].forEach((el) => {
    if (el !== els.detail && el !== els.all) el.hidden = !!project || isAll;
  });
  els.detail.hidden = !project;
  els.all.hidden = !isAll;
  if (!project && fromProject && listSpot && location.hash === listSpot.hash) {
    // Back to the list you came from: same scroll position, same card
    document.title = isAll ? "All projects — Ong" : BASE_TITLE;
    const restore = () => scrollTo({ top: listSpot.y, behavior: "instant" });
    restore();
    requestAnimationFrame(restore); // the browser's own Back button can move the page after this runs
    const card = [...document.querySelectorAll(`.card-link[href="${listSpot.card}"]`)].find((a) => a.offsetParent);
    if (card) card.focus({ preventScroll: true });
  } else if (isAll) {
    document.title = "All projects — Ong";
    scrollTo(0, 0);
    focusHeading(els.all.querySelector("h1"));
  } else if (project) {
    els.detail.innerHTML = detailHTML(project, Number(m[1]));
    document.title = `${project.title} — Ong`;
    scrollTo(0, 0);
    focusHeading($("dtitle"));
  } else {
    document.title = BASE_TITLE;
    const target = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView();
  }
}
addEventListener("hashchange", changePage);

/* The card screenshot grows into the project page image (and shrinks back on the way out).
   Browsers without view transitions just switch pages as before. */
function changePage(event) {
  const oldHash = new URL(event.oldURL).hash;
  const isProject = (hash) => hash.startsWith("#/project/");
  const opening = isProject(location.hash) && !isProject(oldHash);
  const closing = isProject(oldHash) && !isProject(location.hash);
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches || !(opening || closing)) {
    route(event);
    return;
  }
  const cardShot = (hash) =>
    [...document.querySelectorAll(`.card-link[href="${hash}"]`)]
      .map((link) => link.closest(".card").querySelector(".shot"))
      .find((shot) => shot.offsetParent);   // the one that is on screen, not in a hidden list
  const bigImage = () => $("gmain") && $("gmain").parentNode;
  const name = (el) => { if (el) el.style.viewTransitionName = "project-shot"; return el; };

  const from = name(opening ? cardShot(location.hash) : bigImage());
  let to;
  const transition = document.startViewTransition(async () => {
    if (from) from.style.viewTransitionName = "";
    route(event);
    to = from && name(opening ? bigImage() : cardShot(oldHash));
    // wait briefly for the big image, so it doesn't grow as an empty box
    if (opening && $("gmain")) await Promise.race([$("gmain").decode().catch(() => {}), new Promise((done) => setTimeout(done, 300))]);
  });
  transition.finished.finally(() => { if (to) to.style.viewTransitionName = ""; });
}

/* Left / right arrow keys move between projects on a project page */
document.addEventListener("keydown", (e) => {
  if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
  if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
  if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable) return;

  const m = location.hash.match(/^#\/project\/(\d+)$/);
  if (!m) return;
  const target = Number(m[1]) + (e.key === "ArrowRight" ? 1 : -1);
  if (PROJECTS[target]) location.hash = `#/project/${target}`;
});


/* ---------- Experience, education, skills ---------- */

$("work").innerHTML = WORK.map((job) => `
  <div class="item">
    <h4>${esc(job.role)}${job.org ? ", " + esc(job.org) : ""}</h4>
    <p class="when">${esc(job.when)}</p>
    <ul>${listItems(job.did)}</ul>
  </div>`).join("");

$("edu").innerHTML = EDUCATION.map((course) => `
  <div class="item">
    <h4>${esc(course.org)}</h4>
    <p class="when">${esc(course.when)}</p>
    <p class="sub">${esc(course.what)}</p>
    ${course.note ? `<p class="note">${esc(course.note)}</p>` : ""}
  </div>`).join("");

$("cert").innerHTML = CERTIFICATIONS.map((group) => `
  <div class="item">
    <h4>${esc(group.org)}</h4>
    <ul>${listItems(group.items)}</ul>
  </div>`).join("");

$("chips").innerHTML = SKILLS.map((group) => `
  <div${group.core ? ' class="core"' : ""}>
    <h3>${esc(group.group)}</h3>
    <ul>${listItems(group.items)}</ul>
  </div>`).join("");


/* Questions are shown under their "group", with the first one in each group open */
$("faqList").innerHTML = [...new Set(FAQ.map((item) => item.group))].map((group) => `
  <div class="faq-group">
    <h3>${esc(group)}</h3>
    <div>${FAQ.filter((item) => item.group === group).map((item, i) => `
      <details class="faq-item"${i === 0 ? " open" : ""}>
        <summary>${esc(item.q)}</summary>
        <p>${esc(item.a)}</p>
      </details>`).join("")}
    </div>
  </div>`).join("");

/* Slide answers open and closed (skipped if the visitor prefers reduced motion) */
$("faqList").addEventListener("click", (e) => {
  const summary = e.target.closest("summary");
  if (!summary || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  e.preventDefault();

  const item = summary.parentElement;
  const opening = !item.open || item.classList.contains("closing");
  const from = item.offsetHeight;                // read first, so a second click reverses smoothly
  item.getAnimations().forEach((a) => a.cancel());
  item.classList.toggle("closing", !opening);
  item.open = true;                              // stays open while it slides shut
  const to = opening ? item.offsetHeight : summary.offsetHeight + item.offsetHeight - item.clientHeight;  // include the card border

  item.style.overflow = "hidden";
  item.animate({ height: [`${from}px`, `${to}px`] }, { duration: 280, easing: "ease" }).onfinish = () => {
    item.open = opening;
    item.classList.remove("closing");
    item.style.overflow = "";
  };
});


/* ---------- Hero title: loops between the roles, pauses while the mouse is over it ---------- */

if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const role = $("role");
  const titles = ["WordPress developer", "Website developer"];
  let i = 0;
  setInterval(() => {
    if (role.matches(":hover")) return;
    role.classList.add("out");
    setTimeout(() => { role.textContent = titles[++i % titles.length]; role.classList.remove("out"); }, 250);
  }, 2500);
}


/* ---------- Availability badge ---------- */

if (AVAILABILITY) {
  $("availText").textContent = AVAILABILITY;
  $("avail").hidden = false;
}


/* ---------- Copy email button ---------- */

$("copy").addEventListener("click", async () => {
  const email = $("mail").textContent;
  const note = $("copyNote");
  try {
    await navigator.clipboard.writeText(email);
    note.textContent = `Copied ${email}`;
  } catch (err) {
    // clipboard is blocked (e.g. a plain http page): select the address so it can be copied by hand
    const range = document.createRange();
    range.selectNodeContents($("mail"));
    getSelection().removeAllRanges();
    getSelection().addRange(range);
    note.textContent = `Copy failed. The address is selected, press Ctrl+C or Cmd+C.`;
  }
});


/* ---------- Start ---------- */

setupBrowser({ typesEl: els.types, catsEl: els.categories, gridEl: els.grid });
setupBrowser({ typesEl: $("hTypes"), catsEl: $("hFilters"), gridEl: $("featured"), limit: FEATURED_COUNT });
$("stat-projects").textContent = PROJECTS.length;
$("stat-years").textContent = yearsWorked() + "+";
route();


/* ---------- Motion: scroll reveal, progress bar, active nav link, cursor effects ---------- */

(function () {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (reduce || !("IntersectionObserver" in window)) return;

  const root = document.documentElement;
  root.classList.add("js");

  /* Reveal on scroll: titles, intro text, cards and list items fade up as they appear */
  const groups = [
    ".divider, .title, .sub, .filters, .principle, .service, .step, .mail, .copy-note, #contact .btns",
    "#work > *, #edu > *, #cert > *, #chips > *, #faqList > *",
  ];
  groups.forEach((selector, g) => {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.dataset.r = "";
      if (g === 1) el.style.setProperty("--d", (i % 4) * 0.08 + "s");
    });
  });
  document.querySelectorAll(".principle").forEach((el, i) => el.style.setProperty("--d", i * 0.1 + "s"));

  const reveal = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        reveal.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  document.querySelectorAll("[data-r]").forEach((el) => reveal.observe(el));

  /* Project cards are built by JavaScript (and rebuilt when you change a filter),
     so watch the grids and give each new card the same fade-up, one after another */
  function revealCards(grid) {
    grid.querySelectorAll(".card:not([data-r])").forEach((card, i) => {
      card.dataset.r = "";
      card.style.setProperty("--d", (i % 6) * 0.08 + "s");
      reveal.observe(card);
    });
  }
  ["featured", "grid"].forEach((id) => {
    const grid = document.getElementById(id);
    if (!grid) return;
    revealCards(grid);
    new MutationObserver(() => revealCards(grid)).observe(grid, { childList: true });
  });

  /* Background: code symbols drift up and small stars twinkle */
  const sky = document.createElement("div");
  sky.className = "sky";
  sky.setAttribute("aria-hidden", "true");
  const small = innerWidth < 700;
  const symbols = ["</>", "{ }", "( )", ";", "#", "=>", "[ ]", "*"];
  const random = (min, max) => min + Math.random() * (max - min);
  function addToSky(className, text, styles) {
    const el = document.createElement("span");
    el.className = className;
    el.textContent = text;
    Object.entries(styles).forEach(([name, value]) => el.style.setProperty(name, value));
    sky.appendChild(el);
  }
  const symbolCount = small ? 7 : 16;
  for (let i = 0; i < symbolCount; i++) {
    const time = random(22, 42);
    addToSky("sym", symbols[i % symbols.length], {
      left: ((i + random(0.1, 0.9)) / symbolCount) * 100 + "%", // spread across the width
      "font-size": random(14, 30) + "px",
      "animation-duration": time + "s",
      "animation-delay": -random(0, time) + "s", // already on screen when the page opens
    });
  }
  for (let i = 0; i < (small ? 18 : 45); i++) {
    addToSky("star", "", {
      left: random(0, 100) + "%",
      top: random(0, 100) + "%",
      "animation-duration": random(2.5, 6) + "s",
      "animation-delay": -random(0, 6) + "s",
    });
  }
  document.body.prepend(sky);

  /* Nav bar: soft shadow after you scroll a little */
  const navBar = document.querySelector(".nav");
  const onScrollNav = () => navBar && navBar.classList.toggle("scrolled", scrollY > 12);
  addEventListener("scroll", onScrollNav, { passive: true });
  onScrollNav();

  /* Scroll progress bar */
  const bar = document.createElement("div");
  bar.className = "progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);
  let ticking = false;
  function updateBar() {
    const max = root.scrollHeight - innerHeight;
    bar.style.transform = "scaleX(" + (max > 0 ? Math.min(scrollY / max, 1) : 0) + ")";
    ticking = false;
  }
  addEventListener("scroll", () => {
    if (!ticking) { ticking = true; requestAnimationFrame(updateBar); }
  }, { passive: true });
  updateBar();

  /* Highlight the nav link for the section on screen */
  const links = [...document.querySelectorAll('.nav nav a[href^="#"]:not(.navbtn)')];
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  links.forEach((a) => {
    const section = document.querySelector(a.getAttribute("href"));
    if (section) spy.observe(section);
  });

  /* Stats count up from 0 when they scroll into view (text like "[X]+" is left alone) */
  function countUp(el) {
    const m = el.textContent.trim().match(/^(\d+)(.*)$/);
    if (!m) return;
    const end = Number(m[1]), tail = m[2], start = performance.now(), duration = 1200;
    (function tick(now) {
      const p = Math.min((now - start) / duration, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + tail;
      if (p < 1) requestAnimationFrame(tick);
    })(start);
  }
  const counter = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      counter.unobserve(entry.target);
      countUp(entry.target);
    });
  }, { threshold: 0.6 });
  document.querySelectorAll(".stats dd").forEach((el) => counter.observe(el));

  if (!fine) return;

  /* Spotlight follows the cursor over cards */
  document.addEventListener("pointermove", (e) => {
    const el = e.target.closest && e.target.closest(".card, .principle");
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", e.clientX - r.left + "px");
    el.style.setProperty("--my", e.clientY - r.top + "px");
  });

  /* Project cards lean toward the cursor (the CSS "rotate" property, so the hover lift still works) */
  let tilted = null;
  document.addEventListener("pointermove", (e) => {
    const card = e.target.closest && e.target.closest(".card");
    if (tilted && tilted !== card) tilted.style.rotate = "";
    tilted = card;
    if (!card) return;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.rotate = `${-y} ${x} 0 ${Math.hypot(x, y) * 12}deg`;
  });
  document.documentElement.addEventListener("pointerleave", () => { if (tilted) tilted.style.rotate = ""; });

  /* Background code symbols move away from the cursor */
  const symbolsOnPage = [...sky.querySelectorAll(".sym")];
  const REACH = 140; // how close the mouse gets before a symbol moves, in px
  let mouse = null;
  function repel() {
    symbolsOnPage.forEach((el) => {
      const r = el.getBoundingClientRect();
      const [ox, oy] = (el.style.translate || "0px 0px").split(" ").map(parseFloat);
      // where the symbol would be if it had not been pushed
      const dx = r.left + r.width / 2 - ox - mouse.x;
      const dy = r.top + r.height / 2 - (oy || 0) - mouse.y;
      const d = Math.hypot(dx, dy) || 1;
      const push = Math.max(0, REACH - d) * 0.7;
      el.style.translate = `${(dx / d) * push}px ${(dy / d) * push}px`;
      el.classList.toggle("near", push > 0);
    });
    mouse = null;
  }
  document.addEventListener("pointermove", (e) => {
    if (!mouse) requestAnimationFrame(repel);
    mouse = { x: e.clientX, y: e.clientY };
  });
})();


/* Current year in the footer */
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();


/* ---------- Mobile menu (hamburger) ---------- */
(function () {
  const toggle = document.querySelector(".navtoggle");
  const menu = $("mainnav");
  if (!toggle || !menu) return;

  const setOpen = (open) => {
    menu.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Close menu" : "Menu");
  };

  toggle.addEventListener("click", () => setOpen(!menu.classList.contains("open")));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".nav")) setOpen(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { setOpen(false); toggle.focus(); }
  });
  matchMedia("(min-width: 821px)").addEventListener("change", (e) => { if (e.matches) setOpen(false); });
})();


/* ---------- Contact: message builder ---------- */

function writeBrief(need) {
  const message = "Hi Ong, I need help with " + need + ". Can we talk about it?";
  document.getElementById("needText").textContent = need;
  if (WHATSAPP) document.getElementById("sendWa").href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(message);
  document.getElementById("sendMail").href =
    "mailto:" + EMAIL + "?subject=" + encodeURIComponent("Website enquiry") + "&body=" + encodeURIComponent(message);
}

document.getElementById("needs").addEventListener("click", (e) => {
  const picked = e.target.closest("[data-need]");
  if (!picked) return;
  document.querySelectorAll("#needs button").forEach((b) => b.setAttribute("aria-pressed", b === picked));
  writeBrief(picked.dataset.need);
});

writeBrief("a new WordPress site");


/* ---------- Hero window: a live demo site at desktop, tablet or phone width ---------- */
(function () {
  const sites = PROJECTS.filter((p) => p.url);
  const view = $("winView"), frame = $("winFrame");
  const device = $("winDevice"), screen = $("winScreen");
  const siteButtons = $("winSites"), sizeButtons = $("winSizes");
  const SHAPES = { 1280: ["laptop", 1.6], 768: ["tablet", 0.75], 390: ["phone", 0.49] };   // frame, width / height
  let width = 1280;

  const press = (group, chosen) =>
    [...group.children].forEach((b) => b.setAttribute("aria-pressed", b === chosen));

  // The site is drawn at the real device width, then scaled down to fit the box
  function fit() {
    const [name, ratio] = SHAPES[width];
    // 16px is the frame border; the laptop also needs room for its base
    const maxW = view.clientWidth - (name === "laptop" ? 48 : 16);
    const w = Math.min(maxW, (view.clientHeight - 32) * ratio);
    device.className = "device " + name;
    screen.style.width = w + "px";
    screen.style.height = w / ratio + "px";
    frame.style.width = width + "px";
    frame.style.height = width / ratio + "px";
    frame.style.transform = `scale(${w / width})`;
    press(sizeButtons, sizeButtons.querySelector(`[data-w="${width}"]`));
  }
  function show(i) {
    frame.src = sites[i].url;
    $("winOpen").href = sites[i].url;
    press(siteButtons, siteButtons.children[i]);
  }

  siteButtons.innerHTML = sites.map((p) => `<button type="button">${esc(p.title)}</button>`).join("");
  [...siteButtons.children].forEach((b, i) => b.addEventListener("click", () => show(i)));
  [...sizeButtons.children].forEach((b) => b.addEventListener("click", () => { width = +b.dataset.w; fit(); }));
  new ResizeObserver(fit).observe(view);
  show(0);

  /* Auto demo: loops through the devices, pauses while the visitor is using the preview */
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const order = [1280, 768, 390];
    const win = view.closest(".win");
    let timer;
    const stop = () => clearInterval(timer);
    const start = () => {
      stop();
      timer = setInterval(() => {
        width = order[(order.indexOf(width) + 1) % order.length];
        fit();
      }, 3500);
    };
    // pointerenter also covers scrolling inside the demo, which sends no events to this page
    ["pointerenter", "pointerdown", "focusin"].forEach((type) => win.addEventListener(type, stop));
    ["pointerleave", "focusout"].forEach((type) => win.addEventListener(type, start));
    start();
  }
})();


/* ---------- Project cards: hovering scrolls through the screenshots ---------- */
if (matchMedia("(hover: hover) and (pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.addEventListener("pointerover", (e) => {
    const card = e.target.closest(".card");
    if (!card || card.contains(e.relatedTarget)) return;   // only when the mouse first enters
    const link = card.querySelector(".card-link");
    const project = PROJECTS[link.getAttribute("href").split("/").pop()];
    if (!project || !project.shots) return;

    const peek = document.createElement("div");
    peek.className = "peek";
    peek.innerHTML = project.shots.map((url) => `<img src="${esc(url)}" alt="">`).join("");
    const shot = card.querySelector(".shot");
    shot.appendChild(peek);
    card.addEventListener("pointerleave", () => peek.remove(), { once: true });

    Promise.all([...peek.children].map((img) => img.decode().catch(() => {}))).then(() => {
      const distance = peek.scrollHeight - shot.clientHeight;
      if (!peek.isConnected || distance <= 0) return;
      peek.animate({ transform: ["translateY(0)", `translateY(-${distance}px)`] },
        { duration: distance * 9, delay: 300, fill: "forwards" });   // 9ms per pixel
    });
  });
}


/* ---------- Project page: click a screenshot to see it full screen ---------- */
(function () {
  const box = document.createElement("dialog");
  box.className = "zoom";
  box.setAttribute("aria-label", "Screenshot viewer");
  box.innerHTML = `<img alt="">
    <button type="button" class="zoom-close" aria-label="Close">&times;</button>
    <button type="button" class="zoom-prev" aria-label="Previous screenshot">&larr;</button>
    <button type="button" class="zoom-next" aria-label="Next screenshot">&rarr;</button>`;
  document.body.appendChild(box);
  const big = box.querySelector("img");
  const thumbs = () => [...els.detail.querySelectorAll(".th")];

  function show() {
    big.src = $("gmain").src;
    big.alt = $("gmain").alt;
  }
  function step(by) {
    const list = thumbs();
    const now = list.findIndex((t) => t.getAttribute("aria-pressed") === "true");
    list[(now + by + list.length) % list.length].click();   // the thumbnails stay in step
    show();
  }

  els.detail.addEventListener("click", (e) => {
    if (e.target.id !== "gmain") return;
    show();
    box.showModal();
  });
  box.addEventListener("click", (e) => {
    if (e.target.closest(".zoom-prev")) step(-1);
    else if (e.target.closest(".zoom-next")) step(1);
    else if (e.target !== big) box.close();   // the close button or the dark background
  });
  box.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.stopPropagation();   // don't also switch to another project
    e.preventDefault();
    step(e.key === "ArrowRight" ? 1 : -1);
  });
  // Enter on the focused screenshot opens it too
  els.detail.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.classList.contains("gview")) $("gmain").click();
  });
  addEventListener("hashchange", () => box.close());
})();
