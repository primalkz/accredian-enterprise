# Accredian Enterprise (partial clone)

Clone of [enterprise.accredian.com](https://enterprise.accredian.com/) for the Full Stack Developer Intern assignment. Next.js 16 (App Router), TypeScript, Tailwind v4, GSAP. Lead capture works end to end through a Next.js API route, and a submitted enquiry gets a short AI-written program suggestion back (Groq, optional).

Live demo: _add the Vercel URL here after deploying_

## What's in it

- Every section of the original page: hero with live stats, partner logo marquee, the 7-step "Accredian Edge" (the original ships this as a static infographic; here it's an animated serpentine thread that sways continuously), domain table, course segmentation photo cards, a full-bleed "Who Should Join" band with parallax, the CAT framework with rings that draw themselves in, the delivery steps, tabbed FAQs, testimonials with partner logos, CTA banner, footer
- Scroll animation throughout via GSAP ScrollTrigger. The FAQ accordion is a GSAP height:auto tween, the stat numbers count up on scroll, tab and quote switches re-stagger their content
- Sticky navbar with scroll-spy and a working Ctrl/⌘-K palette for jumping between sections
- Lead capture: the Enquire modal validates on both client and server, POSTs to `/api/leads`
- On a successful submission the API asks a Groq-hosted model for a 2-3 sentence program suggestion and shows it in the confirmation. Missing key or a failed call just means no note, the lead still lands
- Stats section fetches from `/api/stats` (mock route) and shows a live dot only when that fetch succeeded
- Responsive from 320px up. The Edge chain becomes a vertical timeline on small screens, the FAQ tab rail becomes a segmented row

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

### Env

Runs without any env vars. `GROQ_API_KEY` (optional) turns on the enquiry suggestion; get one at [console.groq.com](https://console.groq.com) and put it in `.env.local`.

### Vercel

Push to GitHub, import at vercel.com/new. The Next.js preset works as-is. Add `GROQ_API_KEY` under Environment Variables if you want the AI note in production.

Note on leads: they're held in memory and mirrored to `.data/leads.json` locally. Vercel's filesystem is read-only so the file write no-ops there; a real database is the first item on the improvements list.

## Approach

The reference site is a client-rendered SPA, so I drove it with a headless browser first to pull the actual copy, section order, and brand assets (client logos, hero photos) instead of working from screenshots.

The brief asks for clarity over pixel-perfection and says not to copy templates, so this is a redesign that keeps the original's content and its recognizable moves (the blue accent word in every heading, the card tab rail on the FAQs, the solid blue closing banner) on a cleaner system: near-white paper, one cobalt accent sampled from the Accredian logo, hairline rules, Schibsted Grotesk for display and Hanken Grotesk for body.

Structure notes:

- All copy lives in `src/data/content.ts`. Section components map over it, so swapping in a CMS later touches one file
- Shared primitives: `Reveal` (scroll-triggered fade-up), `SectionHeading`, `CountUp`
- `EnquiryProvider` exposes `openEnquiry()` through context; navbar, hero, FAQ, CTA and footer all open the same modal
- Client components only where state or browser APIs demand it, the rest are server components
- Animations use `gsap.from`, so if the script never runs the server-rendered content is simply visible. One trade-off made on purpose: animations are not gated behind `prefers-reduced-motion`, this is a demo page and the motion is the point

```
src/
  app/
    page.tsx              # section order
    layout.tsx            # fonts, metadata
    api/leads/route.ts    # lead capture + optional Groq suggestion
    api/stats/route.ts    # mock stats
  components/             # one file per section, plus modal and palette
    ui/                   # Reveal, SectionHeading, CountUp
  data/content.ts         # all page copy
  lib/groq.ts             # Groq call, resolves null on any failure
```

## AI usage

Built with Claude (Claude Code CLI), which the assignment encourages. Roughly:

- AI did the heavy lifting on scaffolding: first pass of the components, the Tailwind theme tokens, API routes, and the GSAP timelines. It also drove the headless-browser work of cataloguing the original site and screenshotting my sections after every change, which caught several real bugs (a nodes-positioning bug in the Edge animation where a `clearProps: "all"` wiped inline coordinates, and a scroll-spy bug where a hidden section stole the active nav state)
- AI also ships as a product feature: `src/lib/groq.ts` sends the enquiry details to Groq's chat API with a plain fetch and an 8s timeout, and returns null on any failure so a lead can never be lost to it
- What I directed and reworked by hand: the design direction changed several times on my review (typography went from a mono/grotesk mix to the current pairing, the Edge section went through four animation iterations before landing on the fade + swaying thread, the CTA banner and testimonial attribution were both redone after I flagged them), plus final QA of the build, the leads API with good and bad payloads, and mobile passes

## With more time

- Real persistence for leads (Postgres or Supabase) and a small admin view
- Stream the AI suggestion instead of waiting for the full completion
- Tests: unit for the lead validation, Playwright for the enquiry flow
- Lighthouse pass, preload hero imagery, sitemap
