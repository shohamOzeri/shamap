# shamap

Website for שהם עוזרי – nurse and instructor in the fertility-awareness method (שיטת המודעות לפוריות).
A static Next.js site in Hebrew (RTL), deployed to GitHub Pages, with content managed by TinaCMS.

## Stack

- **Next.js (Pages Router)**: `output: 'export'` builds plain HTML/CSS/JS into `out/`.
- **TinaCMS**: the client edits content at `/admin`. Edits are saved as commits to the JSON files in `content/`.
- **GitHub Pages**: `.github/workflows/deploy.yml` builds and publishes on every push to `main`.

## Pages

| Route                  | File                          | Content file                            |
| ---------------------- | ----------------------------- | --------------------------------------- |
| `/`                    | `pages/index.js`              | `content/pages/home.json`               |
| `/fertility-awareness` | `pages/fertility-awareness.js`| `content/pages/fertility-awareness.json`|
| `/care`                | `pages/care.js`               | `content/pages/care.json`               |
| `/about`               | `pages/about.js`              | `content/pages/about.json`              |
| `/contact`             | `pages/contact.js`            | `content/pages/contact.json`            |

The home page has these sections, in order: hero (full logo, title and two buttons: אודות and צרי קשר), **services** (`#services`, two cards that link to the service pages) and **contact** (`#contact`).
The contact section is a shared component (`components/ContactSection.js`). It appears on the home page and on `/contact`.

## Navigation

`components/Header.js`:
- **בית** → `/`
- **שירותים** → `/#services`. The ▾ button (or hovering/focusing on desktop) opens a dropdown with links to `/fertility-awareness` and `/care`. The list of services is in `lib/site.js`.
- **אודות** → `/about`
- **צרי קשר** → `/#contact`

## Directory structure

```
pages/            One .js file per route, plus _app.js / _document.js / 404.js
components/       Layout, Header (nav + dropdown + mobile menu), Footer, Seo, ContactSection,
                  ContactCta (contact button band), ServicePage, Photo (image or placeholder)
lib/
  content.js      getContent(collection, slug): reads content/*.json at build time
  site.js         basePath helper (asset()) and the services list
content/          TinaCMS-managed content (JSON). Current text is temporary placeholder copy.
  settings/site.json
  pages/*.json
tina/config.js    TinaCMS schema (one collection per page, single file each)
styles/globals.css  Global styles, RTL, palette and font variables
scripts/make-images.py  Regenerates favicon, logo-mark, hero background and OG placeholder
public/static/    Static assets
  full-logo.jpeg  Full round logo with the business name (shown large in the home hero)
  logo-mark.png   Figure only, cropped from the logo (header, footer, apple-touch-icon)
  favicon.svg     Favicon, cropped so the figure fills the icon
  og-image.jpg    Placeholder Open Graph / social share image (1200×630)
  images/hero-bg.jpg  Placeholder hero background (replace, or set "heroImage" in Tina)
  source/ozeri-logo.svg  Original favicon source (input for make-images.py)
  uploads/        TinaCMS media library
```

## Data flow

Each page uses `getStaticProps` to read its JSON from `content/` at build time and passes it to React components. No data is fetched at runtime. When the client edits content in TinaCMS, Tina commits the JSON change to the repo. That push triggers the GitHub Action, which rebuilds and redeploys the site.

## Hebrew / RTL

- `pages/_document.js` sets `<html lang="he" dir="rtl">`.
- `globals.css` sets `direction: rtl; text-align: right`. Where an alignment depends on direction, it uses logical properties (`inset-inline-start`, etc.).
- Phone numbers and emails are rendered with `dir="ltr"` so they display correctly.
- Hebrew-friendly font stack (Assistant / Heebo, with fallbacks). Load a web font later if you want one.

## Styling

- Palette: deep navy taken from the logo, dusty rose accents, warm cream backgrounds. The CSS variables are at the top of `globals.css`.
- Fonts: `--head` is Heebo (headings, buttons, nav) and `--body` is Assistant (text). Both are loaded from Google Fonts in `_document.js`.
- Images: every image slot uses `components/Photo.js`. While a slot's `image` field is empty, it shows a dashed placeholder labelled with its `imageAlt` text. Image slots: home service cards, the about portrait, and the service pages (a main banner and one image per section).
- Every inner page ends with a "צרי קשר" button band (`ContactCta`). The home page ends with the full contact section.

## 404 handling

GitHub Pages serves `404.html` for any unknown URL. `pages/404.js` immediately redirects the visitor to the home page with `router.replace('/')`.

## SEO / social

`components/Seo.js` sets the title, description and Open Graph/Twitter tags on every page. `og:image` points to `/static/og-image.jpg`. Set `url` in `content/settings/site.json` to the full site URL so the OG image gets an absolute URL.

## GitHub Pages and basePath

When the site is served at `https://<user>.github.io/shamap/`, every URL needs the `/shamap` prefix. This is controlled by `NEXT_PUBLIC_BASE_PATH`:
- `next.config.js` sets `basePath` from it (this handles `next/link`).
- `asset()` in `lib/site.js` prefixes plain `<img>`/`<link>` paths.
- `tina/config.js` uses it for the admin build.

The workflow sets it to `/<repo-name>`. With a custom domain, set it to empty and add a `public/CNAME` file. `public/.nojekyll` stops Pages from ignoring the `_next/` folder.

## Development

```bash
npm install
npm run dev          # Next.js + TinaCMS local mode; admin at http://localhost:3000/admin/index.html
npm run dev:next     # Next.js only
npm run build:local  # static export without Tina (no credentials needed)
npm run build        # tinacms build + next build (needs Tina Cloud credentials)
```

## Deployment setup (one-time)

1. Create a project on [Tina Cloud](https://app.tina.io), connect this repo and add the Pages URL as a site URL.
2. Add the repo secrets `NEXT_PUBLIC_TINA_CLIENT_ID` and `TINA_TOKEN`.
3. In the repo settings, go to Pages and set Source to **GitHub Actions**.
4. Push to `main`.
