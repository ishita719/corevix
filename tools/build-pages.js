// Writes every HTML page. Edit the details below, then run:  node tools/build-pages.js
const fs = require("fs"), path = require("path");
process.chdir(path.join(__dirname, ".."));

/* ---- Company details ---------------------------------------------------- */
const EMAIL = "corevixenterprises@gmail.com";
const PHONE = "+91 94787 05865";
const WHATSAPP = "";   // digits only with country code, e.g. "919478705865". Empty = hidden.
const SITE = "";       // live address, e.g. "https://example.com". Adds canonical links and a sitemap.
const BRAND = "Corevix Enterprises";
const ADDR = "GS-182, Ground Floor, Malibu Town, Sector 47, Gurugram";
/* -------------------------------------------------------------------------- */

const TEL = "tel:" + PHONE.replace(/[^\d+]/g, "");
const MAP = "https://www.google.com/maps/search/?api=1&amp;query=" + encodeURIComponent(ADDR + ", India");
const LEDE = "Corevix Enterprises delivers dedicated technical support, scalable back-office operations, and modern digital solutions tailored for overseas corporate clients.";

const logo = (ink, sub, dot) => `<svg viewBox="0 0 262 64" role="img" aria-label="${BRAND}"><path d="M48.85 46.14 A22 22 0 1 1 48.85 17.86" fill="none" stroke="${ink}" stroke-width="9" stroke-linecap="round"/><circle cx="32" cy="32" r="7" fill="#FF7A1A"/><circle cx="59" cy="32" r="3.6" fill="${dot}"/><text x="82" y="36" font-family="Sora, 'Segoe UI', Arial, sans-serif" font-weight="600" font-size="38" letter-spacing="-0.8" fill="${ink}">corevix</text><text x="84" y="53" font-family="Inter, 'Segoe UI', Arial, sans-serif" font-weight="600" font-size="8.6" letter-spacing="3.5" fill="${sub}">ENTERPRISES</text></svg>`;

/* ---- Scenes: drawn in their finished, tidy state. main.js scatters and reassembles them. ---- */
let seed = 7;
const rnd = (a, b) => { seed = (seed * 16807) % 2147483647; return Math.round(a + (b - a) * seed / 2147483647); };
const f = () => `data-f="${rnd(-190, 190)},${rnd(-150, 150)},${rnd(-150, 150)}"`;
const rect = (x, y, w, h, c, extra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" ${extra}/>`;
const scenes = {
  ops() {
    let s = "";
    for (let r = 0; r < 6; r++) {
      const y = 62 + r * 56;
      s += rect(60, y + 40, 480, 2, "#0B1F3A");
      s += rect(60, y, 26, 26, r % 3 === 1 ? "#FF7A1A" : "#A9E2DE", f());
      s += rect(106, y, [190, 150, 210, 170, 130, 200][r], 26, "#fff", f());
      s += rect(340, y, [70, 90, 60, 90, 80, 50][r], 26, "#A9E2DE", f());
      s += rect(460, y, [80, 50, 66, 40, 80, 58][r], 26, "#0B1F3A", f());
    }
    return s;
  },
  support() {
    return `<path class="cable" fill="none" stroke="#0B1F3A" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" d="M130 230 Q300 330 466 230"/>
<g><rect x="20" y="160" width="130" height="96" fill="#0B1F3A"/><rect class="screen" x="30" y="170" width="110" height="76" fill="#fff"/><path class="tick" d="M64 208l15 15 28-32" fill="none" stroke="#0E7C86" stroke-width="10"/><path d="M62 256h46v20H62zM44 276h82v9H44z" fill="#0B1F3A"/></g>
<g><path d="M462 130h118v176H462z" fill="#0B1F3A"/>${[0, 1, 2].map(i => `<path d="M476 ${148 + i * 52}h90v36h-90z" fill="#fff"/><path d="M486 ${163 + i * 52}h42v6h-42z" fill="#0B1F3A"/><circle class="led" cx="550" cy="${166 + i * 52}" r="6" fill="#0E7C86"/>`).join("")}</g>`;
  },
  web() {
    return `<path d="M50 46h500v350H50z" fill="none" stroke="#0B1F3A" stroke-width="6"/>${rect(50, 46, 500, 34, "#0B1F3A")}<circle cx="70" cy="63" r="5" fill="#fff"/><circle cx="88" cy="63" r="5" fill="#fff"/>`
      + rect(66, 96, 96, 284, "#0E7C86", f()) + [0, 1, 2, 3].map(i => rect(80, 116 + i * 32, [60, 48, 66, 40][i], 10, "#fff", f())).join("")
      + rect(178, 96, 356, 104, "#FF7A1A", f()) + rect(196, 116, 180, 16, "#0B1F3A", f()) + rect(196, 142, 120, 10, "#0B1F3A", f()) + rect(196, 164, 76, 22, "#fff", f())
      + rect(178, 216, 170, 164, "#A9E2DE", f()) + [40, 74, 58, 106, 90].map((h, i) => rect(194 + i * 29, 364 - h, 20, h, "#0B1F3A", f())).join("")
      + rect(364, 216, 170, 74, "#0B1F3A", f()) + rect(364, 306, 77, 74, "#0E7C86", f()) + rect(457, 306, 77, 74, "#A9E2DE", f());
  },
  auto() {
    const c = ["#A9E2DE", "#fff", "#FF7A1A"], d = [];
    for (let i = 0; i < 8; i++) d.push(`<rect class="dom" data-i="${i}" x="${34 + i * 54}" y="196" width="22" height="154" fill="${c[i % 3]}"/>`);
    return `<path d="M0 350h600v6H0z" fill="#0E7C86"/>${d.reverse().join("")}
<g><path class="mast" d="M566 356V150" stroke="#fff" stroke-width="6"/><g class="flag"><path d="M563 152h-84l18 27-18 27h84z" fill="#FF7A1A"/><path d="M514 178l10 10 20-22" fill="none" stroke="#0B1F3A" stroke-width="7"/></g></g>`;
  }
};
const scene = (k, load) => `<svg class="scene" data-scene="${k}"${load ? ' data-onload=""' : ""} viewBox="0 0 600 440" aria-hidden="true">${scenes[k]()}</svg>`;

/* ---- Content ---------------------------------------------------------------- */
const S = [
  { file: "back-end-operations.html", k: "ops", bg: "teal", nav: "Operations", name: "Back-End Operational Support",
    text: "Streamlined day-to-day business administration, data management, process coordination, and operational reporting tailored to international time zones.",
    h1: "Day-to-day operations, handled",
    items: [["Business administration", "The routine administrative work that keeps your business running, taken care of day to day."], ["Data management", "Business records entered, organised and kept up to date, so your team can rely on them."], ["Process coordination", "Tasks, handovers and follow-ups coordinated between your team and ours."], ["Operational reporting", "Regular reports that show what was done, what is in progress and what needs a decision."]],
    why: ["Built around your working day", "Our operational support is tailored to international time zones, so work moves forward on your schedule and your leadership can stay focused on growth."],
    work: ["Records and spreadsheets", "Document handling", "Task follow-ups", "Status updates", "Data checks", "Operational reports"], cta: "Hand over the day-to-day" },
  { file: "it-support.html", k: "support", bg: "saffron", nav: "IT support", name: "IT &amp; Technical Support",
    text: "Dedicated technical executives providing ongoing troubleshooting, system administration, and reliable helpdesk support.",
    h1: "Technical support your team can rely on",
    items: [["Dedicated technical executives", "Technical people assigned to your business who get to know your systems and your team."], ["Ongoing troubleshooting", "Technical issues investigated and worked through, not left to interrupt your team."], ["System administration", "Everyday administration of the systems and user accounts your business depends on."], ["Helpdesk support", "A dependable place for your people to raise technical questions and problems."]],
    why: ["An extension of your core team", "We take on critical technical workflows and digital infrastructure, so your in-house people can spend their time on the work that moves the business forward."],
    work: ["User support", "Issue tracking", "Account administration", "Software setup", "System checks", "Troubleshooting guides"], cta: "Give your team dependable support" },
  { file: "web-applications.html", k: "web", bg: "white", nav: "Web &amp; apps", name: "Web &amp; Application Solutions",
    text: "Design, development, and maintenance of custom business web portals and cloud-hosted applications built for modern workflows.",
    h1: "Portals and applications built for modern workflows",
    items: [["Design", "Clear screens and user journeys planned around how your people actually work."], ["Development", "Custom business web portals built to your requirements."], ["Cloud-hosted applications", "Applications hosted in the cloud, so your team can use them wherever they work."], ["Maintenance", "Updates, fixes and improvements after launch, so your software keeps working well."]],
    why: ["From first design to ongoing care", "The team that designs and develops your portal can also maintain it, so knowledge of your system stays in one place."],
    work: ["Client portals", "Employee portals", "Internal business tools", "Cloud applications", "Dashboards", "Maintenance and updates"], cta: "Plan your portal or application" },
  { file: "process-automation.html", k: "auto", bg: "navy", nav: "Automation", name: "Process &amp; Workflow Automation",
    text: "Setting up structured digital workspaces, documentation systems, and automated tracking to reduce manual overhead.",
    h1: "Less manual work, more structure",
    items: [["Structured digital workspaces", "One organised place for your team's work, files and conversations."], ["Documentation systems", "Processes written down and easy to find, so knowledge doesn't live in one person's head."], ["Automated tracking", "Progress and status recorded automatically instead of chased by hand."], ["Reduced manual overhead", "Repetitive steps removed from everyday workflows, so people can focus on better work."]],
    why: ["Process discipline, built in", "We look at how work moves through your business today, then set up the structure and tracking that help it move with less effort."],
    work: ["Shared workspaces", "Process documents", "Task tracking", "Automatic reminders", "Approval steps", "Status dashboards"], cta: "Reduce the manual overhead" }
];
const steps = [["Understand", "We learn how your business runs and where you need support."], ["Plan", "We agree the scope, the working hours and who does what."], ["Set up", "Access, workspaces and documentation are put in place."], ["Deliver", "We handle the work day to day, as an extension of your team."], ["Improve", "We report on progress and refine the process with you."]];
const faq = [["What does Corevix Enterprises do?", "We provide IT services and back-end operational support for overseas corporate clients. That covers day-to-day operations, technical support, web and application development, and process automation."],
  ["Where are you based?", `We are headquartered in Gurugram, India. Our registered address is ${ADDR}.`],
  ["Who do you work with?", "International businesses that want dependable technical and operational support behind their core team."],
  ["Can you work with our time zone?", "Yes. Our back-end operational support is tailored to international time zones. Tell us the hours you need covered and we'll plan around them."],
  ["Is Corevix a registered business?", "Yes. Corevix Enterprises is registered as an MSME and is a GST-compliant enterprise. The company was founded in June 2026."],
  ["Can we start with one service?", "Yes. Get in touch about whichever service you need first, and we can discuss the others when they become useful to you."]];
const cities = [["New York", "America/New_York"], ["London", "Europe/London"], ["Dubai", "Asia/Dubai"], ["Gurugram", "Asia/Kolkata"], ["Sydney", "Australia/Sydney"]];

/* ---- Page shell ------------------------------------------------------------- */
function page(file, title, desc, main) {
  const links = [["index.html", "Home"], ...S.map(s => [s.file, s.nav]), ["about.html", "About"], ["contact.html", "Contact"]];
  const org = { "@context": "https://schema.org", "@type": "Organization", name: BRAND, foundingDate: "2026-06", email: EMAIL, telephone: PHONE, description: "IT services and back-end operational support for overseas corporate clients.", address: { "@type": "PostalAddress", streetAddress: "GS-182, Ground Floor, Malibu Town, Sector 47", addressLocality: "Gurugram", addressCountry: "IN" } };
  fs.writeFileSync(file, `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${title}</title>
  <meta name="description" content="${desc}">${SITE && file !== "404.html" ? `\n  <link rel="canonical" href="${SITE}/${file === "index.html" ? "" : file}">` : ""}
  <meta name="theme-color" content="#A9E2DE">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${BRAND}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${desc}">
  <meta property="og:image" content="${SITE ? SITE + "/" : ""}assets/img/og-image.png">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
  <link rel="icon" href="assets/img/favicon-32.png" sizes="32x32" type="image/png">
  <link rel="apple-touch-icon" href="assets/img/apple-touch-icon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..800&amp;display=swap">
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Sora:wght@600&amp;family=Inter:wght@600&amp;text=corevixENTRPIS&amp;display=swap">
  <link rel="stylesheet" href="assets/css/styles.css">${file === "index.html" ? `\n  <script type="application/ld+json">${JSON.stringify(org)}</script>` : ""}
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  <header class="rail">
    <a class="logo" href="index.html" aria-label="${BRAND} home">${logo("#0B1F3A", "#33435A", "#0E7C86")}</a>
    <button class="menu-btn" type="button" aria-controls="menu" aria-expanded="false">Menu</button>
    <div class="menu" id="menu">
      <nav aria-label="Main">
${links.map(([h, t]) => `        <a href="${h}"${h === file ? ' aria-current="page"' : ""}>${t}</a>`).join("\n")}
      </nav>
      <div class="rail-contact">
        <a href="${TEL}">${PHONE}</a>
        <a href="mailto:${EMAIL}">${EMAIL}</a>${WHATSAPP ? `\n        <a href="https://wa.me/${WHATSAPP}" target="_blank" rel="noopener">WhatsApp</a>` : ""}
      </div>
    </div>
  </header>

  <main id="main">
${main}
  </main>

  <footer class="foot navy">
    <div class="foot-cols">
      <div><h2>Services</h2>${S.map(s => `<a href="${s.file}">${s.name}</a>`).join("")}</div>
      <div><h2>Company</h2><a href="about.html">About us</a><a href="index.html#how-it-works">How we work</a><a href="index.html#faq">Questions</a><a href="contact.html">Contact</a></div>
      <div><h2>Reach us</h2><a href="${TEL}">${PHONE}</a><a href="mailto:${EMAIL}">${EMAIL}</a><p>GS-182, Ground Floor, Malibu Town,<br>Sector 47, Gurugram, India</p></div>
    </div>
    <div class="giant" aria-hidden="true">${[..."Corevix"].map(c => `<span>${c}</span>`).join("")}</div>
    <p class="legal">© 2026 ${BRAND}. MSME registered and GST compliant.</p>
  </footer>
  <script src="assets/js/main.js" defer></script>
</body>
</html>
`);
}

const cta = h => `
    <section class="cta saffron">
      <h2 class="stretch">${h}</h2>
      <div class="cta-links"><a class="btn" href="contact.html">Send an enquiry</a><a class="big-link" href="${TEL}">${PHONE}</a><a class="big-link" href="mailto:${EMAIL}">${EMAIL}</a></div>
    </section>`;
const rows = a => `<div class="rows">${a.map(([h, p, href]) => href ? `<a class="row" href="${href}"><h3>${h}</h3><p>${p}</p></a>` : `<div class="row"><h3>${h}</h3><p>${p}</p></div>`).join("")}</div>`;

page("index.html", "Corevix Enterprises | IT Services &amp; Back-End Operations", LEDE, `
    <section class="hero aqua">
      <h1 class="stretch">Reliable IT Services &amp; Back-End Operations for Global Businesses</h1>
      <div class="hero-row">
        <p>${LEDE}</p>
        <div class="btns"><a class="btn" href="contact.html">Talk to us</a><a class="btn btn-line" href="#services">See our services</a></div>
      </div>
      <div class="sorter">
        <canvas role="img" aria-label="Animation: the Corevix logo collects scattered paperwork, support tickets, app windows and gears, and sorts them into four tidy stacks."></canvas>
        <div class="core-handle" title="Drag the logo"></div>
        <p class="hint">Drag the logo to sort the work yourself</p>
        <button class="pause" type="button" aria-pressed="false">Pause</button>
      </div>
    </section>

    <section class="say white">
      <p class="fill">We act as an extension of your core team, handling critical technical workflows, operational administration, and digital infrastructure so your leadership can stay focused on growth.</p>
    </section>

    <div id="services">
${S.map(s => `      <section class="panel" aria-label="${s.name}">
        <div class="panel-in ${s.bg}">
          <div class="panel-copy">
            <h2>${s.name}</h2>
            <p>${s.text}</p>
            <ul>${s.items.map(i => `<li>${i[0]}</li>`).join("")}</ul>
            <a class="btn" href="${s.file}">More about ${s.nav === "IT support" ? "IT support" : s.nav.toLowerCase()}</a>
          </div>
          ${scene(s.k)}
        </div>
      </section>`).join("\n")}
    </div>

    <section class="zones aqua" id="time-zones">
      <div class="zones-head">
        <h2 class="stretch">Support that fits your time zone</h2>
        <p>Slide the line through the day to see how office hours around the world meet ours in Gurugram.</p>
      </div>
      <div class="band">
${cities.map(([c, z]) => `        <div class="city${c === "Gurugram" ? " home" : ""}" data-tz="${z}"><b>${c}</b><div class="day"></div><span class="t">--:--</span></div>`).join("\n")}
        <div class="scrub"><i></i><input id="hour" type="range" min="0" max="1439" step="1" value="720" aria-label="Time of day in Gurugram"></div>
      </div>
      <p class="band-note"><span><i></i>Office hours, 9 am to 6 pm local time</span><span><i class="open"></i>Open at the time you picked</span><button class="now" type="button">Back to now</button></p>
    </section>

    <section class="how white" id="how-it-works">
      <h2 class="stretch">How we work with you</h2>
      <div class="slats">
${steps.map(([h, p], i) => `        <div class="slat${i ? "" : " on"}"><button type="button" aria-expanded="${!i}">${h}</button><p>${p}</p></div>`).join("\n")}
      </div>
    </section>

    <section class="faq white" id="faq">
      <h2 class="stretch">Questions, answered</h2>
      <div>
${faq.map(([q, a]) => `        <details><summary>${q}</summary><p>${a}</p></details>`).join("\n")}
      </div>
    </section>
${cta("Let your leadership focus on growth")}`);

for (const s of S) page(s.file, `${s.name} | ${BRAND}`, s.text, `
    <section class="top ${s.bg}">
      <div><h1 class="stretch">${s.h1}</h1><p>${s.text}</p><a class="btn" href="contact.html">Talk to us</a></div>
      ${scene(s.k, 1)}
    </section>
    <section class="list ${s.bg === "white" ? "aqua" : "white"}">
      <h2 class="stretch">What's included</h2>
      ${rows(s.items)}
    </section>
    <section class="why ${s.bg === "navy" ? "aqua" : "navy"}">
      <div><h2 class="stretch">${s.why[0]}</h2><p>${s.why[1]}</p></div>
      <div><h3>Typical work includes</h3><ul>${s.work.map(w => `<li>${w}</li>`).join("")}</ul></div>
    </section>
    <section class="list white">
      <h2 class="stretch">Our other services</h2>
      ${rows(S.filter(o => o !== s).map(o => [o.name, o.text, o.file]))}
    </section>
${cta(s.cta)}`);

page("about.html", `About Us | ${BRAND}`, "Founded in June 2026 and headquartered in Gurugram, India, Corevix Enterprises is an IT services and back-end operational support firm for international businesses.", `
    <section class="top teal solo">
      <div><h1 class="stretch">Built to help international businesses run smoother and scale faster</h1>
      <p>Founded in June 2026 and headquartered in Gurugram, India, Corevix Enterprises is an IT services and back-end operational support firm.</p></div>
    </section>
    <section class="say white"><p class="fill">We act as an extension of your core team, handling critical technical workflows, operational administration, and digital infrastructure so your leadership can stay focused on growth. Registered as an MSME and GST-compliant enterprise, we combine process discipline with responsive, client-first delivery.</p></section>
    <section class="list aqua">
      <h2 class="stretch">Company details</h2>
      ${rows([["Company name", BRAND], ["Founded", "June 2026"], ["Nature of business", "IT services and back-end operational support for overseas corporate clients"], ["Registration", "MSME registered and GST compliant"], ["Registered address", ADDR]])}
    </section>
    <section class="list white">
      <h2 class="stretch">What we take care of</h2>
      ${rows(S.map(o => [o.name, o.text, o.file]))}
    </section>
${cta("Let's talk about your operations")}`);

page("contact.html", `Contact | ${BRAND}`, "Talk to Corevix Enterprises about back-end operational support, IT support, web and application solutions, or process automation.", `
    <section class="top aqua solo">
      <div><h1 class="stretch">Tell us what you need</h1>
      <div class="reach"><a class="big-link" href="${TEL}">${PHONE}</a><a class="big-link" href="mailto:${EMAIL}">${EMAIL}</a></div></div>
    </section>
    <section class="contact white">
      <form id="enquiry" novalidate data-email="${EMAIL}" data-whatsapp="${WHATSAPP}">
        <div class="pair">
          <div class="field"><label for="name">Full name</label><input id="name" autocomplete="name" required aria-describedby="e-name"><span class="err" id="e-name">Please enter your name.</span></div>
          <div class="field"><label for="email">Email</label><input id="email" type="email" autocomplete="email" required aria-describedby="e-email"><span class="err" id="e-email">Please enter a valid email address.</span></div>
        </div>
        <div class="pair">
          <div class="field"><label for="company">Company (optional)</label><input id="company" autocomplete="organization"></div>
          <div class="field"><label for="country">Country (optional)</label><input id="country" autocomplete="country-name"></div>
        </div>
        <fieldset class="field" id="interest"><legend>What do you need help with?</legend>
          <div class="picks">${[...S.map(s => s.name), "Something else"].map((n, i) => `<label><input type="radio" name="interest" value="${n}"${i ? "" : " required"} aria-describedby="e-interest"><span>${n}</span></label>`).join("")}</div>
          <span class="err" id="e-interest">Please choose an option.</span></fieldset>
        <div class="field"><label for="message">How can we help?</label><textarea id="message" rows="5" required aria-describedby="e-message"></textarea><span class="err" id="e-message">Please tell us a little about what you need.</span></div>
        <div class="btns"><button class="btn" type="submit" value="email">Send by email</button>${WHATSAPP ? '<button class="btn btn-line" type="submit" value="whatsapp">Send on WhatsApp</button>' : ""}</div>
        <p class="note" role="status">Your enquiry opens in your own email app, ready for you to send.</p>
      </form>
      <aside><h2>Registered address</h2><p>${ADDR}, India</p><a href="${MAP}" target="_blank" rel="noopener">Open in Google Maps</a></aside>
    </section>`);

page("404.html", `Page not found | ${BRAND}`, "The page you are looking for could not be found.", `
    <section class="top saffron tall">
      <div><h1 class="stretch">This page came unplugged</h1><p>It has moved or doesn't exist. Check the address, or head back to the home page.</p><a class="btn" href="index.html">Go to the home page</a></div>
      ${scene("support", 1)}
    </section>`);

fs.writeFileSync("robots.txt", "User-agent: *\nAllow: /\n" + (SITE ? `\nSitemap: ${SITE}/sitemap.xml\n` : ""));
if (SITE) fs.writeFileSync("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${["", ...S.map(s => s.file), "about.html", "contact.html"].map(p => `  <url><loc>${SITE}/${p}</loc></url>`).join("\n")}\n</urlset>\n`);
