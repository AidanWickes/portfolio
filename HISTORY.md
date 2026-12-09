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

| Phase | What                                                                                                                            | Commit                |
| ----- | ------------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| 0     | Upgrade to Next 16, Storybook 11, ESLint 9, Vitest; package audit                                                               | `3582d9b` … `b85f225` |
| 1     | Aurora tokens in `globals.css` (colours, type, radii, `bg-aurora`, `surface-glass`, `surface-card`), fonts, body styles         | `585bf43`             |
| 1     | Storybook Foundations page (`src/components/foundations/Foundations.mdx`)                                                       | `1f77107`             |
| —     | lint-staged formats `.mdx`                                                                                                      | `f821e8e`             |
| 2     | Button atom (`buttonVariants` + `Button`, 4 kinds × 2 sizes, 6 stories), glow shadow tokens, dark story background              | `e360118`             |
| 2     | Icon atom (5 inline glyphs, `currentColor`, `aria-hidden` unless labelled, 7 stories)                                           | `5aa59ad`             |
| 2     | Tag atom (6 tones, `inset-ring` outline, 6 stories), `mono-s` line height 16px                                                  | `965ad01`             |
| —     | `addon-a11y` enabled; story tests fail on accessibility violations (`a11y.test: 'error'`)                                       | `7ed7833`             |
| 2     | Avatar atom (S/M/L, initials from `name`, `role="img"` + `aria-label`, 3 stories)                                               | `28bf5d4`             |
| 2     | Button hover states (Sketch `State: Default \| Hover` variants; lift + glow, fill, volt label, icon nudge; reduced-motion safe) | `496e997`             |

## In progress: Phase 3, molecules and organisms

Phase 2 (atoms) is done: Button, Icon, Tag, Avatar.

Next: **Nav Link**.

## Still to do

- **Phase 3 molecules and organisms:** Nav Link, Status, Stat, Navbar, Project Card, Hero, Contact CTA, Footer, Contact Form (arktype + server action).
- **Phase 4 pages:** Home, About, Projects, Teaching, Contact; desktop 1440 and mobile 390.
- **Phase 5 launch:** metadata (still "Create Next App"), accessibility pass, merge to `main`, domain on Vercel.
- Not yet decided: pushing the branch and connecting Vercel.
