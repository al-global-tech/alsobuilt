import fs from 'node:fs';
import path from 'node:path';
import type { CatalogIndex } from './types';

/** Build-time only: the catalog that `scripts/build-index.mjs` wrote. */
export const loadCatalog = (): CatalogIndex =>
  JSON.parse(fs.readFileSync(path.resolve(process.cwd(), 'public', 'index.json'), 'utf8'));
