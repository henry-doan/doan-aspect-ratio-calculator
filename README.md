# Doan Aspect Ratio Calculator

A fully client-side aspect ratio calculator built with React, TypeScript, and Tailwind CSS. No backend required — everything runs in the browser.

## What it does

Given a source width and height, the calculator:

- **Simplifies the ratio** to its lowest terms (e.g. 1920×1080 → 16:9) and shows the decimal equivalent
- **Scales to a target** — enter a target width or height and the missing dimension is computed automatically while preserving the ratio
- **Applies presets** — one click loads a standard format (16:9, 4:3, 1:1, 21:9, 9:16, 3:2, 4:5, 2.39:1)
- **Shows a common-widths table** — all standard breakpoints (320 → 3840px) scaled to the current ratio with megapixel counts
- **Renders a visual preview** — a proportional rectangle representing the current ratio
- **Dark / light mode** — toggled via the header button; preference is persisted in `localStorage`

## Tech stack

| Tool | Version | Purpose |
|---|---|---|
| React | 19 | UI |
| TypeScript | 6 | Type safety |
| Vite | 8 | Dev server + build |
| Tailwind CSS | 4 | Styling |
| Yarn | 1.x | Package manager |

## Getting started

```bash
cd doan-aspect-ratio-calculator
yarn        # install deps
yarn dev    # start dev server at http://localhost:5173
```

To build for production:

```bash
yarn build          # outputs to dist/
yarn preview        # preview the production build locally
```

## Project structure

```
src/
├── App.tsx                        # Root component — all state lives here
├── main.tsx                       # React entry point
├── index.css                      # Tailwind v4 import + theme tokens
└── components/
    ├── Header.tsx                 # App title, brand, dark/light toggle
    ├── SectionCard.tsx            # Reusable panel wrapper with a section header
    ├── SourceDimensions.tsx       # Width/height inputs + simplified ratio display
    ├── ScaleTo.tsx                # Target dimension inputs + scaled result
    ├── Presets.tsx                # Clickable preset list
    ├── CommonSizesTable.tsx       # Table of common widths at the current ratio
    ├── VisualPreview.tsx          # Proportional rectangle preview
    └── RatioBar.tsx               # Horizontal bar showing width vs height proportion
```

## How it works

All calculation logic is in `App.tsx` using `useMemo`:

- `ratio` — `width / height` as a decimal
- `simplified` — GCD-reduced ratio string (e.g. `"16:9"`)
- `scaled` — computed from whichever of `targetW` / `targetH` was last edited (`lock` state tracks which)
- `commonSizes` — maps `COMMON_WIDTHS` through `w / ratio` to get heights

Dark mode applies the `dark` class to `<html>` via a `useEffect`, and Tailwind's `dark:` variants handle all the color switches.
