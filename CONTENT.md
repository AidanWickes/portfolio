# Content plan

Plan for what goes on each page once the design is final. The Sketch file
("Portfolio" → page `04 Templates`) shows every section below, desktop and
mobile. Most copy in Sketch is **placeholder**: treat it as a length guide only,
not as fact.

How to use this file:

1. Pick a page.
2. Fill in the "Real content" column (or link to a draft).
3. Tick the box when the content is final and approved.

Status key: `[ ]` not started · `[~]` drafted · `[x]` final

---

## Site-wide

| Item                     | Where it shows                  | Length                                                             | Real content | Status |
| ------------------------ | ------------------------------- | ------------------------------------------------------------------ | ------------ | ------ |
| Name / brand             | Navbar, footer                  | 2 words                                                            |              | [ ]    |
| Availability status      | Navbar pill, Contact card       | 2–4 words (e.g. "Open to freelance", "In class until 4pm")         |              | [ ]    |
| Primary CTA label        | Navbar button                   | 2–3 words                                                          |              | [ ]    |
| Contact CTA band         | Bottom of Home, About, Teaching | Kicker (2 words) · headline (≤6 words) · 1–2 sentences · 2 buttons |              | [ ]    |
| Footer line              | All pages                       | 2 short lines                                                      |              | [ ]    |
| Email address            | Contact, CTA button             | 1                                                                  |              | [ ]    |
| Social links             | CTA buttons                     | GitHub + 1–2 more?                                                 |              | [ ]    |
| Meta title + description | `<head>` per page               | ≤60 / ≤155 chars                                                   |              | [ ]    |
| Social share image       | Open Graph                      | 1200×630                                                           |              | [ ]    |

## Home (`/`)

| Section       | Content type                               | Length                                       | Real content                   | Status |
| ------------- | ------------------------------------------ | -------------------------------------------- | ------------------------------ | ------ |
| Status badge  | Live status                                | 2–4 words                                    |                                | [ ]    |
| Headline      | Positioning statement                      | 2 lines, ≤8 words                            |                                | [ ]    |
| Intro         | Who I am, who I teach                      | 1–2 sentences (~30 words)                    |                                | [ ]    |
| Stats ×3      | Number + label                             | e.g. years teaching, levels taught, learners | **Check every number is true** | [ ]    |
| Selected work | 2 (mobile) / 4 (desktop) featured projects | Pulled from Projects                         |                                | [ ]    |

## About (`/about`)

| Section          | Content type                 | Length                                                    | Real content                                     | Status |
| ---------------- | ---------------------------- | --------------------------------------------------------- | ------------------------------------------------ | ------ |
| Headline         | Greeting                     | ≤4 words                                                  |                                                  | [ ]    |
| Intro            | Short bio                    | 2–3 sentences                                             |                                                  | [ ]    |
| Facts card       | 3 label/value pairs + status | e.g. Role, Based in, Teaching                             |                                                  | [ ]    |
| The path so far  | Timeline, 3–5 rows           | Each: tag (≤8 chars) · role (≤5 words) · place (≤8 words) | Rows 1–3 drafted; "Earlier" row is a placeholder | [ ]    |
| Toolkit          | Tags                         | 8–12 tools, 1–2 words each                                |                                                  | [ ]    |
| Photo (optional) | Portrait                     | 1 image, 4:5                                              | Not in design yet                                | [ ]    |

## Projects (`/projects`)

| Section       | Content type                         | Length              | Real content | Status |
| ------------- | ------------------------------------ | ------------------- | ------------ | ------ |
| Headline      | Page intro                           | ≤4 words            |              | [ ]    |
| Intro         | What the projects have in common     | 1–2 sentences       |              | [ ]    |
| Filters       | Categories                           | 3–5, 1–2 words each |              | [ ]    |
| Project cards | One per project (see template below) | 4–8 projects        |              | [ ]    |

### Project card template

Copy this block once per project.

```md
### <Project name>

- Number: 01
- Accent: Ultra | Ember | Volt | Bloom | Tide
- Chip: <Course or type> · <Year> (e.g. "BTEC L3 · 2026")
- Tags: <tech>, <level> (2 tags)
- Summary: <one sentence, ≤20 words>
- Case study: yes / no
- Link: <URL or repo>
- Image: <file or "gradient only">
- Learner work? yes / no → if yes, consent recorded: yes / no
```

Placeholder projects currently in Sketch (replace or confirm):

- [ ] 01 Kanban for Classrooms
- [ ] 02 Assessor Toolkit
- [ ] 03 Arduino Weather Lab
- [ ] 04 Devon Dev Night

### Case study pages (later)

Not designed yet. Suggested structure when needed: problem · who it was for ·
what was built · tech · outcome · images · link.

## Teaching (`/teaching`)

| Section                     | Content type                          | Length                                                  | Real content                | Status |
| --------------------------- | ------------------------------------- | ------------------------------------------------------- | --------------------------- | ------ |
| Headline                    | Teaching philosophy in brief          | ≤4 words                                                |                             | [ ]    |
| Intro                       | What learners leave with              | 1–2 sentences                                           |                             | [ ]    |
| Facts card                  | Learners, qualifications, HE + status | 3 label/value pairs                                     |                             | [ ]    |
| What I teach                | Programme cards ×3                    | Each: level label · title (≤5 words) · 1–2 sentences    | BTEC L2, BTEC L3, FdSc L4–5 | [ ]    |
| How I teach                 | Principles ×4                         | Each: number · principle (≤6 words) · detail (≤8 words) |                             | [ ]    |
| Learner outcomes (optional) | Quotes or results                     | 2–3 items                                               | Needs consent               | [ ]    |

## Contact (`/contact`)

| Section         | Content type                            | Length                                          | Real content | Status |
| --------------- | --------------------------------------- | ----------------------------------------------- | ------------ | ------ |
| Headline        | Invitation                              | 2 words                                         |              | [ ]    |
| Intro           | What to get in touch about + reply time | 1–2 sentences                                   |              | [ ]    |
| Details card    | Email, location, workplace + status     | 3 label/value pairs                             |              | [ ]    |
| Buttons         | Email + GitHub                          | 2                                               |              | [ ]    |
| Form (optional) | Name, email, message                    | Not in design yet; would use arktype validation |              | [ ]    |

---

## Before launch

- [ ] Every stat and date checked for accuracy
- [ ] No learner names, faces or work without recorded consent
- [ ] College name and branding usage OK'd (if needed)
- [ ] Alt text written for every image
- [ ] Placeholder email `hello@example.com` replaced
