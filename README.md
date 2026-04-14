# Vasilios Papapitsios — Personal Website

A single-page personal website for filmmaker, artist, and activist Vasilios Papapitsios (Basil).

## Structure

```
basil-site/
├── index.html          ← Main page (all sections)
├── css/
│   └── style.css       ← All styles + color palettes
├── js/
│   ├── main.js         ← Cursor, scroll animations, sidebar
│   └── tabs.js         ← Writing section tab switching
├── assets/
│   ├── images/         ← Add Bill's Photos
│   │   ├── vasilios-01.jpg   (about page photo)
│   │   ├── vasilios-04.jpg   (writing page photo)
│   │   ├── landing-bg.jpg    (landing background)
│   │   └── [project thumbs]
│   ├── video/
│   │   └── reel.mp4          (landing background video)
│   └── cv/
│       └── vasilios-papapitsios-cv.pdf
└── README.md
```

## Color Palettes (per section)

| Section       | Palette                                               |
| ------------- | ----------------------------------------------------- |
| Landing       | Dark: `#0e0e0e`, warm neutrals `#e8e0d4`, `#8a7f72`   |
| About         | Warm linen `#f0ebe4`, `#2b2520`, `#e3d5ca`, `#d5bdaf` |
| Production    | Dark slate `#1e2024`, `#2b2d42`, `#343a40`            |
| Writing       | Soft lavender `#f9f7fb`, `#d8d1db`, `#f4f6fd`         |
| Art/Activism  | Iridescent `#eef2f6`, translucent blues/purples       |
| Press/Contact | Warm off-white `#faf9f7`                              |

## Setup Instructions

### To run locally

Open `index.html` directly in a browser — no build step required.
Or use a simple local server:

```bash
npx serve .
# or
python3 -m http.server 8000
```

### Custom domain (e.g. basil.io or basilpapapitsios.com)

1. Add a file called `CNAME` to the root with your domain:
   ```
   basilpapapitsios.com
   ```
2. Point your domain's DNS to GitHub Pages (see GitHub docs)

## TODO'S

## Fill in items

Search for `INSTRUCTIONS:` comments in `index.html` — they mark every placeholder:

- **Landing background**: Replace the placeholder div with `<video>` or `<img>`
- **About photo**: `assets/images/vasilios-01.jpg`
- **Writing photo**: `assets/images/vasilios-04.jpg`
- **Project thumbnails**: Add `<img>` tags inside each `.prod-thumb`
- **Press headlines**: Real headline text + link each card to the article
- **CV**: Upload PDF to `assets/cv/` and update the href
- **Social links**: Update all `href` attributes in About and Footer
- **Contact email**: Already set to `vasiliospapapitsios@gmail.com`
- **Writing/Creative/Critical sections**: Add individual work links
- **Art orb links**: Update `href` attributes on each orb

## SEO Checklist

- [ ] Update `<title>` and `<meta description>` in `<head>`
- [ ] Add `og:image` meta tag with a good photo (1200×630px)
- [ ] Name all images descriptively (e.g. `vasilios-papapitsios-filmmaker.jpg`)
- [ ] Add a `sitemap.xml` (optional but helpful)
- [ ] Submit to Google Search Console once live
- [ ] Add both `Basil Pappas` and `Vasilios Papapitsios` as keyword variants

## Fonts

Using Google Fonts (loaded via CDN in `<head>`):

- **Cormorant Garamond** — display / editorial
- **Karla** — body / UI
- **DM Serif Display** — available for accent use

## Notes

- No build tools, no frameworks — pure HTML/CSS/JS
- Fully responsive (mobile breakpoint at 900px)
- Custom cursor (hidden on touch devices via CSS)
- Scroll-triggered fade-in animations on all major elements
- Dark/light themes per section using the color palettes
- This site is a work in progress.
- Site owner's feedback needed.
