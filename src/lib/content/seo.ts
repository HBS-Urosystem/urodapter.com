// Search and AI-answer metadata: page titles and descriptions, the share
// image, and the structured data (JSON-LD) every page carries.
// Plan: docs/ai-search-plan.md, Phase 1 (built 2026-12-12).
//
// Every page's JSON-LD is one @graph that starts with the same four nodes —
// the maker (Organization), this website (WebSite), the device
// (Product + MedicalDevice) and the medical reviewer (Person) — with stable @ids, so search engines and AI
// systems can join the pages into one entity: "UroDapter, made by
// UroSystem Zrt., also sold as iAluadapter and MID-ii". Each page then adds
// its own WebPage node (and, where relevant, a video, FAQ or product offer)
// that points back at those @ids.
//
// Claims are never strengthened here either: the page names and descriptions
// below are the ones the pages already carried before this change.

import { withdrawalTermsHref } from '$lib/content/legal';
import { shop, shownPrice } from '$lib/content/shop';
import { siteFooter } from '$lib/content/site';

/** The canonical origin. Since the new site went live, urodapter.com redirects
 *  (301) to www.urodapter.com (checked 2026-12-21). If that is ever reversed,
 *  change this line and the Sitemap line of static/robots.txt. */
export const siteUrl = 'https://www.urodapter.com';

/** An absolute URL on this site, for canonical links, Open Graph and JSON-LD. */
export const absoluteUrl = (path: string): string => new URL(path, siteUrl).href;

/** The share image (Open Graph / link previews): the product on the brand's
 *  deep blue, 1200×630, no text — so no claim travels with a shared link. */
export const shareImage = {
	path: '/og-image.jpg',
	width: 1200,
	height: 630,
	alt: 'The UroDapter® syringe adapter'
};

export const siteName = 'UroDapter®';

const ids = {
	organization: `${siteUrl}/#organization`,
	website: `${siteUrl}/#website`,
	device: `${siteUrl}/#urodapter`,
	medicalReviewer: `${siteUrl}/#medical-reviewer`
};

/** A reference to another node of the graph. */
export const ref = (id: string) => ({ '@id': id });

/** The one description of the device that every page's structured data uses:
 *  the home page's sentence, approved by the client as the single wording
 *  (decision D3 of docs/ai-search-plan.md, client task #29, 2026-12-12). */
export const deviceDescription =
	'A sterile, single-use syringe adapter that allows medication to be delivered into the bladder without inserting a catheter.';

const organization = {
	'@type': 'Organization',
	'@id': ids.organization,
	name: 'UroSystem Zrt.',
	alternateName: 'UroSystem Ltd.',
	url: 'https://www.urosystem.com',
	// The maker's own logo and official profiles, exactly as urosystem.com
	// declares them in its own structured data (urosystem.kit1,
	// src/routes/+layout.svelte; plan item 3, client task #31, 2026-12-12).
	// The Facebook, Instagram and Twitter links there are commented out in
	// that site's header and footer, so they are not listed here.
	logo: 'https://www.urosystem.com/android-chrome-512x512.png',
	sameAs: ['https://www.youtube.com/@urosystemltd3699', 'https://www.linkedin.com/company/urosystem-inc'],
	// The data controller's address in the Privacy Policy (content/legal.ts).
	address: {
		'@type': 'PostalAddress',
		streetAddress: '26 Szent István park',
		postalCode: '1137',
		addressLocality: 'Budapest',
		addressCountry: 'HU'
	}
};

const website = {
	'@type': 'WebSite',
	'@id': ids.website,
	url: `${siteUrl}/`,
	name: siteName,
	inLanguage: 'en',
	publisher: ref(ids.organization)
};

const device = {
	// Product for brand/manufacturer, MedicalDevice for what it is.
	'@type': ['Product', 'MedicalDevice'],
	'@id': ids.device,
	name: 'UroDapter',
	// The same product under other names (Support Center FAQ, content/support.ts).
	alternateName: ['UroDapter®', 'iAluadapter', 'MID-ii'],
	description: deviceDescription,
	url: `${siteUrl}/`,
	image: absoluteUrl(shareImage.path),
	brand: { '@type': 'Brand', name: 'UroDapter' },
	manufacturer: ref(ids.organization),
	// The regulatory status exactly as the site footer states it (client task
	// #29, 2026-12-12): "FDA listed", never "approved" or "cleared".
	additionalProperty: { '@type': 'PropertyValue', name: 'Regulatory status', value: siteFooter.regulatory }
};

type Node = Record<string, unknown>;

/** A page node: its @id is the page URL + #webpage. */
export const webPage = (
	path: string,
	{
		type = 'MedicalWebPage',
		name,
		description,
		audience,
		aboutDevice = true,
		extra = {}
	}: {
		type?: string;
		name: string;
		description: string;
		audience?: Node;
		aboutDevice?: boolean;
		extra?: Node;
	}
): Node => {
	const url = absoluteUrl(path);
	return {
		'@type': type,
		'@id': `${url}#webpage`,
		url,
		name,
		description,
		inLanguage: 'en',
		isPartOf: ref(ids.website),
		publisher: ref(ids.organization),
		...(aboutDevice ? { about: ref(ids.device) } : {}),
		...(audience ? { audience } : {}),
		reviewedBy: ref(ids.medicalReviewer),
		lastReviewed: review.date,
		...extra
	};
};

/** The medical reviewer who read every page (client task #30); each page's
 *  `reviewedBy` points here. The site footer shows the same line. */
const review = siteFooter.medicalReview;
const medicalReviewer = {
	'@type': 'Person',
	'@id': ids.medicalReviewer,
	name: review.name,
	honorificSuffix: review.credentials,
	jobTitle: 'Chief Medical Officer',
	hasOccupation: { '@type': 'Occupation', name: 'Urologist' }
};

/** The full `<script type="application/ld+json">` element for a page: the four
 *  shared nodes, then the page's own. `<` is escaped so no text can close the
 *  script element early. */
export const jsonLdScript = (nodes: Node[]): string =>
	'<script type="application/ld+json">' +
	JSON.stringify({ '@context': 'https://schema.org', '@graph': [organization, website, device, medicalReviewer, ...nodes] }).replace(
		/</g,
		'\\u003c'
	) +
	'</' +
	'script>';

export const graphIds = ids;

// ---------------------------------------------------------------------------
// Per-page metadata. `title` / `description` are the <title> and meta
// description (and the Open Graph title/description); `name` / `summary` are
// the page node's name and description in the structured data. All wording is
// carried over unchanged from the pages' earlier <svelte:head> blocks.

export const homeMeta = {
	title: 'UroDapter® — Catheter-Free Bladder Instillation',
	description:
		'UroDapter® is a sterile, single-use syringe adapter: a simple way to perform bladder instillations without catheterization. 2,000,000+ products sold worldwide.',
	name: 'UroDapter® — Catheter-Free Bladder Instillation',
	summary:
		'A simple way to perform bladder instillations without catheterization, for patients, clinicians and distributors.',
	video: {
		'@type': 'VideoObject',
		'@id': `${siteUrl}/#animation`,
		name: 'How UroDapter® works',
		description: 'A 30-second animation showing catheter-free bladder instillation with UroDapter®.',
		thumbnailUrl: absoluteUrl('/urodapter-animation-poster.webp'),
		contentUrl: absoluteUrl('/urodapter-animation.mp4'),
		duration: 'PT30S',
		// The client's file is Urodapter_anim_30sec_EN_230309.mp4: dated 2023-03-09.
		uploadDate: '2023-03-09'
	}
};

export const patientsMeta = {
	title: 'For Patients — Catheter-Free Bladder Instillation | UroDapter®',
	description:
		'UroDapter® is designed to allow bladder instillation without catheterization — a catheter-free approach that may make repeated treatments more comfortable, less stressful and easier to manage.',
	name: 'UroDapter® for Patients — Catheter-Free Bladder Instillation',
	summary:
		'Why patients choose UroDapter® for bladder instillation without a catheter: benefits, patient experiences and the clinical evidence.',
	audience: { '@type': 'Patient' }
};

export const cliniciansMeta = {
	title: 'For Clinicians — Catheter-Free Bladder Instillation | UroDapter®',
	description:
		'A better bladder instillation experience without changing your practice: the clinical value of UroDapter®, what the published evidence shows, and how it fits into your existing workflow.',
	name: 'UroDapter® for Clinicians — Catheter-Free Bladder Instillation',
	summary:
		'The clinical value of catheter-free bladder instillation, what the evidence shows, who uses it, and how UroDapter® fits into an existing instillation workflow.',
	audience: { '@type': 'MedicalAudience', audienceType: 'Clinician' }
};

export const partnersMeta = {
	title: 'For Distributors — Partnership Opportunities | UroDapter®',
	description:
		'UroDapter® is CE-marked and FDA-listed, with 2,000,000+ products sold worldwide — a differentiated addition to your urology portfolio. Partnership detail is in preparation.',
	name: 'UroDapter® for Distributors — Partnership Opportunities',
	audience: { '@type': 'BusinessAudience', audienceType: 'Distributor' }
};

/** A VideoObject for a YouTube video the page embeds. `facts` (upload date,
 *  ISO 8601 duration) come from YouTube; `name` and `description` are the
 *  page's own words for the video, never the YouTube description (see
 *  `videos.youtubeFacts` in content/support.ts). */
export const youtubeVideo = ({
	href,
	name,
	description,
	facts
}: {
	href: string;
	name: string;
	description: string;
	facts: { uploadDate: string; duration: string };
}): Node => {
	const id = new URL(href).searchParams.get('v');
	if (!id) throw new Error(`Not a YouTube watch URL: ${href}`);
	return {
		'@type': 'VideoObject',
		'@id': `${siteUrl}/support#video-${id}`,
		name,
		description,
		thumbnailUrl: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
		uploadDate: facts.uploadDate,
		duration: facts.duration,
		url: `https://www.youtube.com/watch?v=${id}`,
		embedUrl: `https://www.youtube.com/embed/${id}`,
		about: ref(ids.device)
	};
};

export const supportMeta = {
	title: 'Support Center — Instructions, Evidence, Videos, FAQ | UroDapter®',
	description:
		'The UroDapter® Support Center: Instructions For Use, Tips & Tricks, the Web App, clinical publications, testimonials, videos, answers to frequent questions and a direct line to the UroDapter® team.',
	name: 'UroDapter® Support Center'
};

export const shopMeta = {
	title: 'Webshop — Buy UroDapter® | UroDapter®',
	/** The price is the one the visitor sees (with VAT for EU visitors). */
	description: (price: string) =>
		`Buy UroDapter® directly from UroSystem: packs of 10 sterile, single-use syringe adapters, ${price} per pack, sent by registered priority mail. Shipping, delivery times and your right of withdrawal.`,
	name: 'Webshop — Buy UroDapter®',
	productName: 'UroDapter® · pack of 10',
	productId: `${siteUrl}/shop#product`
};

/** EU member states (ISO 3166-1 alpha-2): the countries the 27% VAT rule of
 *  content/shop.ts covers. */
const euCountries = [
	'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE',
	'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE'
];

// Where the shop ships, as set in the Shopify admin (Settings → Shipping and
// delivery → Markets; read 2026-12-14, client task #33). Every market below
// ships by registered priority mail at €10 for 1 pack, as the /shop page says.
// The only country the shop does not ship to is Russia: it sits only in the
// parent market "International", whose own shipping is "Not shipping". Update
// these lists when the Shopify markets change. Codes are ISO 3166-1 alpha-2, as
// structured data requires: Shopify's separate Ascension Island (AC) and
// Tristan da Cunha (TA) are covered by SH (St Helena, Ascension and Tristan da
// Cunha), and Kosovo (XK, not an ISO code) is left out.

/** Shopify markets "European Union (excluding Hungary), Albania, Andorra, and
 *  others" and "Magyarország": the shop's "European countries" delivery row. */
const europeanCountries = [
	'AD', 'AL', 'AM', 'AT', 'AX', 'BA', 'BE', 'BG', 'BY', 'CH', 'CY', 'CZ', 'DE', 'DK', 'EE', 'ES',
	'FI', 'FO', 'FR', 'GB', 'GE', 'GG', 'GI', 'GL', 'GP', 'GR', 'HR', 'HU', 'IE', 'IM', 'IS', 'IT',
	'JE', 'LI', 'LT', 'LU', 'LV', 'MC', 'MD', 'ME', 'MK', 'MT', 'NL', 'NO', 'PL', 'PT', 'RE', 'RO',
	'RS', 'SE', 'SI', 'SJ', 'SK', 'SM', 'TR', 'UA', 'VA', 'YT'
];

/** Shopify market "Afghanistan, Algeria, Angola, Anguilla, and others": the
 *  shop's "Other countries" delivery row. */
const otherCountries = [
	'AE', 'AF', 'AG', 'AI', 'AO', 'AR', 'AU', 'AW', 'AZ', 'BB', 'BD', 'BF', 'BH', 'BI', 'BJ',
	'BL', 'BM', 'BN', 'BO', 'BQ', 'BR', 'BS', 'BT', 'BW', 'BZ', 'CA', 'CC', 'CD', 'CF', 'CG', 'CI',
	'CK', 'CL', 'CM', 'CN', 'CO', 'CR', 'CV', 'CW', 'CX', 'DJ', 'DM', 'DO', 'DZ', 'EC', 'EG', 'EH',
	'ER', 'ET', 'FJ', 'FK', 'GA', 'GD', 'GF', 'GH', 'GM', 'GN', 'GQ', 'GS', 'GT', 'GW', 'GY', 'HK',
	'HN', 'HT', 'ID', 'IL', 'IN', 'IO', 'IQ', 'JM', 'JO', 'JP', 'KE', 'KG', 'KH', 'KI', 'KM', 'KN',
	'KR', 'KW', 'KY', 'KZ', 'LA', 'LB', 'LC', 'LK', 'LR', 'LS', 'LY', 'MA', 'MF', 'MG', 'ML', 'MM',
	'MN', 'MO', 'MQ', 'MR', 'MS', 'MU', 'MV', 'MW', 'MX', 'MY', 'MZ', 'NA', 'NC', 'NE', 'NF', 'NG',
	'NI', 'NP', 'NR', 'NU', 'NZ', 'OM', 'PA', 'PE', 'PF', 'PG', 'PH', 'PK', 'PM', 'PN', 'PS', 'PY',
	'QA', 'RW', 'SA', 'SB', 'SC', 'SD', 'SG', 'SH', 'SL', 'SN', 'SO', 'SR', 'SS', 'ST', 'SV', 'SX',
	'SZ', 'TC', 'TD', 'TF', 'TG', 'TH', 'TJ', 'TK', 'TL', 'TM', 'TN', 'TO', 'TT', 'TV', 'TW',
	'TZ', 'UG', 'UM', 'UY', 'UZ', 'VC', 'VE', 'VG', 'VN', 'VU', 'WF', 'WS', 'YE', 'ZA', 'ZM', 'ZW'
];

/** The shop's 19-day delivery row, which names these ten countries; it takes
 *  precedence over the market they are in (four European, six other). */
const longDeliveryCountries = ['AM', 'AZ', 'GE', 'KZ', 'KG', 'MD', 'TJ', 'TM', 'UA', 'UZ'];
const longDeliveryLabel = shop.info.delivery.rows.find((r) => r.value === '19 days')?.label ?? '';
if (longDeliveryLabel.split(', ').length !== longDeliveryCountries.length)
	throw new Error('content/shop.ts: the 19-day delivery row no longer lists the ten countries of seo.ts');

/** The estimated delivery time of a row of the shop's "Delivery time" card, in
 *  calendar days ("12 days" → 12). */
const deliveryDays = (label: string): number => {
	const row = shop.info.delivery.rows.find((r) => r.label === label);
	if (!row) throw new Error(`content/shop.ts has no delivery row "${label}"`);
	return parseInt(row.value, 10);
};

/** One shipping option of the offer: the rate for one pack (the offer's unit)
 *  and the shop's single delivery estimate for those countries. */
const shippingDetails = (countries: string[], rate: number, days: number) => ({
	'@type': 'OfferShippingDetails',
	shippingDestination: countries.map((addressCountry) => ({ '@type': 'DefinedRegion', addressCountry })),
	shippingRate: { '@type': 'MonetaryAmount', value: rate, currency: 'EUR' },
	deliveryTime: {
		'@type': 'ShippingDeliveryTime',
		// The shop gives one estimate per region, not a range.
		transitTime: { '@type': 'QuantitativeValue', minValue: days, maxValue: days, unitCode: 'DAY' }
	}
});

const without = (list: string[], remove: string[]) => list.filter((c) => !remove.includes(c));

/** Stock, shipping and returns for the /shop offer (plan item 5; client task
 *  #33, 2026-12-12: always in stock; shipping as on /shop; returns as in the
 *  Terms of Service). Facts come from content/shop.ts, content/legal.ts and
 *  the Shopify markets above:
 *  · shipping, one pack: €10 everywhere (+27% VAT only for EU destinations,
 *    shown to EU visitors like the price), to the USA €10 by UPS; delivery
 *    12 days to European countries, 10 to the USA, 19 to the ten countries the
 *    shop names, 15 to other countries;
 *  · returns (Terms, "Returns and Right of Withdrawal"): 30 days from receipt
 *    for every customer, by post, return label at the seller's cost, full
 *    refund including standard delivery; opened sterile packs are excluded, so
 *    only new (unopened) packs are returnable. */
export const shopOfferDetails = (eu: boolean) => {
	const rate = shop.buy.shippingRates[0].price;
	const europe = deliveryDays('European countries');
	return {
		availability: 'https://schema.org/InStock',
		itemCondition: 'https://schema.org/NewCondition',
		shippingDetails: [
			shippingDetails(euCountries, shownPrice(rate, eu), europe),
			shippingDetails(without(europeanCountries, [...euCountries, ...longDeliveryCountries]), rate, europe),
			shippingDetails(longDeliveryCountries, rate, deliveryDays(longDeliveryLabel)),
			shippingDetails(without(otherCountries, longDeliveryCountries), rate, deliveryDays('Other countries')),
			shippingDetails(['US'], shop.buy.shippingRatesUs[0].price, deliveryDays('USA'))
		],
		hasMerchantReturnPolicy: {
			'@type': 'MerchantReturnPolicy',
			applicableCountry: [...europeanCountries, ...otherCountries, 'US'],
			returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
			merchantReturnDays: 30,
			returnMethod: 'https://schema.org/ReturnByMail',
			returnFees: 'https://schema.org/FreeReturn',
			refundType: 'https://schema.org/FullRefund',
			itemCondition: 'https://schema.org/NewCondition',
			merchantReturnLink: absoluteUrl(withdrawalTermsHref)
		}
	};
};
