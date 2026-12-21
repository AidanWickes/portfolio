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

| Phase | What                                                                                                                       | Commit                |
| ----- | -------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| 0     | Upgrade to Next 16, Storybook 11, ESLint 9, Vitest; package audit                                                          | `3582d9b` … `b85f225` |
| 1     | Aurora tokens in `globals.css` (colours, type, radii, `bg-aurora`, `surface-glass`, `surface-card`), fonts, body styles    | `585bf43`             |
| 1     | Storybook Foundations page (`src/components/foundations/Foundations.mdx`)                                                  | `1f77107`             |
| —     | lint-staged formats `.mdx`                                                                                                 | `f821e8e`             |
| 2     | Button atom (`buttonVariants` + `Button`, 4 kinds × 2 sizes, 6 stories), glow shadow tokens, dark story background         | `e360118`             |
| 2     | Icon atom (5 inline glyphs, `currentColor`, `aria-hidden` unless labelled, 7 stories)                                      | `5aa59ad`             |
| 2     | Tag atom (6 tones, `inset-ring` outline, 6 stories), `mono-s` line height 16px                                             | `965ad01`             |
| —     | `addon-a11y` enabled; story tests fail on accessibility violations (`a11y.test: 'error'`)                                  | `7ed7833`             |
| 2     | Avatar atom (S/M/L, initials from `name`, `role="img"` + `aria-label`, 3 stories)                                          | `28bf5d4`             |
| —     | Hover groundwork: `storybook-addon-pseudo-states`, `hocus` variant, `--ease-out-expo`; Storybook packages pinned to 11.0.3 | `24fcfbd`             |
| 3     | Button hover and focus: 8% veil, 3px icon nudge (motion-safe), Hover and Focus stories                                     | `7c81045`             |
| 3     | Nav Link molecule (active page from `usePathname`, 4 stories)                                                              | `412c22e`             |

## In progress: Phase 3, molecules and organisms

Phase 2 (atoms) is done: Button, Icon, Tag, Avatar.

Next: **Status** (Available / Teaching / Away in Sketch, `Molecules/Status`).

### Hover states (designs approved 2026-12-09)

Designs are in Sketch on the `Components` page, each set with a `State: Default | Hover` property: `Atoms/Button`, `Molecules/Text Link` (new) and `Organisms/Project Card`. Mockups with the hovers running: https://claude.ai/artifact/FGrMA3wBW4FZovHYTPgoL2.

Rules for every hover:

- Timing: 350ms, expo ease-out `cubic-bezier(0.16, 1, 0.3, 1)`. The card image zoom alone runs 800ms.
- Keyboard focus (`:focus-visible`) gets the same state as hover.
- `prefers-reduced-motion`: nothing moves (no nudge, no zoom). Colour changes still show.
- Disabled buttons get no hover.

| Component                        | Hover                                                                                                                                                                                                                                                                             | When              |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| Button (all 4 kinds, both sizes) | Veil: an 8% wash of the button's own text colour (`currentColor`) over the button. Icon nudges 3px toward where it points (↗: 3px right and 3px up; →: 3px right). Text, fill and glow otherwise unchanged. Ghost's veil is a pill 4px inset top and bottom, 10px past each side. | Done (`7c81045`)  |
| Nav Link                         | Same 8% veil as Button (Sketch Hover variant updated from 10% to 8% on 2026-12-09). The Active link (`aria-current="page"`) gets no hover state.                                                                                                                                  | Done (`412c22e`)  |
| Text Link, no icon               | 1.5px underline in `currentColor`, 3px below the text, draws in from the left and leaves to the right. Inline links in body copy use the same underline.                                                                                                                          | With the Footer   |
| Text Link, with icon             | No underline. Icon (14px, volt) nudges 2px.                                                                                                                                                                                                                                       | With the Footer   |
| Project Card                     | Image zooms to 1.03× inside its frame (800ms) with `brightness(1.1) saturate(1.1)`; a 4% cream veil covers the whole card; the "Read more" arrow nudges 3px with no veil of its own.                                                                                              | With Project Card |

Storybook: a story's `play` function can't trigger CSS `:hover` (`userEvent.hover` is synthetic). Hover stories use `storybook-addon-pseudo-states` (installed 2026-12-09): set `parameters: { pseudo: { hover: true } }` on a story. The addon only works in the Storybook UI, not in `storybook tools test run`, so don't assert forced hover styles in a `play` function.

## Still to do

- **Phase 3 molecules and organisms:** Status, Stat, Navbar, Project Card, Hero, Contact CTA, Footer, Contact Form (arktype + server action).
- **Phase 4 pages:** Home, About, Projects, Teaching, Contact; desktop 1440 and mobile 390.
- **Phase 5 launch:** metadata (still "Create Next App"), accessibility pass, merge to `main`, domain on Vercel.
- Not yet decided: pushing the branch and connecting Vercel.
