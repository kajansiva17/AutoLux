# GitHub Pages deployment

1. Push the repository to GitHub with the default branch named `main`.
2. Open **Settings → Pages** and select **GitHub Actions** as the source.
3. Run the **Deploy GitHub Pages** workflow or push to `main`.
4. The workflow reads the base path from GitHub Pages (`/AutoLux/` for this repository), builds `dist`, and runs browser checks at that path before deployment.

Hash routing keeps application routes compatible with static hosting. SEO deep-page indexing is consequently more limited than server rendering.
