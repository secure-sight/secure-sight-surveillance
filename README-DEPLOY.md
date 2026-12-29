# Secure Sight Surveillance — new website (built 2026-12-29)

## What changed
Complete rebuild of the site as a professional, minimalist, premium static
website. Same business name, same shield logo (`logo.webp`), same WhatsApp
(+92-322-2555239) and email, same videos (`hero.mp4`, `v1–v5.mp4`).
All WhatsApp links are now hardcoded in the HTML — no JavaScript is needed
for them to work, and the site works fully with JavaScript off.

- `index.html` — new homepage: 3D-tilt hero with live video panel, stats,
  6 services, 4-step how-it-works, 8 industries, 5 camera-view videos,
  guard comparison, 3 packages (no prices — "Chat for pricing"), FAQ.
- `24-7-cctv-monitoring.html`, `remote-video-surveillance.html`,
  `cctv-monitoring-for-warehouses.html` — rebuilt and expanded from the
  original pages, same content preserved.
- `cctv-monitoring-for-retail-stores.html` — NEW SEO page (retail +
  convenience stores).
- `cctv-monitoring-for-gas-stations.html` — NEW SEO page (gas / filling
  stations).
- `cctv-monitoring-for-restaurants-hotels.html` — NEW SEO page
  (restaurants + hotels).
- `virtual-security-guard.html` — NEW SEO page (virtual security guard /
  remote guarding, live talk-down, video patrols, vs on-site guard).
- `cctv-monitoring-for-construction-sites.html` — NEW SEO page
  (construction site CCTV monitoring, gates/materials/night watch, plus
  offices & car parks / parking lots).
- `how-much-does-cctv-monitoring-cost.html` — NEW SEO page (cost factors:
  cameras, hours, sites, response level — NO prices, quote via WhatsApp).
- `cctv-installation-and-monitoring.html` — NEW honest bridge page
  (CCTV installation vs monitoring; we do NOT install — what to ask an
  installer so cameras CAN be monitored; brands we can monitor).
- `blog.html` — blog index linking the 4 existing article pages.
- `style.css` — one shared stylesheet; `script.js` — progressive
  enhancement only (mobile nav, tilt, fast reveal, lazy video play).
- `sitemap.xml`, `robots.txt` — all 8 pages listed.

## SEO
Every page has a unique title, meta description (145–160 chars), canonical,
Open Graph + Twitter cards, favicon, and JSON-LD (ProfessionalService on
every page, FAQPage where an FAQ exists, BreadcrumbList on sub-pages).
Target keywords: CCTV remote monitoring services USA, 24/7 CCTV monitoring,
remote video surveillance, virtual security guard, CCTV monitoring for
retail stores / gas stations / restaurants / hotels / warehouses /
construction sites, CCTV monitoring cost, CCTV installation vs monitoring,
after-hours & overnight monitoring, alarm monitoring & video verified alarms,
shoplifting / retail theft / loss prevention, multi-site monitoring.
Target cities: USA New York, Los Angeles, Chicago, Houston, Dallas, Miami,
Atlanta, Seattle, Phoenix, Philadelphia + Texas/Florida/California; UK London,
Manchester, Birmingham; Canada Toronto, Vancouver, Edmonton, Calgary, Montreal;
Australia Sydney, Melbourne, Brisbane, Perth, Adelaide. No Pakistan targeting.
See KEYWORDS.md for the keyword cluster used on each page.
Target audience: owners and managers of retail stores, convenience stores,
gas stations, restaurants, hotels, warehouses, offices and construction
sites — primarily USA, also UK, Canada, Australia. No prices, no invented
clients, reviews or locations anywhere.

## Social profiles — Facebook, Instagram & LinkedIn ADDED (2026-12-29)
- Facebook Page "Secure Sight Surveillance": https://www.facebook.com/securesightsurveillance
- Instagram @securesight.surveillance: https://www.instagram.com/securesight.surveillance/
- LinkedIn "Secure Sight - surveillance": https://www.linkedin.com/in/secure-sight-b17292447
All three are in the footer ("Follow us") and in the `sameAs` array of the
ProfessionalService JSON-LD on all 12 pages. Facebook and Instagram already link back
to the Secure Sight site.

## Audit pass — 2026-12-29 (after first deploy)
- favicon.svg link added to all 12 pages (was homepage-only); hreflang
  x-default + en-us + en-gb added to all 12 pages; sitemap homepage entry
  now uses the canonical root URL instead of index.html.
- Homepage: new "What is Secure Sight Surveillance?" at-a-glance summary,
  "What happens when we spot an intruder?" timeline, and "What happens after
  you message us?" 3-step section. Offices card now links to the
  construction-sites page (which covers offices & car parks), not warehouses.
- Mobile fix: "Book a free demo" now appears inside the mobile menu
  (it was hidden on phones); the floating WhatsApp button stays. The hero
  alert card is now anchored to the monitor frame with position:relative.
- Restaurants & Hotels page title now carries the "| Secure Sight" brand
  suffix like the other pages.

## Deploy (GitHub repo: secure-sight/secure-sight-surveillance)
Upload / replace these files in the repo root (keep the existing
`logo.webp`, `hero.mp4`, `v1.mp4`–`v5.mp4`, `hero-poster.jpg` and the 4
existing blog article HTML files — they are already there and are linked,
not replaced):
- index.html, 24-7-cctv-monitoring.html, remote-video-surveillance.html,
  cctv-monitoring-for-warehouses.html, cctv-monitoring-for-retail-stores.html,
  cctv-monitoring-for-gas-stations.html, cctv-monitoring-for-restaurants-hotels.html,
  virtual-security-guard.html, cctv-monitoring-for-construction-sites.html,
  how-much-does-cctv-monitoring-cost.html, cctv-installation-and-monitoring.html,
  blog.html, style.css, script.js, sitemap.xml, robots.txt, README-DEPLOY.md,
  favicon.svg (added 2026-12-29 for Google favicon + official site name)
  (KEYWORDS.md is reference only — do NOT upload it to the site.)
Do NOT upload `orig-index.html`, `orig-style.css`, `orig-blog.html` — they
are the old source files kept only for reference and are not part of the site.
After deploy, check the live site and submit the sitemap in Google Search
Console.
