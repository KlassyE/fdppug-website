# FDPPUG â€” Website Redevelopment

A static, frontend-only website for the **Forum for Data Protection Practitioners Uganda (FDPPUG)**.

Built with React 18, TypeScript, Vite, Tailwind CSS, React Router, React Hook Form + Zod, Lucide icons and a small amount of Framer Motion. No database, no backend, no authentication and no paid API dependencies.

## Checks

`npm run smoke` drives the built site in Chrome through Playwright (`scripts/smoke.mjs`): it visits every route plus legacy redirects, asserts no console errors or broken images, opens the mobile menu, and writes screenshots to `.qa/`.

## Getting started

```bash
npm install
npm run dev        # local development at http://localhost:5173
npm run build      # production build in dist/
npm run preview    # preview the production build
npm run lint
npm run typecheck
```

Node 20+ recommended.

## What is in this repository

```
public/
  assets/
    logo/         Authentic FDPPUG logo and trimmed mark (from fdppug.org)
    brand/        Authentic brand banner and a cropped hero visual
    partners/     Partner organisation logos (from their official websites)
  favicon.png, apple-touch-icon.png
  robots.txt, sitemap.xml, _redirects (Netlify SPA fallback)
assets-source/    Original full-resolution assets kept out of the public build
src/
  components/     Shared UI, layout, forms and home sections
  data/           All institutional content as typed data files
  layouts/        Root layout
  pages/          Route-level pages
  types/          TypeScript content interfaces
  utils/          Formatting and mailto helpers
  styles/         Design tokens and Tailwind layers
docs/AUDIT.md     Website audit, palette, content and asset inventory
docs/GOOGLE-WORKSPACE-TO-NAMECHEAP.md  Email and domain migration runbook (operational, not part of the website build)
```

### Editing content

Institutional content is intentionally separated from presentation:

| File | Contains |
| --- | --- |
| `src/data/site.ts` | Organisation name, description, mission, vision, values, focus areas, membership categories, FAQs |
| `src/data/navigation.ts` | Primary navigation and footer columns |
| `src/data/team.ts` | Leadership and founding member profiles |
| `src/data/events.ts` | Events, venues and descriptions |
| `src/data/resources.ts` | Knowledge Hub links and categories |
| `src/data/news.ts` | Announcements and article bodies |

Components are typed against `src/types/index.ts`. Adding an event or news item to a data file automatically adds it to listings and generates its detail route (`/events/:slug`, `/news/:slug`). Update `public/sitemap.xml` when adding pages.

## Brand tokens

The palette is extracted from fdppug.org and preserved:

| Token | Value | Use |
| --- | --- | --- |
| `--navy` | `#001B3D` | Primary institutional colour |
| `--ink` | `#0A1F44` | Headings and dark text |
| `--brand-blue` | `#0F609F` | Logo blue, links and accents |
| `--electric` | `#0046DB` | Electric blue from the brand banner |
| `--accent` | `#7DB9EA` | Light-blue accent (deep variant `#0F609F` on white) |
| `--paper` | `#F8F7F3` | Warm page background |
| `--mist` | `#F1F3F6` | Alternate section background |
| `--line` | `#E2E4E8` | Borders |
| `--muted` | `#5B6472` | Body text |

Typography: **IBM Plex Sans** everywhere, headings and body, labels and menus included. No serif, italic or monospaced faces are used. The font is self-hosted through Fontsource.

## Forms without a backend

The membership and contact forms validate input with Zod, then compose a `mailto:` email in the visitor's own email application. The website stores nothing and shows a confirmation panel with "open again" and "copy" fallbacks. This is deliberate: it is a real, working pathway that does not pretend to save submissions to a server.

## Deployment

The output is a static site. Any static host will work.

- **Netlify / Cloudflare Pages**: publish `dist/`; `public/_redirects` is included for SPA routing.
- **Vercel**: `vercel.json` rewrites all paths to `index.html`.
- **Apache/Nginx**: serve `dist/` and configure a fallback to `index.html` for unknown paths.
- Update `site.url` in `src/data/site.ts` and the absolute URLs in `public/sitemap.xml` / `public/robots.txt` if the production domain changes.

## Security headers

Both `netlify.toml` and `vercel.json` send the same headers on every route:

| Header | Value / purpose |
| --- | --- |
| `Content-Security-Policy` | Scripts and connections limited to the site itself; styles allow inline styles for Framer Motion; images `self` and `data:`; fonts `self`; objects disabled; framing denied; forms limited to `self`. |
| `Strict-Transport-Security` | `max-age=31536000; includeSubDomains`. Only keep this once every subdomain is served over HTTPS. |
| `X-Frame-Options` | `DENY`, with `frame-ancestors 'none'` in the CSP, preventing clickjacking. |
| `X-Content-Type-Options` | `nosniff`, preventing MIME-type sniffing. |
| `Referrer-Policy` | `strict-origin-when-cross-origin`. |
| `Permissions-Policy` | Disables camera, microphone, geolocation, payment, USB and browsing-topics. |
| `Cross-Origin-Opener-Policy` | `same-origin`. |
| `Cross-Origin-Resource-Policy` | `same-origin`. |
| `X-XSS-Protection` | `0`, disabling the obsolete browser XSS auditor in favour of the CSP. |

If analytics, embedded videos, maps or third-party fonts are added later, update the CSP in both files to allow only those exact origins. `scripts/smoke.mjs` accepts `BASE_URL` so the full route check can be run against a server that sends the production headers.

## Content and brand notes

These items need confirmation by the FDPPUG Secretariat before launch. They are documented rather than silently invented:

1. **Logo wording.** The authentic logo supplied on fdppug.org reads **"FDPPU"** while the organisation is named FDPPUG. The asset is used unchanged. Confirm whether the master logo should be updated by the designer.
2. **Team photographs.** Official portraits are published for Ivan Ojakol, Namugera Joel Peter, Opio Isaac Peter, Patrick Arthur Mugalula, Bigabwa Daisy and Anita Kenyangi (supplied December 2026). Frank Ssekamwa's profile uses a typographic monogram until his portrait is supplied.
3. **Steering Committee biographies.** Full biographies are published for Ivan Ojakol, Namugera Joel Peter, Patrick Arthur Mugalula, Opio Isaac Peter, Bigabwa Daisy and Anita Kenyangi. Frank Ssekamwa's profile is marked as being completed by the Secretariat.
4. **Event venue addresses.** All three venue addresses are taken from the old event detail pages and should be confirmed with the venues before publication.
5. **Event dates.** All three convenings are dated 6 May 2026. As of December 2026 they render automatically as **past events**; the site does not misrepresent them as upcoming.
6. **Membership fees.** No public fee schedule exists, so none is shown. The FAQ explains that fees are confirmed by the Secretariat.
7. **Social media.** The verified accounts supplied by the Secretariat are linked from the footer and Contact page: the FDPPUG LinkedIn company page and @FDPPUG on X.
8. **Knowledge Hub documents.** The old Downloads page is empty. The hub links to primary Ugandan sources instead of inventing documents. Contributions are invited.
9. **Privacy notice.** The notice describes current practice and should be reviewed by the Secretariat with legal advice; it is not a certification of compliance.
10. **Brand banner.** The existing banner is AI-generated artwork published by FDPPUG (not a photograph). It is used as brand artwork, not presented as event photography. AI-generated event cover images from the old site were not used as authentic photographs.
11. **Partner logos.** DPLAN, PDPO, Pollicy, Makerere University School of Law and Uganda Law Society use the organisations' own logos, downloaded from their official websites on 2 December 2026. Tech Hive's logo file is still pending client permission, so the strip shows its name as a wordmark. Confirm permission to display each mark, and replace any file the Secretariat supplies.

## Accessibility and performance

- Semantic landmarks, skip link, visible focus states, keyboard-operable menu and filters.
- Responsive from 320px upward; tested at 390px and 1440px.
- Lazy-loaded route chunks and images; self-hosted fonts; no tracking scripts.

Note: event posters and focus-area images are the originals from fdppug.org (the event posters are AI-generated artwork with imperfect lettering); replace them in `public/assets/events` when real photographs exist.
