// Webshop page (/shop). Layout: the "Webshop" board of the UroDapter webdesign
// canvas (2026-11-18). Facts come from the old urosystem.com shop, which this
// page replaces as the UroDapter entry point:
//   · price, delivery times, accepted cards, right of withdrawal, "Manage my
//     orders" → urosystem.kit1/cms/blocks/shop/shop-5pcs.en.md
//   · card payment through Stripe → urosystem.kit1/cms/blocks/legal/terms.en.md
//     ("with bank debit or credit card through Stripe")
//   · the Shopify product the old "Shop now" button sold (product 5983114002592,
//     variant 39737392300192 on ify.urosystem.com) → urosystem.kit1/src/lib/my/BuyButton.svelte
// The old page's B2B block ("Interested in becoming our B2B Partner?") is gone:
// client task list 2026-11-18, rows 4–5 — a "For distributors" link replaces it.
//
// Owner decisions 2026-11-18 (client task list row 3):
//   · checkout stays the Shopify buy link (the cart permalink below);
//   · the pack price is without VAT — in the EU 27% VAT is added; it is
//     €105 since 2026-11-30 (owner direction, matching the Shopify product
//     price), €99 before;
//     owner direction 2026-11-26: visitors from the EU see the pack price and
//     the shipping rates with the 27% included (€133.35, €12.70, €31.75); the
//     country comes from Netlify geolocation in src/routes/shop/+page.server.ts;
//   · shipping is €10 for 1 pack and €25 for 2–5 packs (1 pack = 10 adapters),
//     which replaced the old per-region rates (€9.50 / €10.00); owner direction
//     2026-12-05: orders to the USA (shipped by Dawa Medical from its US stock)
//     have their own rate, €10 for 1 pack and €11 for 2–5 packs, and no VAT;
//   · at most 5 packs per order.

import { resolve } from '$app/paths';
import { contactAbout, firstPackContactHref, supportHref } from '$lib/content/site';
import { privacyHref, withdrawalTermsHref } from '$lib/content/legal';

const tick = 'm4.5 12.75 6 6 9-13.5'; // heroicons: check

/** EU VAT rate (owner directions 2026-11-18, 2026-11-26). */
export const VAT_RATE = 0.27;

/** The price a visitor sees, in euros: the net price for visitors outside the
 *  EU, the net price + 27% VAT for EU visitors (pack price and shipping alike).
 *  Computed in cents, so €105 → €133.35 and €10 → €12.70 exactly. */
export const shownPrice = (net: number, eu: boolean): number =>
	eu ? Math.round(net * 100 * (1 + VAT_RATE)) / 100 : net;

/** The hero's fact list; the shipping line differs for visitors from the USA. */
const facts = (shipping: string) => [
	'10 adapters per pack',
	shipping,
	// Confirmation e-mails sheet (docs/visszaigazolo-emailek-teendok.xlsx), row V16:
	// bank transfer is a payment method too (row V05).
	'Bank card or bank transfer',
	// "compliant": owner wording 2026-12-15 (see `heroRegulatory` in content/home.ts).
	'CE marked · FDA listed · ISO 13485 compliant QMS'
];

export const shop = {
	eyebrow: 'Webshop',
	title: 'UroDapter®',
	heading: 'Buy UroDapter® directly from UroSystem',
	intro:
		'Sterile, single-use syringe adapter. A simple way to perform bladder instillations without catheterization.',
	tickIcon: tick,
	facts: facts('Sent out by registered priority mail'),
	/** US visitors: orders to the USA go by UPS (owner direction 2026-12-08). */
	factsUs: facts('Sent out by UPS'),

	firstPack: {
		// Owner direction 2026-11-24: this heading replaced "Our offer for
		// first-time patients and doctors", and the purchase card's
		// "Ordering for the first time?" nudge was removed.
		heading: 'Ordering for the first time?',
		// The old page's "This exclusive offer" lost "exclusive" (no pressure wording).
		body: 'Contact us to get your first pack of 10 UroDapter® at a 50% discount. This offer lets you try UroDapter® at half the regular price.',
		link: { label: 'Contact us for the first-pack offer', href: firstPackContactHref },
		// heroicons: tag
		icon: 'M9.568 3H5.25A2.25 2.25 0 0 0 3 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 0 0 5.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 0 0 9.568 3Z',
		iconDot: 'M6 6h.008v.008H6V6Z'
	},

	// Owner direction 2026-11-24: under the first-pack card, the "Try UroDapter
	// in your practice" card of the clinician page (content/clinicians.ts,
	// nextSteps) with its text shortened and the same link.
	clinicians: {
		heading: 'For Clinicians',
		body: 'Request a complimentary sample kit to evaluate the catheter-free approach in your own clinical workflow.',
		link: { label: 'Request a Free Sample Kit', href: contactAbout('sample') },
		// heroicons: shopping-cart (as on the clinician page card)
		icon: 'M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z'
	},

	buy: {
		imageAlt: 'The UroDapter® device: a small conical syringe adapter with a short rounded tip',
		heading: 'UroDapter® · pack of 10',
		seller: 'Sold by UroSystem Zrt.',
		pricePerPack: 105,
		adaptersPerPack: 10,
		perPack: 'per pack',
		/** Under the price for visitors outside the EU: the net price is shown. */
		vatNote: (perPackWithVat: string) => `+ 27% VAT in the EU (${perPackWithVat} per pack)`,
		/** Under the price for visitors from the EU: the price shown includes VAT. */
		vatIncludedNote: (perPackNet: string) => `incl. 27% VAT (${perPackNet} + VAT)`,
		quantityLabel: 'Number of packs',
		fewer: 'One pack fewer',
		more: 'One pack more',
		maxPacks: 5,
		maxNote: 'Up to 5 packs per order',
		productsLabel: (adapters: number) => `Products (${adapters} adapters)`,
		/** Shipping per order: €10 for 1 pack, €25 for 2–5 packs; to the USA €10 and
		 *  €11 (owner direction 2026-12-05). Both rates of the visitor's rate set
		 *  are listed (US visitors see the US set, everyone else the standard
		 *  one); the one that applies to the chosen quantity is marked. */
		shippingRates: [
			{ label: 'Shipping, 1 pack', min: 1, max: 1, price: 10 },
			{ label: 'Shipping, 2–5 packs', min: 2, max: 5, price: 25 }
		],
		/** US rates: sent by UPS (owner direction 2026-12-08). */
		shippingRatesUs: [
			{ label: 'UPS shipping, 1 pack', min: 1, max: 1, price: 10 },
			{ label: 'UPS shipping, 2–5 packs', min: 2, max: 5, price: 11 }
		],
		appliesNote: ' — applies to your order',
		pricesNote: 'Prices exclude VAT. For orders within the EU, 27% VAT is added.',
		/** EU visitors: the pack price and the shipping rates include VAT. */
		pricesNoteEu: 'Prices include 27% VAT.',
		/** Legal evaluation sheet, row P05 (lawyer's answer 2026-11-30): the order data may
		 *  reveal health data, so the order needs the customer's explicit consent
		 *  (GDPR Art. 9(2)(a)). Separate checkbox, not ticked by default; the
		 *  checkout button works only once it is ticked. */
		consent: {
			before: 'I explicitly consent to UroSystem Zrt. processing my order data, which may reveal information about my health, to fulfil my order, as described in the ',
			link: 'Privacy Policy',
			after: '.',
			href: privacyHref
		},
		consentHint: 'Tick the box above to continue to the checkout.',
		checkout: 'Continue to secure checkout',
		/** Shopify cart permalink: goes straight to checkout with `packs` in the cart.
		 *  The consent is recorded on the order as a cart attribute (row P05); whether
		 *  it shows on the order in Shopify has to be checked with a test order. */
		checkoutHref: (packs: number) =>
			`https://ify.urosystem.com/cart/39737392300192:${packs}?${encodeURIComponent('attributes[Health data consent]')}=yes`,
		// heroicons: lock-closed
		checkoutIcon:
			'M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z',
		// Second sentence: confirmation e-mails sheet, row V16.
		checkoutNote:
			'You will see the full amount, VAT and shipping included, before you pay. If you pay by bank transfer, we ship after the amount has arrived.',
		acceptLabel: 'We accept',
		// "Bank transfer": confirmation e-mails sheet, row V16.
		cards: ['Visa', 'Mastercard', 'American Express', 'Apple Pay', 'Bank transfer']
	},

	info: {
		heading: 'Shipping, delivery and your rights',
		intro: 'Everything to know before you order, in one place.',
		shipping: {
			heading: 'Shipping cost',
			// heroicons: truck
			icon: 'M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 0 0-3.213-9.193 2.056 2.056 0 0 0-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 0 0-10.026 0 1.106 1.106 0 0 0-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12',
			/** Net prices; EU visitors see them with VAT (`shownPrice`), except the
			 *  rows with `noVat` (deliveries to the USA, outside the EU). */
			rows: [
				{ label: '1 pack (10 adapters)', price: 10, noVat: false },
				{ label: '2–5 packs', price: 25, noVat: false },
				{ label: '2–5 packs, delivered to the USA by UPS', price: 11, noVat: true }
			],
			// Owner direction 2026-12-08: orders to the USA go by UPS.
			note: 'Per order, sent out by registered priority mail; to the USA by UPS. Up to 5 packs per order.',
			noteEu: 'Prices include 27% VAT, except for deliveries to the USA.'
		},
		delivery: {
			heading: 'Delivery time',
			// heroicons: clock
			icon: 'M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
			rows: [
				{ label: 'European countries', value: '12 days' },
				{ label: 'USA', value: '10 days' },
				{
					label:
						'Armenia, Azerbaijan, Georgia, Kazakhstan, Kyrgyzstan, Moldova, Tajikistan, Turkmenistan, Ukraine, Uzbekistan',
					value: '19 days'
				},
				{ label: 'Other countries', value: '15 days' }
			],
			// Calendar days (owner, 2026-11-28; legal evaluation sheet, row S03).
			note: 'Estimated in calendar days, by the customer’s country. For information only; may differ in certain cases.'
		},
		withdrawal: {
			heading: 'Right of withdrawal',
			// heroicons: arrow-uturn-left
			icon: 'M9 15 3 9m0 0 6-6M3 9h12a6 6 0 0 1 0 12h-3',
			// Owner decision 2026-11-26: 30 days for every customer, which includes
			// the EU's statutory 14 days (Directive 2011/83/EU; 2023/2673 only added
			// the withdrawal button). The Shopify customer account's button reads
			// "Withdraw from order" (owner, 2026-11-28); wording of the note and the
			// link label: owner, 2026-11-28 (legal evaluation sheet, row T11). The
			// label avoids "open … account", which reads as signing up for one.
			body: 'You can withdraw from your order within 30 days of receiving it, without giving any reason. For consumers in the EU, this includes the statutory 14-day right of withdrawal (Directive 2011/83/EU).',
			// The button is how a customer withdraws, so it sits in this card
			// (owner direction 2026-11-18).
			note: 'To withdraw, open the order in your customer account and choose Withdraw from order. To check the status of an order, open it there as well.',
			link: { label: 'Go to my orders', href: 'https://shop.urosystem.com' },
			// Legal evaluation sheet, row R11: the full terms are in the Terms of Service.
			details: { before: 'Details: ', label: 'Terms of Service, Returns and Right of Withdrawal', href: withdrawalTermsHref }
		},
		questions: {
			title: 'Questions before or after you order?',
			body: 'Instructions, videos and answers in the Support Center.',
			href: supportHref,
			// heroicons: question-mark-circle
			icon: 'M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z'
		},
		// Client task list 2026-11-18, row 5: a "For distributors" link in place
		// of the B2B text, equal in weight to the questions card.
		distributors: {
			title: 'For distributors',
			href: resolve('/partners'),
			// heroicons: globe-alt
			icon: 'M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418'
		}
	}
};
