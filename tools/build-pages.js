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

/* ---- Service pictures, drawn finished. main.js plays each part over its data-t window (0 to 1). ---- */
const T = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.z || 14}" font-weight="${o.w || 500}" fill="${o.c || "#0B1F3A"}"${o.a ? ` text-anchor="${o.a}"` : ""}${o.x || ""}>${s}</text>`;
const A = (kind, a, b) => ` data-a="${kind}" data-t="${a},${b}"`;
const box = (x, y, w, h, c, r = 0, x2 = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"${x2}/>`;
// soft shadow from stacked shapes: lighter to animate than a blur filter
const shadow = (x, y, w, h, r) => [12, 10, 8, 6, 4, 2].map(g => box(x - g, y - g + 8, w + 2 * g, h + 2 * g, "#0B1F3A", r + g, ' opacity=".025"')).join("");
const card = (x, y, w, h) => shadow(x, y, w, h, 14) + box(x, y, w, h, "#fff", 14, ' stroke="#D9E4E7"');
const tickIcon = (x, y, a, b) => `<g${A("show", a, b)}><circle cx="${x}" cy="${y}" r="10" fill="#0B6E78"/><path d="M${x - 4.5} ${y + .5}l3 3 6-6.5" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const scenes = {
  ops() {
    const jobs = ["Client records", "Document checks", "Follow-ups", "Daily report"], bars = [46, 62, 54, 78, 70, 92, 84, 108];
    return card(20, 20, 560, 400) + T(48, 60, "Daily operations", { z: 19, w: 700 }) + T(552, 60, "Sample view", { z: 13, c: "#5A6B7D", a: "end" })
      + jobs.map((j, i) => { const y = 100 + i * 38, t = .04 + i * .11; return T(48, y + 5, j) + box(200, y - 4, 300, 8, "#E4EEF0", 4) + box(200, y - 4, 300, 8, "#0B6E78", 4, A("x", t, t + .3)) + tickIcon(540, y, t + .28, t + .36); }).join("")
      + '<path d="M48 384h504" stroke="#C9D8DC"/>' + bars.map((h, i) => box(60 + i * 62, 384 - h, 34, h, i === 7 ? "#0B1F3A" : "#CFE6E6", 3, A("y", .4 + i * .045, .66 + i * .045))).join("")
      + `<path pathLength="1" d="M${bars.map((h, i) => `${77 + i * 62} ${372 - h}`).join("L")}" fill="none" stroke="#E8650A" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"${A("draw", .55, .98)}/>`;
  },
  support() {
    const tk = [["Email sign-in", "Account access"], ["Slow connection", "Network"], ["New user setup", "Administration"]];
    return card(20, 20, 560, 400) + T(48, 60, "Helpdesk", { z: 19, w: 700 }) + T(552, 60, "Sample view", { z: 13, c: "#5A6B7D", a: "end" })
      + box(48, 82, 504, 116, "#F1F7F7", 8) + T(64, 106, "System response", { z: 13, c: "#43566A" })
      + '<path d="M64 172h472" stroke="#C9D8DC" stroke-dasharray="3 5"/>'
      + `<path pathLength="1" d="M64 164L110 160L140 166L172 158L196 162L216 122L232 178L250 112L268 170L290 140L312 164L346 160L380 163L420 159L460 162L500 159L536 161" fill="none" stroke="#0B6E78" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"${A("draw", 0, .6)}/>`
      + tk.map(([a, b], i) => { const y = 222 + i * 62, t = .3 + i * .18; return `<g${A("show", .06 + i * .08, .22 + i * .08)}><path d="M48 ${y - 6}h504" stroke="#DCE7E9"/>` + T(48, y + 21, a, { z: 15, w: 650 }) + T(48, y + 41, b, { z: 13, c: "#5A6B7D" }) + box(452, y + 8, 100, 30, "#FFE8D6", 15) + T(502, y + 28, "Open", { z: 13, w: 600, c: "#8A3A00", a: "middle" }) + `<g${A("fade", t + .12, t + .24)}>` + box(452, y + 8, 100, 30, "#0B6E78", 15) + T(502, y + 28, "Resolved", { z: 13, w: 600, c: "#fff", a: "middle" }) + "</g></g>"; }).join("");
  },
  // Real details only: our services, contact details and stages, plus live local times (set in main.js).
  // Real details only: our services, contact details and stages, plus live local times (set in main.js).
  web() {
    const ink = "#0B1F3A", teal = "#0B6E78", grey = "#526477", rule = "#E1EAEC";
    const show = (a, b, s) => `<g${A("show", a, b)}>${s}</g>`;
    const icon = (x, y, d, c, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="${d}" fill="none" stroke="${c}" stroke-width="${1.6 / s}" stroke-linecap="round" stroke-linejoin="round"/>`;
    const I = {
      ops: "M2 14V8M8 14V2M14 14V5", support: "M2 3h12v8H7l-3 3v-3H2z", web: "M1.5 2.5h13v11h-13zM1.5 6h13", auto: "M2 2h5v5H2zM9 9h5v5H9zM7 4.5h4.5V9",
      mail: "M1.5 3h13v10h-13zM1.5 4l6.5 5 6.5-5", phone: "M3 1.5h3l1.5 4-2 1.3a9 9 0 0 0 3.7 3.7l1.3-2 4 1.5v3c0 .8-.7 1.5-1.5 1.5C6.800 14.500 1.500 9.200 1.500 3c0-.8.7-1.500 1.500-1.500z", pin: "M8 15s5-4.600 5-8.500a5 5 0 0 0-10 0C3 10.400 8 15 8 15zM8 8.200a1.700 1.700 0 1 0 0-3.400 1.700 1.700 0 0 0 0 3.400z"
    };
    const [user, host] = EMAIL.split("@");
    const menu = [["Operations", "ops"], ["IT support", "support"], ["Web &amp; apps", "web"], ["Automation", "auto"], ["Contact", "mail"]];
    const cities = [["Gurugram", "Asia/Kolkata"], ["London", "Europe/London"], ["New York", "America/New_York"]];
    const stages = [["Design", "Clear screens and user journeys"], ["Development", "Portals built to your requirements"], ["Cloud hosting", "Use it wherever your team works"], ["Maintenance", "Updates, fixes and improvements"]];
    const sy = i => 214 + i * 47;
    return `<g class="frame">${card(8, 16, 584, 388)}<path d="M8 62h584M150 62v342" stroke="${rule}"/></g>`
      + logo(ink, grey, teal).replace("<svg ", '<svg x="22" y="25" width="115" height="28" class="frame" ')
      + `<g class="frame">` + T(572, 44, "New enquiry", { z: 13, w: 600, c: teal, a: "end" }) + "</g>"
      + '<g class="frame">' + menu.map(([t, k], i) => { const on = i === 2, y = 76 + i * 38; return show(.02 + i * .03, .14 + i * .03, (on ? box(18, y, 122, 32, "#E3F0F0", 7) : "") + icon(28, y + 8, I[k], on ? teal : grey) + T(53, y + 21, t, { z: 14, w: on ? 650 : 500, c: on ? teal : "#33465B" })); }).join("") + "</g>"
      + show(.12, .26, T(168, 92, "Web &amp; application solutions", { z: 18, w: 700 }))
      + show(.2, .34, `<rect x="168" y="108" width="406" height="62" rx="9" fill="#F5F9F9" stroke="${rule}"/><path d="M303 120v38M439 120v38" stroke="#D3DFE2"/>`
        + cities.map(([t, tz], i) => T(184 + i * 136, 131, t, { z: 13, c: grey }) + T(184 + i * 136, 156, "--:--", { z: 21, w: 700, c: i ? ink : teal, x: ` data-tz="${tz}"` })).join(""))
      + `<path d="M180 ${sy(0)}V${sy(3)}" stroke="#D3DFE2" stroke-width="2"/><path pathLength="1" d="M180 ${sy(0)}V${sy(3)}" stroke="${teal}" stroke-width="2"${A("draw", .34, .8)}/>`
      + stages.map(([t, d], i) => `<circle cx="180" cy="${sy(i)}" r="10" fill="#fff" stroke="#B9CBD0" stroke-width="2"/>` + tickIcon(180, sy(i), .34 + i * .13, .42 + i * .13) + show(.32 + i * .13, .46 + i * .13, T(202, sy(i) - 1, t, { z: 15, w: 650 }) + T(202, sy(i) + 17, d, { z: 13, c: grey }))).join("")
      + `<g${A("rise", .6, .92)}>` + shadow(434, 186, 150, 240, 22) + box(434, 186, 150, 240, ink, 22) + box(438, 190, 142, 232, "#fff", 18)
      + `<path d="M438 226v-18a18 18 0 0 1 18-18h106a18 18 0 0 1 18 18v18z" fill="${teal}"/>` + T(452, 214, "Contact us", { z: 15, w: 650, c: "#fff" })
      + icon(452, 238, I.phone, teal, .85) + T(472, 249, "Call", { z: 13, c: grey }) + T(452, 267, PHONE, { z: 14, w: 650 })
      + `<path d="M452 278h114M452 338h114" stroke="${rule}"/>`
      + icon(452, 287, I.mail, teal, .85) + T(472, 298, "Email", { z: 13, c: grey }) + T(452, 314, user, { z: 12, w: 650 }) + T(452, 328, "@" + host, { z: 12, w: 650 })
      + icon(452, 347, I.pin, teal, .85) + T(472, 358, "Office", { z: 13, c: grey }) + T(452, 375, "Gurugram, India", { z: 14, w: 650 })
      + box(452, 386, 114, 28, ink, 7) + T(509, 405, "Send enquiry", { z: 13, w: 650, c: "#fff", a: "middle" }) + "</g>";
  },
  auto() {
    const n = [[24, 60, "New request"], [226, 60, "Check details"], [428, 60, "Assign owner"], [428, 188, "Update records"], [226, 188, "Notify client"], [24, 188, "Add to report"]];
    const links = ["M172 88H226", "M374 88H428", "M502 116V188", "M428 216H374", "M226 216H172"];
    return '<g transform="translate(0 40)">' + links.map((d, i) => `<path d="${d}" stroke="#48607C" stroke-width="2" fill="none"/><path pathLength="1" d="${d}" stroke="#A9E2DE" stroke-width="3" fill="none"${A("draw", .1 + i * .17, .2 + i * .17)}/>`).join("")
      + n.map(([x, y, t], i) => box(x, y, 148, 56, "#14304F", 8, ' stroke="#48607C"') + T(x + 74, y + 34, t, { z: 15, w: 600, c: "#C9D8E4", a: "middle" }) + `<g${A("fade", i * .17, .08 + i * .17)}>` + box(x, y, 148, 56, "#fff", 8) + T(x + 74, y + 34, t, { z: 15, w: 650, a: "middle" }) + "</g>").join("")
      + `<circle class="runner" r="6" fill="#FF8A33"><animateMotion dur="7s" repeatCount="indefinite" path="M172 88H226M374 88H428M502 116V188M428 216H374M226 216H172"/></circle>`
      + `<g${A("show", .9, 1)}>` + T(300, 306, "One request in. Every step handled.", { z: 17, w: 600, c: "#fff", a: "middle" }) + "</g></g>";
  }
};
const scene = (k, load) => `<svg class="scene" data-scene="${k}"${load ? ' data-onload=""' : ""}${k === "web" ? ' data-small="158 66 432 366"' : ""} viewBox="0 0 600 440" aria-hidden="true">${scenes[k]()}</svg>`;

/* ---- Icons, one line style, 24 x 24 ---- */
const P = {
  folder: "M3 6h6l2 2h10v11H3z", data: "M4 6c0-1.700 3.600-3 8-3s8 1.300 8 3-3.600 3-8 3-8-1.300-8-3zM4 6v12c0 1.700 3.600 3 8 3s8-1.300 8-3V6M4 12c0 1.700 3.600 3 8 3s8-1.300 8-3",
  flow: "M3 4h6v6H3zM15 14h6v6h-6zM9 7h6a3 3 0 0 1 3 3v4", chart: "M4 4v16h16M8.500 16v-4M12.500 16V8M16.500 16v-6", person: "M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 3.600-7 8-7s8 3 8 7",
  wrench: "M14 6a4.500 4.500 0 0 1 6-2.500L17 6.500l.500 2 2 .500 3-3a4.500 4.500 0 0 1-6 5.500L8 20a2.100 2.100 0 0 1-3-3z", server: "M3 4h18v7H3zM3 13h18v7H3zM7 7.500h.01M7 16.500h.01", chat: "M4 4h16v12H10l-4 4v-4H4z",
  pen: "M4 20l1-5L16 4l4 4L9 19zM14 6l4 4", code: "M8 7l-5 5 5 5M16 7l5 5-5 5M13.500 5l-3 14", cloud: "M7 19a5 5 0 0 1-.500-10A6 6 0 0 1 18 10a4.500 4.500 0 0 1 0 9z", refresh: "M20 11a8 8 0 0 0-14.500-4L3 10M3 4v6h6M4 13a8 8 0 0 0 14.500 4L21 14M21 20v-6h-6",
  grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z", doc: "M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6", pulse: "M3 12h4l3-8 4 16 3-8h4", shield: "M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6zM8.500 12l2.500 2.500 4.500-5",
  search: "M10.500 17a6.500 6.500 0 1 0 0-13 6.500 6.500 0 0 0 0 13zM15.500 15.500L21 21", web: "M3 4h18v16H3zM3 9h18M6 6.500h.01M8.500 6.500h.01", pin: "M12 21s7-6.500 7-12a7 7 0 0 0-14 0c0 5.500 7 12 7 12zM12 11.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z"
};
const ic = k => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[k]}"/></svg>`;
const ICONS = { ops: ["folder", "data", "flow", "chart"], support: ["person", "wrench", "server", "chat"], web: ["pen", "code", "cloud", "refresh"], auto: ["grid", "doc", "pulse", "refresh"] };
const MAIN = { ops: "chart", support: "chat", web: "web", auto: "flow" };
const SHORT = { ops: "Administration, data and reporting", support: "Helpdesk, troubleshooting and systems", web: "Portals, cloud applications and upkeep", auto: "Workspaces, documents and tracking" };
const cards = (a, cls = "") => `<div class="cards ${cls}">${a.map(([h, p, icon, href]) => `<${href ? `a href="${href}"` : "div"} class="card">${ic(icon)}<h3>${h}</h3><p>${p}</p>${href ? '<span class="go-on">See details</span>' : ""}</${href ? "a" : "div"}>`).join("")}</div>`;
// four services around one team
const hub = () => {
  const at = [["ops", 82, 78], ["support", 378, 78], ["web", 82, 236], ["auto", 378, 236]];
  return `<svg class="hub" viewBox="0 0 460 330" aria-hidden="true"><circle cx="230" cy="157" r="112" class="hub-ring"/>${at.map(([k, x, y], i) => { const d = `M230 157C${x < 230 ? 170 : 290} 157 ${x < 230 ? 150 : 310} ${y} ${x} ${y}`; return `<path d="${d}" class="hub-line"/><path pathLength="1" d="${d}" class="hub-light" style="--n:${i}"/>`; }).join("")}
    <circle cx="230" cy="157" r="50" fill="#fff"/><g transform="translate(192 119) scale(1.180)"><path d="M48.850 46.140 A22 22 0 1 1 48.850 17.860" fill="none" stroke="#0B1F3A" stroke-width="9" stroke-linecap="round"/><circle cx="32" cy="32" r="7" fill="#FF7A1A"/></g>
    ${at.map(([k, x, y]) => `<circle cx="${x}" cy="${y}" r="32" class="hub-node"/><g transform="translate(${x - 13} ${y - 13}) scale(1.080)"><path d="${P[MAIN[k]]}" fill="none" stroke="#A9E2DE" stroke-width="1.600" stroke-linecap="round" stroke-linejoin="round"/></g><text x="${x}" y="${y + 55}" text-anchor="middle" font-size="16" font-weight="600" fill="#fff">${S.find(s => s.k === k).nav}</text>`).join("")}</svg>`;
};
const clock = '<svg class="clock" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="56"/>' + Array.from({ length: 12 }, (_, i) => `<path d="M60 11v${i % 3 ? 5 : 9}" transform="rotate(${i * 30} 60 60)"/>`).join("") + '<path class="hand hour" d="M60 60V32"/><path class="hand minute" d="M60 60V20"/><path class="hand second" d="M60 68V18"/><circle cx="60" cy="60" r="4" class="pivot"/></svg>';

// the logo mark, large, for pages without a picture
const orbit = '<svg class="orbit" viewBox="0 0 400 400" aria-hidden="true"><circle cx="200" cy="200" r="190" class="track-ring"/><path pathLength="1" d="M314.900 296.400A150 150 0 1 1 314.900 103.600"/><circle cx="200" cy="200" r="42" class="core"/><g class="moon"><circle cx="390" cy="200" r="10"/></g></svg>';

/* ---- Content ---------------------------------------------------------------- */
const S = [
  { file: "back-end-operations.html", k: "ops", bg: "teal", nav: "Operations", name: "Back-End Operational Support",
    text: "Streamlined day-to-day business administration, data management, process coordination, and operational reporting tailored to international time zones.",
    h1: "Day-to-day operations, handled",
    items: [["Business administration", "The routine administrative work that keeps your business running, taken care of day to day."], ["Data management", "Business records entered, organised and kept up to date, so your team can rely on them."], ["Process coordination", "Tasks, handovers and follow-ups coordinated between your team and ours."], ["Operational reporting", "Regular reports that show what was done, what is in progress and what needs a decision."]],
    why: ["Built around your working day", "Our operational support is tailored to international time zones, so work moves forward on your schedule and your leadership can stay focused on growth."],
    work: ["Records and spreadsheets", "Document handling", "Task follow-ups", "Status updates", "Data checks", "Operational reports"], cta: "Hand over the day-to-day" },
  { file: "it-support.html", k: "support", bg: "mist", nav: "IT support", name: "IT &amp; Technical Support",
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
  <meta name="theme-color" content="#0B1F3A">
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
  <link rel="stylesheet" href="assets/css/styles.css">
  <script>(function (r) { r.classList.add("js"); try { if (!sessionStorage.seen) { sessionStorage.seen = 1; r.classList.add("first"); } if (sessionStorage.pic) { delete sessionStorage.pic; r.classList.add("arrived"); } } catch (e) {} setTimeout(function () { r.classList.add("go"); }, 2500); })(document.documentElement)</script>${file === "index.html" ? `\n  <script type="application/ld+json">${JSON.stringify(org)}</script>` : ""}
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
      <div class="foot-brand"><a href="index.html" aria-label="${BRAND} home">${logo("#fff", "#C9D4E2", "#3FC1C9")}</a><p>IT services and back-end operational support for overseas corporate clients.</p></div>
      <div><h2>Services</h2>${S.map(s => `<a href="${s.file}">${s.name}</a>`).join("")}</div>
      <div><h2>Company</h2><a href="about.html">About us</a><a href="index.html#how-it-works">How we work</a><a href="index.html#faq">Questions</a><a href="contact.html">Contact</a></div>
      <div><h2>Reach us</h2><a href="${TEL}">${PHONE}</a><a href="mailto:${EMAIL}">${EMAIL}</a><p>GS-182, Ground Floor, Malibu Town,<br>Sector 47, Gurugram, India</p></div>
    </div>
    <p class="legal">© 2026 ${BRAND}. MSME registered and GST compliant.</p>
  </footer>
  <script src="assets/js/main.js" defer></script>
</body>
</html>
`);
}

const cta = h => `
    <section class="cta teal">
      <h2 class="stretch">${h}</h2>
      <div class="cta-links"><a class="btn" href="contact.html">Send an enquiry</a><a class="big-link" href="${TEL}">${PHONE}</a><a class="big-link" href="mailto:${EMAIL}">${EMAIL}</a></div>
      ${orbit}
    </section>`;
const rows = a => `<div class="rows">${a.map(([h, p, href]) => href ? `<a class="row" href="${href}"><h3>${h}</h3><p>${p}</p></a>` : `<div class="row"><h3>${h}</h3><p>${p}</p></div>`).join("")}</div>`;

page("index.html", "Corevix Enterprises | IT Services &amp; Back-End Operations", LEDE, `
    <section class="hero navy">
      <h1 class="stretch">Reliable IT Services &amp; Back-End Operations for Global Businesses</h1>
      <div class="hero-row">
        <p>${LEDE}</p>
        <div class="btns"><a class="btn" href="contact.html">Talk to us</a><a class="btn btn-line" href="#services">See our services</a></div>
      </div>
      <div class="globe">
        <canvas role="img" aria-label="A slowly turning globe showing real daylight, with lines from Gurugram to New York, London, Dubai and Tokyo and the local time in each city."></canvas>
        <p class="hint">Live daylight and local times. Drag to turn.</p>
        <button class="pause" type="button" aria-pressed="false">Pause</button>
      </div>
    </section>

    <nav class="dock" aria-label="Our services">
${S.map(s => `      <a href="${s.file}">${ic(MAIN[s.k])}<b>${s.nav}</b><span>${SHORT[s.k]}</span></a>`).join("\n")}
    </nav>

    <section class="say white">
      <p class="fill">We act as an extension of your core team, handling critical technical workflows, operational administration, and digital infrastructure so your leadership can stay focused on growth.</p>
    </section>

    <section class="gets mist">
      <h2 class="stretch">What you get with Corevix</h2>
      <div class="bento">
        <div class="tile navy big"><div><h3>One team, four services</h3><p>Operations, support, software and automation, joined up behind your business.</p></div>${hub()}</div>
        <div class="tile wide"><div><h3>Working to your hours</h3><p>Operational support tailored to international time zones, from our base in Gurugram.</p><p class="live-time"><b data-tz="Asia/Kolkata">--:--</b> in Gurugram now</p></div>${clock}</div>
        <div class="tile">${ic("shield")}<h3>Registered and compliant</h3><p>An MSME-registered, GST-compliant enterprise.</p></div>
        <div class="tile teal">${ic("person")}<h3>Dedicated people</h3><p>Technical executives who get to know your systems.</p></div>
      </div>
    </section>

    <div id="services">
${S.map(s => `      <section class="panel" id="${s.k}" aria-label="${s.name}">
        <div class="panel-in ${s.bg}">
          <div class="panel-copy">
            <h2>${s.name}</h2>
            <p>${s.text}</p>
            <ul>${s.items.map((i, n) => `<li>${ic(ICONS[s.k][n])}${i[0]}</li>`).join("")}</ul>
            <a class="btn" href="${s.file}">More about ${s.nav === "IT support" ? "IT support" : s.nav.toLowerCase()}</a>
          </div>
          ${scene(s.k)}
          <nav class="track" aria-label="Services">${S.map(o => `<a href="#${o.k}"${o === s ? ' class="on"' : ""}>${o.nav}</a>`).join("")}</nav>
        </div>
      </section>`).join("\n")}
    </div>

    <section class="zones mist" id="time-zones">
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
${steps.map(([h, p], i) => `        <div class="slat${i ? "" : " on"}"><button type="button" aria-expanded="${!i}">${h}</button>${ic(["search", "doc", "wrench", "shield", "chart"][i])}<p>${p}</p></div>`).join("\n")}
      </div>
    </section>

    <section class="faq white" id="faq">
      <div class="ask"><h2 class="stretch">Questions, answered</h2><p>Can't see yours? Send it to us along with what you need.</p><a class="btn" href="contact.html">Ask a question</a></div>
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
    <section class="list ${s.bg === "white" ? "mist" : "white"}">
      <h2 class="stretch">What's included</h2>
      ${cards(s.items.map((i, n) => [i[0], i[1], ICONS[s.k][n]]))}
    </section>
    <section class="why ${s.bg === "navy" ? "mist" : "navy"}">
      <div><h2 class="stretch">${s.why[0]}</h2><p>${s.why[1]}</p></div>
      <div><h3>Typical work includes</h3><ul>${s.work.map(w => `<li>${w}</li>`).join("")}</ul></div>
    </section>
    <section class="list white">
      <h2 class="stretch">Our other services</h2>
      ${cards(S.filter(o => o !== s).map(o => [o.name, o.text, MAIN[o.k], o.file]), "three")}
    </section>
${cta(s.cta)}`);

page("about.html", `About Us | ${BRAND}`, "Founded in June 2026 and headquartered in Gurugram, India, Corevix Enterprises is an IT services and back-end operational support firm for international businesses.", `
    <section class="top teal solo">
      <div><h1 class="stretch">Built to help international businesses run smoother and scale faster</h1>
      <p>Founded in June 2026 and headquartered in Gurugram, India, Corevix Enterprises is an IT services and back-end operational support firm.</p></div>
      ${orbit}
    </section>
    <section class="say white"><p class="fill">We act as an extension of your core team, handling critical technical workflows, operational administration, and digital infrastructure so your leadership can stay focused on growth. Registered as an MSME and GST-compliant enterprise, we combine process discipline with responsive, client-first delivery.</p></section>
    <section class="list mist">
      <h2 class="stretch">Company details</h2>
      ${rows([["Company name", BRAND], ["Founded", "June 2026"], ["Nature of business", "IT services and back-end operational support for overseas corporate clients"], ["Registration", "MSME registered and GST compliant"], ["Registered address", ADDR]])}
    </section>
    <section class="list white">
      <h2 class="stretch">What we take care of</h2>
      ${cards(S.map(o => [o.name, o.text, MAIN[o.k], o.file]))}
    </section>
${cta("Let's talk about your operations")}`);

page("contact.html", `Contact | ${BRAND}`, "Talk to Corevix Enterprises about back-end operational support, IT support, web and application solutions, or process automation.", `
    <section class="top navy solo">
      <div><h1 class="stretch">Tell us what you need</h1>
      <div class="reach"><a class="big-link" href="${TEL}">${PHONE}</a><a class="big-link" href="mailto:${EMAIL}">${EMAIL}</a></div></div>
      ${orbit}
    </section>
    <section class="contact mist">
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
      <aside>${ic("pin")}<h2>Registered address</h2><p>${ADDR}, India</p><a href="${MAP}" target="_blank" rel="noopener">Open in Google Maps</a></aside>
    </section>`);

page("404.html", `Page not found | ${BRAND}`, "The page you are looking for could not be found.", `
    <section class="top navy solo tall">
      <div><h1 class="stretch">We can't find that page</h1><p>It has moved or doesn't exist. Check the address, or head back to the home page.</p><a class="btn" href="index.html">Go to the home page</a></div>
      ${orbit}
    </section>`);

fs.writeFileSync("robots.txt", "User-agent: *\nAllow: /\n" + (SITE ? `\nSitemap: ${SITE}/sitemap.xml\n` : ""));
if (SITE) fs.writeFileSync("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${["", ...S.map(s => s.file), "about.html", "contact.html"].map(p => `  <url><loc>${SITE}/${p}</loc></url>`).join("\n")}\n</urlset>\n`);
