// The legal documents: Privacy Policy, Terms of Service, Shipping Policy
// (/privacy-policy, /terms-of-service, /shipping-policy). They are UroSystem
// Zrt.'s documents, English only.
//
// History:
//   · 2026-11-26: ported verbatim from the old site's CMS, urosystem.kit1
//     (commit b69ca84), cms/blocks/legal/{privacy,terms,shipping}.en.md.
//   · 2026-11-30: revised with the accepted changes of the legal evaluation
//     sheet, docs/jogi-dokumentumok-ertekeles.xlsx (sheets Privacy Policy,
//     Terms of Service, Shipping Policy; row numbers P01–P18, T01–T24,
//     S01–S11 are cited below). Text that no row changes is the 2026-11-26
//     wording. The same texts go to Shopify (Settings → Policies) on the day
//     they are published here; the owner uploads them (sheet row T05).
//
// Still to do before or at publication:
//   · `effectiveDate` is the day the changes go live on the website (owner
//     decision 2026-11-26, rows P18, T04, S11).
//   · Privacy Policy, transfers outside the EEA (row P10): the sentence on
//     the safeguard for Dawa Medical LLC goes in only after the standard
//     contractual clauses are signed with Dawa (draft:
//     docs/dawa-scc-2-modul-tervezet.docx). Wording to add then:
//     "Transfers to Dawa Medical LLC are based on the European Commission’s
//     standard contractual clauses (Article 46(2)(c) GDPR), which we have
//     concluded with Dawa."
//
// Never edit the wording here on your own initiative: these are legal texts.

import { resolve } from "$app/paths";
import type { ResolvedPathname } from "$app/types";

/** A run of text: plain, a link (`mailto:`, external or `resolve()`d), or bold. */
export type LegalInline =
  | string
  | { text: string; href: string }
  | { text: string; strong: true };
export type LegalText = string | LegalInline[];
export type LegalItem = { text: LegalText; blocks?: LegalBlock[] };
export type LegalBlock =
  | { type: "p"; text: LegalText }
  | { type: "h3"; text: string }
  | { type: "list"; ordered: boolean; start?: number; items: LegalItem[] }
  | { type: "terms"; items: { term: string; text: LegalText }[] };
/** A document section; `id` is its anchor and the "On this page" link. */
export type LegalSection = {
  id?: string;
  heading?: string;
  blocks: LegalBlock[];
};

export type LegalDoc = {
  href: ResolvedPathname;
  /** The h1, the footer link and the link between the documents. */
  title: string;
  metaTitle: string;
  /** The old CMS page's meta description. */
  description: string;
  /** Under the title: when the document took effect (rows P18, T04, S11). */
  effective: string;
  sections: LegalSection[];
};

/** The day the revised documents go live (rows P18, T04, S11). */
const effectiveDate = "30 November 2026";

const mail = (address: string) => ({
  text: address,
  href: `mailto:${address}`,
});
const web = (url: string, text = url) => ({ text, href: url });

const privacyHref = resolve("/privacy-policy");
const termsHref = resolve("/terms-of-service");
const shippingHref = resolve("/shipping-policy");
/** The Terms' returns section: linked from the Shop's withdrawal card (row R11). */
export const withdrawalSectionId = "returns-and-right-of-withdrawal";

export const legalChrome = {
  eyebrow: "Legal",
  /** The links between the three documents. */
  docsLabel: "Legal documents",
  /** The list of the document's section headings. */
  contentsLabel: "On this page",
};

/** A purpose of processing (row P05): data, legal basis, retention. */
const purpose = (
  name: string,
  data: LegalText,
  basis: LegalText,
  retention: LegalText,
): LegalItem => ({
  text: [{ text: name, strong: true }],
  blocks: [
    {
      type: "terms",
      items: [
        { term: "Personal data", text: data },
        { term: "Legal basis", text: basis },
        { term: "Retention period", text: retention },
      ],
    },
  ],
});

export const privacyPolicy: LegalDoc = {
  href: privacyHref,
  title: "Privacy Policy",
  metaTitle: "Privacy Policy | UroDapter®",
  description: "The Privacy Policy and the Cookie Policy of Urosystem",
  effective: `Effective from ${effectiveDate}. Last updated: ${effectiveDate}.`,
  sections: [
    {
      // Rows P01, P02, P17.
      id: "data-controller",
      heading: "Data Controller",
      blocks: [
        {
          type: "p",
          text: "This Privacy Policy is issued under Regulation (EU) 2016/679 (GDPR) and Act CXII of 2011.",
        },
        {
          type: "p",
          text: "This Privacy Policy applies to www.urodapter.com and www.urosystem.com, including their contact forms, and to the online shop and checkout operated through Shopify.",
        },
        {
          type: "p",
          text: [
            "Data Controller: UroSystem Zrt. (UroSystem Ltd.), 26 Szent István park, 1137 Budapest, Hungary; company registration number: 01-10-046757; e-mail: ",
            mail("mail@urosystem.com"),
            ".",
          ],
        },
      ],
    },
    {
      id: "data-controlling",
      heading: "Data Controlling",
      blocks: [
        { type: "h3", text: "1. Whose data is being controlled?" },
        {
          type: "p",
          text: "Every User is a subject to data controlling. Persons who do not fill in forms or make purchases count as Visitors, who need share no personal data, therefore the only part of the Privacy Policy concerns them are Cookies (see the corresponding section). Persons who purchase goods on the Webpage count as Customers.",
        },
        // Row P03.
        {
          type: "h3",
          text: "2. What sort of Personal Data is being controlled?",
        },
        {
          type: "p",
          text: "When you send a message through the contact form: name, e-mail address, phone number (optional), country, website (optional), the subject and the text of the message.",
        },
        {
          type: "p",
          text: "When you visit the Website: technical data recorded in the server logs of our hosting provider, such as your IP address, the date and time of the request and the address of the requested page. We do not use this technical data to identify visitors.",
        },
        {
          type: "p",
          text: "When you order: order and payment data in the Shopify checkout.",
        },
        { type: "h3", text: "3. What sort of other Data is being controlled?" },
        {
          type: "p",
          text: "Data detailed under point 2.; data concerning purchasing, delivering and refunding products, which may be transferred to third parties elaborated under point 8.",
        },
        // Row P05: one table replaces the old points 4–6 (legal basis,
        // duration, purposes; the newsletter sentence went with them, row P07).
        { type: "h3", text: "4. Purposes, legal bases and retention periods" },
        {
          type: "list",
          ordered: false,
          items: [
            purpose(
              "Processing orders",
              "name, address, e-mail, phone, order data",
              "performance of a contract, Art. 6(1)(b) GDPR; because your order may reveal information about your health, also your explicit consent given when you place the order, Art. 9(2)(a) GDPR",
              "8 years (invoices, Act C of 2000 on Accounting, Section 169). If you withdraw your consent, we keep only the invoice, because the law requires us to (Art. 6(1)(c), Art. 9(2)(f) and (g) GDPR)",
            ),
            purpose(
              "Answering contact form messages",
              "the data given in the form, including any health information in the message",
              "your voluntary and explicit consent: Section 5(1)(a) of Act CXII of 2011 (Infotv.), Art. 6(1)(a) GDPR and, for health data, Art. 9(2)(a) GDPR; where the message relates to a contract or asks us to take steps before entering into one (for example an order, a sample kit or the first-pack offer), Art. 6(1)(b) GDPR; where a law requires us to keep the data, Art. 6(1)(c) GDPR",
              "3 years from receipt, or until you withdraw your consent",
            ),
            purpose(
              "Operating and securing the Website (server logs, spam protection)",
              "IP address, date and time of the request, address of the requested page",
              "our legitimate interest in a secure, working Website, Art. 6(1)(f) GDPR; you can object",
              "under the hosting provider’s own retention rules",
            ),
            purpose(
              "Visitor statistics (Simple Analytics)",
              "no personal data: the page visited, the referring website, browser type and country, without storing your IP address",
              "our legitimate interest in knowing how the Website is used, Art. 6(1)(f) GDPR",
              "only aggregated statistics are kept",
            ),
            purpose(
              "Complaints and incident reports about the device (for example messages sent with the subject Issues Related To Use)",
              "the data in the report, including any health information",
              "compliance with our legal obligations under Regulation (EU) 2017/745 on medical devices, Art. 6(1)(c) and 9(2)(i) GDPR",
              "for at least the lifetime of the device defined in our quality management system, and for no less than 2 years (ISO 13485, Section 4.2.5)",
            ),
          ],
        },
        // Row P05 (how consent is given). The sheet's wording is for the
        // contact form; the order consent is given the same way, with the
        // checkbox on the Shop's purchase card (row P05, website change).
        { type: "h3", text: "5. How is consent given?" },
        {
          type: "p",
          text: "By ticking the checkbox that serves this purpose: on the contact form, and in the Shop before you continue to the checkout. The checkbox is separate from any other statement and is not ticked by default. Before you give consent, this Policy is available to you through the link next to the checkbox. Consent is voluntary; without it the contact form cannot be sent and the order cannot be placed.",
        },
        // Row P06.
        { type: "h3", text: "6. How long are the data kept?" },
        {
          type: "p",
          text: "Messages sent through the contact form: for 3 years from receipt. Processing ends earlier if you withdraw your consent or ask us to delete the data. The consent can be withdrawn at any time; withdrawal does not affect the lawfulness of processing before it. Where a law requires a longer retention period, we keep the data for that period.",
        },
        {
          type: "p",
          text: "Complaints and incident reports about the device: for at least the lifetime of the device defined in our quality management system, and for no less than 2 years (ISO 13485, Section 4.2.5).",
        },
        { type: "h3", text: "7. Who can access to the data?" },
        {
          type: "p",
          text: "No Visitor, User or unappointed third party can access to any other data.",
        },
        {
          type: "p",
          text: "The staff of the Webshop can access all data, however, they are not allowed to use them for any other purpose than described above, nor transfer or sell them to any unappointed third parties.",
        },
        {
          type: "p",
          text: "Appointed third parties that are able to access to the data are described in the following section.",
        },
        // Rows P08, P11; Shop Pay: Shopify Privacy Policy sheet, row SH05.
        { type: "h3", text: "8. Whom is data transferred to?" },
        {
          type: "p",
          text: "In case of purchasing, data describing financial information are transferred to and handled by Stripe (card payments in the checkout). The Data Controller is being informed by Stripe on the corresponding data in the form of a success report.",
        },
        {
          type: "p",
          text: [
            "Stripe Payments Europe Limited – 1 Grand Canal Street Lower, Grand Canal Dock, Dublin, D02 H210, Ireland – ",
            web(
              "https://stripe.com/en-hu/privacy/",
              "https://stripe.com/en-hu/privacy",
            ),
          ],
        },
        {
          type: "p",
          text: "Using Shopify as a webshop system, data are being transferred to and handled by Shopify (the checkout, and payments through Shopify Payments, including Shop Pay).",
        },
        {
          type: "p",
          text: "Shopify International Ltd. – Attn: Data Protection Officer – c/o Intertrust Ireland 2nd Floor 1-2 Victoria Buildings, Haddington Road, Dublin 4, D04 XN32, Ireland",
        },
        {
          type: "p",
          text: [
            "If you choose to pay with Shop Pay, Shopify processes your information as an independent controller under its own privacy policy (",
            web("https://www.shopify.com/legal/privacy"),
            ").",
          ],
        },
        { type: "p", text: "Further recipients:" },
        {
          type: "list",
          ordered: false,
          items: [
            {
              text: [
                "Netlify, Inc., San Francisco, USA: delivers the pages, keeps the server logs, and receives and filters contact form submissions for spam, as our processor under its privacy policy (",
                web("https://www.netlify.com/privacy/"),
                ") and data processing terms",
              ],
            },
            {
              text: "Google Ireland Ltd. (YouTube videos, only when you play one)",
            },
            {
              text: "Microsoft Ireland Operations Ltd. (our e-mail service: contact form notifications and e-mails you send us arrive in our Microsoft mailbox)",
            },
            {
              text: "Billingo Technologies Zrt., Hungary (invoicing software)",
            },
            {
              text: "Simple Analytics B.V., the Netherlands (visitor statistics without cookies or personal data)",
            },
          ],
        },
        {
          type: "p",
          text: "Data describing information essential for the delivery of the products are transferred to the delivery company:",
        },
        { type: "p", text: "Worldwide except the USA:" },
        {
          type: "list",
          ordered: false,
          items: [
            { text: "Name: PORTÓ Budapest Kft." },
            {
              text: "Address: Pozsonyi út 40., alagsor, 1137 Budapest, Hungary",
            },
            { text: "Company registration number: 01-09-677964" },
            { text: ["Web: ", web("https://www.porto.hu", "www.porto.hu")] },
            { text: ["E-mail: ", mail("porto@porto.hu")] },
          ],
        },
        { type: "p", text: "USA:" },
        {
          type: "list",
          ordered: false,
          items: [
            { text: "Name: Dawa Medical LLC" },
            { text: "Address: 7320 NW 12th St #103, Miami, FL 33126, US" },
            { text: ["E-mail: ", mail("marketing@dawamedical.com")] },
          ],
        },
        {
          type: "p",
          text: "Bulk orders are delivered in the same way as other orders: by PORTÓ Budapest Kft. worldwide except the USA, and by Dawa Medical LLC in the USA.",
        },
        {
          type: "p",
          text: "Any data have to be transferred to third parties if they are required for investigating and/or examining criminal cases or cases of national security. If this happens, the third party who requires the data must define what data they need and name the exact purpose of data controlling, too.",
        },
        {
          type: "p",
          text: "Apart from the cases described above, no data can be transferred to any other third parties without the consent of the User.",
        },
        {
          type: "p",
          text: "We do not forward enquiries to our distribution partners.",
        },
        {
          type: "h3",
          text: "9. What happens if Personal Data are not shared or if a person ceases to share it?",
        },
        {
          type: "p",
          text: "No User is obligated to share any Personal Data, visiting the webpage is possible without doing so (or after withdrawing a consent to Data Controlling). In this case, however, Users may have limited access to our services.",
        },
      ],
    },
    {
      // Row P03.
      id: "health-data",
      heading: "Health data",
      blocks: [
        {
          type: "p",
          text: "Your order may reveal information about your health, because the products we sell are medical devices. We therefore process your order data on the basis of the explicit consent you give when you place the order (Article 9(2)(a) GDPR), in addition to the performance of the contract (Article 6(1)(b) GDPR).",
        },
        {
          type: "p",
          text: "Apart from orders, we do not ask for health data, and you do not need to give any to contact us. If your message contains information about your health, we process it on the basis of your explicit consent (Article 9(2)(a) GDPR), use it only to answer that message, and delete it together with the message.",
        },
      ],
    },
    {
      // Row P10. The Dawa safeguard sentence waits for the signed SCC (see the header).
      id: "transfers-outside-the-eea",
      heading: "Transfers outside the European Economic Area",
      blocks: [
        {
          type: "p",
          text: "Some recipients are located outside the European Economic Area: Dawa Medical LLC (USA, delivery of orders to the USA), Netlify, Inc. (USA), Shopify (Canada, USA), Google (USA) and Microsoft (USA, our e-mail service).",
        },
        {
          type: "p",
          text: "Netlify, Inc. and Microsoft Corporation participate in the EU–U.S. Data Privacy Framework, which the European Commission found to provide an adequate level of protection (Article 45 GDPR); Netlify’s data processing terms also include the EU Standard Contractual Clauses (Article 46(2)(c) GDPR). Google LLC also participates in the EU–U.S. Data Privacy Framework.",
        },
        {
          type: "p",
          text: "Our online shop is provided by Shopify International Limited (Ireland). Shopify transfers data to Shopify Inc. in Canada on the basis of the European Commission’s adequacy decision for Canada (Article 45 GDPR), and to its other group companies and service providers, including in the USA, under the Binding Corporate Rules and EU standard contractual clauses in its data processing terms (Article 46(2)(b) and (c) GDPR).",
        },
      ],
    },
    {
      id: "data-protection",
      heading: "Data protection",
      blocks: [
        {
          type: "p",
          text: "The Data Controller makes every effort (that can be expected rationally) so that the principles of the safety of data can prevail. This can be summarized in the following way.",
        },
        { type: "h3", text: "1. Availability" },
        {
          type: "p",
          text: "Those who have the right to access the necessary data are able to do so at any time.",
        },
        { type: "h3", text: "2. Confidentiality" },
        {
          type: "p",
          text: "Every piece of data is available only for those who are authorized to control and process it.",
        },
        { type: "h3", text: "3. Authenticity and Integrity" },
        {
          type: "p",
          text: "During the process of data storing and controlling the data itself remains unchanged.",
        },
        {
          type: "p",
          text: "While the data is being stored, the Data Controller performs every measures of protection and precaution (that can be expected rationally) so that the data shall be protected against stealing, unauthorized accessing, becoming damaged, corrupted, deleted, destroyed and published (regardless of a result of an intentional or unintentional act), failures of electronic or any other forms (including natural disasters).",
        },
      ],
    },
    {
      id: "data-breach-and-its-handling",
      heading: "Data Breach and its Handling",
      blocks: [
        // Row P16.
        {
          type: "p",
          text: "The Data Controller reports personal data breaches to the NAIH within 72 hours, as required by Art. 33 GDPR.",
        },
        {
          type: "p",
          text: "In case of data breach of high risk, the Data Controller informs the persons who are involved (due to their rights and freedom) with no delay.",
        },
        {
          type: "p",
          text: "By doing so the Data Controller explains clearly and in a legible form",
        },
        {
          type: "list",
          ordered: false,
          items: [
            { text: "the nature of the breach" },
            { text: "the probable consequences of the breach" },
            {
              text: "the actions planned or performed to handle the breach, including the actions which are to lessen the possible negative consequences",
            },
            {
              text: "provides the contact of the data protection officer, or if he/she is not available at that time, of a person who is able to give ample amount of information about the situation.",
            },
          ],
        },
        {
          type: "p",
          text: "The Data Controller need not inform the persons who are involved if",
        },
        {
          type: "list",
          ordered: false,
          items: [
            {
              text: "the Data Collector performed actions which made the data affected by the breach incomprehensible (e.g. by using encryption on the data)",
            },
            {
              text: "informing the persons who are involved would require actions of unproportional effort (in this case information shall be provided in another form, e.g. publishing)",
            },
            {
              text: "due to the actions performed by the Data Collector the high risk does not exist anymore.",
            },
          ],
        },
      ],
    },
    {
      // Row P12.
      id: "cookies",
      heading: "Cookies",
      blocks: [
        {
          type: "p",
          text: "www.urodapter.com does not use cookies. We measure visits with Simple Analytics (Simple Analytics B.V., the Netherlands), an analytics service that does not use cookies, stores nothing on your device, does not collect personal data such as your IP address and does not follow you across websites. We see only aggregated statistics, such as the number of page views and the websites visitors came from.",
        },
        {
          type: "p",
          text: "Videos hosted on YouTube are loaded from youtube-nocookie.com only when you click play; YouTube (Google Ireland Ltd.) may then store information on your device.",
        },
        {
          type: "p",
          text: [
            "The checkout and order pages (ify.urosystem.com, shop.urosystem.com) are run by Shopify, which uses cookies needed for the cart and checkout: ",
            web("https://www.shopify.com/legal/cookies"),
          ],
        },
      ],
    },
    {
      id: "the-visitors-and-users-rights",
      heading: "The Visitors’ and Users’ Rights",
      blocks: [
        // Row P14.
        {
          type: "p",
          text: [
            "Every Visitor and User has right for the following actions which can be enforced by sending an e-mail to ",
            mail("mail@urosystem.com"),
            ". We answer within one month of receiving the request.",
          ],
        },
        { type: "p", text: "These rights are the following:" },
        { type: "h3", text: "1. The right to be informed forehand" },
        {
          type: "p",
          text: "Every person has the right to be informed about all the facts related to data controlling and processing, in a clear and legible form. This right exists even if the data controlling has not begun.",
        },
        { type: "h3", text: "2. The right to access" },
        {
          type: "p",
          text: "Every person has the right to receive a feedback about the process how his/her data is being controlled, including the nature of the data, the purpose and duration of controlling and the fact if his/her data is being transferred to a third person. Every person has the right to be informed about their rights related to data controlling and processing.",
        },
        {
          type: "p",
          text: "Certain services of the Webshop might not be available if the User does not allow that certain data are being transferred to third parties elaborated in the corresponding section of Data Controlling.",
        },
        // Row P13.
        { type: "h3", text: "3. The right to rectification" },
        {
          type: "p",
          text: [
            "Every User has the right to ask the Data Controller to correct his/her personal data. (The Users may be asked to provide some additional data if it is missing.) Every User can ask us to correct his/her personal data by e-mail to ",
            mail("mail@urosystem.com"),
            ". In your customer account (",
            web("https://shop.urosystem.com", "shop.urosystem.com"),
            ") you can also check your orders, change your address and cancel an order yourself.",
          ],
        },
        {
          type: "p",
          text: "Every natural or legal person whom the corrected data (of any nature) has been transferred shall be informed about the correction unless it is impossible or unproportional effort is required.",
        },
        { type: "h3", text: "4. The right to erasure and to be forgotten" },
        {
          type: "p",
          text: "Without any further notice or request the data of a User is to be deleted in the following cases:",
        },
        {
          type: "list",
          ordered: false,
          items: [
            {
              text: "the data collected and processed before is not used in the future",
            },
            {
              text: "the only legal basis of data controlling was the User’s consent, which has been withdrawn",
            },
            {
              text: "it has been proved that the data controlling has been illicit.",
            },
          ],
        },
        {
          type: "p",
          text: "Should the Data Controller used (or shared) Personal Data for any other purpose than described in the corresponding section of Data Controlling (e.g. surveys) before the arrival of the request, it was performed with the use of an anonymized form of data, which did and does not enable the identification of a User. In this case the right to be forgotten cannot be comprehended. (A brief explanation: in this situation it would be impossible to decide whose data should be deleted.)",
        },
        {
          type: "p",
          text: "Should any data of a User have been published (followed by a formerly expressed consent) and it must be deleted (due to the User’s right to erasure), every other data collector involved in the situation are attempted to be informed that the User requested the deletion of his/her data. The particular amount of effort taken depends on the available time, technology and the estimated costs of the action. Approved third parties are informed about the User’s request in all cases.",
        },
        { type: "h3", text: "5. The right to restrict" },
        {
          type: "p",
          text: "Should a User consider our methods of data controlling inappropriate he/she can request us to restrict the processing of their data.",
        },
        {
          type: "p",
          text: "If it becomes proven that the User’s or Visitor’s data has been illicit, restricting data instead of deleting it can be requested, too. In this case the Data Collector stores the data in question but does not process it.",
        },
        {
          type: "p",
          text: "Due to data restriction certain services of the Webpage might become restricted.",
        },
        { type: "h3", text: "6. Right to object" },
        {
          type: "p",
          text: "Any affected person has the right to object against controlling his/her Personal Data due to any reason related to his/her situation at any time; regardless of the Data Controlling is carried out in the public interest, in the exercise of an official authority vested in the controller, or controlling is carried out due to the need of exercising the legal claims of a third party.",
        },
        {
          type: "p",
          text: "In the cases above the Data Controller shall not control the related Personal Data any more unless it is proven by the Data Controller that doing so is a necessity based on legal reasons which override the interests, rights and freedom of the affected person or are in direct connection with proposing, exercising or protecting legal claims.",
        },
        {
          type: "p",
          text: "If the controlling of Personal Data happens for direct solicitation, the affected person has the right to object against controlling his/her Personal Data for this particular purpose. If an objection happens due to this reason, the related Personal Data shall not be controlled for this purpose in the future.",
        },
        {
          type: "p",
          text: "No Personal Data are being collected for research or statistic purposes in a form which enables the identification of any User; all collected data for these purposes are anonymized. Therefore, the affected person may object to control anonymized data only before collecting the described data takes place. Special attention has to be called to the right to object when or before the first contact between the Data Controller and the Visitor established, the related information has to be announced in a clear and unambiguous form, separated from any other pieces of information.",
        },
        { type: "h3", text: "7. The right to data portability" },
        {
          type: "p",
          text: "If the claim of Data Controlling is the consent of a Visitor or based on a contract, the User has the right to obtain all data related to him/her in a legible form that is viewable with a computer or any other similar digital device. The format of the data shall be a widespread one. Assuming it is attainable, the User may request that his/her data shall be transferred to another Data Controller.",
        },
        {
          type: "p",
          text: "Exercising the right to data portability may not affect disadvantageously the rights and freedom of other persons.",
        },
        { type: "h3", text: "8. Automated decision systems" },
        { type: "p", text: "The Webshop uses no automated decision systems." },
        { type: "h3", text: "9. The right to legal remedy" },
        {
          type: "p",
          text: "If a Visitor or User presumes that the data controlling happens improperly or in an illicit way, they have the rights to contact us by using the contact email address found on the Webpage.",
        },
        // Row P15.
        {
          type: "p",
          text: [
            "Any complaints related to controlling Personal Data can be addressed to Hungarian National Authority for Data Protection and Freedom of Information (NAIH; Nemzeti Adatvédelmi és Információszabadság Hatóság), 9–11 Falk Miksa utca, 1055 Budapest, Hungary; postal address: P.O. Box 9, 1363 Budapest; ",
            web("https://www.naih.hu", "www.naih.hu"),
            ". If you live in another EU country, you may also complain to the data protection authority there.",
          ],
        },
        {
          type: "p",
          text: [
            "The Visitor or User has the rights to exercise their rights in the form of a lawsuit at a civil court. Assessing the legal action is at the sphere of action of the court of justice. The plaint has to be submitted to the court corresponding to the Visitor’s living place. Further information about the Hungarian courts can be found at the following webpage: ",
            web("https://birosag.hu/torvenyszekek"),
            ".",
          ],
        },
      ],
    },
    {
      id: "terms-and-definitions",
      heading: "Terms and Definitions",
      blocks: [
        {
          type: "terms",
          items: [
            {
              term: "Administrator",
              text: "The person or persons, who are responsible for maintaining the Webshop.",
            },
            {
              term: "Customer",
              text: "A type of User who is able to purchase Products.",
            },
            {
              term: "Consent",
              text: "An express from the side of a Visitor which has been performed voluntarily, clearly and definitely based on an adequate form of informing, in which he/she agrees that their Personal Data can be controlled by the Data Controller. A Consent can be of a form of declaration, or any form of action that refers to the expression of will.",
            },
            {
              term: "Data Breach",
              text: "aka. Breach; an incident which leads to security issues, which means the loss, alteration or destruction of data (accidentally or illicit), and/or the illicit publishing or accessing to data.",
            },
            // Row P02.
            {
              term: "Data Controller",
              text: "UroSystem Zrt. (see Data Controller above).",
            },
            {
              term: "Data Controlling",
              text: "Any automatized or manually performed process applied to data. The term includes collecting, recording, systematization, conversion, query, publishing, applying, noticing, providing, spreading, harmonizing, restricting, deleting and destroying.",
            },
            {
              term: "Data Deleting",
              text: "aka. Erasure; making data unrecognizable in a way which guarantees that the particular data cannot be recovered in the future.",
            },
            {
              term: "Data Processing",
              text: "Any task executed on data, related to Data Controlling; regardless of its place, manner, used tools and methods.",
            },
            {
              term: "Data Processor",
              text: "A natural or legal person, or an organization without a legal personality who is assigned by the Data Controller to the task of processing data.",
            },
            {
              term: "Data Transferring",
              text: "Making data available for a certain third party.",
            },
            {
              term: "Info. Act",
              text: "The 2011/CXII. Act, which describes the right to self-determination and the freedom of information.",
            },
            {
              term: "Personal Data",
              text: "Any information which refers to an identified natural or legal person or enables the identification of them. A person is identifiable if this process can be done by either directly or indirectly using one or more types of Personal Data, eg. name, number (telephone or the number of documents like an ID card), online name, or data referring to physical, physiological, genetic, cultural, social, economic identity.",
            },
            {
              term: "Personally Identifiable Financial Information",
              text: "Aka. PIFI, any information provided by a consumer that would not be available otherwise publicly. It enables the unique and/or focused searching, identification and validation of a person’s financial information. PIFI include (but not limited to) the following sorts of information: name, company name, contact details, bank account number, credit card number, tax number.",
            },
            {
              term: "Protest",
              text: "A notice given by a person so that they express an objection to the controlling of their personal data, or they express a request of ceasing of Data Controlling, or deleting their data.",
            },
            {
              term: "User",
              text: "A person who is visiting the Webshop or who asks for quotation or information or to make a purchase of goods. See Visitor, Customer.",
            },
            {
              term: "Visitor",
              text: "A person who is visiting the Webshop without filling in forms or purchasing goods. Visitors need give no personal data for this action.",
            },
            // Row P01.
            {
              term: "Website",
              text: [
                web("https://www.urodapter.com"),
                " (and ",
                web("https://www.urosystem.com"),
                ")",
              ],
            },
            {
              term: "Webshop",
              text: [
                "the online shop at ",
                web("https://www.urodapter.com/shop"),
                ", including the checkout and order pages operated for the Data Controller by Shopify (ify.urosystem.com, shop.urosystem.com).",
              ],
            },
          ],
        },
      ],
    },
  ],
};

export const termsOfService: LegalDoc = {
  href: termsHref,
  title: "Terms of Service",
  metaTitle: "Terms of Service | UroDapter®",
  description: "The Terms of Service of Urosystem",
  effective: `Effective from ${effectiveDate}.`,
  // Row S10: "these Terms of Service" throughout, in place of "these Terms and Conditions".
  sections: [
    {
      id: "definitions",
      heading: "Definitions",
      blocks: [
        {
          type: "terms",
          items: [
            // Row T01.
            {
              term: "Webshop",
              text: [
                "the online shop at ",
                web("https://www.urodapter.com/shop", "www.urodapter.com/shop"),
                ", including the checkout and order pages operated for the Seller by Shopify (ify.urosystem.com, shop.urosystem.com).",
              ],
            },
            // Row T02.
            {
              term: "Seller",
              text: [
                "UroSystem Zrt. (UroSystem Ltd.), registered office: 26 Szent István park, 1137 Budapest, Hungary; company registration number: 01-10-046757 (Company Registry Court of Budapest); EU VAT number: HU22923820; e-mail: ",
                mail("shop@urosystem.com"),
                " (orders, returns and other purchase matters), ",
                mail("mail@urosystem.com"),
                " (all other matters); phone: +36 20 468 3882.",
              ],
            },
            // Row T02 (hosting provider; address checked on netlify.com/privacy, 2026-11-30).
            {
              term: "Hosting provider",
              text: [
                "Netlify, Inc., 101 2nd Street, San Francisco, CA 94105, USA; ",
                mail("privacy@netlify.com"),
                ".",
              ],
            },
            {
              term: "Customer",
              text: "Aka. Buyer, any natural or legal person who is purchasing products using the Webshop.",
            },
            // Row T23.
            {
              term: "Consumer",
              text: "a Customer who is a natural person acting outside his or her trade, business or profession.",
            },
            {
              term: "Product",
              text: "Plural Products, aka. Goods, any urological product available for purchasing in our Webshop, used by Our Company, bought by the Customer.",
            },
            {
              term: "Price",
              text: "Equals the amount of money shown on the Webpage or established otherwise.",
            },
            {
              term: "Order",
              text: "The intent expressed by the Customer to buy Product(s) in our Webshop.",
            },
            {
              term: "Shipping",
              text: "Aka. delivery, the process how the ordered Goods are delivered to the Customer.",
            },
            {
              term: "Shipping Documents",
              text: "the required documentation needed for performing the Shipping.",
            },
            // Row T03.
            {
              term: "Manufacturer",
              text: "Pharmico Medical Kft., 98. Füredi út, Debrecen, 4225, Hungary.",
            },
          ],
        },
      ],
    },
    {
      id: "general-conditions",
      heading: "General Conditions",
      blocks: [
        // Row T23.
        {
          type: "p",
          text: "These Terms of Service apply to all orders placed in the Webshop, by consumers and by institutions or businesses alike. Provisions that refer to consumers apply only to consumers; all other provisions apply to every Customer.",
        },
        {
          type: "list",
          ordered: true,
          items: [
            {
              text: "These Terms of Service shall apply to all contracts and orders regarding the sale of any Goods by Our Company to the Customer. If any Separate Contract is made between our Company and a Customer and it contains any information different to these Terms of Service, the terms and conditions written in the Separate Contract shall apply. Any terms and conditions of these Terms of Service not elaborated in a Separate Contract shall apply to the Separate Contract, too.",
            },
            {
              text: "Any Customer may receive these Terms of Service by email upon request.",
            },
            // Row T04 (the date is under the title).
            {
              text: "We may amend these Terms of Service. The version in force at the time of your order applies to that order.",
            },
            {
              text: "The acceptance of a sales order confirmation or invoicing for the Goods shall be deemed conclusive evidence of the Customer’s acceptance of these Terms of Service.",
            },
          ],
        },
      ],
    },
    {
      // Row T22.
      id: "how-to-order",
      heading: "How to Order",
      blocks: [
        {
          type: "p",
          text: "Choose the number of packs (up to 5) in the Shop, continue to the secure checkout, check and correct your data, and pay. The contract is concluded when we send the order confirmation e-mail. The contract language is English. The contract is not filed by us as a separate document; your order confirmation contains its terms.",
        },
      ],
    },
    {
      id: "product-information",
      heading: "Product Information",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            {
              text: "The specifications of a Product appearing in the Webshop match the actual specifications of the described Product. The Seller or the Manufacturer has the right to amend specifications without noticing the Customers of the Seller. Our Company makes all reasonable effort to provide accurate and up-to-date information on all Products available in the Webshop. The Customer can confirm any specifications by contacting the Seller in case of doubt.",
            },
            {
              text: "Our Company reserves the right to",
              blocks: [
                {
                  type: "list",
                  ordered: false,
                  items: [
                    { text: "change the price of a Product" },
                    { text: "modify a Product, including its specifications" },
                    { text: "withdraw a Product" },
                  ],
                },
                {
                  type: "p",
                  text: "without notifying the Customer beforehand.",
                },
                {
                  type: "p",
                  text: "Orders under completion shall not be altered due to these changes.",
                },
              ],
            },
            {
              text: "Our Company makes all reasonable effort to illustrate every Product in the Webshop as accurate as it is possible. The Seller takes no responsibility for minor differences between the illustration of the Product and the delivered Product as long as the differences do not affect the usability of the Product or the specifications directly described in the Webshop. Any details of the Goods can be confirmed by the Customer by contacting our Company.",
            },
          ],
        },
      ],
    },
    {
      id: "payment-conditions",
      heading: "Payment Conditions",
      blocks: [
        {
          type: "p",
          text: "The price of a Product shall be the Price shown in the Webshop, at the time when an order is made.",
        },
        {
          type: "list",
          ordered: true,
          items: [
            // Row T06.
            {
              text: "For deliveries within the European Union, prices include 27% Hungarian VAT; visitors from the European Union see the prices in the Webshop with VAT included. Visitors from outside the European Union see the prices without VAT. The VAT depends on the delivery address: the checkout shows the final amount, VAT and shipping included, before payment. Businesses in another member state of the European Union that give a valid EU VAT number are not charged VAT; they account for the VAT in their own country (reverse charge). For deliveries outside the European Union no VAT is charged; import VAT, duties and customs fees may be charged in the destination country and are paid by the Customer.",
            },
            // Row T07.
            {
              text: "The Price appearing in the Webshop is exclusive of shipping costs. The shipping cost is shown in the Webshop before the order is placed and is paid by the Customer.",
            },
            // Row T08.
            {
              text: "The payment of the Price, which shall include any other applicable costs, including the costs described under (1) and (2), shall be performed immediately after the order has been confirmed.",
            },
            // Row T09.
            {
              text: "The payment may be performed by bank card (Visa, Mastercard, American Express) or Apple Pay, processed by Stripe or by Shopify Payments (including Shop Pay).",
            },
            {
              text: "The shipping of the products shall be performed after the payment has been done.",
            },
            // Row T10: the sentence excluding withdrawal is deleted.
            {
              text: "Therefore, when the purchase has been submitted, the process of delivering the products to the customer is started instantly.",
            },
          ],
        },
      ],
    },
    {
      id: "shipping-and-collecting-conditions",
      heading: "Shipping and Collecting Conditions",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            {
              text: "Products shall be delivered to the address given by the Customer.",
            },
            // Row T12.
            {
              text: [
                "Estimated delivery times are shown in the Webshop and in the ",
                { text: "Shipping Policy", href: shippingHref },
                " before the order is placed. If not agreed otherwise, we deliver within 30 days of the order.",
              ],
            },
            // Row T13.
            {
              text: "The Goods are delivered by registered priority mail through the Seller’s shipping partners named in the Shipping Policy (PORTÓ Budapest Kft. for all countries except the USA; Dawa Medical LLC for the USA), at the shipping price shown at the time of the order. Orders to the USA are shipped by Dawa Medical LLC from its stock in the USA, so no import duties are charged on them. For other deliveries outside the European Union, import duties, taxes and customs fees of the destination country are not included and are paid by the Customer (DAP, Incoterms® 2020).",
            },
            // Row T14.
            {
              text: "Our Company makes every reasonable effort to meet the stated delivery period and to ship the Goods in perfect condition. If we cannot deliver the Goods within the estimated time, we will inform the Customer. If we fail to deliver within an additional period agreed with a consumer, the consumer may terminate the contract and receive a full refund.",
            },
            {
              text: "Our Company shall not be liable if the Shipping fails to be completed due to reasons beyond its control.",
            },
            // Row T15.
            {
              text: "The risk of loss of or damage to the Goods passes to the Customer when the Customer, or a third party indicated by the Customer other than the carrier, acquires physical possession of the Goods.",
            },
          ],
        },
      ],
    },
    {
      // Row T16.
      id: "discounts",
      heading: "Discounts",
      blocks: [
        {
          type: "list",
          ordered: false,
          items: [
            {
              text: "Discount codes may be issued for specific campaigns and are entered at checkout.",
            },
            {
              text: "First-purchase offer: first-time customers who ask for it through the contact form receive a personal discount code worth 50% of the price of one pack of 10 UroDapter®, to be entered at checkout. The code can be used once.",
            },
            {
              text: "Healthcare professionals may receive a discount of up to the full price by individual decision; after their request, we contact them by e-mail.",
            },
            {
              text: "Discounts do not apply to shipping costs, except that free packs for healthcare professionals are also shipped free of charge.",
            },
          ],
        },
      ],
    },
    {
      // Row T10, with the model withdrawal form of Directive 2011/83/EU,
      // Annex I(B), for the 30-day period.
      id: withdrawalSectionId,
      heading: "Returns and Right of Withdrawal",
      blocks: [
        {
          type: "p",
          text: "You may withdraw from your order within 30 days of receiving it, without giving any reason. For consumers in the European Union, this 30-day period includes and extends the statutory 14-day right of withdrawal, and the statutory rules below apply for the whole 30 days. The period starts on the day on which you, or a third party other than the carrier indicated by you, acquire physical possession of the goods.",
        },
        {
          type: "p",
          text: [
            "To withdraw, write to ",
            mail("shop@urosystem.com"),
            " or use the Withdraw from order button in your customer account (",
            web("https://shop.urosystem.com", "shop.urosystem.com"),
            "); any unequivocal statement is sufficient. We will send you a return shipping label at our cost and instructions. Customers in the USA return the goods to our US partner, Dawa Medical LLC, 7320 NW 12th St #103, Miami, FL 33126, USA; all other customers to our shipping partner in Hungary, PORTÓ Budapest Kft., Pozsonyi út 40., alagsor, 1137 Budapest, Hungary.",
          ],
        },
        {
          type: "p",
          text: "We will reimburse all payments received from you, including the costs of standard delivery, to your original payment method without undue delay and not later than 14 days from the day we are informed of your decision. We may withhold the reimbursement until we have received the goods back or you have supplied evidence of having sent them back.",
        },
        {
          type: "p",
          text: "Discounted products can be withdrawn and returned under the same conditions.",
        },
        {
          type: "p",
          text: "The right of withdrawal does not apply to sterile packs whose seal has been broken after delivery, as they are not suitable for return for reasons of health protection and hygiene.",
        },
        { type: "h3", text: "Model withdrawal form" },
        {
          type: "p",
          text: "Complete and return this form only if you wish to withdraw from the contract. You may use it within 30 days of receiving the goods, but you do not have to.",
        },
        {
          type: "list",
          ordered: false,
          items: [
            {
              text: [
                "To: UroSystem Zrt., 26 Szent István park, 1137 Budapest, Hungary; ",
                mail("shop@urosystem.com"),
              ],
            },
            {
              text: "I/We (*) hereby give notice that I/We (*) withdraw from my/our (*) contract of sale of the following goods:",
            },
            { text: "Ordered on (*) / received on (*):" },
            { text: "Name of consumer(s):" },
            { text: "Address of consumer(s):" },
            {
              text: "Signature of consumer(s) (only if this form is notified on paper):",
            },
            { text: "Date:" },
          ],
        },
        { type: "p", text: "(*) Delete as appropriate." },
      ],
    },
    {
      // Row T17.
      id: "warranty",
      heading: "Warranty (conformity of goods)",
      blocks: [
        {
          type: "p",
          text: [
            "The statutory warranty for lack of conformity applies (for consumers, two years from delivery). Please inspect your order upon receipt. If a Product is defective, damaged or not what you ordered, contact ",
            mail("shop@urosystem.com"),
            "; we will replace it or refund the price, as you choose. We investigate every complaint under our ISO 13485 quality management system. For hygiene reasons, a pack whose sterile seal has been broken cannot be exchanged unless the Product is defective.",
          ],
        },
      ],
    },
    {
      id: "return-and-refund",
      heading: "Return and Refund",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            {
              text: "Our Company takes every reasonable effort to ensure that all the purchased products are being delivered in perfect condition. After the shipping has been completed, the Customer is to examine whether the ordered products have been delivered in perfect quantity and condition.",
            },
            // Row T17: the "exchange is not possible" sentence went to Warranty.
            {
              text: "In case of the shipped Goods’ packaging is apparently damaged we recommend not to accept the delivery.",
            },
            {
              text: "The process of refund of any Products in the particular cases described under (2) shall be a subject to approval from Our Company.",
            },
            // Row T18 (the old item 5 is deleted, row T17).
            {
              text: "Please inspect your order upon receipt and tell us about any damage or defect as soon as possible; this does not limit your statutory rights.",
            },
            {
              text: "Refunds are made to your original payment method within 14 days: if you withdraw from your order, within 14 days of receiving your withdrawal (we may wait until we have received the goods back or you have shown that you sent them); if a Product is defective, damaged or not what you ordered, within 14 days of approving your claim.",
            },
            {
              text: "The costs of refunding Products shall be borne by the Seller.",
            },
          ],
        },
      ],
    },
    {
      id: "liability",
      heading: "Liability",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            {
              text: "Our Company shall not be liable for any implications made by the Buyer, or any party being involved in the process of completing an Order regarding the quality or the specifications of the Products, or their suitability for any purpose the Customer’s intentions of use.",
            },
            // Row T19.
            {
              text: "Our Company shall not be liable for any loss or damage suffered by the Customer induced by the inappropriate use of any Products, including use not in accordance with the Instructions for Use.",
            },
            {
              text: "Our Company shall not be liable for any delay or failure to perform any obligations stated in these Terms of Service if it is induced by force majeure events, including but not limited to the following: accidents, natural disasters, breakdown of machinery, unavailability of raw materials, strike, acts of Gods. If any delay persists for an amount of time which Our Company considers unreasonable or if any effort made to overcome the obstacles induced by a force majeure event is futile, the Seller may terminate the contract without any liability.",
            },
            // Row T19.
            {
              text: "Nothing in these Terms of Service limits or excludes liability that cannot be limited or excluded under applicable law, in particular liability for death or personal injury, for intentional or grossly negligent conduct, or under product liability law, nor the statutory rights of consumers.",
            },
          ],
        },
      ],
    },
    {
      id: "miscellaneous",
      heading: "Miscellaneous",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            {
              text: "Our Company makes every reasonable effort to maintain the safety of the Webshop. For any losses and damages induced by the use of the Webshop our Company shall not be liable.",
            },
            {
              text: "The waiver or failure to enforce of any parts of these Terms of Service by either party shall not be construed as a waiver of the other parts of these Terms of Service, nor as a waiver of the same part of it any time subsequently.",
            },
            {
              text: "If any term or provision of these Terms of Service becomes stated invalid, unenforceable or illegal for any reason and by any court, the remaining part of these Terms of Service still shall apply.",
            },
            // Row T20.
            {
              text: "These Terms of Service and any contracts made between Our Company and the Customer shall be governed and construed in accordance with the laws of Hungary. The parties hereby submit to the exclusive jurisdiction of the Hungarian courts. If you are a consumer, this choice of law does not deprive you of the protection of the mandatory provisions of the law of your country of habitual residence, and you may also bring proceedings before the courts of that country.",
            },
          ],
        },
      ],
    },
    {
      // Row T21.
      id: "complaints",
      heading: "Complaints",
      blocks: [
        {
          type: "p",
          text: [
            "You can send a complaint about a purchase to ",
            mail("shop@urosystem.com"),
            " or by post to UroSystem Zrt., 26 Szent István park, 1137 Budapest, Hungary. We answer written complaints in writing within 30 days.",
          ],
        },
        {
          type: "p",
          text: [
            "Consumers may also turn to the conciliation board of our registered office: Budapest Conciliation Board (Budapesti Békéltető Testület), 1016 Budapest, Krisztina krt. 99., 1st floor, room 111; postal address: 1253 Budapest, P.O. Box 10; e-mail: ",
            mail("bekelteto.testulet@bkik.hu"),
            "; phone: +36 1 488 2131; web: ",
            web("https://bekeltet.bkik.hu", "bekeltet.bkik.hu"),
            ", where a request can also be submitted online.",
          ],
        },
        {
          type: "p",
          text: [
            "Consumers in other EU countries can also get help from the European Consumer Centre in their own country or from the European Consumer Centre Hungary (",
            web("https://www.magyarefk.hu", "www.magyarefk.hu"),
            ").",
          ],
        },
      ],
    },
    {
      // Row T24.
      id: "contact-information",
      heading: "Contact Information",
      blocks: [
        {
          type: "p",
          text: [
            "Questions about these Terms of Service should be sent to ",
            mail("shop@urosystem.com"),
            " or through the contact form at ",
            {
              text: "www.urodapter.com/support#contact",
              href: resolve("/support") + "#contact",
            },
            ".",
          ],
        },
      ],
    },
  ],
};

export const shippingPolicy: LegalDoc = {
  href: shippingHref,
  title: "Shipping Policy",
  metaTitle: "Shipping Policy | UroDapter®",
  description: "The Shipping Policy of Urosystem",
  effective: `Effective from ${effectiveDate}.`,
  sections: [
    {
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            // Row S01.
            {
              text: "The shipping companies which are responsible for delivering the products purchased by the customer are the following:",
              blocks: [
                { type: "p", text: "Worldwide except the USA:" },
                {
                  type: "list",
                  ordered: false,
                  items: [
                    { text: "Name: PORTÓ Budapest Kft." },
                    {
                      text: "Address: Pozsonyi út 40., alagsor, 1137 Budapest, Hungary",
                    },
                    { text: "Company registration number: 01-09-677964" },
                    {
                      text: [
                        "Web: ",
                        web("https://www.porto.hu", "www.porto.hu"),
                      ],
                    },
                    { text: ["E-mail: ", mail("porto@porto.hu")] },
                  ],
                },
                { type: "p", text: "USA:" },
                {
                  type: "list",
                  ordered: false,
                  items: [
                    { text: "Name: Dawa Medical LLC" },
                    {
                      text: "Address: 7320 NW 12th St #103, Miami, FL 33126, US",
                    },
                    { text: ["E-mail: ", mail("marketing@dawamedical.com")] },
                  ],
                },
                {
                  type: "p",
                  text: "Parcels are sent by registered priority mail.",
                },
              ],
            },
            // Row S02.
            {
              text: "Shipping costs per order, to all countries:",
              blocks: [
                {
                  type: "list",
                  ordered: false,
                  items: [
                    { text: "1 pack (10 adapters): €10.00" },
                    { text: "2–5 packs: €25.00" },
                  ],
                },
                {
                  type: "p",
                  text: "For deliveries within the European Union, 27% VAT is added: €12.70 and €31.75. Up to 5 packs per order.",
                },
              ],
            },
            // Row S03 (S04: the USA stays 10 days).
            {
              text: "The estimated delivery time, according to the customer’s country as follows:",
              blocks: [
                {
                  type: "list",
                  ordered: false,
                  items: [
                    { text: "European countries: 12 days" },
                    { text: "USA: 10 days" },
                    {
                      text: "Armenia, Azerbaijan, Georgia, Kazakhstan, Kyrgyzstan, Moldova, Tajikistan, Turkmenistan, Ukraine, Uzbekistan: 19 days",
                    },
                    { text: "Other countries: 15 days" },
                  ],
                },
                {
                  type: "p",
                  text: "Estimated delivery times in calendar days, by the customer’s country. For information only; may differ in certain cases.",
                },
              ],
            },
            // Row S09.
            {
              text: "Orders are dispatched within 5 working days of payment. You receive the tracking number by e-mail.",
            },
            // Row S05.
            {
              text: "Orders to the USA are shipped from stock in the USA, so no import duties are charged on them. For other deliveries outside the European Union, import duties, taxes and customs fees are not included in the price or the shipping cost; they are charged by the destination country and paid by the customer.",
            },
            // Row S06: keep in step with the Shopify shipping settings.
            {
              text: "We do not deliver to Cuba, Iran, North Korea, Russia or Syria, nor to Bouvet Island or Heard Island and McDonald Islands.",
            },
            // Row S07.
            {
              text: [
                "In case the customer has not received the purchased products, we recommend they contact UroSystem Zrt. at ",
                mail("shop@urosystem.com"),
                " or through the contact form at ",
                {
                  text: "www.urodapter.com/support#contact",
                  href: resolve("/support") + "#contact",
                },
                " (subject: Shipping Question).",
              ],
            },
            // Row S08.
            {
              text: "Each order is shipped as one parcel, also when it contains 2–5 packs. Separate orders are shipped separately, each with its own shipping cost.",
            },
            // Row S10.
            {
              text: [
                "Further information regarding shipping, delivery and refund that has not been detailed above is included in our ",
                { text: "Terms of Service", href: termsHref },
                ".",
              ],
            },
          ],
        },
      ],
    },
  ],
};

/** In the order of the footer. */
export const legalDocs = [privacyPolicy, termsOfService, shippingPolicy];

/** The Shop's link to the Terms' returns section (row R11). */
export const withdrawalTermsHref =
  `${termsHref}#${withdrawalSectionId}` as ResolvedPathname;
/** The Privacy Policy, for consent checkboxes (rows P04, P05). */
export { privacyHref };
