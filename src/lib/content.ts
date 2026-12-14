import { getCollection, getEntry } from 'astro:content';

/**
 * Single data-access layer (R-38).
 * Pages and components query content exclusively through these helpers.
 */
export async function getSiteConfig() {
  const entry = await getEntry('site', 'site');
  if (!entry) {
    throw new Error('Missing site configuration in src/data/site.json');
  }
  return entry.data;
}

export async function getExperienceEntries() {
  const entries = await getCollection('experience');
  return entries.map((entry) => ({
    id: entry.id,
    ...entry.data,
  }));
}

export async function getProjects() {
  const entries = await getCollection('projects');
  return entries
    .map((entry) => ({
      slug: entry.id,
      ...entry.data,
    }))
    .sort((a, b) => a.order - b.order);
}
