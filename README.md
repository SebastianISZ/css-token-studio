# CSS Token Studio

Interactive, zero-dependency web tool to build accessible color systems (WCAG 2.2 AA/AAA), simulate color vision deficiencies, and export production-ready tokens for **Plain CSS**, **Tailwind CSS v4 (`@theme`)**, and **JSON**.

Bilingual interface (**ES / EN**) included.

## Features

- **12 Calibrated Palettes + Auto-Generator:** Start from 12 light and dark themes or generate an entire accessible light/dark palette from any primary `#HEX` color in one click.
- **Real-Time Readability Check (WCAG 2.2):** Evaluates 8 critical contrast pairs (text >= 4.5:1 / 7.0:1 and control borders >= 3.0:1) with an **Auto-fix** button for failing pairs.
- **Accent Shade Scale (50–900):** Automatically computes 9 tonal steps from your primary color; click any swatch to copy its `#HEX`.
- **Color Vision Simulation:** Preview your palette under Deuteranopia, Protanopia, Tritanopia, and Grayscale.
- **Self-Hosted Open Fonts:** Includes `Figtree` and `JetBrains Mono` locally (SIL OFL 1.1) with zero external CDN calls.
- **One-Click Export:** Copy or download `tokens.css` / `tokens.json`.

## Project Structure

```text
css-token-studio/
├── index.html          # Semantic HTML and SVG vision filters
├── styles.css          # Local @font-face and responsive layout
├── app.js              # WCAG math, auto-fix, i18n (ES/EN), and exporters
├── fonts/              # Self-hosted Figtree & JetBrains Mono (.woff2 + OFL)
├── DESIGN.md           # Visual tokens and design decisions
├── LICENSE             # MIT License
└── .gitignore          # Standard exclusions
```

## Run Locally or Deploy on GitHub Pages

1. Open `index.html` directly in any modern browser.
2. To publish on **GitHub Pages**, push this folder to a public repository and enable **Settings > Pages > Deploy from a branch (`main` / `/ (root)`)**.

## License

MIT
