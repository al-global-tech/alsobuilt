// Runs against the built site: `npm run build && npm test`.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const catalog = JSON.parse(fs.readFileSync('public/index.json', 'utf8'));
const SITE = (process.env.SITE_URL || 'https://alsobuilt.pages.dev').replace(/\/+$/, '');
const html = (path) => fs.readFileSync(`dist${path}index.html`, 'utf8');
const projectPath = (v) => `/${v.category}/${v.slug}/`;
const paths = [
  ...catalog.categories.map((c) => `/${c.slug}/`),
  ...catalog.variants.map(projectPath)
];

test('every category and listing has a page with its own canonical address', () => {
  for (const path of paths) {
    assert.ok(html(path).includes(`<link rel="canonical" href="${SITE}${path}"`), path);
  }
});

test('page titles are unique', () => {
  const titles = paths.map((p) => html(p).match(/<title>(.*?)<\/title>/)[1]);
  assert.equal(new Set(titles).size, titles.length);
});

test('sitemap lists the home page and every page; robots points to it', () => {
  const xml = fs.readFileSync('dist/sitemap.xml', 'utf8');
  for (const path of ['/', ...paths]) assert.ok(xml.includes(`<loc>${SITE}${path}</loc>`), path);
  assert.match(fs.readFileSync('dist/robots.txt', 'utf8'), /Sitemap: https:\/\/\S+\/sitemap\.xml/);
});

test('store-only apps show no star count or GitHub button', () => {
  const apps = catalog.variants.filter((v) => !v.repo);
  assert.ok(apps.length > 0);
  for (const app of apps) {
    const main = html(projectPath(app)).split('data-alternatives')[0];
    assert.ok(!main.includes('★'), app.slug);
    assert.ok(!main.includes('data-source="github"'), app.slug);
  }
});

test('alternatives: at most five, never the listing itself', () => {
  for (const v of catalog.variants) {
    const links = [...html(projectPath(v)).matchAll(/data-alternative href="([^"]+)"/g)].map((m) => m[1]);
    assert.ok(links.length <= 5, v.slug);
    assert.ok(!links.includes(projectPath(v)), v.slug);
  }
});

test('home page links to project pages', () => {
  assert.ok(catalog.variants.some((v) => html('/').includes(`href="${projectPath(v)}"`)));
});
