# Harshit Meta

Open [docs/index.html](docs/index.html) in a browser. This site needs no build step or runtime dependencies. Paths in this guide are relative to this README, which is in `trial/codex/` in the portfolio repository.

For a local web preview, run `python3 -m http.server 8000 --bind 127.0.0.1 --directory docs` here. Open [the home page](http://127.0.0.1:8000/), [the planner](http://127.0.0.1:8000/#planner), [the finance tour](http://127.0.0.1:8000/#tour) or [the renovation case study](http://127.0.0.1:8000/#house).

## AI Project Planner

Open the first project or use `index.html#planner` to launch the demo directly. Try a sample or enter an English project description. Choose the project type, edit the feature selection and answer the follow-up question. Visitors can download the result as plain text or review it in the inquiry form before sharing. Example edits and the visitor’s own idea stay separate in page memory. Refreshing the page clears those edits.

- `docs/planner-model.js` contains the labeled examples and scope checklists. It builds normalized TF-IDF vectors for words and adjacent word pairs, then uses a weighted vote from up to seven nearest examples. There is a separate rule for combined 3D tours and films.
- `docs/planner.js` handles recommendations, local download and the handoff to the contact form. Processing stays in the browser. No account, model download, backend or API key is required.
- The classifier selects authored recommendations. It can miss unfamiliar wording, negation or mixed requests. Visitors can override a prediction. A weak match produces a general planning checklist.
- Run `node --test tests/planner.test.cjs` from the repository root to check representative requests. When adding a service, keep the service value in the model consistent with the corresponding option in `docs/index.html`.

## Appearance

The header selector defaults to System and follows the device’s color scheme as it changes. Choosing Light or Dark saves the preference in this browser under `portfolio.theme`. Choosing System clears it. If storage is unavailable, manual changes last for the current page. The original project screenshots retain their colors in either theme.

## Contact and project inquiries

The public address and LinkedIn link come from the [GitHub profile](https://github.com/harshit-mehtaa). To change the address, edit the text and href of the email link in docs/index.html. The form reads that link, opens a draft in the visitor’s email client and offers a copy option. It does not submit, store or send anything on its own. No backend is required.

## Adding work

1. Pick one specific client problem. Describe the finished deliverable and the decision or task it enables.
2. Use an approved screenshot, demo, clip or build as evidence. Label fictional data and concept imagery. Include numerical outcomes only when you can substantiate them.
3. Add a unique project article and dialog in docs/index.html. Match the article link’s data-dialog to the dialog ID. Give the link an ordinary file or web URL as a fallback.
4. For a project-specific inquiry, set data-service on its contact link to one of the exact service options in the form. Test the link on a phone and desktop.

## Cookbook

[Open Cookbook](https://mycooklog.vercel.app/) to search by ingredient or browse categories. On the [Classic Pancakes](https://mycooklog.vercel.app/recipes/classic-pancakes) page, choose 2× to change four servings to eight, switch units or select Cook for step-by-step instructions. These actions work without signing in.

The app uses Next.js, Prisma, PostgreSQL and Auth.js. The portfolio links to the public deployment and shows a capture of [the breakfast filter](https://mycooklog.vercel.app/?category=Breakfast) in `docs/screens/cookbook.jpg`.

## Family Finance Tracker

The five images in docs/screens are captures from the [actual React frontend](https://github.com/harshit-mehtaa/expense-tracker/tree/b0e7aa4ccb3c4c37744a1c3b8d38fdd9c1da0b1a/frontend) with fictional API responses. The product tour runs locally using these images. It needs neither the app’s backend nor access to anyone’s accounts. Edit the screen order and copy in docs/portfolio.js.

## Home Renovation Walkthrough

The project card is at `#renovation` and its case study is in the `#house` dialog. Its sample floor plan in `docs/room.svg` is an illustration. The original client media is not included.

1. When ready to share, put the walkthrough at `docs/walkthrough/index.html`. Preserve any supporting folders and use relative paths for models, scripts and textures.
2. In `docs/index.html`, move the “Explore the house” link outside the HTML comment. Enable the film link separately when available. For a large 4K file, replace `renovation.mp4` with the hosted video URL before enabling it.
3. Replace the illustration in both the project card and case study when a still is available. Update both captions, the dimensions and the alt text.
4. Preview the site locally. Test loading assets and navigating the walkthrough before publishing.

## Verify changes

- Run `node --test tests/planner.test.cjs` for the classifier checks. No packages are required.
- For optional browser tests, use an environment with Playwright and Chromium installed and run `node tests/browser.cjs`. With Google Chrome installed, use `BROWSER_CHANNEL=chrome node tests/browser.cjs`. The browser suite uses local files, blocks external HTTP requests and substitutes a test clipboard.
- Check both color schemes, keyboard navigation and the inquiry flow before publishing. The email button opens a draft in the visitor’s configured mail app.

## Hosting

Set the static host’s publish directory to `trial/codex/docs` when deploying from the portfolio repository, or `docs` when deploying from the standalone archive. Keep the relative asset paths intact. The other trial folders, tests and README can stay out of the published files.

For GitHub Pages with a custom deployment workflow, use `trial/codex/docs` as the artifact path. A push to the repository alone does not configure hosting.
