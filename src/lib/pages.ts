import { computeOverlap } from './similarity';
import type { Variant } from './types';

export const categoryPath = (slug: string): string => `/${slug}/`;

export const projectPath = (v: Pick<Variant, 'category' | 'slug'>): string => `/${v.category}/${v.slug}/`;

export interface Alternative {
  variant: Variant;
  shared: string[];
  overlap: number;
}

/** The listings most like `v`, from any category. Entries with nothing in common are left out. */
export function closestAlternatives(v: Variant, all: Variant[], limit = 5): Alternative[] {
  const traits = new Set(v.traits);
  return all
    .filter((o) => !(o.slug === v.slug && o.category === v.category))
    .map((o) => ({
      variant: o,
      shared: o.traits.filter((t) => traits.has(t)),
      // A shared category counts for something: tags alone pair unrelated kinds of tool.
      overlap: computeOverlap(o, v.tagline, traits) + (o.category === v.category ? 15 : 0)
    }))
    .filter((a) => a.overlap > 15)
    .sort((a, b) => b.overlap - a.overlap || b.variant.stars - a.variant.stars)
    .slice(0, limit);
}
