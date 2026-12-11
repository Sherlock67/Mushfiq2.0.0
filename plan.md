# Plan: Convert the Portfolio to Angular

**What exists now:** one `index.html` (676 lines) with 7 sections (intro, about, resume, research, competitions, works, recommendations) plus a contact form. Styling is in `css/styles.css` and `css/vendor.css`. Behaviour is in `js/main.js` (dark mode etc.), `js/emailsender.js` (EmailJS contact form) and `js/plugins.js`. It is deployed with GitHub Pages.

## Step 1: Prepare
- Install Node.js (LTS) and the Angular CLI: `npm i -g @angular/cli`.
- Work on a new git branch, e.g. `angular-migration`, so the live site stays safe.
- Read `main.js` and `emailsender.js` and list what each one does.

## Step 2: Create the Angular project
- Generate a new project in a separate folder (e.g. `portfolio-angular/`) with `ng new`. Choose standalone components and plain CSS.
- Copy `images/` into `public/` or `src/assets/`.
- Move `css/styles.css` and `css/vendor.css` into `src/` and register them in `angular.json` under `styles`. The design carries over unchanged.

## Step 3: Split the page into components
Each section of `index.html` becomes one component:

| Section | Component |
|---|---|
| header / menu | `header` |
| intro | `intro` |
| about | `about` |
| resume | `resume` |
| research and publications | `research` |
| competitions | `competitions` |
| works | `works` |
| recommendations | `recommendations` |
| contact and footer | `contact`, `footer` |

Copy each section's HTML into its component's template. `app.component.html` lists them in order. Keep it a one-page site with anchor scrolling, so no router is needed.

## Step 4: Replace repeated HTML with data
- Put resume items, publications, competitions, projects and recommendations into TypeScript arrays or a JSON file.
- Render them with `@for`. Adding a new item then becomes a one-line change.

## Step 5: Rewrite the JavaScript the Angular way
- **Dark mode toggle:** a small `ThemeService` that saves the choice to `localStorage`.
- **Smooth scroll, mobile menu, animations:** component logic and `@HostListener`, or small directives.
- **Contact form:** an Angular reactive form (`ReactiveFormsModule`) that calls EmailJS through an `EmailService`. Install it with `npm i @emailjs/browser` instead of using the CDN script.
- **jQuery plugins in `plugins.js` / `main.js`:** replace with plain Angular or CSS where possible. Decide on anything left over at this step.

## Step 6: Test locally
- Run `ng serve` and compare it side by side with the current site.
- Check every section, dark mode, the mobile layout, the contact form and the CV download.

## Step 7: Deploy to GitHub Pages
- Replace the `static.yml` workflow with one that runs `npm ci` and `ng build`, then publishes `dist/.../browser`.
- Set the correct `--base-href` (the repo name), or add a `404.html` fallback if routes are ever added.

## Step 8: Clean up and merge
- Remove the old `index.html`, `js/` and `css/` once everything is ported. Keep the `.tex` and PDF files.
- Merge the branch into `master`.

## Decisions needed
1. Should the Angular project live in this same repo (root or a subfolder) or in a new one?
2. One-page site (recommended) or separate pages with routing?
3. SSR/SEO (Angular SSR) or a simple static build? A simple static build is enough for most portfolios.
