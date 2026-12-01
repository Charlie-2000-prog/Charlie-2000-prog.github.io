# Junior Charlie Maposa — Healthcare Technology Portfolio

**[Open the live portfolio →](https://charlie-2000-prog.github.io/)** · Mirror on Vercel: [charlie-2000-proggithubio.vercel.app](https://charlie-2000-proggithubio.vercel.app/)

A fast, accessible portfolio presenting healthcare data science, machine learning and responsible-AI work, led by the NeuroStroke AI capstone with a live demo, case study and narrated video.

![Portfolio home page on desktop](docs/portfolio-desktop.png)

## What this site communicates

- MS Health Care Technology (STEM) at Clark University, expected December 2026
- BSc Applied Biology & Biochemistry foundation, with laboratory and molecular biology experience
- A working capstone prototype, NeuroStroke AI, with a live demo, case study, demo video and source code
- Hands-on Python, pandas, SQL, PyTorch and NLP work applied to healthcare problems
- A clear role focus: AI / Machine Learning Specialist, Clinical Data Analyst, Health Care Technology Manager
- Keyboard-accessible navigation, a skip link, visible focus states and reduced-motion support

## Selected projects

| Project | Focus | Demo |
|---|---|---|
| NeuroStroke AI | Explainable stroke-triage prototype: in-browser segmentation, radiomics, transparent scoring, reports, case prioritization | [Live](https://charlie-2000-prog.github.io/neurostroke/) · [Video](https://youtu.be/zH7e-lXzVHw) · [Case study](https://charlie-2000-prog.github.io/case-study/) · [Code](https://github.com/Charlie-2000-prog/Neurostroke-AI-app) |
| Pneumonia prediction | CNN chest X-ray classification on the RSNA dataset (PyTorch) | Academic exercise |
| Coronary heart disease prediction | Supervised ML on 462 observations, class-imbalance analysis (scikit-learn) | Academic exercise |
| Clinical notes & social determinants | Text preprocessing and frequency analysis (NLTK) | Academic exercise |
| Financial statement analytics | Revenue and net-income growth across Apple, Microsoft and Tesla (pandas) | Job simulation |
| Heart failure readmissions database | SQLite database build, queries, updates and CSV export | [Notebook](heart-failure-sql.ipynb) |

NeuroStroke AI is an academic proof-of-concept. It uses synthetic data, is not clinically validated and must never be used for diagnosis or care.

## Stack

- Semantic HTML5
- Responsive CSS with no UI framework and system fonts only
- A small, dependency-free JavaScript file (video loads on click, active-section highlighting)
- Node's built-in test runner
- GitHub Actions and GitHub Pages; also deployable as-is on Vercel

## Local development

Requirements: Node.js 20 or later (only needed for the tests).

```bash
git clone https://github.com/Charlie-2000-prog/Charlie-2000-prog.github.io.git
cd Charlie-2000-prog.github.io
npm test
```

Open `portfolio-charlie.html` directly, or serve the folder with any static server, for example `python3 -m http.server 8000`.

## Quality checks

`npm test` runs seven checks:

- one `<h1>` and every main section present
- every image has alt text and width/height
- links that open a new tab use `rel="noopener"`
- in-page anchors point to real sections
- every local file the page references exists
- no placeholder text left behind
- `index.html` forwards to the portfolio page

CI repeats `npm test` on every push to `main` and on pull requests.

Checked on 29 November 2026: all 7 tests passed, and the page rendered without errors or horizontal scrolling at desktop (1280 px) and mobile (390 px) widths.

## Project structure

```
.
├── .github/workflows/ci.yml
├── assets/
│   ├── favicon.svg
│   ├── neurostroke-demo-thumb.jpg
│   ├── portrait.jpg
│   └── social-preview.png
├── docs/
│   ├── portfolio-desktop.png
│   └── portfolio-mobile.png
├── tests/portfolio.test.js
├── heart-failure-sql.ipynb
├── case-study/index.html   # NeuroStroke AI capstone case study
├── neurostroke/index.html  # NeuroStroke AI live demo
├── index.html              # forwards to portfolio-charlie.html
├── portfolio-charlie.html  # the portfolio page
├── script.js
├── styles.css
└── package.json
```

## Deployment

GitHub Pages serves the site from the `main` branch root. Vercel imports the same repository (Framework preset: Other, no build step) and redeploys on every push to `main`.

## Design decisions

- Project claims are limited to what each project actually does; academic exercises and simulations are labelled as such.
- Only working links are shown as demos; projects without a public demo say so instead of linking nowhere.
- The YouTube player loads only when the video is clicked, so the page stays light.
- System fonts and no third-party scripts keep the page fast and private.
- Native HTML elements and visible focus outlines keep everything usable with a keyboard.

## Future improvements

- Add a downloadable résumé.
- Add public repository links for the four academic projects.
- Upload `assets/social-preview.png` in the repository's social-preview settings on GitHub.

## Author

**Junior Charlie Maposa**

- [LinkedIn](https://www.linkedin.com/in/junior-charlie-maposa-ba5652210)
- [GitHub](https://github.com/Charlie-2000-prog)
- Email: juniorcharliemaposa@gmail.com
