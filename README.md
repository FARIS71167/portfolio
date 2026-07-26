# Fares Al‑Malki — Architectural Portfolio

A Next.js + TypeScript + Tailwind CSS + Framer Motion portfolio, built so that
**you can update every piece of content by editing plain data files — never
by touching component code.**

Visual concept: the site is styled like an architectural drawing set (sheet
numbers, title blocks, drafting grid). Light mode = a printed paper drawing.
Dark mode = a blueprint negative. Both are driven by the same content.

---

## 1. Folder structure

```
portfolio-site/
├── public/
│   └── images/
│       ├── profile/        ← your headshot goes here
│       ├── projects/       ← project photos/plans/renders
│       └── concepts/       ← images for the "Additional Concepts" gallery
├── src/
│   ├── app/
│   │   ├── layout.tsx      ← fonts + global <head> (rarely needs editing)
│   │   ├── page.tsx        ← the order of sections on the page
│   │   └── globals.css     ← color tokens for light/dark themes
│   ├── config/
│   │   └── site.config.ts  ← site title, nav links, social/contact links
│   ├── data/                ⭐ EDIT THESE FILES FOR CONTENT ⭐
│   │   ├── profile.ts       (name, bio, quick facts)
│   │   ├── skills.ts        (software + design-focus tags)
│   │   ├── experience.ts    (jobs / internships — empty by default)
│   │   ├── projects.ts      (the 6 case studies + concept gallery)
│   │   ├── education.ts     (degree, coursework, studio projects)
│   │   ├── certificates.ts  (training / certifications)
│   │   └── contact.ts       (email, phone, location)
│   ├── components/
│   │   ├── layout/          (Navbar, Footer, ThemeToggle — structural, reusable)
│   │   ├── sections/        (Hero, About, Skills, Projects, etc. — page sections)
│   │   └── ui/               (Container, SectionHeading, ProjectSheet, Badge, Reveal)
│   └── types/
│       └── index.ts          (TypeScript shapes for the data files — for
                                reference only, you don't need to edit this)
├── tailwind.config.ts        (fonts + spacing scale — colors live in globals.css)
├── package.json
└── README.md                 (this file)
```

**The rule of thumb:** if you're changing *words, numbers, or images*, you're
editing a file in `src/data/` or `src/config/`. You should never need to open
`src/components/` just to update your content.

---

## 2. How to edit your content

Every file in `src/data/` is a plain TypeScript file that exports an array or
object of plain data (strings, numbers, lists). Each file has a comment block
at the top explaining exactly what to change.

### Edit your name, bio, and quick facts
Open `src/data/profile.ts` and edit the `name`, `role`, `tagline`, `bio`, and
`quickFacts` fields.

### Replace your photo
Drop your image into `public/images/profile/` (any filename), then update the
`avatar` path in `src/data/profile.ts` to match, e.g.:
```ts
avatar: "/images/profile/headshot.jpg",
```

### Edit skills
Open `src/data/skills.ts`. Each entry is:
```ts
{ name: "Revit Architecture", category: "software", description: "..." },
```
`category` must be `"software"` or `"focus"` — it controls which column the
skill appears in. Add, remove, or reorder freely.

### Add a new project
Open `src/data/projects.ts`, copy an existing object inside the `projects`
array (everything between one `{` and the matching `},`), paste it at the end
of the array, and edit every field:

```ts
{
  slug: "my-new-project",       // unique, used as the section anchor
  sheetNumber: "A-107",         // shown next to the title
  title: "My New Project",
  type: "Residential",
  scale: "2 storeys",
  description: "One-line summary shown in previews.",
  brief: "What problem was this project solving?",
  approach: "How did you solve it?",
  outcome: "What was the result?",
  technologies: ["Revit", "AutoCAD"],
  heroImage: "/images/projects/my-hero.jpg",
  images: [
    { src: "/images/projects/my-plan.jpg", caption: "Floor plan", tag: "L1" },
    { src: "/images/projects/my-section.jpg", caption: "Section", tag: "SEC" },
    { src: "/images/projects/my-interior.jpg", caption: "Interior", tag: "INT" },
  ],
  githubUrl: "https://github.com/you/repo",   // optional — omit to hide the button
  liveUrl: "https://example.com",              // optional — omit to hide the button
  results: [
    { label: "Storeys", value: "2" },
  ],
},
```
Drop the matching image files into `public/images/projects/`.

To **remove** a project, delete its whole object from the array. To
**reorder** projects, reorder the objects in the array.

### Edit education, certifications, experience, contact
Same pattern — open the file in `src/data/`, edit the fields, save. Each file
has inline comments showing an example entry.

### Edit site title, nav menu, and social/contact links
Open `src/config/site.config.ts`:
- `title` / `description` → browser tab title & SEO description
- `navLinks` → the menu in the navbar (label + which section it jumps to)
- `socialLinks` → email, phone, LinkedIn, GitHub, Behance, resume link — set
  any value to `""` to hide that button automatically

### Change colors
Open `src/app/globals.css`. There are two blocks of color variables: `:root`
(light mode) and `.dark` (dark mode). Each variable is an R G B triplet, e.g.:
```css
--color-accent: 190 91 41; /* copper */
```
Change the numbers, save, and the whole site updates — buttons, links,
highlights, everything reads from these variables.

### Change fonts
Open `src/app/layout.tsx`. Three fonts are imported at the top from Google
Fonts (`Space_Grotesk`, `Inter`, `IBM_Plex_Mono`). Swap the font name and
import for any font listed at [fonts.google.com](https://fonts.google.com).

### Reorder or hide whole sections
Open `src/app/page.tsx` — it's just a list of section components in order.
Delete a line to remove a section from the page, or reorder the lines to
change the page order.

---

## 3. Running it locally

You'll need [Node.js](https://nodejs.org) 18.18 or newer installed.

```bash
# 1. Install dependencies (only needed once, or after changing package.json)
npm install

# 2. Start the local dev server — auto-reloads as you edit data files
npm run dev

# 3. Open the site
# → http://localhost:3000
```

While `npm run dev` is running, any change you save in `src/data/` appears in
the browser within a second or two — no restart needed.

To check your content is production-ready (catches typos in data shapes):
```bash
npm run build
```

---

## 4. Publishing it online

The easiest option is **Vercel** (made by the creators of Next.js, free tier
available):

1. Push this folder to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) → **New Project** → import that repo.
3. Leave all settings as default (Vercel auto-detects Next.js) → **Deploy**.
4. You'll get a live URL (e.g. `your-portfolio.vercel.app`) in about a minute.
5. From then on, every time you `git push` an edit to `src/data/`, the live
   site updates automatically within a minute or two.

**Adding a custom domain:** in your Vercel project → **Settings → Domains**,
add your domain and follow the DNS instructions shown there.

**Alternative hosts:** Netlify and Cloudflare Pages both support Next.js
similarly — connect your GitHub repo and use the default build command
`npm run build`.

---

## 5. Quick reference — "I want to change X"

| I want to...                              | Edit this file                        |
|--------------------------------------------|----------------------------------------|
| My name / bio / photo                     | `src/data/profile.ts`                  |
| My skills list                             | `src/data/skills.ts`                   |
| A project's text or images                 | `src/data/projects.ts`                 |
| Add/remove a project                       | `src/data/projects.ts`                 |
| My education history                       | `src/data/education.ts`                |
| My certifications                          | `src/data/certificates.ts`             |
| My job history                             | `src/data/experience.ts`               |
| My email / phone                           | `src/data/contact.ts`                  |
| Site title / nav menu / social links       | `src/config/site.config.ts`            |
| Colors                                     | `src/app/globals.css`                  |
| Fonts                                      | `src/app/layout.tsx`                   |
| Section order on the page                  | `src/app/page.tsx`                     |

Nothing else in `src/components/` needs to be touched for day-to-day updates.
