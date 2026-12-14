import { getCollection, getEntry } from 'astro:content';
import type { Locale } from '../i18n';

/**
 * Single data-access layer (R-38).
 * Pages and components query content exclusively through these helpers.
 */
export async function getSiteConfig(locale: Locale = 'en') {
  const entry = locale === 'ar'
    ? await getEntry('siteAr', 'site')
    : await getEntry('site', 'site');
  if (!entry) {
    throw new Error(`Missing ${locale} site configuration`);
  }
  return entry.data;
}

export async function getExperienceEntries(locale: Locale = 'en') {
  const entries = locale === 'ar'
    ? await getCollection('experienceAr')
    : await getCollection('experience');
  return entries.map((entry) => ({
    id: entry.id,
    ...entry.data,
  }));
}

export async function getProjects(locale: Locale = 'en') {
  const entries = locale === 'ar'
    ? await getCollection('projectsAr')
    : await getCollection('projects');
  return entries
    .map((entry) => ({
      slug: entry.id,
      ...entry.data,
    }))
    .sort((a, b) => a.order - b.order);
}
