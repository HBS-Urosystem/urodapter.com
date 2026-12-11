// Search and AI-answer metadata: page titles and descriptions, the share
// image, and the structured data (JSON-LD) every page carries.
// Plan: docs/ai-search-plan.md, Phase 1 (built 2026-12-12).
//
// Every page's JSON-LD is one @graph that starts with the same three nodes —
// the maker (Organization), this website (WebSite) and the device
// (Product + MedicalDevice) — with stable @ids, so search engines and AI
// systems can join the pages into one entity: "UroDapter, made by
// UroSystem Zrt., also sold as iAluadapter and MID-ii". Each page then adds
// its own WebPage node (and, where relevant, a video, FAQ or product offer)
// that points back at those @ids.
//
// Claims are never strengthened here either: the page names and descriptions
// below are the ones the pages already carried before this change.

/** The canonical origin. The domain answers on the bare host today
 *  (www.urodapter.com redirects to urodapter.com, checked 2026-12-12); change
 *  this one line if that is ever reversed. */
export const siteUrl = 'https://urodapter.com';

/** An absolute URL on this site, for canonical links, Open Graph and JSON-LD. */
export const absoluteUrl = (path: string): string => new URL(path, siteUrl).href;

/** The share image (Open Graph / link previews): the product on the brand's
 *  deep blue, 1200×630, no text — so no claim travels with a shared link. */
export const shareImage = {
	path: '/og-image.jpg',
	width: 1200,
	height: 630,
	alt: 'The UroDapter syringe adapter'
};

export const siteName = 'UroDapter®';

const ids = {
	organization: `${siteUrl}/#organization`,
	website: `${siteUrl}/#website`,
	device: `${siteUrl}/#urodapter`
};

/** A reference to another node of the graph. */
export const ref = (id: string) => ({ '@id': id });

/** The one description of the device that every page's structured data uses.
 *  TODO(client): decision D3 of docs/ai-search-plan.md — until the client
 *  approves a single wording, this is the home page's existing description. */
export const deviceDescription =
	'A sterile, single-use syringe adapter that allows medication to be delivered into the bladder without inserting a catheter.';

const organization = {
	'@type': 'Organization',
	'@id': ids.organization,
	name: 'UroSystem Zrt.',
	alternateName: 'UroSystem Ltd.',
	url: 'https://www.urosystem.com',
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
	manufacturer: ref(ids.organization)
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
		...extra
	};
};

/** The full `<script type="application/ld+json">` element for a page: the three
 *  shared nodes, then the page's own. `<` is escaped so no text can close the
 *  script element early. */
export const jsonLdScript = (nodes: Node[]): string =>
	'<script type="application/ld+json">' +
	JSON.stringify({ '@context': 'https://schema.org', '@graph': [organization, website, device, ...nodes] }).replace(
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
		'UroDapter is a sterile, single-use syringe adapter: a simple way to perform bladder instillations without catheterization. Used in more than 1,000,000 procedures worldwide.',
	name: 'UroDapter® — Catheter-Free Bladder Instillation',
	summary:
		'A simple way to perform bladder instillations without catheterization, for patients, clinicians and distributors.',
	video: {
		'@type': 'VideoObject',
		'@id': `${siteUrl}/#animation`,
		name: 'How UroDapter works',
		description: 'A 30-second animation showing catheter-free bladder instillation with UroDapter.',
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
		'UroDapter is designed to allow bladder instillation without catheterization — a catheter-free approach that may make repeated treatments more comfortable, less stressful and easier to manage.',
	name: 'UroDapter for Patients — Catheter-Free Bladder Instillation',
	summary:
		'Why patients choose UroDapter for bladder instillation without a catheter: benefits, patient experiences and the clinical evidence.',
	audience: { '@type': 'Patient' }
};

export const cliniciansMeta = {
	title: 'For Clinicians — Catheter-Free Bladder Instillation | UroDapter®',
	description:
		'A better bladder instillation experience without changing your practice: the clinical value of UroDapter, what the published evidence shows, and how it fits into your existing workflow.',
	name: 'UroDapter for Clinicians — Catheter-Free Bladder Instillation',
	summary:
		'The clinical value of catheter-free bladder instillation, what the evidence shows, who uses it, and how UroDapter fits into an existing instillation workflow.',
	audience: { '@type': 'MedicalAudience', audienceType: 'Clinician' }
};

export const partnersMeta = {
	title: 'For Distributors — Partnership Opportunities | UroDapter®',
	description:
		'UroDapter® is CE-marked, FDA-listed and used in 1,000,000+ procedures — a differentiated addition to your urology portfolio. Partnership detail is in preparation.',
	name: 'UroDapter for Distributors — Partnership Opportunities',
	audience: { '@type': 'BusinessAudience', audienceType: 'Distributor' }
};

export const supportMeta = {
	title: 'Support Center — Instructions, Evidence, Videos, FAQ | UroDapter®',
	description:
		'The UroDapter® Support Center: Instructions For Use, Tips & Tricks, the Web App, clinical publications, testimonials, videos, answers to frequent questions and a direct line to the UroDapter team.',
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
