# Content plan

The copy for every page, matching the Sketch file ("Portfolio" → page
`04 Templates`, desktop row and mobile row). Drafted from Aidan's developer CV
on 2026-11-29.

Status key: `[ ]` not started · `[~]` drafted, in Sketch · `[x]` approved

## Positioning

- **Designer & developer first.** Teaching is the current role, not the
  identity.
- **Goal:** land a full-time design / frontend role.
- **Voice:** first person, plain, short sentences. British spelling.
- **Contact:** form only. No email address or phone number shown anywhere.
- **Naming:** employers and clients are named (Full Fat Things, Dignity
  Funerals, Proctors).

## Site-wide

- [x] Brand: **Aidan Wickes**
- [x] Availability pill: **Open to full-time roles**
- [x] Navbar CTA: **Get in touch** → `/contact`
- [x] Nav: Home · About · Projects · Teaching · Contact
- [x] Contact CTA band (Home, About, Teaching)
    - Kicker: Hiring?
    - Headline: Let’s build something good.
    - Body: I’m open to full-time design and frontend roles. Tell me about the
      team and what you’re building.
    - Buttons: Get in touch → `/contact` · GitHub →
      `https://github.com/AidanWickes`
- [x] Footer: © 2026 Aidan Wickes · Torquay, Devon / Designed in Sketch · Built
      with Next.js
- [x] Meta title + description per page (≤60 / ≤155 chars). Titles are
      "Page · Aidan Wickes"; descriptions (not in Sketch):
    - Home: I’m Aidan Wickes, a designer and frontend developer in Devon
      building accessible, fast sites in Next.js, TypeScript and Drupal. Open
      to full-time roles.
    - About: I’m a designer and frontend developer from Torquay, Devon, with
      five years in industry building accessible, content-rich sites in
      Next.js and Drupal.
    - Projects: Personal projects I’ve designed and built end to end:
      Actifind, a Flutter app for local community sports, and PokéNext, a fast
      Pokédex in Next.js.
    - Teaching: I teach computing at South Devon College, on Level 2, T Level
      and FdSc Computing courses, bringing five years of industry practice
      into the classroom.
    - Contact: Hiring for a design or frontend role? Send me a message and
      I’ll get back to you within two working days.
- [x] Social share image (1200×630): avatar and name, "I design and build /
      for the web.", "Designer & frontend developer · Torquay, Devon"
      (`src/app/opengraph-image.tsx`, not in Sketch)
- [x] 404 page: "Page not found." · "That link doesn’t go anywhere. Try the
      home page instead." · Back to home (not in Sketch)
- [ ] LinkedIn link? (not in design yet)

## Home (`/`)

- [x] Status: Open to full-time roles
- [x] Headline: **I design and build / for the web.**
- [x] Intro: Designer and frontend developer working in Next.js, TypeScript and
      Drupal. Currently teaching computing at South Devon College.
- [x] Buttons: Get in touch · View projects
- [x] Stats
    - 5+ · Years in industry, counted from 2021 so it rises each January
      (Proctors 2021–24, Full Fat Things 2025, independent developer since 2025)
    - WCAG 2.1 · Accessibility built in (Proctors accessibility work)
    - BSc · Internet Design, 2:1 (University of Plymouth)
- [x] Selected work: Actifind, PokéNext (meta: "02 Projects · Personal")

## About (`/about`)

- [x] Headline: Hi, I’m Aidan.
- [x] Bio: I’m a designer and frontend developer from Devon with five years in
      industry building accessible, content-rich sites in Next.js and Drupal. Right
      now I’m teaching computing while I look for my next full-time role.
- [x] Facts card: Role → Designer & developer · Based in → Torquay, Devon ·
      Currently → Teaching computing · status pill
- [x] The path so far
    - Now · Lecturer & assessor · South Devon College · Hi-Tech and Digital
      Centre
    - Now · Independent developer · Self-employed · Mobile apps and sites
    - 2025 · Developer · Full Fat Things · Dignity Funerals rebuild in Next.js
    - 2021–24 · Frontend Web Developer · Proctors · Accessibility, page builder,
      ordering system
    - 2017–21 · BSc Internet Design (2:1) · University of Plymouth
- [x] Toolkit: Next.js, React, TypeScript, Tailwind, Drupal, Twig, Flutter,
      SCSS, Storybook, Git
- [ ] Portrait photo (not in design yet)

## Projects (`/projects`)

- [x] Headline: Things I’ve built.
- [x] Intro: Personal projects I’ve designed and built end to end, from a
      community sports app to a Pokédex. Client work lives on the About page.
- [x] Filters: All · 05 / Web / Mobile (the count comes from the list)
- [x] Home's Selected work shows the first two cards; its caption counts them
      all

### 01 Actifind

- [x] Accent: Ultra · Chip: Mobile app · Flutter · Tags: Flutter, Firebase
- Summary: A Flutter app for finding, joining and hosting local community
  sports, with live maps, a team finder and badges.
- Link: https://github.com/AidanWickes/actifind ("View code")
- Case study material (CV): event discovery with filters and maps, event
  creation, profiles, chat and ratings, gamification. Firebase backend, Google
  Maps API.

### 02 PokéNext

- [x] Accent: Ember · Chip: Web app · Next.js · Tags: Next.js, Tailwind
- Summary: A fast, responsive Pokédex on PokéAPI with search, type filters,
  evolution trees and saved favourites.
- Link: https://github.com/AidanWickes/pokedex-next ("View code")
- Case study material (CV): browsing, search and filter, animated cards, stats
  and evolution trees, favourites in browser storage.

### 03 Guitar.io

- [~] Accent: Ultra · Chip: Web app · JavaScript · Tags: JavaScript, CSS
- Summary: Practice tools for guitarists: scale charts, a note finder, a
  metronome and the circle of fifths.
- Link: https://github.com/AidanWickes/Guitar.io ("View code")

### 04 HanuFit

- [~] Accent: Ember · Chip: iOS app · SwiftUI · Tags: SwiftUI, Apple Health
- Summary: A fitness app that builds a plan around your goal, with a run/walk
  timer that speaks cues with the phone locked.
- Link: none until the code is on GitHub, so the card says "In progress"

### 05 Kart Lap Tracker

- [~] Accent: Ultra · Chip: Mobile app · Expo · Tags: React Native, TypeScript
- Summary: Log karting sessions and lap times, then chart your pace and best
  laps. Everything stays on the phone.
- Link: none while the repo is private, so the card says "In progress"

### Later

- [ ] Design work: none yet. Add cards as it's made.
- [ ] Case study pages: not designed. Structure: problem · role · what was
      built · tech · outcome · images · link.
- [ ] Client work cards (Dignity Funerals, Proctors) if you want them as
      projects rather than timeline rows.

## Teaching (`/teaching`)

Explains the current role.

- [x] Headline: Learn by shipping.
- [x] Intro: My current role: computing lecturer and assessor at South Devon
      College. I bring five years of industry practice into the classroom, so
      learners work the way real teams do.
- [x] Facts card: Learners → 16–25 year olds · Qualifications → Level 2 & T
      Level · Higher education → FdSc Computing (no status pill on this page)
- [x] What I teach
    - Level 2 · Digital Technologies: AI, Cyber, Software and Data · A broad first
      look at AI, cyber security, software and data, building confidence before
      learners specialise.
    - T Level · Digital Software Development · A two-year technical qualification
      covering programming, databases and agile teamwork, with an industry
      placement.
    - Level 5 · FdSc Computing · Degree-level computing: software, web and
      research skills, with projects shaped by industry.
- [x] How I teach: Real briefs over worksheets · Ship early, demo often ·
      Feedback that moves you on · Industry in the room
- [ ] Learner outcomes (optional, needs consent)

## Contact (`/contact`)

- [x] Headline: Say hello.
- [x] Intro: Hiring for a design or frontend role? Send me a message and I’ll
      get back to you within two working days.
- [x] Status pill: Open to full-time roles
- [x] Form: Name · Email · Message ("What’s the role, team or project?") · Send
      message · "Reply within 2 working days"
- [x] Sent: button "Message sent" · status "Thanks, I’ll reply within 2
      working days"
- [x] Form backend: arktype validation, delivered by Resend

---

## Before launch

- [x] Every stat and date checked (years in industry, timeline dates). No unmeasured percentages.
- [x] OK to name Dignity Funerals publicly
- [x] Teaching programme names match South Devon College's
- [x] No learner names, faces or work without recorded consent (none on the site)
- [x] Alt text written for every image (the site has none; the share image has alt text)
