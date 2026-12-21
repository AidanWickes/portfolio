# Rebuild history

Progress log for the `feature/2027-rebuild` branch. Newest at the top of each section.

## How we work

- Aidan writes the code; Claude guides, reviews, runs checks and commits.
- One piece at a time, one commit per piece.
- Designs: Sketch document "Portfolio" (Aurora design system), `Components` page.
- Copy for every page: `CONTENT.md`.
- Contact is form-only: never put Aidan's email or phone on the site.
- `npm install` must work plainly, with no `--legacy-peer-deps`.

## Stack

Next.js 16.5 · React 19.3 · TypeScript 6.0 · Tailwind 4.3 (tokens in `src/styles/globals.css`) · cva 1.0 beta · Storybook 11 (`@storybook/nextjs-vite`) · Vitest via Storybook (`npm test`) · ESLint 9 flat config · Node 26 · hosted on Vercel.

## Done

| Phase | What                                                                                                                                         | Commit                |
| ----- | -------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| 0     | Upgrade to Next 16, Storybook 11, ESLint 9, Vitest; package audit                                                                            | `3582d9b` … `b85f225` |
| 1     | Aurora tokens in `globals.css` (colours, type, radii, `bg-aurora`, `surface-glass`, `surface-card`), fonts, body styles                      | `585bf43`             |
| 1     | Storybook Foundations page (`src/components/foundations/Foundations.mdx`)                                                                    | `1f77107`             |
| —     | lint-staged formats `.mdx`                                                                                                                   | `f821e8e`             |
| 2     | Button atom (`buttonVariants` + `Button`, 4 kinds × 2 sizes, 6 stories), glow shadow tokens, dark story background                           | `e360118`             |
| 2     | Icon atom (5 inline glyphs, `currentColor`, `aria-hidden` unless labelled, 7 stories)                                                        | `5aa59ad`             |
| 2     | Tag atom (6 tones, `inset-ring` outline, 6 stories), `mono-s` line height 16px                                                               | `965ad01`             |
| —     | `addon-a11y` enabled; story tests fail on accessibility violations (`a11y.test: 'error'`)                                                    | `7ed7833`             |
| 2     | Avatar atom (S/M/L, initials from `name`, `role="img"` + `aria-label`, 3 stories)                                                            | `28bf5d4`             |
| —     | Hover groundwork: `storybook-addon-pseudo-states`, `hocus` variant, `--ease-out-expo`; Storybook packages pinned to 11.0.3                   | `24fcfbd`             |
| 3     | Button hover and focus: 8% veil, 3px icon nudge (motion-safe), Hover and Focus stories                                                       | `7c81045`             |
| 3     | Nav Link molecule (active page from `usePathname`, 4 stories)                                                                                | `412c22e`             |
| 3     | Status molecule (3 kinds)                                                                                                                    | `a1389fd`             |
| 3     | Stat molecule (3 accents)                                                                                                                    | `77b0b4a`             |
| 3     | Text Link molecule (underline or arrow hover)                                                                                                | `b91ef35`             |
| 3     | Navbar organism (mobile menu is a native `<dialog>`); Desktop 1440 and Mobile 390 viewports in Storybook                                     | `5918eef`             |
| 3     | Footer organism                                                                                                                              | `8d40912`             |
| 3     | Project Card organism (4 accents; whole card is clickable)                                                                                   | `ef37f31`             |
| 3     | Contact CTA organism                                                                                                                         | `54d2aad`             |
| 3     | Hero organism                                                                                                                                | `6788dc7`             |
| 3     | Contact Form organism (takes its server action as the `action` prop)                                                                         | `ded3b83`             |
| 3     | Contact form server action (`src/app/contact/actions.ts`: arktype validation, sent through Resend) and Vitest `unit` project for `*.test.ts` | `f41f7df`             |
| 4     | Site layout (Navbar, Footer, skip link, page titles) and Glow atom; `.env` ignored                                                           | `f92374b`             |
| 4     | Shared project data (`src/lib/projects.ts`)                                                                                                  | `6ee5998`             |
| 4     | Home page                                                                                                                                    | `13d2afd`             |
| 4     | Projects page with accessible filters (Project Grid organism)                                                                                | `57940ac`             |
| 4     | Contact page; Contact Form padding and note spacing                                                                                          | `de20154`             |
| 4     | About page; Facts Card and Row List organisms                                                                                                | `5509b5d`             |
| 4     | Teaching page                                                                                                                                | `a66b7cd`             |
| 4     | Review fix: mobile menu closes at desktop width and on navigation                                                                            | `8ec9f23`             |
| 4     | Review fix: shared `text-sunset` gradient headline; headline tracking and sizes match Sketch                                                 | `f16df0c`             |
| 4     | Review fixes: skip link, menu scroll lock, filter announcements, card lists, CTA at tablet                                                   | `58a9ab1`             |
| 4     | Cleanup: unused components, variants and options deleted                                                                                     | `92760cf`             |
| 4     | Cleanup: generated boilerplate replaced (README, one path alias, three dependencies dropped)                                                 | `6ee7068`             |
| 4     | Cleanup: `focus-ring` and `veil` utilities; `display-m`, `display-s`, `heading-s` and `lead` type tokens                                     | `24b42d4`             |
| 4     | Motion: animated WebGL aurora background (Aurora atom replaces Glow and the Hero orbs)                                                       | `f593de7`             |
| 4     | Motion: gradient headlines shimmer (`text-shimmer`, `shimmer-spectrum`)                                                                      | `d2ef8ad`             |
| 4     | Motion: contact form sending and sent states (check icon)                                                                                    | `afb5bc0`             |
| 4     | Motion: scroll reveals (`reveal` utility, CSS scroll-driven)                                                                                 | `4219d4d`             |
| 4     | Motion: mobile menu fade and staggered links                                                                                                 | `00f7960`             |
| 4     | Motion: page transitions and sliding nav pill (`app/template.tsx`)                                                                           | `a05c2b5`             |
| 5     | Page descriptions, Open Graph and Twitter card, `en-GB`                                                                                      | `950cbe1`             |
| 5     | Generated share image and favicon (`assets/` fonts)                                                                                          | `da9ae24`             |
| 5     | Branded 404 page                                                                                                                             | `0f92eb7`             |
| —     | `ink-500` lightened to `#8a80b3` for AA contrast (was `#7a70a3`, 4.41:1)                                                                     | `e3fa02e`             |
| —     | `bg-aurora` blends in Oklch; `--aurora-angle` sets the angle                                                                                 | `9fbf05a`             |
| —     | Button labels stay on one line                                                                                                               | `4409c8d`             |
| —     | Vitest pre-bundles `next/link` and `next/navigation`                                                                                         | `410892e`             |

## Launched 2026-12-21

Sketch matches the code as of 2026-12-21: `ink-500` is `#8a80b3`, the text styles Display/M, Display/S, Heading/S and Lead exist, and the variants the code dropped are gone (Ghost button, Text Link, Status Teaching and Away, Avatar M and L, Volt and Bloom project cards, Arrow Right icon). The project card link is a plain "View code" link, as in the code. One gap: Sketch has no Check icon (the code uses it in the contact form's sent state).

All phases are done. Pull request #1 merged the rebuild into `main`, and Vercel deploys `main` to a free `vercel.app` address. There is no custom domain: Aidan chose not to pay for one. Every component and page was reviewed against Sketch at 390, 768, 1024 and 1440 with real-pixel contrast checks.

Open from the page review (nice to have): one darker-glass utility for Facts Card and the Contact form backing (they solve the same contrast problem two ways).

The contact form needs `RESEND_API_KEY`, `CONTACT_TO` and `CONTACT_FROM` (see `.env.example`) in `.env` (git-ignored) and in Vercel, where all three are set and the form is tested. Without a domain, Resend sends from its test sender `onboarding@resend.dev`, which only delivers to the Resend account email, so `CONTACT_TO` must stay that address. No spam protection yet: add it if spam arrives.

### Hover states (designs approved 2026-12-09)

Designs are in Sketch on the `Components` page, each set with a `State: Default | Hover` property: `Atoms/Button`, `Molecules/Text Link` (new) and `Organisms/Project Card`. Mockups with the hovers running: https://claude.ai/artifact/FGrMA3wBW4FZovHYTPgoL2.

Rules for every hover:

- Timing: 350ms, expo ease-out `cubic-bezier(0.16, 1, 0.3, 1)`. The card image zoom alone runs 800ms.
- Keyboard focus (`:focus-visible`) gets the same state as hover.
- `prefers-reduced-motion`: nothing moves (no nudge, no zoom). Colour changes still show.
- Disabled buttons get no hover.

| Component                        | Hover                                                                                                                                                                                                                                                                             | When             |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- |
| Button (all 4 kinds, both sizes) | Veil: an 8% wash of the button's own text colour (`currentColor`) over the button. Icon nudges 3px toward where it points (↗: 3px right and 3px up; →: 3px right). Text, fill and glow otherwise unchanged. Ghost's veil is a pill 4px inset top and bottom, 10px past each side. | Done (`7c81045`) |
| Nav Link                         | Same 8% veil as Button (Sketch Hover variant updated from 10% to 8% on 2026-12-09). The Active link (`aria-current="page"`) gets no hover state.                                                                                                                                  | Done (`412c22e`) |
| Text Link, no icon               | 1.5px underline in `currentColor`, 3px below the text, draws in from the left and leaves to the right. Inline links in body copy use the same underline.                                                                                                                          | Done (`b91ef35`) |
| Text Link, with icon             | No underline. Icon (14px, volt) nudges 2px.                                                                                                                                                                                                                                       | Done (`b91ef35`) |
| Project Card                     | Image zooms to 1.03× inside its frame (800ms) with `brightness(1.1) saturate(1.1)`; a 4% cream veil covers the whole card; the "Read more" arrow nudges 3px with no veil of its own.                                                                                              | Done (`ef37f31`) |

Storybook: a story's `play` function can't trigger CSS `:hover` (`userEvent.hover` is synthetic). Hover stories use `storybook-addon-pseudo-states` (installed 2026-12-09): set `parameters: { pseudo: { hover: true } }` on a story. The addon only works in the Storybook UI, not in `storybook tools test run`, so don't assert forced hover styles in a `play` function.

## Still to do

- **If a domain is ever bought:** add it in Vercel (Settings → Domains), verify it in Resend, set `CONTACT_FROM` to an address on it and redeploy. No code changes needed.
