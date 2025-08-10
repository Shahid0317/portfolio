# React Portfolio (Vite)

This is a starter React portfolio template built with Vite. It includes sections for About, Projects, Skills, Resume, and Contact. The app demonstrates production optimizations such as:

- Code-splitting with `React.lazy` + `Suspense` for Projects and Resume.
- Lazy image loading using an `IntersectionObserver`-based `LazyImage` component and `loading="lazy"`.
- Small, dependency-free structure using Vite for fast builds and minified production output.

## Quick Start (locally)

1. Unzip and open project folder.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run dev server:
   ```bash
   npm run dev
   ```
4. Create production build:
   ```bash
   npm run build
   ```
5. Preview the production build locally:
   ```bash
   npm run preview
   ```
   Then open the local preview URL printed by Vite (default: http://localhost:5173).

## Production & Deployment

You can deploy to providers like **Vercel**, **Netlify**, or **GitHub Pages**.

### Vercel
- Connect your GitHub repo.
- Set framework to "Vite".
- Build command: `npm run build`
- Output directory: `dist`

### Netlify
- Connect repo or drag & drop `dist/`.
- Build command: `npm run build`
- Publish directory: `dist`
- Netlify will auto-provision HTTPS.

### GitHub Pages
- Build locally: `npm run build`
- Push `dist` to `gh-pages` branch (or use `gh-pages` package).
- Configure GitHub Pages to serve from `gh-pages` branch root.

## Custom Domain & SSL
- Vercel/Netlify provide free SSL automatically when you configure a custom domain.
- For GitHub Pages, use Cloudflare or other DNS providers to enable HTTPS (GitHub also offers HTTPS for many pages).

## How this meets the requirements
- Sections: About, Projects, Skills, Resume, Contact included.
- Responsive design: CSS includes responsive grid and media queries.
- Lazy-loading: Components and images are lazy-loaded.
- Production build: use `npm run build` (Vite) — JS/CSS are minified by Vite/Rollup.
- Local verification: `npm run preview` to serve the built app.
- Hosting: instructions for Vercel/Netlify/GitHub Pages included.

## Files to update
- Replace `/profile-placeholder.png`, `/project-placeholder.png`, and `/resume.pdf` with your real files (place in `public/` folder).
- Update text (Your Name, project links, descriptions) in `src/` components.

## Challenges & Solutions (example)
- **Challenge**: Large hero images slow initial load.
  **Solution**: Use `LazyImage` and smaller/smarter image formats (WebP) and set proper dimensions to avoid layout shifts.
- **Challenge**: Long initial JS bundle.
  **Solution**: Code-splitting with `React.lazy` and rely on Vite's tree-shaking and minification.

## To do before submission
- Add your real images into `public/` and update content.
- Initialize a Git repository and push to GitHub — include this project's link in the submission.
- Deploy to chosen hosting and include the deployed URL.

