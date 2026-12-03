# recipesender.com

Landing page for [Recipe Sender](https://github.com/dbough/recipe-sender): share a recipe link from your phone, and a clean recipe card gets emailed to whoever you pick. The page collects early access signups through Formspree.

## Layout

```
site/index.html          the page (inline CSS and JS)
site/favicon.svg         favicon
site/apple-touch-icon.png iPhone home screen icon
site/og.png              link preview image (1200x630)
site/brand/              logo files: logo.svg, mark.svg, -dark versions, PNGs
.github/workflows/pages.yml  deploys site/ to GitHub Pages
```

## Deploy

Every push to `main` that changes `site/` deploys it. You can also run it by hand: Actions > Deploy landing page > Run workflow.

One-time setup: Settings > Pages > Source: GitHub Actions.

Signups go to the Formspree form `xpprarqo` (endpoint `https://formspree.io/f/xpprarqo`, set in both forms in `site/index.html`). Form IDs aren't secret; they're visible in any page that uses them.

The workflow fills in the site URL (used for the link preview image) at deploy time, so `site/index.html` keeps a `__SITE_URL__` placeholder in the repo.

## Brand

- Colors: butter `#F5E6A3`, navy `#1D2B4F`, red `#D2463C`, rule blue `#A9C8E8`, white.
- Type: Young Serif (headings, wordmark), Figtree (body), Caveat (handwritten notes only). Loaded from Google Fonts.
