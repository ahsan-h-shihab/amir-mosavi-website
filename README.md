# Dr. Amir Mosavi — Academic Website

Static recreation of the Google Sites academic website (`https://sites.google.com/view/dramirmosavi/home`), built with plain HTML, CSS, minimal JavaScript, and a zero-dependency Node build script.

## Structure

- `src/index.html` — Single-page academic profile with verbatim content and SEO metadata
- `src/styles.css` — Faithful match of the Google Sites `QualityBasics` theme (colors, `Lato` font, `56px` fixed header, dark-tinted geometric background, responsive breakpoints)
- `src/script.js` — Toggles solid `#212121` header background on scroll
- `src/assets/bg-pattern.png` — Local copy of the reference Google Sites background image
- `src/robots.txt` & `src/sitemap.xml` — Basic SEO files
- `build.js` — Copies `src/` into `dist/` (no external npm dependencies)

## Local Build

```bash
npm run build
```

Output is generated in `dist/`.

## GitHub Repository Setup

```bash
git init
git branch -M main
git add .
git commit -m "Initial static recreation of Dr. Amir Mosavi website"
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

## Dual Deployment

Both platforms use the **same repository and build settings** without any platform-specific code or config files:

- **Production branch:** `main`
- **Build command:** `npm run build`
- **Output directory:** `dist`

### Vercel
1. Go to [vercel.com/new](https://vercel.com/new) and import the GitHub repository.
2. Select **Framework Preset:** `Other`.
3. Set **Build Command:** `npm run build` and **Output Directory:** `dist`.
4. Click **Deploy**. Your site will be live at `https://<project-name>.vercel.app`.

### Cloudflare Pages
1. Go to the Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Select the GitHub repository and branch `main`.
3. Set **Build command:** `npm run build` and **Build output directory:** `dist`.
4. Click **Save and Deploy**. Your site will be live at `https://<project-name>.pages.dev`.

## Audit & Manual Review Notes

- The reference Google Sites site has **1 accessible page** (`/home`) and **no additional subpages, navigation links, images, email addresses, PDFs, or embeds**.
- The 4 URLs originally displayed as plain text inside the paragraphs have been preserved verbatim and made clickable `<a>` links.
- `https://research.com/scientists-rankings/computer-science/hu` returned HTTP `403` to automated `HEAD` requests (likely bot protection) and should be verified manually in a browser.
- In the original Google Sites page, **Paragraph 1** is left-aligned while **Paragraphs 2–6** are center-aligned; this exact alignment has been preserved.
- After connecting a production domain, update `<loc>/</loc>` in `src/sitemap.xml` to the full canonical URL (e.g., `https://your-domain.com/`).
