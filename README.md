# Level Up! — Intermediate Programming Portfolio

A responsive, pixel-platformer-inspired portfolio for your actual Intermediate Programming lab tasks.

## What's included
- `index.html` — portfolio homepage
- `style.css` — responsive game-inspired design
- `tasks.js` — the four actual lab tasks
- `script.js` — renders the interactive task cards
- `lab-pdfs/` — the four uploaded PDF reports

## Lab tasks currently included
1. **Lab Task 1 — Matrix:** 3×3 2D array; row, column, and diagonal sums.
2. **Lab Task 2 — 3D Array:** student grades across two sections; student and section averages.
3. **Lab Task 3 — Student Grade Management:** Java methods, grade conversion, and Pass/Fail remarks.
4. **Lab Task 4 — Recursion:** recursive sum with input validation and exception handling.

The previous six sample task cards have been removed. Each current card has a **VIEW LAB TASK** link that opens its matching PDF in a new browser tab.

## Preview locally
Open `index.html` in a browser. Keep the `lab-pdfs` folder beside `index.html`; do not move or rename the PDF files unless you also update `tasks.js`.

## Publish / update on GitHub Pages
1. Extract this ZIP.
2. Open your GitHub repository.
3. Upload the contents of this folder to the repository root, including the entire `lab-pdfs` folder.
4. If GitHub asks, choose to replace the old `tasks.js`, `script.js`, `style.css`, and `README.md`.
5. Open **Settings → Pages**.
6. Under **Build and deployment**, select **Deploy from a branch**, branch `main`, folder `/ (root)`, then click **Save**.
7. Wait for GitHub Pages to finish deploying.

Your portfolio will be available at:
`https://YOUR-USERNAME.github.io/YOUR-REPOSITORY-NAME/`

## Add another lab task later
1. Upload its PDF into `lab-pdfs/`, for example `lab-task-5.pdf`.
2. Add another object to the `labTasks` array in `tasks.js` with `world`, `title`, `description`, `topic`, and `pdf`.
3. Commit/push the changes to GitHub. The new card will appear automatically.

This project uses original CSS pixel-art decorations and a game-inspired layout; it does not include official Mario game assets.
