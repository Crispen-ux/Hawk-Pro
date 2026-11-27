// Legal copy for the public policy pages. Plain language, South African law.
// Review with the business owner before publishing; edit dates when amended.

export type LegalBlock =
  | { type: "h2"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] };

export type LegalDocument = {
  slug: string;
  title: string;
  summary: string;
  updatedAt: string; // ISO 8601 date
  body: LegalBlock[];
};

export const LEGAL_LINKS: { label: string; to: string }[] = [
  { label: "Terms and conditions", to: "/legal/terms" },
  { label: "Privacy policy", to: "/legal/privacy" },
  { label: "Refund and returns policy", to: "/legal/refunds" },
];

const TERMS: LegalDocument = {
  slug: "terms",
  title: "Terms and conditions",
  summary:
    "The terms that apply when you use this website, hold a customer account or place an order with HAWK.",
  updatedAt: "2026-11-27",
  body: [
    {
      type: "p",
      text: "These terms govern your use of this website, your customer account and every order you place with us. They are read together with our privacy policy and our refund and returns policy.",
    },
    {
      type: "h2",
      text: "Who we are",
    },
    {
      type: "p",
      text: "This site is operated by HAWK, a professional audio business offering speakers, subwoofers, accessories, sound systems, equipment rentals and speaker repairs. Our contact details are listed in the site footer and at the end of this page. In these terms, “HAWK”, “we”, “us” and “our” mean that business, and “you” means the visitor, account holder or customer using the site.",
    },
    {
      type: "p",
      text: "Where a quote, order confirmation, repair docket or rental agreement sets out its own conditions, those conditions apply to that transaction and read together with these terms.",
    },
    {
      type: "h2",
      text: "Accepting these terms",
    },
    {
      type: "ul",
      items: [
        "By browsing the site, creating an account or placing an order, you agree to these terms.",
        "If you do not agree with any part of them, do not use the site or place an order.",
        "You must be 18 or older, or have the consent of a legal guardian, to place an order.",
      ],
    },
    {
      type: "h2",
      text: "Your account",
    },
    {
      type: "p",
      text: "You can browse without an account. An account keeps your delivery details, orders and repairs together, and is protected by your password and a one-time code sent to your email address.",
    },
    {
      type: "ul",
      items: [
        "Keep your password and email codes private. You are responsible for activity that takes place through your account.",
        "Contact us promptly if you believe your account has been used without your permission so that we can secure it.",
        "We may suspend an account that we reasonably believe has been compromised, is being used fraudulently, or is breaking these terms.",
        "Public registration creates customer accounts only. Staff access to administration is not available through the site's sign-up forms.",
      ],
    },
    {
      type: "h2",
      text: "Product information and availability",
    },
    {
      type: "ul",
      items: [
        "We work to keep descriptions, specifications, images, pack contents and pricing accurate. Products and specifications develop over time and may change without notice.",
        "Images are for illustration. The colour, finish and items confirmed on your order are the ones that apply.",
        "An item shown as available is not reserved for you until your order is accepted and payment is confirmed.",
        "Stock, lead times and delivery estimates may change between adding something to your cart and dispatch.",
      ],
    },
    {
      type: "h2",
      text: "Prices, payment and taxes",
    },
    {
      type: "ul",
      items: [
        "Prices are shown in South African Rands (ZAR). Where VAT applies it is either included in the displayed price or shown separately at checkout.",
        "Payment is handled by a secure third-party payment provider. We do not store your full card or bank card details on this site.",
        "Your payment method is authorised when you place the order and charged when the provider confirms the payment.",
        "We may cancel or refuse an order, for example where an item is out of stock, a price was displayed in error, or we cannot deliver to your address. If you have already paid for an order that we cancel, we refund you in full.",
        "If an obvious pricing or description error appears on the site, that display is not an offer. We will give you the correct details and you can decide whether to continue.",
      ],
    },
    {
      type: "h2",
      text: "Delivery and collection",
    },
    {
      type: "ul",
      items: [
        "Delivery costs, available destinations and estimated transit times for your address are shown at checkout. Estimates are planning guides, not guarantees, and delays outside our control may occur.",
        "You are responsible for a complete, accurate delivery address and a contact number. Redelivery caused by incorrect details may be charged to you.",
        "Risk in the goods passes to you when they are delivered. Inspect the package on arrival and report damage or shortages promptly under our refund and returns policy.",
        "Where collection is offered, we agree a collection point and time with you. Goods ready for collection must be collected within the period we confirm.",
      ],
    },
    {
      type: "h2",
      text: "Equipment rentals",
    },
    {
      type: "ul",
      items: [
        "A rental enquiry or quote request is not a booking. Your rental is confirmed only when we confirm availability and you accept the quote.",
        "Your quote sets out the equipment, rental period, price, deposit and any conditions that apply to that booking.",
        "You are responsible for the equipment from handover until it is returned, including loss, theft and damage beyond fair wear and tear.",
        "Deposits are held against that booking and are dealt with under the terms of your quote when the equipment is returned.",
        "Cancellation and postponement terms are stated in your quote, so contact us as early as possible if your plans change.",
      ],
    },
    {
      type: "h2",
      text: "Repairs and diagnostics",
    },
    {
      type: "ul",
      items: [
        "Repairs start with an assessment. We confirm the findings, the cost and the expected timing, and do not begin chargeable work without your approval.",
        "If you decide not to go ahead with a quoted repair, we return the equipment. Any assessment or handling charge is confirmed with you in advance.",
        "Where parts are unavailable or a unit is beyond economical repair, we tell you and discuss the options with you.",
        "A repair is documented when the work is completed, including the fault addressed and any parts fitted.",
      ],
    },
    {
      type: "h2",
      text: "Returns, refunds and cancellations",
    },
    {
      type: "p",
      text: "Returns, exchanges and refunds are handled under our refund and returns policy. The returns conditions shown on a product page and at checkout form part of your order and apply to that order.",
    },
    {
      type: "h2",
      text: "Warranty and your statutory rights",
    },
    {
      type: "ul",
      items: [
        "Warranty terms, where they apply, are stated on the relevant product page or with your order.",
        "Nothing in these terms excludes or limits rights you have under the Consumer Protection Act 68 of 2008 or other applicable law. Where a term conflicts with those rights, the law prevails.",
      ],
    },
    {
      type: "h2",
      text: "Acceptable use of this site",
    },
    {
      type: "ul",
      items: [
        "Use the site only for lawful purposes and in a way that does not infringe the rights of others.",
        "Do not attempt to breach security, overload the site, introduce malicious code, harvest information or scrape content at scale.",
        "Do not misrepresent your identity, place fraudulent orders, or use another person's payment method without permission.",
        "Do not resell or represent products purchased from us as authorised, refurbished or new where they are not.",
      ],
    },
    {
      type: "h2",
      text: "Content and intellectual property",
    },
    {
      type: "p",
      text: "The site's design, text, images, logos, guides and software belong to us or our licensors and are protected by law. You may view and print content for your own personal, non-commercial use. You may not reproduce, adapt or commercially exploit it without our written permission. Product names and brand marks belong to their respective owners.",
    },
    {
      type: "h2",
      text: "Tools, calculators and guides",
    },
    {
      type: "p",
      text: "The calculators, audio tools and guides on this site are general information to help you plan a setup. They are not professional engineering advice. Always check results against your equipment specifications and, where a decision matters, take qualified advice.",
    },
    {
      type: "h2",
      text: "Third-party services",
    },
    {
      type: "p",
      text: "The site uses third-party providers for payment, email delivery and hosting so that the store can run. Links or integrations to third-party services are provided for convenience. We are not responsible for their content, availability or practices, and their own terms apply when you use them.",
    },
    {
      type: "h2",
      text: "Disclaimers and liability",
    },
    {
      type: "ul",
      items: [
        "The site is provided on an “as is” and “as available” basis. We do not promise that it will be uninterrupted, error-free or free of harmful components.",
        "To the extent permitted by law, we are not liable for indirect, incidental or consequential loss, loss of profit, or loss of data arising from your use of the site.",
        "Our liability for any claim relating to a product or an order is limited to the extent permitted by law.",
        "Nothing in these terms limits liability that cannot be limited by law, including liability under the Consumer Protection Act 68 of 2008.",
      ],
    },
    {
      type: "h2",
      text: "Privacy",
    },
    {
      type: "p",
      text: "Our privacy policy explains what personal information we collect, why we use it, how we protect it and what you can ask us to do with it.",
    },
    {
      type: "h2",
      text: "Changes to these terms",
    },
    {
      type: "p",
      text: "We may update these terms from time to time. The date at the top of this page shows when they last changed. Updated terms apply from the moment they are published and do not change an order we have already accepted, unless the law or your agreement with us requires it.",
    },
    {
      type: "h2",
      text: "Complaints and disputes",
    },
    {
      type: "ol",
      items: [
        "Contact us first with your order number and a description of what went wrong. We aim to acknowledge your message within two business days and respond as quickly as we can.",
        "If we cannot resolve the matter between us, you may use the dispute options available under South African law, including complaining to the Consumer Goods and Services Ombud or the National Consumer Commission.",
        "Nothing in this section takes away rights or remedies you have as a consumer.",
      ],
    },
    {
      type: "h2",
      text: "Governing law",
    },
    {
      type: "p",
      text: "These terms are governed by the laws of South Africa, and the South African courts have jurisdiction, without limiting any rights you have as a consumer under applicable law.",
    },
  ],
};

const PRIVACY: LegalDocument = {
  slug: "privacy",
  title: "Privacy policy",
  summary:
    "What personal information HAWK collects, why we use it, how we protect it and the choices you have.",
  updatedAt: "2026-11-27",
  body: [
    {
      type: "p",
      text: "This policy explains the personal information we collect when you use this website, hold a customer account or deal with us about an order, rental or repair. We handle personal information in line with the Protection of Personal Information Act 4 of 2013 (POPIA) and other applicable South African law.",
    },
    {
      type: "h2",
      text: "Who is responsible for your information",
    },
    {
      type: "p",
      text: "HAWK is the responsible party for the personal information described in this policy. Our contact details appear at the end of this page. Where a service provider processes information for us, for example our email or hosting provider, it acts on our instructions and may only use it to provide that service.",
    },
    {
      type: "h2",
      text: "Information we collect",
    },
    {
      type: "ul",
      items: [
        "Information you give us: your name, email address, phone number, delivery and billing address, account details, and any message you send through an enquiry, rental request, repair request or support conversation.",
        "Order and transaction information: what you ordered, amounts, currency, delivery method, notes you add, and whether payment was completed, cancelled or refunded. Full card and bank details are entered directly with our payment provider and are not stored on this site.",
        "Account and security information: your password, which is stored only as an encrypted hash, one-time sign-in codes, sign-in times and security events such as failed attempts.",
        "Technical information: browser and device type, IP address, pages viewed and the time of your visit, collected automatically to keep the service secure, fix faults and understand how the site is used.",
        "Repair and rental details: equipment make and model, fault descriptions, photos you send, and event dates or venue details.",
        "Marketing preferences: whether you have asked to receive updates from us.",
      ],
    },
    {
      type: "h2",
      text: "How we use it",
    },
    {
      type: "ul",
      items: [
        "To process, deliver and support your orders, take payment, issue receipts and keep you updated on order and delivery status.",
        "To create and secure your account, sign you in, and send one-time codes and security alerts by email.",
        "To answer enquiries, prepare rental quotes, arrange repairs and provide after-sales support.",
        "To keep the records we are required to keep, such as sales and tax records.",
        "To detect and prevent fraud, abuse and unauthorised access, and to keep the site reliable.",
        "To send marketing where you have opted in. You can opt out at any time.",
      ],
    },
    {
      type: "h2",
      text: "Our legal grounds for using it",
    },
    {
      type: "p",
      text: "We process personal information to perform our contract with you (for example an order, an account or a delivery), where you have given consent (such as marketing), for legitimate interests such as securing and improving the service, and to comply with legal obligations such as record keeping.",
    },
    {
      type: "h2",
      text: "Cookies and similar technologies",
    },
    {
      type: "ul",
      items: [
        "We use strictly necessary cookies and local storage to keep you signed in, remember your cart and protect forms. Session cookies are signed, stored as HttpOnly and expire after a period of inactivity.",
        "We do not sell personal information and do not share it with advertising networks.",
        "You can block or delete cookies in your browser settings. Essential cookies are required for sign-in and checkout to work, so disabling them may stop those features from functioning.",
      ],
    },
    {
      type: "h2",
      text: "When we share it",
    },
    {
      type: "ul",
      items: [
        "Payment provider: to authorise, verify, capture and refund payments.",
        "Email service provider: to deliver order confirmations, one-time codes and support messages.",
        "Hosting and infrastructure providers: where the site and its data are stored and processed.",
        "Delivery partners: the name, address and contact details needed to deliver your order.",
        "Professional advisers or authorities: where the law requires it, or to protect our rights and safety.",
      ],
    },
    {
      type: "p",
      text: "We do not sell your personal information. Service providers may only use it to deliver the service we engage them for and must protect it.",
    },
    {
      type: "h2",
      text: "Cross-border transfers",
    },
    {
      type: "p",
      text: "Some providers may process information outside South Africa. Where that happens, we take reasonable steps to require the recipient to protect it to a standard required by POPIA.",
    },
    {
      type: "h2",
      text: "How long we keep it",
    },
    {
      type: "ul",
      items: [
        "Account information: for as long as your account is active.",
        "Orders, invoices and tax records: for as long as the law requires.",
        "Enquiry, rental and repair records: for as long as we need them to support you and keep our records, then deleted or made anonymous.",
        "Marketing preferences: until you opt out, plus a record of your choice so that we respect it.",
        "Security logs: for a limited period for debugging, fraud prevention and dispute handling.",
      ],
    },
    {
      type: "h2",
      text: "How we protect it",
    },
    {
      type: "ul",
      items: [
        "Encrypted connections (HTTPS) across the site, including sign-in and checkout.",
        "Passwords stored only as salted hashes, never in plain text, with one-time codes that expire quickly and can be used a limited number of times.",
        "Signed, HttpOnly session cookies, an access check against the database on every protected request, and rate limiting on sign-in attempts.",
        "Access limited to the people who need it to do their work.",
      ],
    },
    {
      type: "p",
      text: "No system is completely secure. If we become aware of a compromise of personal information, we will take remedial steps and notify you and the Information Regulator where the law requires it.",
    },
    {
      type: "h2",
      text: "Your rights",
    },
    {
      type: "ul",
      items: [
        "Ask what personal information we hold about you and receive a copy of it.",
        "Ask us to correct or delete information that is inaccurate, irrelevant, out of date, incomplete, misleading or unlawfully obtained.",
        "Ask for restriction of processing, object to processing, or withdraw consent at any time. Withdrawing consent does not affect processing that already took place.",
        "Ask us to confirm whether we process your information and, where applicable, who we shared it with.",
        "Complain to the Information Regulator (South Africa), whose contact details are published on its official website, if you believe your information has been mishandled.",
      ],
    },
    {
      type: "h2",
      text: "Marketing choices",
    },
    {
      type: "p",
      text: "You can opt out of marketing emails using the link in any message or by contacting us. Messages about orders, accounts, security and repairs are not marketing, so we will still send those.",
    },
    {
      type: "h2",
      text: "Children",
    },
    {
      type: "p",
      text: "The site is not directed at children under 18 and we do not knowingly collect their personal information. If you believe a child has given us information, contact us and we will remove it.",
    },
    {
      type: "h2",
      text: "Changes to this policy",
    },
    {
      type: "p",
      text: "We may update this policy from time to time. The date at the top of the page shows the last change, and we will highlight material changes on the site or by email to account holders.",
    },
    {
      type: "h2",
      text: "Contact us about privacy",
    },
    {
      type: "p",
      text: "Send any privacy question, access request or correction to us using the details at the end of this page. We aim to acknowledge your request within two business days and respond as soon as we reasonably can.",
    },
  ],
};

const REFUNDS: LegalDocument = {
  slug: "refunds",
  title: "Refund and returns policy",
  summary:
    "How to return an item, when a refund or exchange applies, and how and when refunds are paid.",
  updatedAt: "2026-11-27",
  body: [
    {
      type: "p",
      text: "This policy explains how to return an item to HAWK, when a refund or exchange is available, and how refunds are paid. Read it together with our terms and conditions. The returns conditions shown on a product page and at checkout apply to your order.",
    },
    {
      type: "h2",
      text: "Contact us before you send anything",
    },
    {
      type: "ol",
      items: [
        "Contact our team using the details at the end of this page. Do not post or courier equipment back to us before we reply.",
        "Have your order number or proof of purchase ready.",
        "Describe the problem and, for damage, faults or a wrong item, send clear photos of the item and the packaging.",
        "Wait for our return instructions, including where to send the item or how we will arrange collection.",
      ],
    },
    {
      type: "p",
      text: "We aim to acknowledge return requests within two business days.",
    },
    {
      type: "h2",
      text: "Returns we accept",
    },
    {
      type: "ul",
      items: [
        "Damaged on delivery: report it within 7 days of delivery with photos of the item and the outer packaging.",
        "Wrong item or missing part: report it within 7 days of delivery and we will correct the problem at our cost.",
        "Faulty or not as described: report it as soon as reasonably possible. Goods with a latent defect may qualify for a remedy within the periods set by the Consumer Protection Act 68 of 2008.",
        "Changed your mind: not automatically accepted. Where we agree to a change-of-mind return, the item must be unused, complete and in its original packaging. Statutory cancellation rights for goods ordered online, such as the cooling-off period in the Electronic Communications and Transactions Act 25 of 2002, still apply where they are available to you.",
      ],
    },
    {
      type: "h2",
      text: "Condition of returned items",
    },
    {
      type: "ul",
      items: [
        "Items must be unused, unaltered and in resaleable condition, with every pack content included: cables, brackets, remotes, manuals and accessories.",
        "Keep the original packaging and place it inside a shipping box. Do not write on or tape over the product's own packaging.",
        "Include a note with your order number and the reason for the return.",
        "Any damage caused by inadequate packing during a return may affect the refund amount.",
      ],
    },
    {
      type: "h2",
      text: "Items we cannot accept",
    },
    {
      type: "ul",
      items: [
        "Items damaged through misuse, neglect or ordinary wear and tear, or altered or repaired by someone else.",
        "Items returned without authorisation, or outside the return window we agreed with you.",
        "Sealed items once their hygiene seal has been removed or packaging has been unsealed where the item cannot be resold.",
        "Items made or ordered specifically for you, or modified on your instruction.",
        "Services already performed: rental periods used, delivery already completed, and repair work approved and completed.",
        "Vouchers or digital services, where offered, once redeemed.",
      ],
    },
    {
      type: "h2",
      text: "Return transport",
    },
    {
      type: "ul",
      items: [
        "If the mistake is ours (wrong item, faulty item, damaged in transit), we arrange and pay for return transport, or refund your reasonable transport cost.",
        "For an approved change-of-mind return you pay the return transport cost and are responsible for insuring the shipment.",
        "If you send an item yourself, use a tracked and insured service. We cannot refund a return that never reached us.",
      ],
    },
    {
      type: "h2",
      text: "Inspection and assessment",
    },
    {
      type: "p",
      text: "When a return arrives we inspect it and confirm the outcome. We aim to complete assessment within 5 business days of receiving it.",
    },
    {
      type: "ul",
      items: [
        "If the return is accepted, we offer a refund or an exchange, whichever applies to your order.",
        "If the return falls outside this policy, we contact you with the options: return the item to you at your cost, a repair, or store credit.",
        "Where an item shows damage that is not covered, we send you photos and our findings before deciding.",
      ],
    },
    {
      type: "h2",
      text: "How refunds are paid",
    },
    {
      type: "ul",
      items: [
        "Approved refunds go back to the original payment method. We cannot refund to a different card or bank account.",
        "Refunds are submitted to our payment provider once the return is approved, and we confirm when that has been done. Your bank may take a few working days to reflect the amount.",
        "Where we offer it and you prefer it, we can issue store credit instead of a refund.",
        "Delivery fees are refunded where the return is caused by our error or the whole order is cancelled. Otherwise, delivery fees are not refundable.",
        "If a payment never completed, or an order was cancelled before payment was confirmed, nothing is captured. A pending amount shown by your bank is usually an authorisation that your bank releases.",
        "We cannot refund an amount that we never received. If your bank statement shows a deduction that we do not have, contact your bank and send us the reference so we can investigate.",
      ],
    },
    {
      type: "h2",
      text: "Exchanges",
    },
    {
      type: "p",
      text: "Exchanges are subject to availability. If the replacement costs more than the original item, we will ask you to pay the difference before dispatch. If it costs less, we refund the difference.",
    },
    {
      type: "h2",
      text: "Repairs, rentals and other services",
    },
    {
      type: "ul",
      items: [
        "Repairs: any assessment, booking or handling charge is confirmed with you before work begins. Once you approve the work and it is completed, the charge for that completed work is not refundable.",
        "If we cannot complete the work within the agreed scope, we contact you to agree the next step, which may be a further attempt, a different solution or a refund of the work not performed.",
        "Rentals: cancellation, postponement and deposit terms are stated in your quote. Deposits are dealt with under those terms, less any charge for late return, loss or damage.",
        "We do not refund a service because your plans changed after the work was performed.",
      ],
    },
    {
      type: "h2",
      text: "Faults and warranty",
    },
    {
      type: "p",
      text: "Where an item is faulty, we consider repair, replacement or refund as permitted by the Consumer Protection Act 68 of 2008, taking the goods and the circumstances into account. Any manufacturer warranty stated on a product page sits alongside your statutory rights and does not reduce them.",
    },
    {
      type: "h2",
      text: "Late or abandoned returns",
    },
    {
      type: "p",
      text: "If an authorised return is not sent within the period we agreed, or an item approved for collection is not available when we attend, the return may be cancelled and no refund is due.",
    },
    {
      type: "h2",
      text: "How to start a return",
    },
    {
      type: "p",
      text: "Email or call us with your order number, a short description of the issue and any photos. Our contact details are below, together with links to our other policies.",
    },
  ],
};

export const LEGAL_DOCUMENTS: LegalDocument[] = [TERMS, PRIVACY, REFUNDS];

export function getLegalDocument(slug: string) {
  return LEGAL_DOCUMENTS.find((doc) => doc.slug === slug);
}
