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

| Phase | What                                                                                                                    | Commit                |
| ----- | ----------------------------------------------------------------------------------------------------------------------- | --------------------- |
| 0     | Upgrade to Next 16, Storybook 11, ESLint 9, Vitest; package audit                                                       | `3582d9b` … `b85f225` |
| 1     | Aurora tokens in `globals.css` (colours, type, radii, `bg-aurora`, `surface-glass`, `surface-card`), fonts, body styles | `585bf43`             |
| 1     | Storybook Foundations page (`src/components/foundations/Foundations.mdx`)                                               | `1f77107`             |
| —     | lint-staged formats `.mdx`                                                                                              | this commit           |

## In progress: Phase 2, Button

`npm run generate` → atoms → Button has created the scaffold in `src/components/atoms/Button/`. Remaining steps:

1. Add to `@theme` in `globals.css`:
    ```css
    --shadow-glow-volt: 0 8px 28px -6px
        color-mix(in oklch, var(--color-volt) 35%, transparent);
    --shadow-glow-ink: 0 8px 24px -6px
        color-mix(in oklch, var(--color-ink-950) 25%, transparent);
    ```
2. Write `Button.tsx` with an exported `buttonVariants` (cva) and a `Button` that renders `<button>`. Links use `<Link className={buttonVariants({ kind })}>`.
    - Base: `inline-flex cursor-pointer items-center rounded-full [&_svg]:size-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-volt disabled:opacity-50`
    - Kinds (from Sketch):

        | Kind      | Fill            | Border                      | Text            | Arrow               | Shadow             |
        | --------- | --------------- | --------------------------- | --------------- | ------------------- | ------------------ |
        | primary   | `bg-volt`       | —                           | `text-ink-950`  | inherits            | `shadow-glow-volt` |
        | secondary | `bg-cream-50/8` | `border border-cream-50/20` | `text-cream-50` | inherits            | —                  |
        | ghost     | —               | —                           | `text-cream-50` | `[&_svg]:text-volt` | —                  |
        | inverse   | `bg-ink-950`    | —                           | `text-cream-50` | `[&_svg]:text-volt` | `shadow-glow-ink`  |

    - Sizes: `m` = `gap-2 py-3 text-label-m` (48px tall), `l` = `gap-2.5 py-[18px] text-label-l` (60px tall).
    - Horizontal padding goes in `compoundVariants` so nothing clashes: primary/secondary/inverse get `px-[22px]` (m) or `px-[30px]` (l); ghost gets `px-1` in its kind.
    - `defaultVariants: { kind: 'primary', size: 'm' }`
    - The arrow icon is passed as a child until the Icon atom exists; Icon must use `currentColor`.
3. In `.storybook/preview.tsx`, give the decorator `<div>` `bg-ink-950 p-6 text-cream-50` so cream text shows.
4. `Button.stories.tsx`: drop `title`; `args: { children: 'Get in touch', onClick: fn() }`; stories Primary (play: click, expect `onClick` called), Secondary, Ghost, Large, Inverse (decorator `bg-aurora p-10`), Disabled (play: `toBeDisabled()`).
5. Add `storybook-static/` to `.gitignore`.
6. Run `npm test`, check Atoms › Button in Storybook against Sketch, commit.

## Still to do

- **Phase 2 atoms:** Icon (Arrow Up Right, Arrow Right, Mail, Github, Sparkle; `currentColor`), Tag (Volt, Ember, Ultra, Bloom, Tide, Outline), Avatar (S 40, M 56, L 112).
- **Phase 3 molecules and organisms:** Nav Link, Status, Stat, Navbar, Project Card, Hero, Contact CTA, Footer, Contact Form (arktype + server action).
- **Phase 4 pages:** Home, About, Projects, Teaching, Contact; desktop 1440 and mobile 390.
- **Phase 5 launch:** metadata (still "Create Next App"), accessibility pass, merge to `main`, domain on Vercel.
- Not yet decided: pushing the branch and connecting Vercel.
