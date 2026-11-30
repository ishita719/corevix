# Corevix Technology website

The marketing website for [corevixtechnology.com](https://corevixtechnology.com/): ready-to-deploy software, custom development, and how to get in touch.

It is a static site with plain HTML, CSS and JavaScript. There is no build step, no framework and no dependencies, so it can be hosted anywhere.

## Pages

| File | What it is |
| --- | --- |
| `index.html` | Home: hero, featured solutions, industries, delivery process, services, testimonials, FAQ |
| `solutions.html` | All 10 ready-to-deploy solutions with an industry filter (`solutions.html#retail` opens filtered) |
| `services.html` | Custom development services, engagement models, tech stack, project process |
| `about.html` | Story, mission, vision, values and commitments |
| `contact.html` | Enquiry form that sends the message by WhatsApp or email, plus direct contact details |
| `404.html` | Page-not-found page |

## Structure

```
assets/
  css/styles.css   All styles. Brand colours and fonts are CSS variables at the top.
  js/main.js       Header, mobile menu, solutions filter, contact form, scroll reveal
  img/             Logo, favicons, social share image (og-image.png)
robots.txt, sitemap.xml
```

## Brand

The site follows the Corevix Brand Book v1.0 (Core Orbit logo):

- **Colours:** Core Navy `#0B1F3A`, Vector Teal `#0E7C86`, Delhi Saffron `#FF7A1A` (calls to action only), Cloud `#EEF1F5`
- **Fonts:** Sora (headings), Inter (body), JetBrains Mono (code and data), all from Google Fonts

## Common edits

- **Contact details:** WhatsApp number and email are in `assets/js/main.js` (top) and in the footer and contact page of each HTML file.
- **Prices and products:** each product is a `<article class="product">` block in `solutions.html` (and the featured ones in `index.html`).
- **Header and footer:** repeated in each HTML file. Change all six files when you edit them.

## Preview locally

Open `index.html` in a browser, or run a local server from this folder:

```
npx serve .
```

## Deploy

Any static host works: GitHub Pages, Netlify, Vercel, Cloudflare Pages, or your current hosting via FTP.

**GitHub Pages:** Settings → Pages → Source: *Deploy from a branch* → `main` / root. To use the custom domain, add it under *Custom domain* and point the domain's DNS to GitHub Pages. Do this only when you are ready to replace the current live site.

## The contact form

The site has no server, so the form does not store anything. When a visitor submits it, the enquiry is composed and opened in WhatsApp (or their email app), ready to send to Corevix. To receive submissions directly in an inbox instead, connect a form service such as Formspree, Netlify Forms or Web3Forms.
