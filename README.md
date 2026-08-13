# MBIF Online Academy

Marketing and admissions site for **Maj'mahul Bahrain International Foundation**,
built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion and Swiper.

## Stack

| Package       | Version | Notes                                            |
| ------------- | ------- | ------------------------------------------------ |
| next          | 16.3    | App Router, Turbopack by default                 |
| react         | 19.2    |                                                  |
| tailwindcss   | 4.x     | CSS-first config — the theme lives in `globals.css`, there is no `tailwind.config.ts` |
| framer-motion | 13.x    | All animation                                    |
| swiper        | 14.x    | Hero, featured-course and gallery carousels      |

## Commands

```bash
npm run dev     # dev server (Turbopack)
npm run build   # production build
npm run start   # serve the production build
npx eslint .    # lint — `next lint` was removed in Next 16
npx tsc --noEmit  # typecheck
```

## Structure

```
src/
  app/
    layout.tsx          Root layout — fonts, metadata, JSON-LD, nav/footer shell
    globals.css         Tailwind v4 @theme: the entire design system
    page.tsx            Home
    courses/page.tsx    Catalogue of the five disciplines
    about/page.tsx      Story, mission, values, leadership, governance
    admissions/page.tsx Process, entry requirements, application form
    contact/page.tsx    Contact form and direct contact details
    not-found.tsx       404
  components/
    layout/             Navbar, Footer, Logo, ScrollToTop, ScrollProgress, NewsletterForm
    sections/           Page sections, composed by the route files
    forms/              ApplicationForm, ContactForm
    theme/ThemeToggle   Light/dark switch
    ui/                 Container, Button, Icon, CourseCard, Field, SectionHeading,
                        CarouselArrows
    motion/Reveal.tsx   Reveal / ZoomIn / Stagger / StaggerItem wrappers
    motion/Parallax.tsx Parallax (content) and ParallaxLayer (decorative)
  hooks/
    useFormSubmit.ts    Posts a form to its endpoint and tracks the request
    useTheme.ts         Subscribes to the theme; see "Dark mode" below
    useReducedMotion.ts Hydration-safe `prefers-reduced-motion`
    useCarouselMotion.ts Stops carousel autoplay under reduced motion
  lib/
    data.ts             All site content — courses, FAQs, config
    types.ts            Types for that content
    utils.ts            `cn` class-name joiner
```

Content is separated from presentation: to change a course, a timetable or a
FAQ, edit `src/lib/data.ts` — no component changes required.

## What the Foundation teaches

Five disciplines, one course each, defined in `data.ts` → `courses` and typed by
`CourseCategory`:

| Course     | Arabic     | `category`   |
| ---------- | ---------- | ------------ |
| Qur'an     | القرآن     | `quran`      |
| Syntax     | Naḥw       | `syntax`     |
| Morphology | Ṣarf       | `morphology` |
| Rhetoric   | Balāghah   | `rhetoric`   |
| Prosody    | ʿArūḍ      | `prosody`    |

The catalogue has **no category filter**: with one course per discipline,
filtering would only ever narrow the grid to a single card. If more courses are
added per discipline later, reintroduce it — `CourseCatalogue` is the place.

The motto — **Knowledge & prayer** — and the founder, **El ustaz El Khaliphat
Musa Ballo Abolayo (Damiru Zaat)**, both live in `data.ts` → `siteConfig` and
are surfaced in the `<title>`, the JSON-LD, the hero, the `Founder` section and
the footer. There is no teaching-staff listing; `Founder` replaced the former
`Faculty` section.

## Design system

The palette is defined once, in the `@theme` block of `src/app/globals.css`:

- **Primary — blue** (`primary-50` … `primary-950`): institutional deep navy. Used
  for surfaces, headings, dark sections and the main call to action.
- **Secondary — red** (`secondary-*`): crimson. Deliberately rationed — eyebrow
  labels, the "Enrol now" button, error states.
- **Accent — cream** (`cream-*`): warm off-white through soft gold. `cream-400`
  is the gold accent on dark sections.

Surfaces are **flat fills only — no gradients anywhere**, and no blurred colour
blooms either: soft radial glows read as gradients even though no
`linear-gradient` is involved. Depth comes from elevation (`shadow-soft` /
`-card` / `-lift`) and the `bg-geometric` pattern alone.

### The navbar's tone depends on what a page opens with

The home page opens with the **light cream hero**; every other route opens with
the dark `PageHeader` band. While the bar is still transparent it has to match
whichever it is floating over, so `Navbar` derives that from the pathname:

```ts
const opensOnDarkBand = pathname !== "/";
const onDark = !scrolled && !open && opensOnDarkBand;
```

**If you give another route a light opening section, add it to that check** —
otherwise the nav renders cream-on-cream and effectively disappears.

### Semantic tokens

On top of the raw palette sits a semantic layer — the tokens a component should
normally reach for, because these are what flip in dark mode:

| Token                       | Role                                              |
| --------------------------- | ------------------------------------------------- |
| `surface` / `raised`        | Page background and the alternating section band  |
| `card` / `card-soft`        | Panels sitting on either background               |
| `deep` / `deep-raised`      | Permanently dark bands (stats, CTA, page headers, footer) |
| `ink`                       | Body copy — use `text-ink/70` for secondary text   |
| `line` / `line-strong`      | Borders and rules                                  |
| `brand` / `brand-hover` / `brand-soft` / `on-brand` | Primary action colour and text on it |
| `accent` / `accent-bright`  | Gold highlights                                    |

Use `bg-surface`, `text-ink`, `border-line` and so on rather than `bg-cream-50`
or `text-primary-950`; the raw scales are for accents that stay put in both
themes. Sections alternate `surface` → `raised`; several take a `background`
prop so a page can keep neighbouring bands distinct.

## Dark mode

Class-based (`.dark` on `<html>`), registered in `globals.css` via
`@custom-variant`. The mechanism has three parts:

1. An inline script in `layout.tsx` applies the stored (or OS) preference
   **before first paint**, so there is no flash of the wrong palette.
2. `globals.css` re-points the semantic tokens under `.dark`. Because Tailwind
   v4 utilities compile to `var(--color-…)`, most components need no `dark:`
   variant at all — only palette accents do.
3. `useTheme()` reads the theme with `useSyncExternalStore`. The theme lives on
   the DOM, not in React state, so there is nothing to seed or reconcile after
   hydration. It also follows the OS until the visitor picks explicitly, and
   syncs across tabs.

If you change `THEME_STORAGE_KEY`, change the inline script in `layout.tsx` too.

Fonts are self-hosted through `next/font`: Plus Jakarta Sans (body), Playfair
Display (headings), Amiri (Arabic). Change them in `src/app/layout.tsx`.

Because Tailwind v4 is CSS-first, **do not add a `tailwind.config.ts`** — add
tokens to the `@theme` block instead and they become utilities automatically.

## Accessibility

Skip link; keyboard-operable menu, accordions and carousels; ARIA on the nav
toggle, carousel controls and FAQ panels; `role="alert"` on field errors; and
visible focus rings throughout. Every animation
respects `prefers-reduced-motion` — the `Reveal` wrappers, the parallax helpers
and the stat counters check it directly, carousel autoplay is disabled under it,
and `globals.css` neutralises CSS transitions.

Two details there are easy to regress, so both are worth knowing:

- **Use `@/hooks/useReducedMotion`, not Framer's.** Framer's reads the media
  query during the first client render while the server assumed no preference,
  so any component whose markup varies (initial transforms, a counter's starting
  value) hydrates with a mismatch and React discards the tree. Ours resolves
  after hydration via `useSyncExternalStore`.
- **Carousel autoplay is stopped imperatively** by `useCarouselMotion`. Because
  the preference resolves after hydration, Swiper has already been constructed
  with autoplay running, and it does not reconfigure itself when the `autoplay`
  prop changes — passing `autoplay={false}` on a later render does nothing.

Carousel arrows are real `<button>`s (`CarouselArrows`) rather than Swiper's own
divs, so they are focusable and labelled; Swiper's built-in nav chrome is hidden
in `globals.css`. Each carousel also sets `a11y` messages and enables keyboard
control. Only the first hero slide carries the page's `<h1>` — the rest are
`<h2>` so the heading outline stays valid as slides rotate.

## Strictly online

The Foundation teaches **entirely online** — there is no campus, office to visit
or postal address, and the site must never imply otherwise. There is also **no
pricing anywhere on the site**: no fees, plans, payment terms or refund
promises, and no published term-date calendar. If any of that needs to appear
later it is a content decision for the Foundation, not something to reinstate
from this history.

## Before going live — replace the placeholder content

The course *names*, the motto and the founder's name were supplied by the
Foundation and are correct. Everything else factual in `src/lib/data.ts` is
still invented and needs checking:

| What                                                                | Where                       |
| ------------------------------------------------------------------- | --------------------------- |
| Course levels, age ranges, schedules and class sizes (names are correct) | `data.ts` → `courses`  |
| The site URL — `mbif.edu` is a placeholder domain                    | `data.ts` → `siteConfig`    |
| Hero carousel headlines and the gallery cards                        | `data.ts` → `heroSlides`, `galleryItems` |
| The 17 bracketed placeholders in the legal drafts                    | `app/privacy`, `app/safeguarding`, `app/terms` |

The contact details, social accounts, founder, motto, course names and every
figure in `stats` were supplied by the Foundation and are correct.

The testimonials section was removed rather than shipped: the entries were
invented and attributed to named people. `testimonials` is an empty array and
`<Testimonials />` is not rendered. Add real quotes — with the permission of
the people quoted — and put the section back on `app/page.tsx` to restore it.

## The forms

All three forms post to route handlers under `src/app/api/`: `enquiries`,
`applications` and `newsletter`. Each one rate-limits, reads the body under a
byte cap, discards honeypot submissions, and re-validates everything in
`lib/forms/schema.ts` — the checks in the components are for usability only and
are trivially bypassed. Payloads are never logged; an application contains a
child's name and age.

**Submissions are not delivered until a transport is configured.** Set
`FORMS_DELIVERY` in `.env.local` (see `.env.example`). Until then, development
logs that a submission arrived and production returns 503 with a message asking
the visitor to email directly — it never reports success for something that
went nowhere.

Delivery is isolated in `lib/forms/deliver.ts`. A Resend implementation is
included; swapping it for SMTP, a Google Sheet or a database means changing
that one file.

## Deploying

Every route is statically prerendered, so this deploys anywhere that serves
Next.js: Vercel, Netlify, Cloudflare, or a Node host via `npm run build && npm run start`.
For a fully static export, add `output: "export"` to `next.config.ts` — nothing
in the app depends on a server at runtime.

## Note for AI agents

`AGENTS.md` is generated by `next dev` and points at version-matched docs in
`node_modules/next/dist/docs/`. Next 16 has real breaking changes from 15 (async
request APIs, Turbopack by default, `next lint` removed, `middleware` → `proxy`)
— read those docs rather than relying on memory.
