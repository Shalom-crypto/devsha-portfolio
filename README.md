# DevSha — Portfolio

A premium, motion-forward developer portfolio built with React, Tailwind CSS, and Framer Motion.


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



## Notes

- The site alternates dark and light sections top to bottom (Hero dark → About light →
  Skills dark → Projects light → ... ). This order is set in `src/App.jsx` if you ever
  want to change which sections are dark vs light.
- Custom cursor and heavier motion effects automatically disable on touch devices and
  respect `prefers-reduced-motion`.
- `lucide-react` in this environment ships without brand icons (GitHub/LinkedIn), so
  those two are hand-drawn SVGs in `src/components/BrandIcons.jsx`.
