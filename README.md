# Cedi Market

A Ghana classifieds prototype for comparing two search and filtering workflows in an HCI study. The listings and generated product photos are fictional.

## Run locally

Use Node.js 20.19+ or 22.12+.

```sh
npm ci
npm run dev
```

Open the Vite URL shown in the terminal. Visit `/baseline/` for the standard filter form or `/improved/` for the same form with visible, removable filters and a live result count. Both versions use the same listings, matching rules and jiji.com.gh-style layout: green header with search, category rail, filter sidebar with Location, Discount, Price and Verified sellers, and a three-column results grid.

The two versions differ only in how filtering is applied. Baseline stages every edit in the sidebar and commits it with **Apply filters**. Improved applies each edit immediately and shows the active filters as removable chips above the results.

Use `npm run build` to produce a static site in `dist/`. Use `npm run preview` to serve that build locally.

## Live site

<https://ohenemanaf.github.io/CEDI-MARKET/> — use `/baseline/` and `/improved/` for the two study versions.

The GitHub Actions workflow redeploys on every push to `main`, and can be run by hand from the Actions tab. Pages is already configured to publish from GitHub Actions; if the repository is ever renamed, the workflow picks up the new path automatically.

The Vite build automatically uses the repository path for project Pages sites and `/` for repositories named `owner.github.io`. For a custom domain, set the Actions variable `VITE_BASE_PATH` to `/` in **Settings → Secrets and variables → Actions → Variables**.

GitHub Pages only hosts the static frontend. Listings created in the demo remain in the current browser session and are not saved to a server.

## Run the study

Give participants the same instruction in both versions: “Find used laptops in Accra for GH₵3,000 or less. Then widen your search to include Tema.” Two listings match in Accra. Four match across both cities.

Alternate which version participants try first. Record whether they complete the task, their time, and where they hesitate. After each attempt, ask which filters they think are active. Report the baseline as a classroom comparison prototype inspired by the classifieds workflow.
