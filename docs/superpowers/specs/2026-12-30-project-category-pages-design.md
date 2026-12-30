# Project and category pages

**Why:** the site is one page, so searches can't land on a listing, and authors have no link of their own to share.

**Approaches:** static pages built from the YAML at deploy (chosen: fast, crawlable, no server); hand-written pages (would fall behind); rendering per request (adds a server for no gain).

**Design**
- `/<category>/`: name, description, count, "Check your idea" link, every listing (most stars first), links to other categories.
- `/<category>/<slug>/`: name, tagline, links it has, form/AI/license/stage/stack/tags, up to 5 closest alternatives from any category, "Check your idea", README badge.
- Home page names link to the project page; the README badge points there.
- Own title, description and canonical address per page; `sitemap.xml`; `robots.txt`.
- Visits and outbound clicks counted as on the home page.

**Non-goals:** accounts, comments, reviews, per-project share images.
