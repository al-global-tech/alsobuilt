import type { APIRoute } from 'astro';
import { loadCatalog } from '../lib/catalog';
import { categoryPath, projectPath } from '../lib/pages';
import { SITE_URL } from '../lib/site';

export const GET: APIRoute = () => {
  const { categories, variants } = loadCatalog();
  const paths = ['/', ...categories.map((c) => categoryPath(c.slug)), ...variants.map(projectPath)];
  const urls = paths.map((p) => `  <url><loc>${SITE_URL}${p}</loc></url>`).join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } }
  );
};
