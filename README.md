# Accredian Enterprise — Landing Page Clone

A responsive partial clone of [enterprise.accredian.com](https://enterprise.accredian.com/) built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS v4**, including a working lead-capture form backed by Next.js API routes.

**Live demo:** _add your Vercel URL here after deploying_

## Features

- All landing-page sections recreated: hero, track-record stats, partner marquee, the Accredian Edge timeline, domain expertise, course segmentation, "Who Should Join" banner, CAT framework, three-step delivery process, tabbed FAQs with accordions, testimonial carousel, CTA banner, and footer
- Sticky navbar with scroll-spy (active link follows the section in view), smooth anchor scrolling, and a mobile hamburger menu
- **Lead capture (bonus):** "Enquire Now" opens a modal form with client- and server-side validation; submissions POST to `/api/leads`
- **API integration:** the stats section fetches its numbers from `/api/stats` and animates them with a count-up on scroll
- Scroll-reveal animations via a reusable `IntersectionObserver` wrapper, with `prefers-reduced-motion` respected
- Fully responsive from 360px up

## Setup

```bash
npm install
npm run dev        # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

No environment variables are required.

### Deploy to Vercel

1. Push this repo to GitHub.
2. Import the repo at [vercel.com/new](https://vercel.com/new) — the Next.js preset works as-is.
3. Deploy. (Or from the CLI: `npx vercel`.)

## Approach

1. **Content inventory first.** I catalogued every section, heading, and piece of copy from the reference site so the structure would match, then built from that inventory instead of eyeballing screenshots.
2. **Data-driven components.** All copy lives in `src/data/content.ts`; section components are presentational and map over that data. Swapping the content source for a CMS later would touch one file.
3. **Small reusable primitives.** `SectionHeading` (the repeated "black + blue highlight" heading pattern), `Reveal` (scroll-triggered fade-up), and `Icon` (name → lucide icon) are shared by every section.
4. **One shared enquiry flow.** `EnquiryProvider` exposes `openEnquiry()` through context so the navbar, hero, FAQ, CTA banner, and footer all open the same modal form.
5. **Server components by default.** Only components that need state or browser APIs (navbar, carousel, FAQ tabs, form, stats fetch) are client components; the rest render on the server.
6. **Honest assets.** Partner logos are styled wordmarks and photos come from Unsplash — no trademarked image assets were copied from the original site.

### Project structure

```
src/
  app/
    page.tsx              # assembles the sections
    api/leads/route.ts    # POST lead capture (+ GET count)
    api/stats/route.ts    # mock content API for the stats section
  components/             # one file per section + EnquireModal
    ui/                   # Reveal, SectionHeading, Icon, SocialIcons
  data/content.ts         # all page copy in one place
```

## AI usage

This project was built with heavy, deliberate use of AI (Claude via the Claude Code CLI), as the assignment encourages:

- **Where AI helped:**
  - Reverse-engineering the reference site: the page is a client-rendered SPA, so AI-driven tooling rendered it headlessly, extracted the copy from the JS bundle, and screenshotted every section to build the content inventory.
  - Generating the first pass of every component, the Tailwind theme tokens, and the API route handlers.
  - Catching environment issues (e.g. the installed `lucide-react` version dropped brand icons, so the social icons were rewritten as inline SVGs).
- **What I reviewed / adjusted manually:**
  - Verified the production build, exercised the leads API with valid and invalid payloads, and checked full-page renders at desktop and 390px-wide mobile viewports before committing.
  - Design decisions that differ from a literal copy: styled text wordmarks instead of copied logo images, Unsplash photography, and a simplified Edge timeline that keeps the alternating layout without the original's proprietary artwork.

## Improvements with more time

- Persist leads to a real database (Vercel Postgres / Supabase) instead of the in-memory + JSON-file store, and add an admin view for submissions
- Replace the FAQ/testimonial content stubs with the full copy set and add keyboard/swipe support to the carousel
- Add unit tests for the lead validation logic and Playwright end-to-end tests for the enquiry flow
- Extract the shared button styles into a `Button` component and tighten the design tokens (spacing scale, shadows) further
- Lighthouse pass: self-host the hero imagery, add `og:` metadata and a sitemap for SEO
