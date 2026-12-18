// Site chrome copy: the header navigation and the footer, shared by every page.
// Source: the "UroDapter webdesign" canvas (header and footer of every board,
// 2026-11-18) plus the client's task list of 2026-11-18 ("Feladatok – További
// ez-az", rows 6–11: UroSystem logo, Support Center,
// Webshop, Contact us, legal pages and IFU links in the footer).

import { resolve } from '$app/paths';
import type { ResolvedPathname } from '$app/types';
import { legalDocs } from '$lib/content/legal';

// The Support Center (canvas "Support Center" boards); the contact form is its
// "Help and Contact" section.
export const supportHref = resolve('/support');
export const contactHref = (resolve('/support') + '#contact') as ResolvedPathname;
/**
 * The contact form with a subject chosen in advance — `key` is one of
 * `contact.presetSubjects` in support.ts. For links whose context says what the
 * message is about; generic "Contact us" links use `contactHref`.
 */
export const contactAbout = (key: 'first-pack' | 'distribution' | 'question' | 'medical' | 'sample') =>
	(resolve('/support') + `?subject=${key}#contact`) as ResolvedPathname;
/**
 * A section of the Support Center, optionally with a query the section reads —
 * e.g. `supportAt('#experience', 'testimonials=professionals&all=1')` opens the
 * testimonials on the professionals tab, expanded.
 */
export const supportAt = (
	section: '#use' | '#evidence' | '#experience' | '#videos' | '#faq' | '#partners',
	query = ''
) => (resolve('/support') + (query ? `?${query}` : '') + section) as ResolvedPathname;
/** The Shop's two first-pack links. */
export const firstPackContactHref = contactAbout('first-pack');

export type NavLink = { href: ResolvedPathname; label: string };

export const siteNav: { links: NavLink[]; contact: NavLink } = {
	links: [
		{ href: resolve('/patients'), label: 'Patients' },
		{ href: resolve('/clinicians'), label: 'Clinicians' },
		{ href: resolve('/partners'), label: 'Distributors' },
		{ href: supportHref, label: 'Support Center' },
		// Owner direction 2026-11-21: the Webshop in the main menu, after Support.
		{ href: resolve('/shop'), label: 'Shop' }
	],
	// The contact form is a section of the Support Center ("Help and Contact").
	contact: { href: contactHref, label: 'Contact us' }
};

/** The official Instructions For Use, the same file the old urosystem.com served. */
export const ifuHref = '/docs/UroDapter_Users_Manual.pdf';

export type ExternalLink = { label: string; href: string };

export const siteFooter = {
	company: {
		// Task list row 6: the UroSystem logo replaces the UroDapter logo. Row 6 also
		// asked for a "Company" label beside it; removed 2026-11-28 because the
		// productOf line below the logo already says what the logo stands for.
		href: 'https://www.urosystem.com',
		ariaLabel: 'UroSystem Zrt., www.urosystem.com',
		productOf: 'UroDapter® is a product of UroSystem Zrt.'
	},
	// The footer's last row (2026-12-18), beside the legal documents. The year is
	// the build's (or, on /shop, the request's), so it never goes stale.
	copyright: `© ${new Date().getFullYear()} UroSystem Zrt.`,
	// The ISO 13485 sentences: owner wording 2026-12-15, the same as the home
	// page's `heroRegulatory`. Also the JSON-LD "Regulatory status" (content/seo.ts).
	regulatory:
		'CE marked · FDA listed. The quality management system behind the production complies with ISO 13485. UroSystem is an ISO 13485-certified company, too.',
	// Medical review (decision D4 of docs/ai-search-plan.md, client task #30):
	// the client's reviewer read every page of the site on the date below
	// (owner, 2026-12-15). The same facts are each page's `reviewedBy` and
	// `lastReviewed` in the structured data (content/seo.ts), so change the date
	// only after a new review of the whole site.
	medicalReview: {
		before: 'Medically reviewed by',
		name: 'Béla Köves',
		credentials: 'MD, PhD',
		role: 'urologist, Chief Medical Officer',
		dateLabel: 'Last reviewed',
		date: '2026-12-15',
		dateText: '15 December 2026'
	},
	// Image disclosure (2026-11-30): the people in the site's photos are models
	// or AI-generated, shown beside real patient and clinician quotes — review of
	// the people images, rows 1, 2, 4 and 5. "Unless stated otherwise" keeps the
	// real people out of it: the named video thumbnails and the "Real treatments on
	// real patients" videos on the Support Center. Pending legal / regulatory
	// approval of the wording.
	imageNote:
		'Unless stated otherwise, photos of people on this website are illustrative and show models or AI-generated images, not the patients or healthcare professionals quoted.',
	links: [
		{ label: 'Support Center', href: supportHref },
		{ label: 'Shop', href: resolve('/shop') },
		{ label: 'Contact us', href: contactHref }
	] satisfies NavLink[],
	// Task list row 11: the IFU is on the Support Center too, but belongs in the
	// footer as well.
	// The 2025 multilingual IFU (EN, DE, ES, FR) since 2026-12-15.
	ifu: { label: 'Instructions For Use', note: 'PDF, 0.3 MB', href: ifuHref },
	// Task list row 10: launch-blocking until the documents are confirmed to be
	// current (rows 13–16). UroSystem's documents, served on this site since
	// 2026-11-26 (content/legal.ts; they were links to urosystem.com before).
	legal: {
		heading: 'Legal',
		links: legalDocs.map((doc) => ({ label: doc.title, href: doc.href })) satisfies NavLink[]
	}
};
