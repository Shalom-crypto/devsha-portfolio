# DevSha — Portfolio

A premium, motion-forward developer portfolio built with React, Tailwind CSS, and Framer Motion.

## Quick start

```bash
npm install
npm run dev       # local dev server
npm run build     # production build -> dist/
npm run preview   # preview the production build
```

## Editing your content

Almost everything you need to change lives in **one file**:

`src/data/content.js`

- `profile` — your name, role, email, location
- `social` — GitHub / LinkedIn URLs
- `hero` — headline & subtext
- `about` — bio paragraphs + stats (replace the `[X]` placeholders with real numbers)
- `skills` — your tech list
- `projects` — see below
- `timeline` — your experience/journey entries
- `principles`, `services`, `contact`, `footer`

No component code needs to change for normal content edits.

## Adding your real projects

Each entry in the `projects` array in `src/data/content.js` looks like this:

```js
{
  id: "01",
  layout: "horizontal",           // "horizontal" (1st project only), "vertical", or "split"
  title: "My Cool App",           // project name
  tag: "Web Application",         // short category label shown above the title
  image: "/projects/my-app.png",  // screenshot — see below. Leave "" for placeholder art
  description: "What it does and who it's for, in a sentence or two.",
  problem: "The real problem this project solves.",
  role: "Sole developer",         // your role on it
  stack: ["React", "JavaScript", "API"],  // technologies you used
  liveUrl: "https://your-live-site.com",  // link to the live site
  githubUrl: "https://github.com/you/repo", // link to the code
},
```

**To add a screenshot:** drop the image file into `public/projects/` (a `.png` or `.jpg`
works fine), then set that project's `image` field to `/projects/your-filename.png`
— note the leading slash. The site will automatically show your real screenshot instead
of the generated placeholder art, with no other changes needed.

**To add another project:** copy one whole `{ ... }` block above (braces included),
paste it before the closing `]` of the `projects` array, give it a unique `id`
(e.g. `"04"`), and fill in its fields. The **first project in the array** always gets
the large featured layout at the top of the section — every project after it should
use `"vertical"` or `"split"` for a nicely varied grid.

**To remove a project:** delete its whole `{ ... }` block from the array.

## Structure

```
src/
  components/   — one component per section, all presentational
  data/         — content.js (your editable info)
  App.jsx       — page composition (also controls the light/dark section order)
  index.css     — design tokens, light/dark theme overrides, grain/grid backgrounds
public/
  images/       — your hero portrait
  projects/     — your project screenshots go here
```

## Notes

- The site alternates dark and light sections top to bottom (Hero dark → About light →
  Skills dark → Projects light → ... ). This order is set in `src/App.jsx` if you ever
  want to change which sections are dark vs light.
- Custom cursor and heavier motion effects automatically disable on touch devices and
  respect `prefers-reduced-motion`.
- `lucide-react` in this environment ships without brand icons (GitHub/LinkedIn), so
  those two are hand-drawn SVGs in `src/components/BrandIcons.jsx`.
