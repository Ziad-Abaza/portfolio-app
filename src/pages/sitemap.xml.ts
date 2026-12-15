import type { APIRoute } from 'astro';
import { LOCALES } from '../i18n';
import { getProjects } from '../lib/content';

export const GET: APIRoute = async ({ site }) => {
  const baseUrl = site ? site.toString().replace(/\/$/, '') : 'https://ziadhassan.dev';
  const urls: string[] = [];

  for (const locale of LOCALES) {
    urls.push(`${baseUrl}/${locale}/`);
    urls.push(`${baseUrl}/${locale}/work/`);
    const projects = await getProjects(locale);
    for (const project of projects) {
      if (project.caseStudy) {
        urls.push(`${baseUrl}/${locale}/work/${project.slug}/`);
      }
    }
  }

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}
</urlset>`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
