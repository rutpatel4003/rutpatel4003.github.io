# rutpatel4003.github.io

Personal site of Rut Patel. Built with [Astro](https://astro.build) and deployed to GitHub Pages.

## Edit content

- **About you, work history, coursework:** `src/data/site.ts`
- **Projects:** one `.mdx` file per project in `src/content/projects/`. The frontmatter fields are defined in `src/content.config.ts`.
  - `tier: featured` shows a project large on the home page; `more` lists it under side projects.
  - `blurb` is the first-person paragraph shown on the home page.
- **Images and videos:** `public/media/<project>/`. Keep videos short (5–15 s), muted H.264 MP4s under about 2 MB.
- **Résumé:** replace `public/resume.pdf`.

## Run locally

Needs Node 22 or newer.

```
npm install
npm run dev       # http://localhost:4321, live reload
npm run build     # outputs to dist/
npm run preview   # serves dist/
```

## Deploy

Every push to `main` triggers `.github/workflows/deploy.yml`, which builds the site and publishes it to `https://rutpatel4003.github.io`. One-time setup: in the repo, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
