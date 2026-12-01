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

## Run the study

Give participants the same instruction in both versions: “Find used laptops in Accra for GH₵3,000 or less. Then widen your search to include Tema.” Two listings match in Accra. Four match across both cities.

Alternate which version participants try first. Record whether they complete the task, their time, and where they hesitate. After each attempt, ask which filters they think are active. Report the baseline as a classroom comparison prototype inspired by the classifieds workflow.
