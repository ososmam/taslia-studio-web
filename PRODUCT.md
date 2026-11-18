# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js (App Router, TypeScript, static export) on Firebase Hosting, with Firestore, Firebase Auth (Google) and Storage. No GitHub, no App Hosting, no Cloud Functions. Deploys run locally.

## Users

- Players who find a Taslia game and want to download it, or need its privacy, terms or support page.
- Publishers and partners judging whether the studio is credible.
- Store and ad reviewers (Apple, Google, AdMob) checking legal pages, `app-ads.txt` and the support contact.
- Future hires looking at the studio.
- One admin (the owner) managing games through `/admin`.

## Product Purpose

The public front of Taslia Studio, a mobile games studio making hyper-casual games for the whole family. It shows the games, sends players to the stores, hosts each game's legal pages, and lets the owner manage everything without touching code.

## Operating Context

- Domain: www.tasliastudio.tech. Support email: support@tasliastudio.tech.
- `app-ads.txt` must be served at the domain root (AdMob).
- The legacy URLs `/ColorHex/privacy.html` and `/ColorHex/termsAndConditions.html` are linked from the stores and must redirect.
- Catalog: 2–5 games (ColorHex first; the rest are added in the admin panel).

## Capabilities and Constraints

- Bilingual English and Arabic, with full RTL support.
- Content is stored in Firestore and edited in the admin panel; public pages read it live.
- Must look complete with as few as 1–2 games.

## Brand Commitments

- Name: Taslia Studio. Keep the existing logo: a red rounded tile with a white geometric "TASLIA" wordmark and a black "STUDIO" (assets/img/favicons, assets/img/icons).
- Existing header art: playful scattered geometric shapes (assets/img/illustrations/WebHeader.png).
- Voice: playful and family-friendly, punchier than before. Current tagline: "Your gate to Entertainment".

## Evidence on Hand

- ColorHex: art at assets/img/illustrations/ColorHexweb.png, plus privacy and terms pages.
- No testimonials, download counts, press or awards are on hand. Do not invent any.

## Product Principles

1. Players first: getting to a game's store page or its privacy/support page takes one click.
2. Look credible with a small catalog: never pad the site with filler.
3. Every public page works fully in Arabic.
4. The owner manages content without a developer.
