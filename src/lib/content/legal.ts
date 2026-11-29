// The legal documents: Privacy Policy, Terms of Service, Shipping Policy
// (/privacy-policy, /terms-of-service, /shipping-policy). They are UroSystem
// Zrt.'s documents, ported verbatim on 2026-11-26 from the old site's CMS,
// urosystem.kit1 (commit b69ca84), English only:
//   · cms/blocks/legal/privacy.en.md   + cms/pages/legal/privacy-policy.en.md
//   · cms/blocks/legal/terms.en.md     + cms/pages/legal/terms-of-service.en.md
//   · cms/blocks/legal/shipping.en.md  + cms/pages/legal/shipping-policy.en.md
// The markdown was converted to the blocks below by a one-off script; the
// wording is unchanged. What the conversion did change:
//   · Privacy Policy: the numbered questions ("1. Whose data is being
//     controlled?"), one-item lists in the markdown, are `h3` headings, number
//     kept; the "Terms and Definitions" paragraphs ("Administrator – …") and the
//     Terms of Service "Definitions" (**Webshop –** …) are term lists.
//   · Privacy Policy: the Stripe link's address was "https://https://stripe.com/…"
//     (a typo); the link text was right, and the address now matches it.
//   · Shipping Policy: the shipping companies (item 1) were split off from the
//     list by blank lines in the CMS file; they are item 1's content again.
//   · The Shipping Policy's link to the Terms of Service points to this site.
// Launch-blocking until the client confirms the documents are current (task
// list 2026-11-18, rows 10, 13–16). Known mismatches with the rest of the site
// are listed in docs/design-system.md §15 (Footer).
//
// Never edit the wording here on your own initiative: these are legal texts.

import { resolve } from '$app/paths';
import type { ResolvedPathname } from '$app/types';

/** A run of text: plain, a link (`mailto:`, external or `resolve()`d), or bold. */
export type LegalInline = string | { text: string; href: string } | { text: string; strong: true };
export type LegalText = string | LegalInline[];
export type LegalItem = { text: LegalText; blocks?: LegalBlock[] };
export type LegalBlock =
	| { type: 'p'; text: LegalText }
	| { type: 'h3'; text: string }
	| { type: 'list'; ordered: boolean; start?: number; items: LegalItem[] }
	| { type: 'terms'; items: { term: string; text: LegalText }[] };
/** A document section; `id` is its anchor and the "On this page" link. */
export type LegalSection = { id?: string; heading?: string; blocks: LegalBlock[] };

export type LegalDoc = {
	href: ResolvedPathname;
	/** The h1, the footer link and the link between the documents. */
	title: string;
	metaTitle: string;
	/** The old CMS page's meta description. */
	description: string;
	sections: LegalSection[];
};

export const legalChrome = {
	eyebrow: 'Legal',
	/** The links between the three documents. */
	docsLabel: 'Legal documents',
	/** The list of the document's section headings. */
	contentsLabel: 'On this page'
};

export const privacyPolicy: LegalDoc = {
	href: resolve('/privacy-policy'),
	title: 'Privacy Policy',
	metaTitle: 'Privacy Policy | UroDapter®',
	description: 'The Privacy Policy and the Cookie Policy of Urosystem',
	sections: [
		{
			id: 'data-controlling',
			heading: 'Data Controlling',
			blocks: [
				{ type: 'h3', text: '1. Whose data is being controlled?' },
				{ type: 'p', text: 'Every User is a subject to data controlling. Persons who do not fill in forms or make purchases count as Visitors, who need share no personal data, therefore the only part of the Privacy Policy concerns them are Cookies (see the corresponding section). Persons who purchase goods on the Webpage count as Customers.' },
				{ type: 'h3', text: '2. What sort of Personal Data is being controlled?' },
				{
					type: 'list',
					ordered: false,
					items: [
						{ text: 'Name (first name, surname, company name, department name)' },
						{ text: 'Address (referring to a definite location, including but not limited to house number, postal code (zip code), city, county)' },
						{ text: 'Telephone number' },
						{ text: 'Email address' }
					]
				},
				{ type: 'h3', text: '3. What sort of other Data is being controlled?' },
				{ type: 'p', text: 'Data detailed under point 2.; data concerning purchasing, delivering and refunding products, which may be transferred to third parties elaborated under point 8.' },
				{ type: 'h3', text: '4. What is legal basis of collecting and controlling Personal Data?' },
				{ type: 'p', text: 'The consent of Users.' },
				{ type: 'h3', text: '5. What is the duration of Data Controlling?' },
				{ type: 'p', text: 'Personal Data controlling ends instantly in case of a personal withdrawal of a consent, a request of deleting or destroying.' },
				{ type: 'p', text: 'Data concerning purchases made by Users are stored for 5 years.' },
				{ type: 'h3', text: '6. What is the purpose of Data Collecting and Controlling?' },
				{ type: 'p', text: 'Making it available for the Users to purchase goods.' },
				{ type: 'p', text: 'Making it available for the Users to ask for information or offers.' },
				{ type: 'p', text: 'Processing the orders made by the Users by the Data Controller.' },
				{ type: 'p', text: 'Resolving issues and complaints by the Data Controller.' },
				{ type: 'p', text: 'The easy and efficient use of the Webshop for the Users.' },
				{ type: 'p', text: 'Visitors and Users may receive newsletters about new products and offers if an explicit consent is given by them for that purpose.' },
				{ type: 'h3', text: '7. Who can access to the data?' },
				{ type: 'p', text: 'No Visitor, User or unappointed third party can access to any other data.' },
				{ type: 'p', text: 'The staff of the Webshop can access all data, however, they are not allowed to use them for any other purpose than described above, nor transfer or sell them to any unappointed third parties.' },
				{ type: 'p', text: 'Appointed third parties that are able to access to the data are described in the following section.' },
				{ type: 'h3', text: '8. Whom is data transferred to?' },
				{ type: 'p', text: 'In case of purchasing, data describing financial information are transferred to and handled by Stripe. The Data Controller is being informed by Stripe on the corresponding data in the form of a success report.' },
				{
					type: 'p',
					text: [
						'Stripe Payments Europe Limited – 1 Grand Canal Street Lower, Grand Canal Dock, Dublin, D02 H210, Ireland – ',
						{ text: 'https://stripe.com/en-hu/privacy', href: 'https://stripe.com/en-hu/privacy/' }
					]
				},
				{ type: 'p', text: 'Using Shopify as a webshop system, data are being transferred to and handled by Shopify.' },
				{ type: 'p', text: 'Shopify International Ltd. – Attn: Data Protection Officer – c/o Intertrust Ireland 2nd Floor 1-2 Victoria Buildings, Haddington Road, Dublin 4, D04 XN32, Ireland' },
				{ type: 'p', text: 'Data describing information essential for the delivery of the products are transferred to the delivery company:' },
				{ type: 'p', text: 'Worldwide except the USA:' },
				{
					type: 'list',
					ordered: false,
					items: [
						{ text: 'Name: Portó Kft.' },
						{ text: 'Address: 40. alagsor, Pozsonyi út, 1137 Budapest, Hungary' },
						{
							text: ['E-mail: ', { text: 'porto@porto.hu', href: 'mailto:porto@porto.hu' }]
						}
					]
				},
				{ type: 'p', text: 'USA:' },
				{
					type: 'list',
					ordered: false,
					items: [
						{ text: 'Name: Dawa Medical LLC' },
						{ text: 'Address: 7320 NW 12th St #103, Miami, FL 33126, US' },
						{
							text: [
								'E-mail: ',
								{ text: 'marketing@dawamedical.com', href: 'mailto:marketing@dawamedical.com' }
							]
						}
					]
				},
				{ type: 'p', text: 'Any data have to be transferred to third parties if they are required for investigating and/or examining criminal cases or cases of natural security. If this happens, the third party who requires the data must define what data they need and name the exact purpose of data controlling, too.' },
				{ type: 'p', text: 'Apart from the cases described above, no data can be transferred to any other third parties without the consent of the User.' },
				{ type: 'h3', text: '9. What happens if Personal Data are not shared or if a person ceases to share it?' },
				{ type: 'p', text: 'No User is obligated to share any Personal Data, visiting the webpage is possible without doing so (or after withdrawing a consent to Data Controlling). In this case, however, Users may have limited access to our services.' }
			]
		},
		{
			id: 'data-protection',
			heading: 'Data protection',
			blocks: [
				{ type: 'p', text: 'The Data Controller makes every effort (that can be expected rationally) so that the principles of the safety of data can prevail. This can be summarized in the following way.' },
				{ type: 'h3', text: '1. Availability' },
				{ type: 'p', text: 'Those who have the right to access the necessary data are able to do so at any time.' },
				{ type: 'h3', text: '2. Confidentiality' },
				{ type: 'p', text: 'Every piece of data is available only for those who are authorized to control and process it.' },
				{ type: 'h3', text: '3. Authenticity and Integrity' },
				{ type: 'p', text: 'During the process of data storing and controlling the data itself remains unchanged.' },
				{ type: 'p', text: 'While the data is being stored, the Data Controller performs every measures of protection and precaution (that can be expected rationally) so that the data shall be protected against stealing, unauthorized accessing, becoming damaged, corrupted, deleted, destroyed and published (regardless of a result of an intentional or unintentional act), failures of electronic or any other forms (including natural disasters).' }
			]
		},
		{
			id: 'data-breach-and-its-handling',
			heading: 'Data Breach and its Handling',
			blocks: [
				{ type: 'p', text: 'In case of data breach of high risk, the Data Controller informs the persons who are involved (due to their rights and freedom) with no delay.' },
				{ type: 'p', text: 'By doing so the Data Controller explains clearly and in a legible form' },
				{
					type: 'list',
					ordered: false,
					items: [
						{ text: 'the nature of the breach' },
						{ text: 'the probable consequences of the breach' },
						{ text: 'the actions planned or performed to handle the breach, including the actions which are to lessen the possible negative consequences' },
						{ text: 'provides the contact of the data protection officer, or if he/she is not available at that time, of a person who is able to give ample amount of information about the situation.' }
					]
				},
				{ type: 'p', text: 'The Data Controller need not inform the persons who are involved if' },
				{
					type: 'list',
					ordered: false,
					items: [
						{ text: 'the Data Collector performed actions which made the data affected by the breach incomprehensible (e.g. by using encryption on the data)' },
						{ text: 'informing the persons who are involved would require actions of unproportional effort (in this case information shall be provided in another form, e.g. publishing)' },
						{ text: 'due to the actions performed by the Data Collector the high risk does not exist anymore.' }
					]
				}
			]
		},
		{
			id: 'cookies',
			heading: 'Cookies',
			blocks: [
				{ type: 'p', text: 'The webpage uses cookies for its operation. The purpose of the cookies can be summarized in the following way:' },
				{
					type: 'list',
					ordered: false,
					items: [
						{ text: 'they enable the webpage to recognize and store the preferences of the Visitors and Users' },
						{ text: 'they are to authenticate the Visitors and Users so as to protect their personal data and prevent the abuse of these data' },
						{ text: 'they make the navigation between sub-pages easier' },
						{ text: 'they store the most frequently pages so that they can load faster' },
						{ text: 'they help the Data Controller collect information about the using of the webpage and its parts so the Data Collector can optimize and develop the page taking account of the activities of the Visitors and Users.' }
					]
				},
				{ type: 'p', text: 'These Cookies work automatically.' },
				{ type: 'p', text: 'A Visitor, however, can disable them either together, or one by one. The exact way of doing so depends on the browser the Visitor uses: in most case the corresponding option can be found in the browser’s settings menu.' },
				{ type: 'p', text: 'If the cookies are disabled, certain parts of the webpage might not work or might work improperly.' },
				{ type: 'p', text: 'According to the law a webpage can use certain types of cookies without having a consent for doing so. On the Webshop the following cookies belong to this group:' },
				{
					type: 'list',
					ordered: false,
					items: [
						{ text: 'authentication cookies – they identify a User who is logged in until he/she logs out (and the cookies become deleted)' },
						{ text: 'user-input cookies – these store and trace data given by the User eg. on a form or a questionnaire, they are being deleted in a couple of hours after the corresponding data has been given' },
						{ text: 'user-interface customization cookies – these cookies record the preferences of a Visitor (eg. the language used by the webpage) and are being deleted when the page has been left or in short time afterwards.' }
					]
				},
				{ type: 'p', text: 'None of these cookies are stored for a long time and their main purpose is to make the visit efficient for the Visitors and the Users.' },
				{
					type: 'p',
					text: [
						'The cookies used are elaborated on the following page: ',
						{ text: 'https://www.shopify.com/legal/cookies', href: 'https://www.shopify.com/legal/cookies' }
					]
				}
			]
		},
		{
			id: 'the-visitors-and-users-rights',
			heading: 'The Visitors’ and Users’ Rights',
			blocks: [
				{ type: 'p', text: 'Every Visitor and User has right for the following actions which can be enforced by sending an e-mail to the address shown on the Webshop.' },
				{ type: 'p', text: 'These rights are the following:' },
				{ type: 'h3', text: '1. The right to be informed forehand' },
				{ type: 'p', text: 'Every person has the right to be informed about all the facts related to data controlling and processing, in a clear and legible form. This right exists even if the data controlling has not begun.' },
				{ type: 'h3', text: '2. The right to access' },
				{ type: 'p', text: 'Every person has the right to receive a feedback about the process how his/her data is being controlled, including the nature of the data, the purpose and duration of controlling and the fact if his/her data is being transferred to a third person. Every person has the right to be informed about their rights related to data controlling and processing.' },
				{ type: 'p', text: 'Certain services of the Webshop might not be available if the User does not allow that certain data are being transferred to third parties elaborated in the corresponding section of Data Controlling.' },
				{ type: 'h3', text: '3. The right to rectification' },
				{ type: 'p', text: 'Every User has the right to ask the Data Controller to correct his/her personal data. (The Users may be asked to provide some additional data if it is missing.) Every User can modify his/her personal data: this can be done having logged in on the Profile sub-page.' },
				{ type: 'p', text: 'Every natural or legal person whom the corrected data (of any nature) has been transferred shall be informed about the correction unless it is impossible or unproportional effort is required.' },
				{ type: 'h3', text: '4. The right to erasure and to be forgotten' },
				{ type: 'p', text: 'Without any further notice or request the data of a User is to be deleted in the following cases:' },
				{
					type: 'list',
					ordered: false,
					items: [
						{ text: 'the data collected and processed before is not used in the future' },
						{ text: 'the only legal basis of data controlling was the User’s consent, which has been withdrawn' },
						{ text: 'it has been proved that the data controlling has been illicit.' }
					]
				},
				{ type: 'p', text: 'Should the Data Controller used (or shared) Personal Data for any other purpose than described in the corresponding section of Data Controlling (e.g. surveys) before the arrival of the request, it was performed with the use of an anonymized form of data, which did and does not enable the identification of a User. In this case the right to be forgotten cannot be comprehended. (A brief explanation: in this situation it would be impossible to decide whose data should be deleted.)' },
				{ type: 'p', text: 'Should any data of a User have been published (followed by a formerly expressed consent) and it must be deleted (due to the User’s right to erasure), every other data collector involved in the situation are attempted to be informed that the User requested the deletion of his/her data. The particular amount of effort taken depends on the available time, technology and the estimated costs of the action. Approved third parties are informed about the User’s request in all cases.' },
				{ type: 'h3', text: '5. The right to restrict' },
				{ type: 'p', text: 'Should a User consider our methods of data controlling inappropriate he/she can request us to restrict the processing of their data.' },
				{ type: 'p', text: 'If it becomes proven that the User’s or Visitor’s data has been illicit, restricting data instead of deleting it can be requested, too. In this case the Data Collector stores the data in question but does not process it.' },
				{ type: 'p', text: 'Due to data restriction certain services of the Webpage might become restricted.' },
				{ type: 'h3', text: '6. Right to object' },
				{ type: 'p', text: 'Any affected person has the right to object against controlling his/her Personal Data due to any reason related to his/her situation at any time; regardless of the Data Controlling is carried out in the public interest, in the exercise of an official authority vested in the controller, or controlling is carried out due to the need of exercising the legal claims of a third party.' },
				{ type: 'p', text: 'In the cases above the Data Controller shall not control the related Personal Data any more unless it is proven by the Data Controller that doing so is a necessity based on legal reasons which override the interests, rights and freedom of the affected person or are in direct connection with proposing, exercising or protecting legal claims.' },
				{ type: 'p', text: 'If the controlling of Personal Data happens for direct solicitation, the affected person has the right to object against controlling his/her Personal Data for this particular purpose. If an objection happens due to this reason, the related Personal Data shall not be controlled for this purpose in the future.' },
				{ type: 'p', text: 'No Personal Data are being collected for research or statistic purposes in a form which enables the identification of any User; all collected data for these purposes are anonymized. Therefore, the affected person may object to control anonymized data only before collecting the described data takes place. Special attention has to be called to the right to object when or before the first contact between the Data Controller and the Visitor established, the related information has to be announced in a clear and unambiguous form, separated from any other pieces of information.' },
				{ type: 'h3', text: '7. The right to data portability' },
				{ type: 'p', text: 'If the claim of Data Controlling is the consent of a Visitor or based on a contract, the User has the right to obtain all data related to him/her in a legible form that is viewable with a computer or any other similar digital device. The format of the data shall be a widespread one. Assuming it is attainable, the User may request that his/her data shall be transferred to another Data Controller.' },
				{ type: 'p', text: 'Exercising the right to data portability may not affect disadvantageously the rights and freedom of other persons.' },
				{ type: 'h3', text: '8. Automated decision systems' },
				{ type: 'p', text: 'The Webshop uses no automated decision systems.' },
				{ type: 'h3', text: '9. The right to legal remedy' },
				{ type: 'p', text: 'If a Visitor or User presumes that the data controlling happens improperly or in an illicit way, they have the rights to contact us by using the contact email address found on the Webpage.' },
				{ type: 'p', text: 'Any complaints related to controlling Personal Data can be addressed to Hungarian National Authority for Data Protection and Freedom of Information (NAIH; Nemzeti Adatvédelmi és Információszabadsági Hatóság), whose address is the following: 22/C Szilágyi Erzsébet Fasor, 1125 Budapest, Hungary, Europe; postal address: Post Office Box 5, 1530, Budapest, Hungary, Europe.' },
				{
					type: 'p',
					text: [
						'The Visitor or User has the rights to exercise their rights in the form of a lawsuit at a civil court. Assessing the legal action is at the sphere of action of the court of justice. The plaint has to be submitted to the court corresponding to the Visitor’s living place. Further information about the Hungarian courts can be found at the following webpage: ',
						{ text: 'https://birosag.hu/torvenyszekek', href: 'https://birosag.hu/torvenyszekek' },
						'.'
					]
				}
			]
		},
		{
			id: 'terms-and-definitions',
			heading: 'Terms and Definitions',
			blocks: [
				{
					type: 'terms',
					items: [
						{ term: 'Administrator', text: 'The person or persons, who are responsible for maintaining the Webshop.' },
						{ term: 'Customer', text: 'A type of User who is able to purchase Products.' },
						{ term: 'Consent', text: 'An express from the side of a Visitor which has been performed voluntarily, clearly and definitely based on an adequate form of informing, in which he/she agrees that their Personal Data can be controlled by the Data Controller. A Consent can be of a form of declaration, or any form of action that refers to the expression of will.' },
						{ term: 'Data Breach', text: 'aka. Breach; an incident which leads to security issues, which means the loss, alteration or destruction of data (accidentally or illicit), and/or the illicit publishing or accessing to data.' },
						{ term: 'Data Controller', text: 'Urosystem Zrt.' },
						{ term: 'Data Controlling', text: 'Any automatized or manually performed process applied to data. The term includes collecting, recording, systematization, conversion, query, publishing, applying, noticing, providing, spreading, harmonizing, restricting, deleting and destroying.' },
						{ term: 'Data Deleting', text: 'aka. Erasure; making data unrecognizable in a way which guarantees that the particular data cannot be recovered in the future.' },
						{ term: 'Data Processing', text: 'Any task executed on data, related to Data Controlling; regardless of its place, manner, used tools and methods.' },
						{ term: 'Data Processor', text: 'A natural or legal person, or an organization without a legal personality who is assigned by the Data Controller to the task of processing data.' },
						{ term: 'Data Transferring', text: 'Making data available for a certain third party.' },
						{ term: 'Info. Act', text: 'The 2011/CXII. Act, which describes the right to self-determination and the freedom of information.' },
						{ term: 'Personal Data', text: 'Any information which refers to an identified natural or legal person or enables the identification of them. A person is identifiable if this process can be done by either directly or indirectly using one or more types of Personal Data, eg. name, number (telephone or the number of documents like an ID card), online name, or data referring to physical, physiological, genetic, cultural, social, economic identity.' },
						{ term: 'Personally Identifiable Financial Information', text: 'Aka. PIFI, any information provided by a consumer that would not be available otherwise publicly. It enables the unique and/or focused searching, identification and validation of a person’s financial information. PIFI include (but not limited to) the following sorts of information: name, company name, contact details, bank account number, credit card number, tax number.' },
						{ term: 'Protest', text: 'A notice given by a person so that they express an objection to the controlling of their personal data, or they express a request of ceasing of Data Controlling, or deleting their data.' },
						{ term: 'User', text: 'A person who is visiting the Webshop or who asks for quotation or information or to make a purchase of goods. See Visitor, Customer.' },
						{ term: 'Visitor', text: 'A person who is visiting the Webshop without filling in forms or purchasing goods. Visitors need give no personal data for this action.' },
						{
							term: 'Website',
							text: [
								{ text: 'https://www.urosystem.com', href: 'https://www.urosystem.com' }
							]
						},
						{
							term: 'Webshop',
							text: [
								{ text: 'https://www.urosystem.com/en/shop', href: 'https://www.urosystem.com/en/shop' }
							]
						}
					]
				}
			]
		}
	]
};

export const termsOfService: LegalDoc = {
	href: resolve('/terms-of-service'),
	title: 'Terms of Service',
	metaTitle: 'Terms of Service | UroDapter®',
	description: 'The Terms of Service of Urosystem',
	sections: [
		{
			id: 'definitions',
			heading: 'Definitions',
			blocks: [
				{
					type: 'terms',
					items: [
						{
							term: 'Webshop',
							text: [
								'The webpage ',
								{ text: 'www.urosystem.com', href: 'https://www.urosystem.com/' }
							]
						},
						{ term: 'Seller', text: 'Aka. Our Company; Urosystem Ltd., whose principal place of business is at 26 Szent István park, 1137 Budapest, Hungary, EU VAT number: HU22923820.' },
						{ term: 'Customer', text: 'Aka. Buyer, any natural or legal person who is purchasing products using the Webshop.' },
						{ term: 'Product', text: 'Plural Products, aka. Goods, any urological product available for purchasing in our Webshop, used by Our Company, bought by the Customer.' },
						{ term: 'Price', text: 'Equals the amount of money shown on the Webpage or established otherwise.' },
						{ term: 'Order', text: 'The intent expressed by the Customer to buy Product(s) in our Webshop.' },
						{ term: 'Shipping', text: 'Aka. delivery, the process how the ordered Goods are delivered to the Customer.' },
						{ term: 'Shipping Documents', text: 'the required documentation needed for performing the Shipping.' },
						{ term: 'Manufacturer', text: 'DispoMedicor Zrt., 98. Füredi út, Debrecen, 4225, Hungary.' }
					]
				}
			]
		},
		{
			id: 'general-conditions',
			heading: 'General Conditions',
			blocks: [
				{
					type: 'list',
					ordered: true,
					items: [
						{ text: 'These Terms and Conditions shall apply to all contracts and orders regarding the sale of any Goods by Our Company to the Customer. If any Separate Contract is made between our Company and a Customer and it contains any information different to these Terms and Conditions, the terms and conditions written in the Separate Contract shall apply. Any terms and conditions of these Terms and Conditions not elaborated in a Separate Contract shall apply to the Separate Contract, too.' },
						{ text: 'Any Customer may receive these Terms and Conditions by email upon request.' },
						{ text: 'Our Company has the right to amend these Terms and Conditions from time to time without the direct notification of Customers.' },
						{ text: 'The acceptance of a sales order confirmation or invoicing for the Goods shall be deemed conclusive evidence of the Customer’s acceptance of this Terms and Conditions document.' }
					]
				}
			]
		},
		{
			id: 'product-information',
			heading: 'Product Information',
			blocks: [
				{
					type: 'list',
					ordered: true,
					items: [
						{ text: 'The specifications of a Product appearing in the Webshop match the actual specifications of the described Product. The Seller or the Manufacturer has the right to amend specifications without noticing the Customers of the Seller. Our Company makes all reasonable effort to provide accurate and up-to-date information on all Products available in the Webshop. The Customer can confirm any specifications by contacting the Seller in case of doubt.' },
						{
							text: 'Our Company reserves the right to',
							blocks: [
								{
									type: 'list',
									ordered: false,
									items: [
										{ text: 'change the price of a Product' },
										{ text: 'modify a Product, including its specifications' },
										{ text: 'withdraw a Product' }
									]
								},
								{ type: 'p', text: 'without notifying the Customer beforehand.' },
								{ type: 'p', text: 'Orders under completion shall not be altered due to these changes.' }
							]
						},
						{ text: 'Our Company makes all reasonable effort to illustrate every Product in the Webshop as accurate as it is possible. The Seller takes no responsibility for minor differences between the illustration of the Product and the delivered Product as long as the differences do not affect the usability of the Product or the specifications directly described in the Webshop. Any details of the Goods can be confirmed by the Customer by contacting our Company.' }
					]
				}
			]
		},
		{
			id: 'payment-conditions',
			heading: 'Payment Conditions',
			blocks: [
				{ type: 'p', text: 'The price of a Product shall be the Price shown in the Webshop, at the time when an order is made.' },
				{
					type: 'list',
					ordered: true,
					items: [
						{ text: 'The Price appearing in the Webshop is exclusive of VAT or any other applicable costs.' },
						{ text: 'The Price appearing in the Webshop is exclusive of shipping costs, which shall be paid by the Customer. (EXW)' },
						{ text: 'The payment of the Price, which shall include any other applicable costs, including but not limited to the costs described under (2) and (3), shall be performed immediately after the order has been confirmed.' },
						{
							text: 'The payment may be performed in any of the following ways:',
							blocks: [
								{
									type: 'list',
									ordered: false,
									items: [{ text: 'with bank debit or credit card through Stripe' }]
								}
							]
						},
						{ text: 'The shipping of the products shall be performed after the payment has been done.' },
						{ text: 'Therefore, when the purchase has been submitted, the process of delivering the products to the customer is started instantly. For this reason, purchase orders, having been submitted, cannot be withdrawn.' }
					]
				}
			]
		},
		{
			id: 'shipping-and-collecting-conditions',
			heading: 'Shipping and Collecting Conditions',
			blocks: [
				{
					type: 'list',
					ordered: true,
					items: [
						{ text: 'Products shall be delivered to the address given by the Customer.' },
						{ text: 'The timescale of the Shipping and the gross weight and dimensions of the ordered Goods shall be specified by the Seller when the order has been made.' },
						{ text: 'The Goods are delivered by a courier service provider defined at the moment of the order at the discretion of the buyer at the price given when ordering the product at DDU terms (Delivered Duty Unpaid).' },
						{ text: 'Our Company makes every reasonable effort to meet the stated delivery period and to ship the Goods in perfect condition. Should the Seller be conscious of failing the Goods within the priorly specified time period, the Buyer shall be informed about it.' },
						{ text: 'Our Company shall not be liable if the Shipping fails to be completed due to reasons beyond its control.' },
						{ text: 'Our Company shall not be liable for any losses, damages or expenses induced by the Buyer or any third party (including but not limited to the shipping company entrusted with the delivery).' }
					]
				}
			]
		},
		{
			id: 'discounts',
			heading: 'Discounts',
			blocks: [
				{
					type: 'list',
					ordered: false,
					items: [
						{ text: 'Specific discounts can be applied during checkout using discount codes.' },
						{ text: 'Codes are generated and revoked regarding specific marketing campaigns.' },
						{ text: 'A full discount is only applicable on the 5 pcs package, upon negotiated conditions.' },
						{ text: 'Discounts are not applicable on the shipping costs.' }
					]
				}
			]
		},
		{
			id: 'return-and-refund',
			heading: 'Return and Refund',
			blocks: [
				{
					type: 'list',
					ordered: true,
					items: [
						{ text: 'Our Company takes every reasonable effort to ensure that all the purchased products are being delivered in perfect condition. After the shipping has been completed, the Customer is to examine whether the ordered products have been delivered in perfect quantity and condition.' },
						{ text: 'In case of the shipped Goods’ packaging is apparently damaged we recommend not to accept the delivery. Since the Products the Company delivers are sterile Products, exchange is not possible.' },
						{ text: 'The process of refund of any Products in the particular cases described under (2) shall be a subject to approval from Our Company.' },
						{ text: 'Any claim from the Customer side for return or refund is to be submitted to the Seller within 14 days after the delivery has been completed.' },
						{ text: 'No Product can be refunded unless in any case described under (2).' },
						{ text: 'The amount of refund shall be transferred within 7 work days after the Company has been informed by the shipment service provider on the failure of the delivery due to the denial of acceptance happened due to damaged packaging, and the bank details of the Customer are available for the Seller.' },
						{ text: 'The costs of refunding Products shall be borne by the Seller.' }
					]
				}
			]
		},
		{
			id: 'liability',
			heading: 'Liability',
			blocks: [
				{
					type: 'list',
					ordered: true,
					items: [
						{ text: 'Our Company shall not be liable for any implications made by the Buyer, or any party being involved in the process of completing an Order regarding the quality or the specifications of the Products, or their suitability for any purpose the Customer’s intentions of use.' },
						{ text: 'Our Company shall not be liable for any loss or damage suffered by the Customer induced by the inappropriate use of any Products.' },
						{ text: 'Our Company shall not be liable for any delay or failure to perform any obligations stated in these Terms and Conditions if it is induced by force majeure events, including but not limited to the following: accidents, natural disasters, breakdown of machinery, unavailability of raw materials, strike, acts of Gods. If any delay persists for an amount of time which Our Company considers unreasonable or if any effort made to overcome the obstacles induced by a force majeure event is futile, the Seller may terminate the contract without any liability.' }
					]
				}
			]
		},
		{
			id: 'miscellaneous',
			heading: 'Miscellaneous',
			blocks: [
				{
					type: 'list',
					ordered: true,
					items: [
						{ text: 'Our Company makes every reasonable effort to maintain the safety of the Webshop. For any losses and damages induced by the use of the Webshop our Company shall not be liable.' },
						{ text: 'The waiver or failure to enforce of any parts of these Terms and Conditions by either party shall not be construed as a waiver of the other parts of these Terms and Conditions, nor as a waiver of the same part of it any time subsequently.' },
						{ text: 'If any term or provision of these Terms and Conditions becomes stated invalid, unenforceable or illegal for any reason and by any court, the remaining part of these Terms and Conditions still shall apply.' },
						{ text: 'These Terms and Conditions and any contracts made between Our Company and the Customer shall be governed and construed in accordance with the laws of Hungary. The parties hereby submit to the exclusive jurisdiction of the Hungarian courts.' }
					]
				}
			]
		},
		{
			id: 'contact-information',
			heading: 'CONTACT INFORMATION',
			blocks: [
				{
					type: 'p',
					text: [
						'Questions about the Terms of Service should be sent to us at ',
						{ text: 'mail@urosystem.com', href: 'mailto:mail@urosystem.com' },
						'.'
					]
				}
			]
		}
	]
};

export const shippingPolicy: LegalDoc = {
	href: resolve('/shipping-policy'),
	title: 'Shipping Policy',
	metaTitle: 'Shipping Policy | UroDapter®',
	description: 'The Shipping Policy of Urosystem',
	sections: [
		{
			blocks: [
				{
					type: 'list',
					ordered: true,
					items: [
						{
							text: 'The shipping companies which are responsible for delivering the products purchased by the customer are the following:',
							blocks: [
								{ type: 'p', text: 'Worldwide except the USA:' },
								{
									type: 'list',
									ordered: false,
									items: [
										{ text: 'Name: Portó Kft.' },
										{ text: 'Address: 40. alagsor, Pozsonyi út, 1137 Budapest, Hungary' },
										{
											text: [
												'E-mail: ',
												{ text: 'porto@porto.hu', href: 'mailto:porto@porto.hu' }
											]
										}
									]
								},
								{ type: 'p', text: 'USA:' },
								{
									type: 'list',
									ordered: false,
									items: [
										{ text: 'Name: Dawa Medical LLC' },
										{ text: 'Address: 7320 NW 12th St #103, Miami, FL 33126, US' },
										{
											text: [
												'E-mail: ',
												{ text: 'marketing@dawamedical.com', href: 'mailto:marketing@dawamedical.com' }
											]
										}
									]
								}
							]
						},
						{
							text: 'The shipping costs, according to the customer’s country as follows:',
							blocks: [
								{
									type: 'list',
									ordered: false,
									items: [
										{ text: 'EU, USA, Ukraine: €9.50' },
										{ text: 'Other countries: €10.00' }
									]
								}
							]
						},
						{
							text: 'The estimated delivery time, according to the customer’s country as follows:',
							blocks: [
								{
									type: 'list',
									ordered: false,
									items: [
										{ text: 'EU countries: 12 days' },
										{ text: 'USA: 10 days' },
										{ text: 'Armenia, Azerbaijan, Georgia, Kazakhstan, Kyrgyzstan, Moldova, Tajikistan, Turkmenistan, Ukraine, Uzbekistan: 19 days' },
										{ text: 'Other countries: 15 days' }
									]
								},
								{ type: 'p', text: 'For informational purposes only, may differ in certain cases.' }
							]
						},
						{
							text: [
								'In case the customer has not received the purchased products, we recommend they contact our company using the following e-mail address: ',
								{ text: 'shop@urosystem.com', href: 'mailto:shop@urosystem.com' }
							]
						},
						{ text: 'Every product or product package which has been purchased separately is to be shipped as a separate unit.' },
						{
							text: [
								'Further information regarding shipping, delivery and refund that has not been detailed above is included in our ',
								{ text: 'Terms and Conditions', href: resolve('/terms-of-service') },
								'.'
							]
						}
					]
				}
			]
		}
	]
};

/** In the order of the footer. */
export const legalDocs = [privacyPolicy, termsOfService, shippingPolicy];
