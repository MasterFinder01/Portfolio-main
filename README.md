# Mark Gerald Monsanto: Video Editor Portfolio

A one-page portfolio built with React and Vite.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
```

## Edit the content

All text lives in `src/data.js`: profile, skills, resume, certifications and the project cards.
Styles are in `src/styles.css`; the accent color is the `--accent` variable at the top.

To show a real project, give it a `thumbnail` (image path) and an `href` (video link) in the `projects` list.

## Deploy

Pushing to `main` deploys to GitHub Pages through `.github/workflows/deploy.yml`.
In the repo, open Settings > Pages and set Source to "GitHub Actions".
