# Corevix Enterprises website

The website for Corevix Enterprises, an IT services and back-end operational support firm in Gurugram, India, serving overseas corporate clients.

Plain HTML, CSS and JavaScript with no framework or dependencies, so it can be hosted anywhere (GitHub Pages, Netlify, Vercel, Cloudflare Pages or normal web hosting).

## Changing the text or contact details

Every page is written by one file: `tools/build-pages.js`. Email, phone, WhatsApp, address and website domain are at the top, and the page text is below them.

1. Edit `tools/build-pages.js`.
2. Run `node tools/build-pages.js`.
3. Commit and push.

Edits made directly in the HTML files are lost the next time the script runs. Setting `SITE` to the live address adds canonical links and a sitemap.

## Files

| File | What it is |
| --- | --- |
| `tools/build-pages.js` | Company details, all page text, and the service drawings |
| `assets/css/styles.css` | All styles. Colours are variables at the top |
| `assets/js/main.js` | All motion, the live checks and the enquiry form |
| `assets/js/lights.js` | Positions of the status lights in the server room pictures |
| `assets/img/` | Logo, icons and the sharing image |

## Design

- **Colours:** navy `#11296B`, blue `#1D3F94`, sky `#C5D5FC`, white. Saffron `#FF7A1A` is the accent, for main buttons and small highlights
- **Type:** Archivo. The logo keeps its own Sora lettering
- **First screen:** a server room, drawn by our own renderer (no stock photo), with status lights that blink on their own rhythm. It illustrates IT infrastructure and is not a picture of a Corevix site. Light positions are in `assets/js/lights.js`
- **Depth:** lit colour fields, one icon set (`P` in `tools/build-pages.js`), and layered cards
- **What you get:** two tiles: a laptop showing the real service pages, and a rendered wall clock (`assets/img/clock.webp`) whose hands show real Gurugram time, with client city times. Company registration facts are on the About page and direct contact details on the Contact page. Those four pictures are `assets/img/screen-*.webp`; retake them (1200 x 750) if the service pages change
- **Services:** each picture builds itself as you scroll. Operations is a rendered work desk whose screen shows real daylight, local times and business hours (9 am to 6 pm, Monday to Friday) in five cities; IT support is a rendered server rack with a live check of this website, measured in the visitor's browser; web and apps uses real company details and live times; automation shows the steps of a workflow
- **Time zones:** a globe with real daylight and city times (cities are listed in `assets/js/main.js`), then a sliding line that compares office hours
- **Motion:** headline words rise into place, lists wipe in so their rules draw, service panels slide over one another, finished pictures keep working for a few rounds, a picture travels with you to its service page, and the logo draws itself on the first visit
- Visitors who ask their device for less motion get the finished, still version

## Enquiry form

The site has no server and stores nothing. The form writes the enquiry in the visitor's own email app (or WhatsApp, if a number is set), ready for them to send. To receive entries directly, connect a form service such as Formspree or Web3Forms.

## Preview

Open `index.html`, or run `npx serve .` in this folder.
