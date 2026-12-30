# Project and Category Pages Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:executing-plans.

**Goal:** A static page per category and per listing.
**Architecture:** Astro dynamic routes reading `public/index.json`; shared helpers in `src/lib/pages.ts`.
**Tech Stack:** Astro 7, node:test over `dist/`. No new dependencies.
**Spec:** docs/superpowers/specs/2026-12-30-project-category-pages-design.md

## Global Constraints
- Paths: `/<category>/` and `/<category>/<slug>/`. Up to 5 alternatives. Existing dark theme.

## Review Focus
- Store-only app: no "★ 0", no GitHub button.
- A listing never appears as its own alternative; zero-overlap entries are left out.
- Category with one listing still builds.
- Quotes and `&` in names/taglines stay escaped.
- Same slug in two categories yields two pages.

### Task 1: Pages, sitemap, robots
**Files:** create `src/lib/pages.ts`, `src/layouts/ListingLayout.astro`, `src/pages/[category]/index.astro`, `src/pages/[category]/[slug].astro`, `src/pages/sitemap.xml.ts`, `public/robots.txt`, `tests/pages.test.mjs`; modify `src/layouts/BaseLayout.astro` (`path` prop), `package.json` (`test`).
**Produces:** `categoryPath(slug)`, `projectPath(v)`, `closestAlternatives(v, all, limit=5): {variant, shared: string[], overlap: number}[]`.
- [ ] Test over `dist/`: a page per category and listing; canonical matches path; sitemap lists all; store-only page has no `★`; no self-alternative; at most 5.
- [ ] Run, see it fail. Implement. `npm run build && npm test` passes. Commit.

### Task 2: Links to the new pages
**Files:** modify `src/components/OpenHub.svelte` (name links use `projectPath`), `src/components/ListProject.svelte` (badge and duplicate link), `README.md`.
- [ ] Test: home HTML links to a project page. Implement, pass, commit.
