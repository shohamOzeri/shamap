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
| `/postpartum-care`     | `pages/postpartum-care.js`              | `content/pages/postpartum-care.json`               |
| `/about`               | `pages/about.js`              | `content/pages/about.json`              |
| `/contact`             | `pages/contact.js`            | `content/pages/contact.json`            |

The home page has these sections, in order: hero (full logo, title and two buttons: אודות and צרי קשר), **services** (`#services`, two cards that link to the service pages) and **contact** (`#contact`).
The contact section is a shared component (`components/ContactSection.js`). It appears on the home page and on `/contact`.

## Navigation

`components/Header.js`:
- **בית** → `/`
- **שירותים** → `/#services`. The ▾ button (or hovering/focusing on desktop) opens a dropdown with links to `/fertility-awareness` and `/postpartum-care`. The list of services is in `lib/site.js`.
- **אודות** → `/about`
- **צרי קשר** → `/#contact`

## Directory structure

```
pages/            One .js file per route, plus _app.js / _document.js / 404.js
components/       Layout, Header (nav + dropdown + mobile menu), Footer, Seo, ContactSection,
                  ContactCta (contact button band), ServicePage, Photo (image or placeholder)
lib/
  tina.js         getDoc(collection, file): loads a TinaCMS document at build time
  useDoc.js       useDoc(doc, collection): live-editable document data (useTina)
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

Each page's `getStaticProps` loads its documents through Tina's generated GraphQL client (`lib/tina.js` → `tina/__generated__/client`) at build time. That means a Tina GraphQL server must be reachable during `next build`: Tina Cloud in CI, or the local data layer with `npm run build:local`. Components read the documents through `useDoc()` (`lib/useDoc.js`, a wrapper around `useTina`). In the admin this gives live preview, and the `data-tina-field` attributes make fields click-to-edit. On the public site it just returns the static data. No data is fetched at runtime.

When the client edits content in TinaCMS, Tina commits the JSON change to the repo. That push triggers the GitHub Action, which rebuilds and redeploys the site.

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

`scripts/generate-sitemap.js` runs after every `next build` (via `scripts/next-build.js`). It writes `out/sitemap.xml` and `out/robots.txt`, finding pages from the exported HTML, so new pages are included automatically. The base URL comes from `url` in `content/settings/site.json`, and the sitemap is skipped if that is empty. `robots.txt` blocks `/admin/` and points to the sitemap.

`components/Seo.js` also sets a canonical URL on each page.

`components/Seo.js` sets the title, description and Open Graph/Twitter tags on every page. `og:image` points to `/static/og-image.jpg`. Set `url` in `content/settings/site.json` to the full site URL so the OG image gets an absolute URL.

## GitHub Pages and basePath

The site is served from the root of the custom domain `https://shohamozeri.com`, so `NEXT_PUBLIC_BASE_PATH` is empty in the workflow and `public/CNAME` contains the domain. If the site is ever served from `https://<user>.github.io/<repo>/` instead, set it to `/<repo>` (every URL then needs that prefix). It is used in three places:
- `next.config.js` sets `basePath` from it (this handles `next/link`).
- `asset()` in `lib/site.js` prefixes plain `<img>`/`<link>` paths.
- `tina/config.js` uses it for the admin build.

`public/.nojekyll` stops Pages from ignoring the `_next/` folder.

## Development

```bash
npm install
npm run dev          # Next.js + TinaCMS local mode; admin at http://localhost:3000/admin
npm run dev:next     # Next.js only
npm run build:local  # static export using Tina's local data layer (no credentials needed)
npm run build        # tinacms build + next build (needs Tina Cloud credentials)
```

## Deployment setup (one-time)

`/admin` only exists in two places: during `npm run dev` (local mode, edits save to the files on disk), and on the deployed site after a `tinacms build` with Tina Cloud credentials. `npm run dev:next` doesn't include the admin.

The TinaCMS collections have English names and labels. `TINA_TOKEN` must be a **Content (Readonly)** token, not a Search token. `scripts/next-build.js` forces `NODE_ENV=production`, because `tinacms build --local -c` otherwise starts `next build` with a non-production `NODE_ENV`, which breaks prerendering.

1. Create a project on [Tina Cloud](https://app.tina.io), connect this repo and add the Pages URL as a site URL.
2. Add the repo secrets `NEXT_PUBLIC_TINA_CLIENT_ID` and `TINA_TOKEN`.
3. In the repo settings, go to Pages and set Source to **GitHub Actions**.
4. Push to `main`.
