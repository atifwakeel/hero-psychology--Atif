# Hero Psychology

**An unscientific, uncomfortably accurate experiment.** Pick your three favourite superheroes — get a personality reading you didn't ask for.

**Live site:** [hero-psychology on Netlify](https://visionary-concha-32dd0d.netlify.app)

## What it is

Hero Psychology is a single-page web experience. You choose three heroes from a roster of 70 (Marvel, DC, and indie), and the site builds a personality reading from the combination — who you aspire to be, who you actually are, and the argument happening between them.

The reading includes:

- **Your archetype** — a named profile generated from your trio, with a colour signature drawn from your heroes' own palettes
- **Hero breakdowns** — 3D flip cards for each pick: the mirror, the line they live by, and the cost
- **The threads** — themes that repeat across all three choices
- **The tension** — where your heroes contradict each other, and what that says about you
- **The ledger** — strengths and blind spots
- **PDF export** — download your full reading as a formatted document

## Tech stack

- **Vanilla HTML / CSS / JS** — no frameworks, no build step, no backend
- **[jsPDF](https://github.com/parallax/jsPDF)** (vendored locally) for PDF generation
- **Google Fonts** — Barlow Condensed, Newsreader, Barlow
- Fully responsive, mobile-first verified

## Project structure

```
├── index.html          # The entire app shell
├── src/
│   ├── app.js          # App logic, reading renderer, PDF generator
│   ├── content.js      # Archetypes, themes, tensions, readings
│   ├── heroes.js       # Hero roster (part 1)
│   ├── heroes2.js      # Hero roster (part 2)
│   ├── heroes3.js      # Hero roster (part 3)
│   └── styles.css      # Design system and all styling
└── lib/
    └── jspdf.umd.min.js
```

## Run it locally

No installation needed — it's a static site:

1. Clone or download this repository
2. Open `index.html` in any modern browser

That's it.

## Deploy it

Any static host works:

- **Netlify** — drag the folder onto [Netlify Drop](https://app.netlify.com/drop)
- **GitHub Pages** — Settings → Pages → Deploy from branch → `main` / root

## Note

A fan-made experiment for entertainment. Not affiliated with Marvel, DC, or any publisher. The psychology is unscientific; the accuracy is uncomfortably real.
