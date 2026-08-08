# Accredian Enterprise Experience — Full Stack Intern Assignment

A responsive, original enterprise-learning landing page inspired by the information architecture of the Accredian Enterprise reference website. The implementation intentionally **does not attempt a pixel-perfect copy**. It preserves the required content flow while introducing a distinct visual system, custom compositions, interactive states, motion, and a working lead-capture API.

## What the project includes

- Complete single-page landing experience with all requested sections
- Sticky navigation with responsive mobile menu and smooth anchor navigation
- Original hero composition with motion and capability metrics
- Animated impact counters
- Partnership showcase
- Reusable enterprise-learning feature cards
- Domain-expertise section
- Course-segmentation cards with custom visuals
- Strategic skill-enhancement section
- Original CAT learning-flow visualization
- Three-step delivery workflow
- Tabbed FAQ with animated accordion
- Auto-rotating testimonials with manual controls
- High-contrast CTA section and full footer
- Bonus lead-capture modal
- Next.js API route with validation and mock storage
- Responsive behavior for mobile, tablet and desktop

## Tech stack

- Next.js 14 App Router
- TypeScript
- React 18 functional components + hooks
- Tailwind CSS v3
- Framer Motion
- React Icons
- Next.js Route Handlers

## Project structure

```text
accredian-enterprise-final/
├── public/
│   └── images/
├── src/
│   ├── app/
│   │   ├── api/leads/route.ts
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── TrackRecord.tsx
│   │   ├── Partnerships.tsx
│   │   ├── AccredianEdge.tsx
│   │   ├── DomainExpertise.tsx
│   │   ├── CourseSegmentation.tsx
│   │   ├── SkillEnhancement.tsx
│   │   ├── CATFramework.tsx
│   │   ├── DeliverResults.tsx
│   │   ├── FAQ.tsx
│   │   ├── Testimonials.tsx
│   │   ├── CTABanner.tsx
│   │   ├── Footer.tsx
│   │   ├── EnquireModal.tsx
│   │   └── SectionHeading.tsx
│   └── data/content.ts
├── package.json
├── tailwind.config.ts
└── README.md
```

## Setup instructions

```bash
npm install
npm run dev
```

Open the local URL printed by Next.js, normally `http://localhost:3000`.

For a production check:

```bash
npm run build
npm start
```

## API integration

The lead form sends a `POST` request to:

```text
/api/leads
```

Example body:

```json
{
  "name": "Sample User",
  "email": "user@company.com",
  "company": "Example Pvt Ltd",
  "phone": "+91 98765 43210",
  "message": "We need a customized enterprise AI program."
}
```

For the assignment demo, submissions are written to `/tmp/accredian-leads.json`. On Vercel this storage is ephemeral, so it demonstrates API integration without pretending to be a production database.

## Approach taken

I used the reference site to understand the expected information hierarchy and enterprise-learning content flow. I then rebuilt the experience with reusable React components and a centralized data layer rather than copying a template or trying to reproduce the screenshots pixel-for-pixel.

The visual direction was deliberately redesigned: the hero uses an editorial split layout and floating capability data; the impact section is presented as a dark metric panel; feature cards use numbered visual cues; and the CAT framework is represented as a staged learning flow rather than a direct visual copy of the reference.

## AI usage explanation

AI tools were used to help:

- analyze the supplied screenshots and identify reusable page sections;
- draft the initial component architecture and content data model;
- accelerate repetitive React/Tailwind scaffolding;
- generate original supporting visual assets;
- review responsive states, motion ideas and form-validation edge cases.

### What I manually changed or improved

I manually refined the implementation by:

- changing the initial reference-like layout into a more original enterprise visual system;
- restructuring sections into reusable, data-driven components;
- tuning spacing, hierarchy, typography, gradients, card treatments and breakpoints;
- adding interactive navigation, accordions, testimonial controls and motion behavior;
- implementing accessible form states and keyboard-friendly modal behavior;
- adding API validation and explicit mock-storage behavior;
- checking the page against the assignment criteria rather than pursuing pixel-perfect duplication.

## Improvements I would make with more time

- Connect the enquiry API to a persistent database or CRM.
- Add form spam protection and server-side rate limiting.
- Replace text-based partner marks with licensed brand assets where permitted.
- Add automated accessibility and end-to-end tests.
- Add analytics for CTA and section engagement.
- Add a lightweight CMS for non-developer content updates.
- Run a final Lighthouse performance/accessibility pass against the deployed production build.

## Vercel deployment

1. Push this project to GitHub.
2. In Vercel choose **Add New → Project**.
3. Import the repository.
4. Vercel should automatically detect **Next.js**.
5. Keep the default build settings and deploy.

No environment variables are required for this demo.

## Assignment checklist

- [x] Landing page with all required sections
- [x] Navigation menu and footer
- [x] Mobile + desktop responsive behavior
- [x] Functional components and hooks
- [x] Reusable components
- [x] Smooth navigation
- [x] Next.js App Router
- [x] Tailwind CSS
- [x] API integration
- [x] Bonus lead-capture form
- [x] AI usage documented
- [x] Manual improvements documented
- [x] Future improvements documented
- [x] Vercel-ready project structure
