# GitHub Pages deployment

1. Push the repository to GitHub with the default branch named `main`.
2. Open **Settings → Pages** and select **GitHub Actions** as the source.
3. Run the **Deploy GitHub Pages** workflow or push to `main`.
4. The workflow supplies `VITE_BASE_PATH=/<repository-name>/`, verifies the project, builds `dist`, and deploys it.

Hash routing keeps application routes compatible with static hosting. SEO deep-page indexing is consequently more limited than server rendering.
