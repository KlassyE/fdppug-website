# FDPPUG Website Audit and Rebuild Record

Audit performed on 2 December 2026 against https://fdppug.org/ (Wix-hosted).

## 1. Existing website assessment

The existing site is a small Wix site. It presents a strong institutional identity but has limited public content and several unfinished areas.

Observed pages and behaviour:

| Old page | What it contains | State |
| --- | --- | --- |
| `/` Home | Hero, three event cards, six focus areas, team strip, footer | Live, thin |
| `/about` | Large LinkedIn-style banner, same team strip | Minimal written content |
| `/team` | Five administrator bios and four founding members marked "TBC" | Partly complete |
| `/event-list` | Three events, all 6 May 2026 | Live |
| `/event-details/:slug` | Venue and one-line description | Minimal |
| `/downloads` | Heading "Public Resources" only | Empty |
| `/join-the-forum` | Four competing form designs, none with a working backend | Unfinished |
| `/groups` | Wix Members area; navigation timed out / requires sign-up | Member-only |
| `/notifications` | Wix sign-up screen | Member-only |

Key findings:

- Navigation has no About/People hierarchy and no Knowledge or Community sections.
- All three events share the same date and time.
- Four different membership forms with inconsistent fields create confusion and imply data capture that is not evidenced.
- No public documents exist despite a Downloads page.
- Groups and Notifications are Wix member-app screens, not public content.
- The site's footer social icons point to bare platform homepages (`facebook.com`, `x.com`, etc.), not verified FDPPUG accounts.
- Page titles are generic (`Home | Fdppug`).
- No canonical URLs, structured data or sitemap were observed.

## 2. Brand palette (extracted)

Computed from the live site:

- Navy: `rgb(0, 27, 61)` → `#001B3D`
- Ink / deep navy text: `rgb(10, 31, 68)` → `#0A1F44`
- Gold accent: `rgb(212, 175, 55)` → `#D4AF37`
- Muted text: `rgb(71, 84, 103)` → `#475467`
- Light background: `#F0F2F5`

From the logo file: logo blue `#0F609F`.
From the brand banner: electric blue `#0046DB`, white text.

Typography on the old site was Wix's `neue-haas-unica-pro` with Arial fallback. The rebuild uses a single IBM Plex Sans typeface and a navy/blue identity (gold removed at the client's request).

## 3. Image and asset inventory

| Asset | Source | Local path | Use |
| --- | --- | --- | --- |
| FDPPUG logo (500×500, transparent) | `static.wixstatic.com/media/223c04_7e5a64512c2941179f987df0aef2ea2e~mv2.png` | `public/assets/logo/fdppug-logo.png` | Master logo |
| Trimmed logo / wordmark | Derived from master | `public/assets/logo/fdppug-mark.png` | Header, footer |
| Favicon / touch icon | Derived from emblem | `public/favicon.png`, `public/apple-touch-icon.png` | Browser |
| Brand banner (1983×793) | `.../223c04_b09c95968f9a426596a8a43d00d37278~mv2.png` | `assets-source/brand/fdppug-banner.png` | Source |
| Optimised banner (1600×640) | Derived | `public/assets/brand/fdppug-banner.jpg` | About page |
| Hero crop (760×793) | Derived from banner | `public/assets/brand/hero-emblem.jpg` | Homepage |
| Event cover — Forum | `.../ab19a6bfd52b4405afa01487eb69f1ab~mv2.png` | `assets-source/events/forum.png` | Not published |
| Event cover — DPO training | `.../a16c65cae6744b9fbf20d715b4f439d7~mv2.png` | `assets-source/events/dpo-training.png` | Not published |
| Event cover — Symposium | `.../c6917406f6d34865ba7f770b54e6d8d3~mv2.png` | `assets-source/events/symposium.png` | Not published |

Why the event covers are not published: the images are AI-generated, with garbled text on the stage screen. Publishing them as event photography would misrepresent the events. The typographic event cards avoid this.

No authentic team photographs exist on the current site. Profiles use monograms.

## 4. Content inventory

- **Name:** Forum for Data Protection Practitioners Uganda (FDPPUG)
- **Email:** info@fdppug.org
- **Location:** Kampala, Uganda
- **Tagline:** Safeguarding Privacy. Strengthening Trust.
- **Positioning:** "The premier collective for privacy professionals, legal experts, and advocates dedicated to ethical data governance and digital rights."
- **Administrators:** Mugalula Patrick (Convenor, K&S Advocates), Ivan Ojakol (Origo Advocates), Morgan Muhindo (Enset Law), Amumpaire Raymond (CAIEGA), Bigabwa Daisy (Tandika Technologies).
- **Founding members:** Namugera Joel Peter, Rodrick, Godfrey Lutaaya Ucu, Opio Isaac Peter.
- **Focus areas:** Regulatory Advice, Expert Insights, Skill Development, Adherence Protocol, Justice Outreach, Member Assets.
- **Events (all 6 May 2026, 9:00 EAT):** Data Privacy and Emerging Technologies Forum (Sheraton Kampala Hotel Gardens); Data Protection Officers Training Workshop (Hotel Africana); Data Protection Compliance Symposium (Kampala Serena Hotel Conference Center).
- **Membership categories (from the old form):** Individual Professional, Corporate Representative, Academic/Student, Legal Counsel.
- **Eligibility themes:** Legal Excellence, Technical Expertise, Professional Commitment.

## 5. Proposed and implemented sitemap

```
/                     Home
/about                About FDPPUG
/people               Our people
/membership           Membership + application
/events               Events and training
/events/:slug         Event detail (3)
/knowledge            Knowledge Hub
/news                 News and notices
/news/:slug           Notice detail (4)
/community            Community
/contact              Contact
/privacy              Privacy notice
/404                  Not found
```

Legacy redirects:

- `/event-list` → `/events`
- `/event-details/:slug` → `/events/:slug`
- `/team` → `/people`
- `/join-the-forum` → `/membership`
- `/downloads` → `/knowledge`
- `/groups` → `/community`
- `/notifications` → `/news`

## 6. Architecture

- React 18 + TypeScript + Vite.
- Tailwind CSS with CSS-variable design tokens (RGB channels so opacity modifiers work).
- React Router v6 with lazy-loaded routes.
- Typed content modules in `src/data`; no institutional copy hardcoded in pages where it can live in data.
- React Hook Form + Zod for validated `mailto:` application and contact forms.
- React Helmet Async for per-page title, description, canonical and Open Graph metadata; Organization JSON-LD on the homepage.
- Framer Motion used only for gentle reveal transitions, with reduced-motion respect.
- Static SEO: `robots.txt`, `sitemap.xml`, SPA fallback files.

## 7. Development roadmap (completed)

1. Audit existing site, palette and assets — done.
2. Design system and tokens — done.
3. React/TypeScript architecture and routing — done.
4. Page development — done.
5. Content migration into typed data files — done.
6. Interactivity: navigation, filters, search, accordions, forms, back-to-top — done.
7. Quality assurance: typecheck, lint, production build, desktop and mobile review — done.
8. Deployment preparation: static build, SPA rewrites, SEO files, documentation — done.

Remaining before launch: Secretariat confirmation of the items in `README.md` (logo wording, bios, venue addresses, fees, verified social accounts) and legal review of the privacy notice.