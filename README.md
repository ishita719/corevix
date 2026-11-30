# Corevix Enterprises website

The marketing website for Corevix Enterprises, a digital services company in New Delhi offering:

- **Truck dispatch** for carriers in Canada and the US
- **Remote assistants** for admin, customer support and back-office work
- **Software on demand**: web apps, mobile apps, dashboards and automation

It is a static site with plain HTML, CSS and JavaScript. There is no build step, no framework and no dependencies, so it can be hosted anywhere.

## Before going live

1. **Add your contact details.** Open `assets/js/main.js` and fill in the `CONTACT` block at the top (email, phone, WhatsApp). Empty values stay hidden. The contact form only sends once at least an email or WhatsApp number is set.
2. **Set your domain** in the page `<head>` tags if you want canonical URLs and a sitemap (see below).
3. **Check the service details** (regions, equipment types, tools, pricing wording) match how you actually work.

## Pages

| File | What it is |
| --- | --- |
| `index.html` | Home: hero with live load board, services, how dispatch works, who we work with, FAQ |
| `truck-dispatch.html` | Truck dispatch services |
| `remote-assistants.html` | Remote assistant services |
| `custom-software.html` | Software on demand |
| `about.html` | Story, mission, vision, values |
| `contact.html` | Enquiry form (sends by email or WhatsApp) and contact details |
| `404.html` | Page-not-found page |

## Structure

```
assets/
  css/styles.css   All styles. Brand colours and fonts are CSS variables at the top.
  js/main.js       Contact details, menu, animations, live load board, contact form
  img/             Logo, favicons, social share image (og-image.png)
robots.txt
```

## Brand

The site follows the Corevix Brand Book v1.0 (Core Orbit logo):

- **Colours:** Core Navy `#0B1F3A`, Vector Teal `#0E7C86`, Delhi Saffron `#FF7A1A` (calls to action only), Cloud `#EEF1F5`
- **Fonts:** Sora (headings), Inter (body), JetBrains Mono (code and data), all from Google Fonts

## Common edits

- **Header and footer** are repeated in each HTML file. Change all seven files when you edit them.
- **The load board in the hero** uses sample lanes and rates, labelled as sample data. Edit them in `index.html` and in the `lanes` list in `assets/js/main.js`.

## Domain, canonical URLs and sitemap

Once you have a domain, add to each page's `<head>`:

```html
<link rel="canonical" href="https://yourdomain.com/page.html">
```

and create a `sitemap.xml` listing the pages.

## Preview locally

Open `index.html` in a browser, or run a local server from this folder:

```
npx serve .
```

## Deploy

Any static host works: GitHub Pages, Netlify, Vercel, Cloudflare Pages, or regular web hosting via FTP.

**GitHub Pages:** Settings → Pages → Source: *Deploy from a branch* → `main` / root. Add your custom domain under *Custom domain* and point its DNS to GitHub Pages.

## The contact form

The site has no server, so the form does not store anything. When a visitor submits it, the enquiry is composed and opened in their email app or WhatsApp, ready to send to you. To receive submissions directly in an inbox instead, connect a form service such as Formspree, Netlify Forms or Web3Forms.
