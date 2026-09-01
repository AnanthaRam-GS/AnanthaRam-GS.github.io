# Anantha Ram G S Portfolio

Static GitHub Pages portfolio for Anantha Ram G S, a final-year B.Tech Computer Science student at Amrita Vishwa Vidyapeetham focused on AI/ML, data analytics, backend engineering, and intelligent product development.

## Structure

```text
.
├── index.html
├── assets/
│   ├── favicon.svg
│   └── social-preview.svg
├── css/
│   └── main.css
├── data/
│   └── portfolio-data.js
├── js/
│   └── main.js
├── legacy/
│   └── current-site/
├── AnanthaRamGS_Resume.pdf
└── README.md
```

## Local Preview

Use any static server from the repository root:

```bash
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000/
```

The site has no package manager, framework, bundler, or build step.

## Content Updates

Most portfolio content lives in:

```text
data/portfolio-data.js
```

Keep links root-relative for local assets, such as `AnanthaRamGS_Resume.pdf`, and full `https://` URLs for external profiles or repositories. Avoid publishing placeholder text; track uncertain dates, metrics, and links outside the visible site until they are verified.

## Styling And Behaviour

- `css/main.css` contains theme tokens, layout primitives, responsive rules, and accessible component styles.
- `js/main.js` renders structured portfolio data, manages the mobile navigation state, tracks active sections, sets the footer year, and handles the color theme toggle.

## SEO And Sharing

- `robots.txt` allows indexing and points crawlers to `sitemap.xml`.
- `sitemap.xml` lists the root GitHub Pages URL.
- `assets/social-preview.svg` is the social sharing preview image. It is authored at `1200 x 630`, the expected Open Graph preview size.
- `index.html` includes canonical, Open Graph, Twitter/X card, favicon, theme-color, and Person JSON-LD metadata.

## GitHub Pages Deployment

This repository is designed for direct GitHub Pages deployment from the repository root on the `main` branch.

1. Commit changes to `main`.
2. Push to `origin/main`.
3. In GitHub, confirm Pages is configured to deploy from `main` and `/root`.
4. Visit `https://AnanthaRam-GS.github.io/` after GitHub Pages finishes publishing.

The `.nojekyll` file keeps GitHub Pages from applying Jekyll processing.

## Preservation

The previous working static site is preserved in Git history and copied locally under:

```text
legacy/current-site/
```
