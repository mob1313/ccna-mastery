# CCNA Mastery

A static study site for Cisco CCNA 200-301.

- Current exam: **v1.1**, last test date February 2, 2027
- Bridge lessons for **v2.0**, first test date February 3, 2027
- Lessons for every v1.1 blueprint topic, including the published subtopics
- Guided labs and break-fix labs with a simulated Cisco IOS CLI and automatic objective checks
- A Packet Tracer and CML guide for every lab
- A 1,000+ question bank with domain and difficulty filters, a weak-area drill, a timed subnetting speed-run, and a blueprint-weighted exam simulation
- Go deeper notes, marked beyond the exam, on STP, OSPF, subnetting, ACLs, QoS, wireless RF, and automation
- Local progress tracking, readiness dashboard, glossary, cheat sheets, and 30/60/90-day plans
- A Progress page for targeted resets, a double-confirmed full reset, and JSON export or import of progress and saved lab state

The production build is fully static. Client-side routes use hash URLs such as `/#/learn/ospf`, so a refresh on GitHub Pages does not 404. `404.html` also rewrites an old path URL into the matching hash route.

## Local development

```bash
npm install
npm test
npm run dev
```

Open the URL Vite prints. The dev server uses the same hash routes as production.

## Production build

```bash
npm run build
npm run preview
```

`npm run build` writes a local preview build to `dist/` with a relative asset base.

The GitHub Pages build is committed in `docs/`. Rebuild it with:

```bash
npm test
npm run build:pages
```

`npm run build:pages` writes `docs/` with base path `/ccna-mastery/`, plus `docs/404.html` and `docs/.nojekyll`.

## Deploy to GitHub Pages

The live site is the project page `https://mob1313.github.io/ccna-mastery/`.

This repository publishes the committed `docs/` folder. GitHub Actions is not required.

1. Put this project on `main` in `https://github.com/mob1313/ccna-mastery`, including `docs/`.
2. In the repository settings, open **Pages**.
3. Set **Source** to **Deploy from a branch**.
4. Set the branch to **main** and the folder to **/docs**.
5. Save, then wait for GitHub to publish `https://mob1313.github.io/ccna-mastery/`.

Keep `docs/.nojekyll` in the repository so GitHub Pages serves the Vite build as static files. After source changes, run `npm run build:pages` and commit the updated `docs/` folder.

The optional workflow in `.github/workflows/deploy.yml` runs only when started manually. It tests the project and rebuilds `docs/`; it does not publish the site.

Progress is stored in the browser with `localStorage`. Lab simulator sessions are saved under `ccna-mastery-lab-sessions-v1` so a lab can resume, and a lab reset clears that save. No account or server is required. Open **Progress** to reset a lesson, quiz, lab, domain, exam history, flashcards, streak, or subnet stats, or to reset everything after typing RESET.
