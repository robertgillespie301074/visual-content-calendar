# GitHub Pages Setup (Updated)

This repo now includes an automatic GitHub Pages workflow at:

- `.github/workflows/deploy-pages.yml`

It deploys the repository root (including `index.html` and `Claude-Cowork-Workshop-Final-Deck.html`) on pushes to `work` or `main`.

## If you only see “Verified domains”

That screen is usually **not the build/deploy section** for repo Pages configuration.

Use this checklist:

1. Open the **repository** (not your profile/org settings).
2. Go to **Settings → Pages**.
3. In **Build and deployment**, choose:
   - **Source:** `GitHub Actions`
4. Save.
5. Push to `work` (or run the workflow manually in **Actions**).

After deploy completes, your site URL should appear in the Pages panel.

## Deck URL after publish

- Site root: `https://<username>.github.io/visual-content-calendar/`
- Direct deck: `https://<username>.github.io/visual-content-calendar/Claude-Cowork-Workshop-Final-Deck.html`

## Common blockers

- You need repo admin/write permission to configure Pages.
- Private repos may require a paid plan for Pages.
- First deploy can take a few minutes.
