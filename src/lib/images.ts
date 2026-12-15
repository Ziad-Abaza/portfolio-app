import type { ImageMetadata } from 'astro';

const projectImages = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/images/**/*.{webp,png,jpg,jpeg,avif}',
  { eager: true }
);

/**
 * Resolves a project image path (e.g. `images/projects/coffeeos/card.webp`)
 * to its `astro:assets` ImageMetadata so `<Image>` can generate responsive sizes.
 */
export function resolveProjectImage(src: string): ImageMetadata | null {
  const clean = src.replace(/^\/+/, '');
  const key = `/src/assets/${clean}`;
  return projectImages[key]?.default ?? null;
}
