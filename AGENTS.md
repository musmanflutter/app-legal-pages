# Hubnex AI website: rules for anyone editing this repo (people and AI agents)

Marketing and legal site for the Hubnex AI Android app, served by GitHub Pages at https://www.hubnexai.com.

## 1. Never edit the generated files

These files in the repo root are **generated** and get overwritten on every build:

- `index.html`, `privacy.html`, `terms.html`, `delete-account.html`, `limits.html` (a copy of `/pricing/`), `404.html`
- every `*/index.html` page folder (`about/`, `blog/`, `ai-for-students/`, …)
- `style.css`, `site.js` and `sitemap.xml`

Edit the source in `_src/` instead, then rebuild:

```bash
node _src/build.mjs
```

Node.js only, no packages to install. The build must finish with **0 warnings**; it checks title length (30–60 chars), description length (120–160), exactly one `<h1>`, image `alt` text and broken internal links. How pages work and how to add one: `_src/README.md`.

Files that are NOT generated and can be edited directly: `theme.js`, `robots.txt`, `CNAME`, `assets/`. The `<32 characters>.txt` file is the IndexNow key; keep it, and keep it matching `_src/indexnow.mjs`.

## 2. Git

Do not stage, unstage, commit, push or merge. The owner stages changes to review them, commits after review and pushes when verified. Leave the working tree and index as you found them; read-only git commands are fine.

## 3. Don't break existing URLs

`/privacy.html`, `/terms.html`, `/delete-account.html` and `/limits.html` are linked from the Android app and the Google Play listing. Keep these URLs working. The app opens them with `?theme=light` or `?theme=dark`, which `theme.js` handles.

The site itself links to the clean addresses: `/privacy`, `/terms` and `/delete-account` (GitHub Pages serves `privacy.html` there too), and `/pricing/`. The pricing page source is `_src/pages/pricing.html`. Its `"aliases": ["/limits.html"]` makes the build write the same page to `limits.html` as well, with its canonical tag pointing to `/pricing/`.

## 4. Content rules

- Facts about the app come from the Google Play listing and `_src/pages/pricing.html`. Don't invent features, numbers, ratings or reviews; leave a gap and ask.
- Always write "Hubnex AI", never "Hubnex" alone (that name belongs to another company).
- Developer name: BisonTech Studio. Platform: Android only.
- The app has seven AI model families: ChatGPT, Claude, Gemini, DeepSeek, Grok, Qwen and Perplexity. The model names and which plan includes each are in `_src/config/models.mjs`; update that file (and any text that names models) when the app changes. The animated phones read it too; a new model also needs its app label in `TAGS` in `_src/components/demo-phone.mjs`. In comparisons, compare families with families and models with models, never our families with another app's model count.
- Google Play rating: `playRating` in `_src/config/site.mjs`. Reviews: `_src/components/reviews.mjs`, only real ones, in the reviewer's own words.
- Keyword research, with which keyword belongs on which page: `_src/docs/hubnex-keyword-research.md`.
- Every new page needs a unique title and description, one H1 containing its main keyword, 500+ words for landing pages, and links to and from related pages (add it to the footer in `_src/config/site.mjs`).

## 5. Things still pending (owner to supply)

- **Screenshots:** the build prints which ones are missing; they show as "Screenshot pending" on the site. Add them in `_src/config/screenshots.mjs`.
- **Google Analytics:** the GA4 Measurement ID is `gaMeasurementId` in `_src/config/site.mjs`; the privacy policy (sections 1.3 and 8) describes it.
- **Other apps' prices** in the price calculator (`_src/components/price-calculator.mjs`) and on the comparison pages were checked November 2026. Re-check them now and then.

## 6. Publishing

GitHub Pages publishes the repo root from the default branch. A push is the release; there is no other deploy step. Once a push is live, `node _src/indexnow.mjs` tells Bing which pages changed (Google doesn't use it). Folders starting with `_` (like `_src/`) and the files listed in `_config.yml` are not published.
