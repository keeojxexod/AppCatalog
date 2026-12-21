# AppCatalog — GitHub Pages Edition

Static Astro directory of productivity tools, note-taking apps, and task managers.

## Deploy on GitHub Pages

1. Create a GitHub repository (recommended: `<username>.github.io` or any repo with a custom domain so root paths `/` resolve cleanly).
2. Connect this folder to GitHub and push:
   ```bash
   git remote add origin https://github.com/<YOUR_USERNAME>/<YOUR_REPO>.git
   git push -u origin main
   ```
3. In your GitHub repository go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
4. Every push to `main` automatically builds and publishes the static site via `.github/workflows/deploy.yml`.

## Contributing via Pull Requests

Contributors can edit or add applications directly via Pull Requests:
- Edit an existing app: `src/content/apps/<slug>/app.md`
- Add a new app: create `src/content/apps/<slug>/app.md` and place its logo/screenshots in `public/apps/<slug>/`
- Every PR is automatically validated with `npm run build` via `.github/workflows/pr-check.yml`, and merging into `main` triggers a fresh GitHub Pages deployment.
