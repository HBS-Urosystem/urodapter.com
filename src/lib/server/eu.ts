// The 27 member states of the European Union, as ISO 3166-1 alpha-2 codes —
// the form Netlify reports a visitor's country in (`context.geo.country.code`).
// Greece is "GR" here (ISO), not the "EL" the EU itself uses.
const EU_COUNTRIES = new Set([
	'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE',
	'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE'
]);

export const isEuCountry = (code: string | undefined | null): boolean =>
	!!code && EU_COUNTRIES.has(code.toUpperCase());
