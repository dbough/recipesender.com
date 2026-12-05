# recipesender.com

Landing page for [Recipe Sender](https://github.com/dbough/recipe-sender): paste a recipe link, and a clean recipe card gets emailed to whoever you pick. The page collects early access signups through Formspree.

## Layout

```
site/index.html          landing page
site/privacy.html        privacy page, with a removal request form
site/terms.html          terms of use, plain language
site/styles.css          shared styles, including the self-hosted fonts
site/forms.js            signup and request form handling (Formspree)
site/fonts/              Young Serif, Figtree, Caveat (woff2, latin subset)
site/favicon.svg         favicon
site/apple-touch-icon.png iPhone home screen icon (180x180)
site/og.png              link preview image (1200x630)
site/brand/              logo files: logo.svg, mark.svg, -dark versions, icon.svg (square app icon source), PNGs
.github/workflows/pages.yml  deploys site/ to GitHub Pages
```

## Deploy

Every push to `main` that changes `site/` deploys it. You can also run it by hand: Actions > Deploy landing page > Run workflow.

One-time setup: Settings > Pages > Source: GitHub Actions.

Signups go to the Formspree form `xpprarqo` (endpoint `https://formspree.io/f/xpprarqo`, set in the forms in `site/index.html` and `site/privacy.html`). Form IDs aren't secret; they're visible in any page that uses them.

Analytics: Google Tag Manager container `GTM-K6KKNWPK` is in the `<head>` (plus the noscript iframe after `<body>`) of both `site/index.html` and `site/privacy.html`. Google Analytics is set up inside that container in Tag Manager, not in this repo. The privacy page describes it; update that page if you add other tags to the container.

The workflow fills in the site URL (used for the link preview image) at deploy time, so `site/index.html` keeps a `__SITE_URL__` placeholder in the repo.

## Brand

- Colors: butter `#F5E6A3`, navy `#1D2B4F`, red `#D2463C`, rule blue `#A9C8E8`, white.
- Type: Young Serif (headings, wordmark), Figtree (body), Caveat (handwritten notes only). Self-hosted in `site/fonts/` (from Fontsource, SIL Open Font License), so no third-party font requests.

### Rebuilding the PNGs

The PNGs are rendered from the SVGs with `rsvg-convert` (librsvg). The logo's wordmark is outlined paths, so no fonts are needed.

```
rsvg-convert -w 180 -h 180 site/brand/icon.svg -o site/apple-touch-icon.png
rsvg-convert -w 512 -h 512 site/brand/icon.svg -o site/brand/icon-512.png
rsvg-convert -h 240 site/brand/logo.svg -o site/brand/logo.png
```

`icon.svg` is the mark on a full-bleed butter square with no rounded corners, because iOS rounds home screen icons itself. Open the PNGs after rebuilding to make sure they show the logo.
