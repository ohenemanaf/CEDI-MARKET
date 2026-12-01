# Cedi Market

A Ghana classifieds prototype for comparing two search and filtering workflows in an HCI study. The listings and generated product photos are fictional.

## Run locally

Use Node.js 20.19+ or 22.12+.

```sh
npm ci
npm run dev
```

Open the Vite URL shown in the terminal. Visit `/baseline/` for the standard filter form or `/improved/` for the same form with visible, removable filters and a result count. Both versions use the same listings and matching rules.

Use `npm run build` to produce a static site in `dist/`. Use `npm run preview` to serve that build locally.

## Deploy on GitHub Pages

The GitHub Actions workflow deploys the site when changes are pushed to `main`. If your default branch has a different name, update the workflow trigger in `.github/workflows/deploy.yml`.

1. In the repository, open **Settings → Pages** and set the source to **GitHub Actions**.
2. Push to `main` or run the **Deploy to GitHub Pages** workflow manually from the Actions tab.
3. After the workflow succeeds, open the Pages URL shown in the deployment job.

The Vite build automatically uses the repository path for project Pages sites and `/` for repositories named `owner.github.io`. For a custom domain, set the Actions variable `VITE_BASE_PATH` to `/` in **Settings → Secrets and variables → Actions → Variables**.

GitHub Pages only hosts the static frontend. Listings created in the demo remain in the current browser session and are not saved to a server.

## Run the study

Give participants the same instruction in both versions: “Find used laptops in Accra for GH₵3,000 or less. Then widen your search to include Tema.” Two listings match in Accra. Four match across both cities.

Alternate which version participants try first. Record whether they complete the task, their time, and where they hesitate. After each attempt, ask which filters they think are active. Report the baseline as a classroom comparison prototype inspired by the classifieds workflow.
