# Taslia Studio site rebuild plan

Goal: turn www.tasliastudio.tech into a professional front for a mobile-games studio. Content (games and their pages) is managed from an admin panel, and the site is hosted on Firebase.

## Decisions
- Stack: Next.js (App Router, TypeScript, `output: 'export'`) on **Firebase Hosting**, with Firestore, Firebase Auth (Google) and Storage. No App Hosting and no Cloud Functions.
- Dynamic content: pages read Firestore in the browser, so admin edits show up live with no redeploy. No GitHub: deploys run locally with `npm run deploy` (build, then `firebase deploy`), and re-running it after adding a game gives that game pre-rendered HTML for SEO.
- Languages: English and Arabic (RTL), with URLs `/en/...` and `/ar/...`.
- Admin: one Google account, allowlisted by email in the security rules.
- Brand: keep the current logo; refresh the colors and type (design direction is approved before the build).
- Firebase: create a new project. The free Spark plan is enough; Storage may need Blaze on newer projects, and if so it still costs $0 within the free quota.

## Pages
- `/` Home: hero, featured games, studio intro, contact.
- `/games` Games grid.
- `/games/[slug]` Game page: trailer, screenshots, store badges, features.
- `/games/[slug]/privacy` and `/games/[slug]/terms`: per-game legal pages, edited in the admin panel.
- `/about` Studio and team.
- `/admin` Games CRUD: bilingual fields, image upload, published/draft.
- Root `app-ads.txt` must stay served at the same URL (AdMob).
- Redirects: old `/ColorHex/privacy.html` and `/ColorHex/termsAndConditions.html` go to the new URLs, because the app stores link to them.

## Data (Firestore)
- `games/{slug}`: `title{en,ar}`, `tagline{en,ar}`, `description{en,ar}`, `icon`, `screenshots[]`, `trailerUrl`, `playStoreUrl`, `appStoreUrl`, `privacy{en,ar}`, `terms{en,ar}`, `featured`, `published`, `order`.
- `settings/site`: hero text, contact email, social links.
- Rules: public read where `published == true`; writes only for the allowlisted admin email.

## Phases
1. **Setup**: create the Firebase project, scaffold Next.js, add `firebase.json` (Hosting with redirects) and a `deploy` script.
2. **Design**: propose a direction (critique, then mock, then your approval), keeping the logo.
3. **Public site**: pages above, i18n with RTL, SEO metadata, sitemap, OG images.
4. **Admin**: Google sign-in, games CRUD, image upload to Storage.
5. **Migrate**: move ColorHex content and its privacy/terms in, and add the redirects.
6. **Cutover**: add tasliastudio.tech as a custom domain in Firebase Hosting, update DNS, verify `app-ads.txt` and the legal URLs, then remove the GitHub remote and the GitHub Pages site.

Skipped: blog, contact form, newsletter. Each is a small addition later (another Firestore collection) if needed.

## Needs from you
- Firebase project creation in your Google account.
- DNS access for tasliastudio.tech at cutover.
- The admin Google email.
- Game list beyond ColorHex: store links, screenshots, trailers.
