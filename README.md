# recipesender.com

Landing page for [Recipe Sender](https://github.com/dbough/recipe-sender): paste a recipe link, and a clean recipe card gets emailed to whoever you pick. The page's early access forms put people straight on the app's waitlist.

## Layout

```
site/index.html          landing page
site/help.html           customer help page: getting in, sending, phones, limits and messages, common problems
site/privacy.html        privacy page, with a removal request form
site/terms.html          terms of use, plain language
site/whats-new.html      What's new: user-facing changes, newest first, one entry per day
site/styles.css          shared styles, including the self-hosted fonts
site/forms.js            form handling: early access to the app's waitlist, privacy requests to Formspree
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

The two early access forms in `site/index.html` (hero and footer) post to the app at `https://app.recipesender.com/api/v1/auth/start`, which puts people on the waitlist (source `landing-hero` / `landing-footer`, plus the footer's "Who do you usually send recipes to?" answer). Dan lets them in from the app's `/admin` page. Each form has a Cloudflare Turnstile widget (site key `0x4AAAAAAGioSthh0nFg-tFH`, shown only if Cloudflare wants a click), so recipesender.com must be in that widget's allowed hostnames in the Cloudflare dashboard. The app only accepts browser posts from the sites in its `SIGNUP_ORIGINS` setting.

The privacy request form in `site/privacy.html` still goes to the Formspree form `xpprarqo` (endpoint `https://formspree.io/f/xpprarqo`). Form IDs aren't secret; they're visible in any page that uses them.

Header: every page links to the app ("Sign in", https://app.recipesender.com, which sends signed-out visitors to the sign-in page) and to the early access form ("Get early access").

Footer: every page links to Help, What's new, Send feedback, Privacy and Terms. Help quotes the app's button labels, messages and limits word for word, so update `site/help.html` when those change in the app.

Feedback: every page's footer has a "Send feedback" link to the Recipe Sender feedback Google Form (in Dan's Google account; email required, any number of responses, email notifications on). The app links to the same form. The privacy page describes it under "If you send us feedback" and lists Google Forms under services.

Analytics: Google Tag Manager container `GTM-K6KKNWPK` is in the `<head>` (plus the noscript iframe after `<body>`) of every page (`site/index.html`, `site/privacy.html`, `site/terms.html`, `site/help.html`). Google Analytics is set up inside that container in Tag Manager, not in this repo. The privacy page describes it; update that page if you add other tags to the container.

The workflow fills in the site URL (used for the link preview image) at deploy time, so `site/index.html` keeps a `__SITE_URL__` placeholder in the repo.

## Keep help.html current

Dan's rule (2026-12-18): `site/help.html` must keep up with the app. Whenever a user-facing change ships in the app (a new button, step, limit or message), update the help page in the same piece of work, quote the app's labels and messages word for word, and change the "Last updated" date. Check it against the app's pages and messages before pushing. Owner and admin features stay out of it.

## What's new

`site/whats-new.html` lists changes people would notice, newest first, one dated entry per day of production deploys, in plain words (not a commit log). Owner and admin changes (the /admin page, stop lists, limits, deploys) stay out, or appear only as a generic line like "behind-the-scenes improvements". The app's footer links to it. Add an entry when a user-facing change goes live on app.recipesender.com. The app's version numbers (2026.12.18, 2026.12.18.2) are the deploy dates, so a day's entry covers every version from that day.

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
