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

One idea runs through the site: **disorder becomes order**.

- **Colours:** navy `#0B1F3A`, teal `#0B6E78`, aqua `#A9E2DE`, saffron `#FF7A1A`, white, always as flat fields
- **Type:** Archivo, whose letter width is animated. The logo keeps its own Sora lettering
- **Hero:** the logo collects loose work and files it in stacks. Visitors can drag the logo
- **Services:** each drawing starts scattered and assembles as you scroll
- **Time zones:** a sliding line compares office hours, using real local times
- Visitors who ask their device for less motion get the finished, still version

## Enquiry form

The site has no server and stores nothing. The form writes the enquiry in the visitor's own email app (or WhatsApp, if a number is set), ready for them to send. To receive entries directly, connect a form service such as Formspree or Web3Forms.

## Preview

Open `index.html`, or run `npx serve .` in this folder.
