import { dev } from '$app/environment';
import { isEuCountry } from '$lib/server/eu';
import type { PageServerLoad } from './$types';

// Visitors from the EU see the pack price with 27% VAT included (owner
// direction 2026-11-26). The country comes from Netlify's geolocation of the
// request (`platform.context.geo`), so the page is rendered per request and
// must not be cached and shared between visitors.
// In `vite dev` there is no Netlify context: `/shop?country=HU` (or `US`) simulates one.
export const load: PageServerLoad = ({ platform, url, setHeaders }) => {
	setHeaders({ 'cache-control': 'private, no-store' });

	const geo = (platform as { context?: { geo?: { country?: { code?: string } } } } | undefined)
		?.context?.geo;
	const country = (dev && url.searchParams.get('country')) || geo?.country?.code;

	// Visitors from the USA see the US shipping rates (owner direction 2026-12-05).
	return { eu: isEuCountry(country), us: country === 'US' };
};
