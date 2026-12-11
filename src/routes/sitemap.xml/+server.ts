import { absoluteUrl } from '$lib/content/seo';

// The sitemap search engines (Google, Bing, and through Bing ChatGPT search and
// Copilot) read to find every public page; robots.txt points to it. Prerendered
// at build time. No <lastmod>: the build date is not the date a page's content
// changed, and a wrong date is worse than none.
// Add a route here when a public page is added. Plan: docs/ai-search-plan.md, Phase 1.
export const prerender = true;

const paths = [
	'/',
	'/patients',
	'/clinicians',
	'/partners',
	'/shop',
	'/support',
	'/privacy-policy',
	'/terms-of-service',
	'/shipping-policy'
];

export const GET = () => {
	const urls = paths.map((path) => `  <url><loc>${absoluteUrl(path)}</loc></url>`).join('\n');
	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
	return new Response(body, { headers: { 'content-type': 'application/xml' } });
};
