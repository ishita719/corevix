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
const T = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.z || 14}" font-weight="${o.w || 500}" fill="${o.c || "#11296B"}"${o.a ? ` text-anchor="${o.a}"` : ""}${o.x || ""}>${s}</text>`;
const A = (kind, a, b) => ` data-a="${kind}" data-t="${a},${b}"`;
const box = (x, y, w, h, c, r = 0, x2 = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"${x2}/>`;
// soft shadow from stacked shapes: lighter to animate than a blur filter
const shadow = (x, y, w, h, r) => [12, 10, 8, 6, 4, 2].map(g => box(x - g, y - g + 8, w + 2 * g, h + 2 * g, "#11296B", r + g, ' opacity=".025"')).join("");
const card = (x, y, w, h) => shadow(x, y, w, h, 14) + box(x, y, w, h, "#fff", 14, ' stroke="#D8DFE8"');
const tickIcon = (x, y, a, b) => `<g${A("show", a, b)}><circle cx="${x}" cy="${y}" r="10" fill="#1D3F94"/><path d="M${x - 4.5} ${y + .5}l3 3 6-6.5" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>`;
// world map for the operations screen: land dots in 10 degree blocks, so main.js can light the ones in daylight
const mapDots = (X, Y) => {
  const land = eval(fs.readFileSync("assets/js/main.js", "utf8").match(/var LAND = (\[[\s\S]*?\])\.map/)[1]).map(s => { const n = s.split(",").map(Number), p = []; for (let i = 0; i < n.length; i += 2) p.push([n[i], n[i + 1]]); return p; });
  const inside = (p, x, y) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > y) !== (p[j][1] > y) && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
  const blocks = {};
  for (let la = -43; la <= 71; la += 3) for (let lo = -168; lo <= 178; lo += 3) if (land.some(p => inside(p, lo, la))) { const k = [Math.floor(lo / 10) * 10 + 5, Math.floor(la / 10) * 10 + 5]; (blocks[k] = blocks[k] || []).push(`M${X(lo)} ${Y(la)}h0`); }
  return Object.entries(blocks).map(([k, d]) => `<path data-at="${k}" d="${d.join("")}" stroke="#A9C0FA" stroke-width="2.600" stroke-linecap="round"/>`).join("");
};
// status lights over the rack picture, from the same list the closing band uses
const rackLamps = (() => {
  const w = {}; new Function("window", fs.readFileSync("assets/js/lights.js", "utf8"))(w); const a = w.COREVIX_LIGHTS.rack, out = [];
  for (let i = 0; i < a.length && out.length < 90; i += 4) { const x = -84 + a[i] * 702, y = a[i + 1] * 440; if (x > 240 && x < 588) out.push(`<circle class="led" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${Math.max(1.4, a[i + 2] * .3).toFixed(1)}" fill="${["#6FB4FF", "#5CF5A6", "#FFB457"][a[i + 3]]}" style="--n:${(out.length * 37 % 23) / 10}"/>`); }
  return out.join("");
})();
const scenes = {
  // A work desk whose monitor shows business hours around the world, live (clock, daylight and status are set in main.js).
  ops() {
    const X = lon => +(300 + (lon - 5) * 1.27).toFixed(1), Y = lat => +(152 - (lat - 13) * 1.27).toFixed(1);
    const hub = [77, 28.5], spots = [["New York", "America/New_York", -74, 40.7], ["London", "Europe/London", 0, 51.5], ["Dubai", "Asia/Dubai", 55.3, 25.2], ["Gurugram", "Asia/Kolkata", ...hub], ["Sydney", "Australia/Sydney", 151.2, -33.9]];
    const path = ([, , lo, la]) => { const x = X(lo), y = Y(la), hx = X(hub[0]), hy = Y(hub[1]); return `M${hx} ${hy}Q${((x + hx) / 2).toFixed(1)} ${(Math.min(y, hy) - Math.abs(x - hx) * .22).toFixed(1)} ${x} ${y}`; };
    return '<clipPath id="desk-edge"><rect width="600" height="440" rx="18"/></clipPath><image href="assets/img/desk.webp" width="600" height="440" clip-path="url(#desk-edge)"/><rect x="65" y="22" width="470" height="274" fill="url(#panel-glow)"/><defs><linearGradient id="panel-glow" x1="0" y1="1" x2=".7" y2="0"><stop stop-color="#081742"/><stop offset="1" stop-color="#17378C"/></linearGradient></defs>'
      + T(79, 45, "Business hours, live", { z: 15, w: 700, c: "#fff" }) + T(521, 45, "", { z: 12, c: "#C5D5FC", a: "end", x: ' data-live="utc"' })
      + '<g class="map" fill="#A9C0FA">' + mapDots(X, Y) + "</g>"
      + spots.filter(s => s[0] !== "Gurugram").map((s, i) => `<path pathLength="1" d="${path(s)}" fill="none" stroke="#86A6F0" stroke-width="1.500"${A("draw", .1 + i * .12, .4 + i * .12)}/>`).join("")
      + spots.map(([n, , lo, la]) => `<circle cx="${X(lo)}" cy="${Y(la)}" r="${n === "Gurugram" ? 4.5 : 3.5}" fill="${n === "Gurugram" ? "#FF8A33" : "#fff"}"/>`).join("") + `<circle class="beacon" cx="${X(hub[0])}" cy="${Y(hub[1])}" r="5" fill="none" stroke="#FF8A33" stroke-width="1.500"/>`
      + spots.map(([n, tz], i) => { const x = 75 + i * 91; return `<g${A("show", .3 + i * .1, .5 + i * .1)}>` + box(x, 228, 86, 60, "#fff", 6, ' fill-opacity=".09"') + T(x + 9, 244, n, { z: 12, c: "#D7E1FB" }) + T(x + 9, 263, "--:--", { z: 17, w: 700, c: "#fff", x: ` data-tz="${tz}"` }) + `<circle cx="${x + 12}" cy="277" r="3" fill="#7C97D3"/>` + T(x + 19, 281, "", { z: 11, c: "#D7E1FB", x: ` data-hours="${tz}"` }) + "</g>"; }).join("");
  },
  // Server rack with a check of this website, measured in the visitor's own browser by main.js.
  support() {
    const facts = [["Connection", "link", 0], ["Page ready in", "load", 122], ["Files loaded", "files", 244]];
    return '<defs><clipPath id="rack-edge"><rect x="8" y="8" width="584" height="424" rx="18"/></clipPath><linearGradient id="rack-shade" x1="0" y1="1" x2=".35" y2="0"><stop stop-color="#0B1C4D" stop-opacity=".85"/><stop offset="1" stop-color="#0B1C4D" stop-opacity="0"/></linearGradient></defs>'
      + shadow(8, 8, 584, 424, 18) + '<g clip-path="url(#rack-edge)"><image href="assets/img/rack.webp" x="-84" y="0" width="702" height="440" preserveAspectRatio="xMidYMid slice"/>'
      + rackLamps + '<rect width="600" height="440" fill="url(#rack-shade)"/></g>'
      + `<g${A("rise", 0, .4)}>` + shadow(28, 200, 392, 212, 14) + box(28, 200, 392, 212, "#fff", 14)
      + T(46, 230, "Live check of this website", { z: 17, w: 700 }) + T(402, 232, "", { z: 21, w: 700, c: "#1D3F94", a: "end", x: ' data-live="ping"' })
      + T(46, 250, "Response time", { z: 13, c: "#566273" }) + T(402, 250, "", { z: 13, c: "#566273", a: "end", x: ' data-live="at"' })
      + '<path d="M46 270h356M46 300h356M46 330h356" stroke="#DBE2EA"/><path class="ping-fill" fill="#1D3F94" fill-opacity=".1"/><path class="ping-line" fill="none" stroke="#1D3F94" stroke-width="2.500" stroke-linejoin="round" stroke-linecap="round"/><circle class="ping-dot" r="5" fill="#FF7A1A" opacity="0"/>'
      + facts.map(([k, id, x]) => `<circle cx="${51 + x}" cy="359" r="5" fill="#B8C3D1" data-lamp="${id}"/>` + T(62 + x, 364, k, { z: 13, c: "#566273" }) + T(46 + x, 388, "Checking", { z: 15, w: 650, x: ` data-live="${id}"` })).join("") + "</g>";
  },
  // Real details only: our services, contact details and stages, plus live local times (set in main.js).
  // Real details only: our services, contact details and stages, plus live local times (set in main.js).
  web() {
    const ink = "#11296B", blue = "#1D3F94", grey = "#566273", rule = "#E0E6ED";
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
      + logo(ink, grey, blue).replace("<svg ", '<svg x="22" y="25" width="115" height="28" class="frame" ')
      + `<g class="frame">` + T(572, 44, "New enquiry", { z: 13, w: 600, c: blue, a: "end" }) + "</g>"
      + '<g class="frame">' + menu.map(([t, k], i) => { const on = i === 2, y = 76 + i * 38; return show(.02 + i * .03, .14 + i * .03, (on ? box(18, y, 122, 32, "#E2E9F1", 7) : "") + icon(28, y + 8, I[k], on ? blue : grey) + T(53, y + 21, t, { z: 14, w: on ? 650 : 500, c: on ? blue : "#374457" })); }).join("") + "</g>"
      + show(.12, .26, T(168, 92, "Web &amp; application solutions", { z: 18, w: 700 }))
      + show(.2, .34, `<rect x="168" y="108" width="406" height="62" rx="9" fill="#F5F7F9" stroke="${rule}"/><path d="M303 120v38M439 120v38" stroke="#D2D9E3"/>`
        + cities.map(([t, tz], i) => T(184 + i * 136, 131, t, { z: 13, c: grey }) + T(184 + i * 136, 156, "--:--", { z: 21, w: 700, c: i ? ink : blue, x: ` data-tz="${tz}"` })).join(""))
      + `<path d="M180 ${sy(0)}V${sy(3)}" stroke="#D2D9E3" stroke-width="2"/><path pathLength="1" d="M180 ${sy(0)}V${sy(3)}" stroke="${blue}" stroke-width="2"${A("draw", .34, .8)}/>`
      + stages.map(([t, d], i) => `<circle cx="180" cy="${sy(i)}" r="10" fill="#fff" stroke="#B8C3D1" stroke-width="2"/>` + tickIcon(180, sy(i), .34 + i * .13, .42 + i * .13) + show(.32 + i * .13, .46 + i * .13, T(202, sy(i) - 1, t, { z: 15, w: 650 }) + T(202, sy(i) + 17, d, { z: 13, c: grey }))).join("")
      + `<g${A("rise", .6, .92)}>` + shadow(434, 186, 150, 240, 22) + box(434, 186, 150, 240, ink, 22) + box(438, 190, 142, 232, "#fff", 18)
      + `<path d="M438 226v-18a18 18 0 0 1 18-18h106a18 18 0 0 1 18 18v18z" fill="${blue}"/>` + T(452, 214, "Contact us", { z: 15, w: 650, c: "#fff" })
      + icon(452, 238, I.phone, blue, .85) + T(472, 249, "Call", { z: 13, c: grey }) + T(452, 267, PHONE, { z: 14, w: 650 })
      + `<path d="M452 278h114M452 338h114" stroke="${rule}"/>`
      + icon(452, 287, I.mail, blue, .85) + T(472, 298, "Email", { z: 13, c: grey }) + T(452, 314, user, { z: 12, w: 650 }) + T(452, 328, "@" + host, { z: 12, w: 650 })
      + icon(452, 347, I.pin, blue, .85) + T(472, 358, "Office", { z: 13, c: grey }) + T(452, 375, "Gurugram, India", { z: 14, w: 650 })
      + box(452, 386, 114, 28, ink, 7) + T(509, 405, "Send enquiry", { z: 13, w: 650, c: "#fff", a: "middle" }) + "</g>";
  },
  auto() {
    const n = [[10, 20, "New request", "mail"], [220, 20, "Check details", "search"], [430, 20, "Assign owner", "person"], [430, 220, "Update records", "data"], [220, 220, "Notify client", "chat"], [10, 220, "Add to report", "chart"]];
    const links = ["M170 85H220", "M380 85H430", "M510 150V220", "M430 285H380", "M220 285H170"];
    const face = (x, y, t, k, on) => box(x, y, 160, 130, on ? "#fff" : "#17337A", 14, on ? "" : ' stroke="#4A66B4"') + `<circle cx="${x + 80}" cy="${y + 50}" r="27" fill="${on ? "#E4EBFB" : "#234A9E"}"/><g transform="translate(${x + 66} ${y + 36}) scale(1.170)"><path d="${P[k]}" fill="none" stroke="${on ? "#1D3F94" : "#A9C0FA"}" stroke-width="1.600" stroke-linecap="round" stroke-linejoin="round"/></g>` + T(x + 80, y + 106, t, { z: 17, w: 650, a: "middle", c: on ? "#11296B" : "#C5D5FC" });
    return links.map((d, i) => `<path d="${d}" stroke="#4A66B4" stroke-width="2" fill="none"/><path pathLength="1" d="${d}" stroke="#C5D5FC" stroke-width="3" fill="none"${A("draw", .1 + i * .17, .2 + i * .17)}/>`).join("")
      + n.map(([x, y, t, k], i) => face(x, y, t, k) + `<g${A("fade", i * .17, .08 + i * .17)}>` + face(x, y, t, k, 1) + `<circle cx="${x + 142}" cy="${y + 18}" r="9" fill="#1F9D61"/><path d="M${x + 138} ${y + 18.5}l3 3 5.500-6" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>`).join("")
      + `<circle class="runner" r="6" fill="#FF8A33"><animateMotion dur="7s" repeatCount="indefinite" path="M170 85H220M380 85H430M510 150V220M430 285H380M220 285H170"/></circle>`
      + `<g${A("show", .9, 1)}>` + T(300, 400, "One request in. Every step handled.", { z: 19, w: 600, c: "#fff", a: "middle" }) + "</g>";
  }
};
const SMALL = { web: "158 66 432 366", ops: "56 12 488 372", support: "10 118 428 312" };   // closer crops for phones
const scene = (k, load) => `<svg class="scene" data-scene="${k}"${load ? ' data-onload=""' : ""}${SMALL[k] ? ` data-small="${SMALL[k]}"` : ""} viewBox="0 0 600 440" aria-hidden="true">${scenes[k]()}</svg>`;

/* ---- Icons, one line style, 24 x 24 ---- */
const P = {
  flag: "M5 21V4M5 4h13l-3 4.500 3 4.500H5",
  phone: "M5 3h4l2 5-2.500 1.500a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z", mail: "M3 5h18v14H3zM3 6l9 7 9-7",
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
// a laptop showing the real service pages (assets/img/screen-*.webp); each link below brings up its page
const laptop = () => `<div class="device"><div class="laptop" aria-hidden="true"><div class="lid"><div class="screen">${S.map((s, i) => `<img src="assets/img/screen-${s.k}.webp" width="1080" height="675" alt="" loading="lazy"${i ? "" : ' class="on"'}>`).join("")}</div></div><div class="deck"></div></div>
          <nav class="shows" aria-label="Service pages">${S.map((s, i) => `<a href="${s.file}"${i ? "" : ' class="on"'}>${ic(MAIN[s.k])}${s.nav}</a>`).join("")}</nav></div>`;
// a wall clock: steel rim, printed dial, tapered hands with their own shadow, glass on top
const clock = '<svg class="clock" viewBox="0 0 220 220" aria-hidden="true"><defs><linearGradient id="rim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FDFEFF"/><stop offset=".3" stop-color="#AEB8C5"/><stop offset=".52" stop-color="#EEF2F6"/><stop offset=".75" stop-color="#7F8B9B"/><stop offset="1" stop-color="#D5DCE4"/></linearGradient><linearGradient id="rim2" x1="1" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#F6F8FA"/><stop offset="1" stop-color="#7A8696"/></linearGradient><radialGradient id="dial" cx=".42" cy=".34" r=".75"><stop offset="0" stop-color="#fff"/><stop offset=".7" stop-color="#F7F8FA"/><stop offset="1" stop-color="#DCE1E8"/></radialGradient><linearGradient id="glass" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".32"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>'
  + '<circle cx="110" cy="110" r="106" fill="url(#rim)"/><circle cx="110" cy="110" r="97" fill="url(#rim2)"/><circle cx="110" cy="110" r="93" fill="url(#dial)"/>'
  + Array.from({ length: 60 }, (_, i) => `<path d="M110 ${i % 5 ? "22v5" : "21v10"}" stroke="#1B2533" stroke-width="${i % 5 ? 1 : 3}" transform="rotate(${i * 6} 110 110)"/>`).join("")
  + Array.from({ length: 12 }, (_, i) => { const a = (i + 1) * Math.PI / 6; return `<text x="${(110 + 66 * Math.sin(a)).toFixed(1)}" y="${(110 - 66 * Math.cos(a) + 6.5).toFixed(1)}" text-anchor="middle" font-size="18" font-weight="600" fill="#1B2533">${i + 1}</text>`; }).join("")
  + '<g transform="translate(84 74) scale(.2)" fill="none"><path d="M48.850 46.140A22 22 0 1 1 48.850 17.860" stroke="#11296B" stroke-width="9" stroke-linecap="round"/><circle cx="32" cy="32" r="7" fill="#FF7A1A"/></g><text x="98" y="84.500" font-size="10" font-weight="600" font-family="Sora, Arial, sans-serif" fill="#11296B">corevix</text>'
  + '<g class="casts"><path class="hand" d="M106 122l1.500-60h5l1.500 60z" fill="#1B2533"/></g><g class="casts"><path class="hand" d="M107 126l1.500-90h3l1.500 90z" fill="#1B2533"/></g><g class="casts"><g class="hand"><path d="M109.200 136h1.600l-.300-108h-1z" fill="#D9480F"/><rect x="107.500" y="124" width="5" height="16" rx="2.500" fill="#D9480F"/></g></g>'
  + '<circle cx="110" cy="110" r="5.500" fill="#D9480F"/><circle cx="110" cy="110" r="2" fill="#7A2A08"/><path d="M28 96A83 83 0 0 1 150 37C118 52 62 62 28 96z" fill="url(#glass)"/></svg>';

// the logo mark, large, for pages without a picture
const orbit = '<svg class="orbit" viewBox="0 0 400 400" aria-hidden="true"><circle cx="200" cy="200" r="190" class="track-ring"/><path pathLength="1" d="M314.900 296.400A150 150 0 1 1 314.900 103.600"/><circle cx="200" cy="200" r="42" class="core"/><g class="moon"><circle cx="390" cy="200" r="10"/></g></svg>';

/* ---- Content ---------------------------------------------------------------- */
const S = [
  { file: "back-end-operations.html", k: "ops", bg: "blue", nav: "Operations", name: "Back-End Operational Support",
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
  <meta name="theme-color" content="#11296B">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${BRAND}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${desc}">
  <meta property="og:image" content="${SITE ? SITE + "/" : ""}assets/img/og-image.jpg">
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
    <a class="logo" href="index.html" aria-label="${BRAND} home">${logo("#11296B", "#374356", "#1D3F94")}</a>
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
      <div class="foot-brand"><a href="index.html" aria-label="${BRAND} home">${logo("#fff", "#CBD3DF", "#7D9DF7")}</a><p>IT services and back-end operational support for overseas corporate clients.</p></div>
      <div><h2>Services</h2>${S.map(s => `<a href="${s.file}">${s.name}</a>`).join("")}</div>
      <div><h2>Company</h2><a href="about.html">About us</a><a href="index.html#how-it-works">How we work</a><a href="index.html#faq">Questions</a><a href="contact.html">Contact</a></div>
      <div><h2>Reach us</h2><a href="${TEL}">${PHONE}</a><a href="mailto:${EMAIL}">${EMAIL.replace("@", "<wbr>@")}</a><p>GS-182, Ground Floor, Malibu Town,<br>Sector 47, Gurugram, India</p></div>
    </div>
    <p class="legal">© 2026 ${BRAND}. MSME registered and GST compliant.</p>
  </footer>
  <script src="assets/js/lights.js" defer></script>
  <script src="assets/js/main.js" defer></script>
</body>
</html>
`);
}

// a server room picture with its status lights (assets/js/lights.js) blinking on top
const room = (name, w, h, phone) => `<div class="room" aria-hidden="true"><div class="view" style="--r:${w} / ${h};--k:${(w / h).toFixed(4)}"><picture>${phone ? `<source media="(max-width: 640px)" srcset="assets/img/${phone}.webp">` : ""}<img src="assets/img/${name}.webp" width="${w}" height="${h}" alt=""${phone ? ' fetchpriority="high"' : ' loading="lazy"'}></picture><canvas data-lights="${name}"${phone ? ` data-phone="${phone}"` : ""}></canvas></div></div>`;
const cta = h => `
    <section class="cta blue">
      <h2 class="stretch">${h}</h2>
      <div class="cta-links"><a class="btn" href="contact.html">Send an enquiry</a><a class="big-link" href="${TEL}">${PHONE}</a><a class="big-link" href="mailto:${EMAIL}">${EMAIL}</a></div>
      ${room("rack", 1500, 940)}
    </section>`;
const rows = a => `<div class="rows">${a.map(([h, p, href]) => href ? `<a class="row" href="${href}"><h3>${h}</h3><p>${p}</p></a>` : `<div class="row"><h3>${h}</h3><p>${p}</p></div>`).join("")}</div>`;

page("index.html", "Corevix Enterprises | IT Services &amp; Back-End Operations", LEDE, `
    <section class="hero navy">
      <h1 class="stretch">Reliable IT Services &amp; Back-End Operations for Global Businesses</h1>
      <div class="hero-row">
        <p>${LEDE}</p>
        <div class="btns"><a class="btn" href="contact.html">Talk to us</a><a class="btn btn-line" href="#services">See our services</a></div>
      </div>
      ${room("room", 2000, 1094, "room-phone")}
      <button class="pause" type="button" aria-pressed="false">Pause</button>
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
        <div class="tile navy big"><div><h3>One team, four services</h3><p>Operations, support, software and automation, joined up behind your business.</p></div>${laptop()}</div>
        <div class="tile hours"><div><h3>Working to your hours</h3><p>Operational support tailored to international time zones, from our base in Gurugram.</p><p class="live-time"><b data-tz="Asia/Kolkata">--:--</b> in Gurugram now<span data-today></span></p>
          <dl class="cities"><div><dt>New York</dt><dd><b data-tz="America/New_York">--:--</b></dd></div><div><dt>London</dt><dd><b data-tz="Europe/London">--:--</b></dd></div><div><dt>Dubai</dt><dd><b data-tz="Asia/Dubai">--:--</b></dd></div></dl></div>${clock}</div>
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
      <div class="globe navy">
        <canvas role="img" aria-label="A slowly turning globe showing real daylight, with lines from Gurugram to New York, London, Dubai and Tokyo and the local time in each city."></canvas>
        <p class="hint">Live daylight and local times. Drag to turn.</p>
        <button class="pause" type="button" aria-pressed="false">Pause</button>
      </div>
      <div class="band">
${cities.map(([c, z]) => `        <div class="city${c === "Gurugram" ? " home" : ""}" data-tz="${z}"><b>${c}</b><div class="day"></div><span class="t">--:--</span></div>`).join("\n")}
        <div class="scrub"><i></i><input id="hour" type="range" min="0" max="1439" step="1" value="720" aria-label="Time of day in Gurugram"></div>
      </div>
      <p class="band-note"><span><i></i>Office hours, 9 am to 6 pm local time</span><span><i class="open"></i>Open at the time you picked</span><button class="now" type="button">Back to now</button></p>
    </section>

    <section class="how navy" id="how-it-works">
      <div class="how-head"><h2 class="stretch">How we work with you</h2><p>Five clear steps, from the first call to steady day-to-day support.</p></div>
      <ol class="flow">
${steps.map(([h, p], i) => `        <li style="--n:${i}"><span class="node">${ic(["search", "doc", "wrench", "shield", "chart"][i])}</span><div><h3>${h}</h3><p>${p}</p></div></li>`).join("\n")}
      </ol>
      <a class="btn" href="contact.html">Start with a call or email</a>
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
    <section class="top blue solo">
      <div><h1 class="stretch">Built to help international businesses run smoother and scale faster</h1>
      <p>Founded in June 2026 and headquartered in Gurugram, India, Corevix Enterprises is an IT services and back-end operational support firm.</p></div>
      ${orbit}
    </section>
    <section class="say white"><p class="fill">We act as an extension of your core team, handling critical technical workflows, operational administration, and digital infrastructure so your leadership can stay focused on growth. Registered as an MSME and GST-compliant enterprise, we combine process discipline with responsive, client-first delivery.</p></section>
    <section class="list mist">
      <h2 class="stretch">Company details</h2>
      <p class="lead">${BRAND} is a registered Indian business providing IT services and back-end operational support to overseas corporate clients.</p>
      <div class="facts">
        <div class="card">${ic("flag")}<h3>Founded in June 2026</h3><p>Set up to support international businesses from India.</p></div>
        <div class="card">${ic("shield")}<h3>MSME registered</h3><p>Registered in India as a micro, small and medium enterprise.</p></div>
        <div class="card">${ic("doc")}<h3>GST compliant</h3><p>Compliant with India's Goods and Services Tax.</p></div>
        <a class="card" href="${MAP}" target="_blank" rel="noopener">${ic("pin")}<h3>Registered office</h3><p>${ADDR}, India</p><span class="go-on">Open in Google Maps</span></a>
      </div>
    </section>
    <section class="list white">
      <h2 class="stretch">What we take care of</h2>
      ${cards(S.map(o => [o.name, o.text, MAIN[o.k], o.file]))}
    </section>
${cta("Let's talk about your operations")}`);

page("contact.html", `Contact | ${BRAND}`, "Talk to Corevix Enterprises about back-end operational support, IT support, web and application solutions, or process automation.", `
    <section class="top navy solo">
      <div><h1 class="stretch">Tell us what you need</h1>
      <p>Send an enquiry, or call or email our team in Gurugram.</p></div>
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
      <aside>
        <div class="side blue"><h2>Talk to us directly</h2><p>Speak to our team about the support you need.</p><div class="direct"><a href="${TEL}">${ic("phone")}${PHONE}</a><a href="mailto:${EMAIL}">${ic("mail")}${EMAIL.replace("@", "<wbr>@")}</a></div></div>
        <div class="side">${ic("pin")}<h2>Registered address</h2><p>${ADDR}, India</p><a href="${MAP}" target="_blank" rel="noopener">Open in Google Maps</a></div>
      </aside>
    </section>`);

page("404.html", `Page not found | ${BRAND}`, "The page you are looking for could not be found.", `
    <section class="top navy solo tall">
      <div><h1 class="stretch">We can't find that page</h1><p>It has moved or doesn't exist. Check the address, or head back to the home page.</p><a class="btn" href="index.html">Go to the home page</a></div>
      ${orbit}
    </section>`);

fs.writeFileSync("robots.txt", "User-agent: *\nAllow: /\n" + (SITE ? `\nSitemap: ${SITE}/sitemap.xml\n` : ""));
if (SITE) fs.writeFileSync("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${["", ...S.map(s => s.file), "about.html", "contact.html"].map(p => `  <url><loc>${SITE}/${p}</loc></url>`).join("\n")}\n</urlset>\n`);
