# SizeRule – Unit Converters & Room Dimension Guides

Source code for **[sizerule.com](https://sizerule.com)**: free unit converters (inches ↔ feet, cm ↔ feet/inches, meters ↔ feet, mm ↔ inches), standard room dimension guides, home-improvement calculators (tile, paint, room square footage) and a 2D room layout planner. Available in English, Spanish, Portuguese and German.

Built with Next.js (App Router) as a fully static export, hosted on Hostinger.

## Local development

```bash
npm install
npm run dev        # http://localhost:3000
```

## Build

```bash
npm run build      # static site in out/
npm run seo-check  # on-page SEO gate for every page in out/
```

`npm run build` also runs `scripts/fix-export-segments.mjs`, which works around a Next.js static-export bug on Windows (it is a no-op on Linux/macOS).

## Deployment

Every push to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):

1. `npm ci` and `npm run build`
2. `scripts/seo-check.mjs` – the deploy stops if any page has a missing/duplicate title, a meta description over 160 characters, a wrong canonical, a wrong `<html lang>`, not exactly one `<h1>`, an image without alt text, invalid JSON-LD, broken hreflang or a sitemap mismatch
3. Upload of `out/` to Hostinger over FTP

### One-time setup

In GitHub → **Settings → Secrets and variables → Actions → New repository secret**, add:

| Secret | Value |
|---|---|
| `FTP_SERVER` | Hostinger FTP host (hPanel → Files → FTP Accounts) |
| `FTP_USERNAME` | FTP username |
| `FTP_PASSWORD` | FTP password |
| `FTP_SERVER_DIR` | *(optional)* target folder, default `public_html/` |

Until these exist, the workflow still builds and runs the SEO check, and skips the upload.

The workflow never uploads or deletes `.htaccess`. Security headers to add to the server's `.htaccess` by hand are in [`deploy/htaccess-security-headers.txt`](deploy/htaccess-security-headers.txt).

## Project structure

| Path | Purpose |
|---|---|
| `src/app/(en)/` | English pages (route group – URLs have no prefix) |
| `src/app/es/`, `pt/`, `de/` | Translated pages, each with its own root layout so `<html lang>` is correct |
| `src/data/pagesData.ts` | Titles, descriptions, FAQs, breadcrumbs and hreflang for every page |
| `src/components/JsonLd.tsx` | Structured data (Organization, WebSite, WebApplication, Article, FAQPage, BreadcrumbList) |
| `src/app/sitemap.ts`, `robots.ts` | `sitemap.xml` and `robots.txt` |
| `public/llms.txt` | Site summary for AI search engines |

## License

[MIT](LICENSE)
