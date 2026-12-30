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
| `assets/js/main.js` | All motion and the enquiry form |
| `assets/img/` | Logo, icons and the sharing image |

## Design

- **Colours:** navy `#1A3766`, blue `#2B67BD`, sky `#BFD9FA`, white. Saffron `#FF7A1A` is the accent, for main buttons and small highlights
- **Type:** Archivo. The logo keeps its own Sora lettering
- **Hero:** a globe drawn on canvas. Daylight and city times are real; the coastline is a simplified dot pattern. Cities are listed in `assets/js/main.js`
- **Depth:** lit colour fields, one icon set (`P` in `tools/build-pages.js`), and layered cards
- **What you get:** four tiles built from company facts: a working Gurugram wall clock with client city times, the company record, direct contact links, and a laptop showing the real service pages. Those four pictures are `assets/img/screen-*.webp`; retake them (1200 x 750) if the service pages change
- **Services:** each picture builds itself as you scroll. The web and apps screen uses real company details and live times; the operations and helpdesk screens show sample content
- **Time zones:** a sliding line compares office hours, using real local times
- **Motion:** headline words rise into place, lists wipe in so their rules draw, service panels slide over one another, finished pictures keep working for a few rounds, a picture travels with you to its service page, and the logo draws itself on the first visit
- Visitors who ask their device for less motion get the finished, still version

## Enquiry form

The site has no server and stores nothing. The form writes the enquiry in the visitor's own email app (or WhatsApp, if a number is set), ready for them to send. To receive entries directly, connect a form service such as Formspree or Web3Forms.

## Preview

Open `index.html`, or run `npx serve .` in this folder.
