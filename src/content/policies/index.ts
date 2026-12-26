export type PolicyBlock =
  | { type: "p"; text: string }
  | { type: "subheading"; text: string }
  | { type: "ul"; items: string[] };

export interface PolicyTocItem {
  id: string;
  label: string;
}

export interface PolicySection {
  id: string;
  heading: string;
  blocks: PolicyBlock[];
}

export interface PolicyDocument {
  slug: string;
  variant: "policy" | "page";
  title: string;
  dateLine: string;
  toc: PolicyTocItem[];
  intro: string[];
  sections: PolicySection[];
  footerNote: string;
}

export const POLICIES: PolicyDocument[] = [
  {
    slug: "terms-of-service",
    variant: "policy",
    title: "TERMS OF SERVICE",
    dateLine: "Effective date: April 2025",
    toc: [
      { id: "link_to_acceptance", label: "1. Acceptance of Terms" },
      { id: "link_to_products", label: "2. Products & Orders" },
      { id: "link_to_custom", label: "3. Custom & Made-to-Order Items" },
      { id: "link_to_pricing", label: "4. Pricing & Payment" },
      { id: "link_to_ip", label: "5. Intellectual Property" },
      { id: "link_to_accuracy", label: "6. Accuracy of Information" },
      { id: "link_to_liability", label: "7. Limitation of Liability" },
      { id: "link_to_prohibited", label: "8. Prohibited Use" },
      { id: "link_to_returns", label: "9. Returns, Refunds & Warranty" },
      { id: "link_to_law", label: "10. Governing Law" },
      { id: "link_to_changes", label: "11. Changes to These Terms" },
      { id: "link_to_contact", label: "12. Contact Us" },
    ],
    intro: [
      "Welcome to Luxonz. By accessing or using our website and placing an order with us, you agree to be bound by these Terms of Service. Please read them carefully before purchasing. Luxonz is a Canadian business operating under the laws of Canada.",
    ],
    sections: [
      {
        id: "link_to_acceptance",
        heading: "1. ACCEPTANCE OF TERMS.",
        blocks: [
          {
            type: "p",
            text: "By using this website or placing an order, you confirm that you are at least 18 years of age, have the legal capacity to enter into a binding agreement, and agree to these Terms of Service and all policies referenced herein, including our [Return & Refund Policy](/policies/return-and-refund-policy), [Shipping Policy](/policies/shipping-policy), [Privacy Policy](/policies/privacy-policy), [Lifetime Warranty Policy](/policies/lifetime-warranty-policy), and Cookie Policy.",
          },
        ],
      },
      {
        id: "link_to_products",
        heading: "2. PRODUCTS & ORDERS.",
        blocks: [
          {
            type: "p",
            text: "All products displayed on our website are subject to availability. We reserve the right to limit quantities, discontinue products, or refuse orders at our discretion. Product images are for illustrative purposes; slight variations in color, finish, or appearance may occur due to screen settings or the handcrafted nature of our jewelry.",
          },
          {
            type: "ul",
            items: [
              "Prices are displayed in the currency selected and are subject to change without notice",
              "We reserve the right to cancel any order where a pricing error has occurred; a full refund will be issued in such cases",
              "Order confirmation by email does not constitute final acceptance; we reserve the right to cancel if an item is unavailable",
            ],
          },
        ],
      },
      {
        id: "link_to_custom",
        heading: "3. CUSTOM & MADE-TO-ORDER ITEMS.",
        blocks: [
          {
            type: "p",
            text: "A significant portion of Luxonz's jewelry is made-to-order or custom-designed. By placing an order for a custom item, you acknowledge and agree that:",
          },
          {
            type: "ul",
            items: [
              "Custom items are non-returnable and non-exchangeable as stated in our [Return Policy](/policies/return-and-refund-policy)",
              "Once design approval is given, the order cannot be cancelled",
              "Minor variations from digital renderings are inherent to handcrafted jewelry and do not constitute defects",
              "Production timelines are estimates and may vary",
            ],
          },
        ],
      },
      {
        id: "link_to_pricing",
        heading: "4. PRICING & PAYMENT.",
        blocks: [
          {
            type: "p",
            text: "All prices are listed in the currency shown at checkout. Luxonz accepts payment through the methods available at checkout. By submitting payment, you confirm that you are authorized to use the payment method provided. All transactions are processed securely through our payment provider. Luxonz does not store full payment card details.",
          },
          {
            type: "p",
            text: "International customers are responsible for any currency conversion fees charged by their bank or card provider. Taxes and duties applicable in your country are your responsibility and are not included in the listed price unless stated at checkout.",
          },
        ],
      },
      {
        id: "link_to_ip",
        heading: "5. INTELLECTUAL PROPERTY.",
        blocks: [
          {
            type: "p",
            text: "All content on our website including product images, descriptions, logos, designs, and written content is the intellectual property of Luxonz and is protected by applicable copyright and trademark law. You may not reproduce, distribute, modify, or use any content from this website without our express written permission.",
          },
        ],
      },
      {
        id: "link_to_accuracy",
        heading: "6. ACCURACY OF INFORMATION.",
        blocks: [
          {
            type: "p",
            text: "We make every effort to ensure product descriptions, specifications, and pricing are accurate. However, we do not warrant that all information on the website is error-free. If you believe there is an inaccuracy that has affected your order, please contact us immediately at [hello@luxumoon.com](mailto:hello@luxumoon.com).",
          },
        ],
      },
      {
        id: "link_to_liability",
        heading: "7. LIMITATION OF LIABILITY.",
        blocks: [
          {
            type: "p",
            text: "To the maximum extent permitted by applicable law, Luxonz shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of our website or products, including but not limited to loss of profit, data, or goodwill. Our total liability to you for any claim shall not exceed the amount you paid for the specific order giving rise to the claim.",
          },
        ],
      },
      {
        id: "link_to_prohibited",
        heading: "8. PROHIBITED USE.",
        blocks: [
          {
            type: "p",
            text: "You agree not to use our website for any unlawful purpose or in any way that could harm, disable, or impair the website. You may not attempt to gain unauthorized access to any part of the website, use automated tools to scrape content, or engage in fraudulent activity including chargebacks initiated in bad faith.",
          },
        ],
      },
      {
        id: "link_to_returns",
        heading: "9. RETURNS, REFUNDS & WARRANTY.",
        blocks: [
          {
            type: "p",
            text: "Your rights regarding returns, refunds, and warranty claims are governed by our separate [Return & Refund Policy](/policies/return-and-refund-policy) and [Lifetime Warranty Policy](/policies/lifetime-warranty-policy), which form part of these Terms of Service.",
          },
        ],
      },
      {
        id: "link_to_law",
        heading: "10. GOVERNING LAW.",
        blocks: [
          {
            type: "p",
            text: "These Terms of Service are governed by and construed in accordance with the laws of Canada. Any disputes arising from these terms or your use of our website shall be subject to the exclusive jurisdiction of the courts of Canada, without prejudice to any mandatory consumer protection rights you may have in your country of residence.",
          },
        ],
      },
      {
        id: "link_to_changes",
        heading: "11. CHANGES TO THESE TERMS.",
        blocks: [
          {
            type: "p",
            text: "Luxonz reserves the right to update these Terms of Service at any time. Changes will be posted on this page with an updated effective date. Continued use of the website after changes are posted constitutes your acceptance of the revised terms.",
          },
        ],
      },
      {
        id: "link_to_contact",
        heading: "12. CONTACT US.",
        blocks: [
          {
            type: "ul",
            items: [
              "Email: [hello@luxumoon.com](mailto:hello@luxumoon.com)",
              "Response time: 1–2 business days",
              "Business location: Canada",
            ],
          },
        ],
      },
    ],
    footerNote: "© 2026 Luxonz. All rights reserved. Effective date: April 2025.",
  },
  {
    slug: "privacy-policy",
    variant: "policy",
    title: "PRIVACY POLICY",
    dateLine: "Effective date: April 2025",
    toc: [
      { id: "link_to_collect", label: "Information We Collect" },
      { id: "link_to_use", label: "How We Use Your Information" },
      { id: "link_to_share", label: "How We Share Your Information" },
      { id: "link_to_retention", label: "Data Retention" },
      { id: "link_to_rights", label: "Your Rights" },
      { id: "link_to_security", label: "Data Security" },
      { id: "link_to_cookies", label: "Cookies" },
      { id: "link_to_children", label: "Children's Privacy" },
      { id: "link_to_changes", label: "Changes to This Policy" },
      { id: "link_to_contact", label: "Contact Us" },
    ],
    intro: [
      "At Luxonz, your privacy matters to us. This Privacy Policy explains what personal information we collect, how we use it, and the choices you have regarding your data. Luxonz is operated from Canada and complies with applicable Canadian privacy law (PIPEDA) as well as GDPR requirements for customers in the European Economic Area.",
      "By using our website, you agree to the practices described in this policy.",
    ],
    sections: [
      {
        id: "link_to_collect",
        heading: "INFORMATION WE COLLECT.",
        blocks: [
          {
            type: "p",
            text: "We collect information you provide directly to us and information collected automatically when you use our website.",
          },
          { type: "subheading", text: "Information you provide:" },
          {
            type: "ul",
            items: [
              "Name, email address, phone number, and shipping/billing address when you place an order",
              "Payment information processed securely through our payment provider; we do not store full card details",
              "Messages and communications when you contact us via email or our contact form",
              "Preferences shared during custom jewelry consultations",
            ],
          },
          { type: "subheading", text: "Information collected automatically:" },
          {
            type: "ul",
            items: [
              "Browser type, device type, IP address, and operating system",
              "Pages visited, time spent on site, and referring URLs",
              "Cookie and tracking data (see our Cookie Policy for full details)",
            ],
          },
        ],
      },
      {
        id: "link_to_use",
        heading: "HOW WE USE YOUR INFORMATION.",
        blocks: [
          {
            type: "ul",
            items: [
              "To process and fulfill your orders and send order confirmations and tracking updates",
              "To communicate with you regarding your purchase, returns, or warranty claims",
              "To send marketing emails if you have opted in; you can unsubscribe at any time",
              "To improve our website, products, and customer experience",
              "To comply with legal obligations and prevent fraud",
              "To respond to your enquiries and provide customer support",
            ],
          },
        ],
      },
      {
        id: "link_to_share",
        heading: "HOW WE SHARE YOUR INFORMATION.",
        blocks: [
          {
            type: "p",
            text: "We do not sell your personal information. We share your data only with trusted third parties who help us operate our business:",
          },
          {
            type: "ul",
            items: [
              "Shipping carriers to deliver your order",
              "Payment processors (e.g. Shopify Payments, Stripe) to securely process payments",
              "Email marketing platforms only if you have opted in to marketing communications",
              "Analytics providers (e.g. Google Analytics) to understand website traffic and behaviour",
              "Legal authorities if required by law or to protect our rights",
            ],
          },
          {
            type: "p",
            text: "All third-party providers are required to handle your data securely and in accordance with applicable privacy laws.",
          },
        ],
      },
      {
        id: "link_to_retention",
        heading: "DATA RETENTION.",
        blocks: [
          {
            type: "p",
            text: "We retain your personal information for as long as necessary to fulfill the purposes outlined in this policy, including legal, accounting, and fraud prevention requirements. Order records are typically retained for 7 years in accordance with Canadian tax law. You may request deletion of your personal data at any time (see Your Rights below).",
          },
        ],
      },
      {
        id: "link_to_rights",
        heading: "YOUR RIGHTS.",
        blocks: [
          {
            type: "p",
            text: "Depending on your location, you may have the following rights regarding your personal data:",
          },
          {
            type: "ul",
            items: [
              "The right to access the personal information we hold about you",
              "The right to correct inaccurate or incomplete information",
              'The right to request deletion of your personal data ("right to be forgotten")',
              "The right to opt out of marketing communications at any time",
              "The right to data portability (for EEA customers under GDPR)",
              "The right to lodge a complaint with a supervisory authority",
            ],
          },
          {
            type: "p",
            text: "To exercise any of these rights, email us at [hello@luxumoon.com](mailto:hello@luxumoon.com). We will respond within 30 days.",
          },
        ],
      },
      {
        id: "link_to_security",
        heading: "DATA SECURITY.",
        blocks: [
          {
            type: "p",
            text: "We take the security of your personal data seriously. Our website uses SSL encryption, and all payment information is processed through PCI-DSS compliant payment providers. We do not store full payment card details on our servers. While we implement industry-standard security measures, no method of transmission over the internet is completely secure, and we cannot guarantee absolute security.",
          },
        ],
      },
      {
        id: "link_to_cookies",
        heading: "COOKIES.",
        blocks: [
          {
            type: "p",
            text: "We use cookies and similar tracking technologies on our website. For full details on what cookies we use and how to manage them, please refer to our Cookie Policy.",
          },
        ],
      },
      {
        id: "link_to_children",
        heading: "CHILDREN'S PRIVACY.",
        blocks: [
          {
            type: "p",
            text: "Luxonz's website and products are not directed at children under the age of 16. We do not knowingly collect personal information from children. If you believe we have inadvertently collected data from a child, please contact us immediately at [hello@luxumoon.com](mailto:hello@luxumoon.com).",
          },
        ],
      },
      {
        id: "link_to_changes",
        heading: "CHANGES TO THIS POLICY.",
        blocks: [
          {
            type: "p",
            text: "We may update this Privacy Policy from time to time. When we do, we will update the effective date at the top of this page. We encourage you to review this policy periodically. Continued use of our website after changes constitutes acceptance of the updated policy.",
          },
        ],
      },
      {
        id: "link_to_contact",
        heading: "CONTACT US.",
        blocks: [
          {
            type: "ul",
            items: [
              "Email: [hello@luxumoon.com](mailto:hello@luxumoon.com)",
              "Response time: 1–2 business days",
              "Business location: Canada",
            ],
          },
        ],
      },
    ],
    footerNote: "© 2026 Luxonz. All rights reserved. Effective date: April 2025.",
  },
  {
    slug: "shipping-policy",
    variant: "policy",
    title: "SHIPPING POLICY",
    dateLine: "Last Updated: December 2026",
    toc: [
      { id: "link_to_summary", label: "Quick Summary" },
      { id: "link_to_production", label: "Production Time" },
      { id: "link_to_shipping_time", label: "Shipping Time" },
      { id: "link_to_carriers", label: "Carriers" },
      { id: "link_to_tracking", label: "Order Tracking" },
      { id: "link_to_signature", label: "Signature on Delivery" },
      { id: "link_to_customs", label: "Customs, Duties & Taxes" },
      { id: "link_to_address", label: "Incorrect Shipping Address" },
      { id: "link_to_lost", label: "Lost or Damaged Shipments" },
      { id: "link_to_contact", label: "Contact Us" },
    ],
    intro: [
      "At Luxonz, every order is handled with the same care as the jewelry itself. Because most of our pieces are made-to-order, we want to be fully transparent about how long your order takes and what to expect from the moment you purchase to the moment it arrives at your door.",
      "By placing an order with Luxonz, you agree to the shipping terms outlined below.",
    ],
    sections: [
      {
        id: "link_to_summary",
        heading: "QUICK SUMMARY.",
        blocks: [
          {
            type: "ul",
            items: [
              "Production time: 15–20 business days for all standard and made-to-order pieces.",
              "Canada & USA — Standard and Express: 3 business days after dispatch.",
              "All other countries — Standard: 7–10 business days after dispatch. Express: 5–7 business days after dispatch.",
              "All orders are fully tracked and insured from dispatch to delivery.",
            ],
          },
        ],
      },
      {
        id: "link_to_production",
        heading: "PRODUCTION TIME.",
        blocks: [
          {
            type: "p",
            text: "Most Luxonz jewelry is crafted to order. After payment is confirmed, please allow the following production times before your order is dispatched:",
          },
          {
            type: "ul",
            items: [
              "Standard items: 15–20 business days",
              "Made-to-order engagement rings and wedding bands: 15–20 business days",
              "Custom / bespoke orders (consultation-based): timeline confirmed individually at time of order",
            ],
          },
          {
            type: "p",
            text: "Production times may be extended during peak seasons such as Valentine's Day, Christmas, and Mother's Day. We will notify you if your order is affected.",
          },
        ],
      },
      {
        id: "link_to_shipping_time",
        heading: "SHIPPING TIME.",
        blocks: [
          {
            type: "p",
            text: "Once your order is dispatched, estimated delivery times are as follows:",
          },
          { type: "subheading", text: "Canada & USA" },
          {
            type: "ul",
            items: [
              "Standard Shipping: 3 business days",
              "Express Shipping: 3 business days",
            ],
          },
          { type: "subheading", text: "Europe, Australia & All Other Countries" },
          {
            type: "ul",
            items: [
              "Standard Shipping: 7–10 business days",
              "Express Shipping: 5–7 business days",
            ],
          },
          {
            type: "p",
            text: "These are estimates only. Actual delivery times may vary due to carrier delays, customs processing, or peak shipping periods. Luxonz is not responsible for carrier-caused delays once your order has been dispatched.",
          },
        ],
      },
      {
        id: "link_to_carriers",
        heading: "CARRIERS.",
        blocks: [
          {
            type: "p",
            text: "We work with multiple trusted international carriers depending on your destination country. The carrier and tracking details will be provided in your dispatch confirmation email. All shipments are fully tracked and insured.",
          },
        ],
      },
      {
        id: "link_to_tracking",
        heading: "ORDER TRACKING.",
        blocks: [
          {
            type: "p",
            text: "Once your order is dispatched, you will receive a shipping confirmation email containing your tracking number and a link to track your package. If you do not receive your tracking information within your expected dispatch window, please contact us at [hello@luxumoon.com](mailto:hello@luxumoon.com).",
          },
        ],
      },
      {
        id: "link_to_signature",
        heading: "SIGNATURE ON DELIVERY.",
        blocks: [
          {
            type: "p",
            text: "For the security of high-value jewelry shipments, a signature may be required upon delivery. Please ensure someone is available to receive the package at your shipping address. If a delivery attempt is missed, the carrier will leave instructions for re-delivery or collection from a local depot.",
          },
        ],
      },
      {
        id: "link_to_customs",
        heading: "CUSTOMS, DUTIES & TAXES.",
        blocks: [
          {
            type: "p",
            text: "Luxonz ships internationally from Canada. International orders may be subject to import duties, taxes, and customs fees charged by the destination country's government. These charges are the sole responsibility of the customer and are not included in the item price or shipping cost at checkout.",
          },
          {
            type: "ul",
            items: [
              "Luxonz has no control over customs fees and cannot predict their amount",
              "Customs processing may add additional days to your delivery estimate",
              "Refused deliveries due to unpaid duties will result in shipping fees being deducted from any refund",
            ],
          },
          {
            type: "p",
            text: "We recommend checking your country's import regulations before placing an order if you have concerns about applicable fees.",
          },
        ],
      },
      {
        id: "link_to_address",
        heading: "INCORRECT SHIPPING ADDRESS.",
        blocks: [
          {
            type: "p",
            text: "Please ensure your shipping address is complete and accurate at checkout. Luxonz is not responsible for orders delayed or undeliverable due to an incorrect address provided by the customer. If you notice an error after placing your order, contact us immediately at [hello@luxumoon.com](mailto:hello@luxumoon.com) — we will do our best to update the address before dispatch, but cannot guarantee changes once production has begun.",
          },
        ],
      },
      {
        id: "link_to_lost",
        heading: "LOST OR DAMAGED SHIPMENTS.",
        blocks: [
          {
            type: "p",
            text: "All Luxonz orders are shipped with full insurance. If your order arrives damaged or is confirmed lost by the carrier, please contact us within 7 days of the expected delivery date. Include your order number, tracking information, and photos of any damage. We will work with the carrier to resolve the issue and arrange a repair, replacement, or refund as appropriate.",
          },
        ],
      },
      {
        id: "link_to_contact",
        heading: "CONTACT US.",
        blocks: [
          {
            type: "p",
            text: "For any shipping queries, please reach out to our team:",
          },
          {
            type: "ul",
            items: [
              "Email: [hello@luxumoon.com](mailto:hello@luxumoon.com)",
              "Response time: 1–2 business days",
            ],
          },
        ],
      },
    ],
    footerNote: "© 2026 Luxonz. All rights reserved.",
  },
  {
    slug: "return-and-refund-policy",
    variant: "policy",
    title: "RETURN & REFUND POLICY",
    dateLine: "Last Updated: November 2026",
    toc: [
      { id: "link_to_summary", label: "Quick Summary" },
      { id: "link_to_what_can_be_returned", label: "What Can Be Returned" },
      { id: "link_to_non_returnable", label: "Non-Returnable Items" },
      { id: "link_to_eligibility", label: "Return Eligibility Conditions" },
      { id: "link_to_request", label: "How to Request a Return" },
      { id: "link_to_shipping", label: "Return Shipping" },
      { id: "link_to_inspection", label: "Inspection & Refund Processing" },
      { id: "link_to_damaged", label: "Damaged or Defective Items" },
      { id: "link_to_resizing", label: "Free Resizing" },
      { id: "link_to_certificate", label: "Diamond Certificate Requirement" },
      { id: "link_to_exchanges", label: "Exchanges" },
      { id: "link_to_cancellations", label: "Order Cancellations" },
      { id: "link_to_international", label: "International Orders" },
      { id: "link_to_fraud", label: "Fraud & Quality Protection" },
      { id: "link_to_dispute", label: "Dispute Resolution" },
      { id: "link_to_refused", label: "Refused or Undeliverable Orders" },
      { id: "link_to_fair_use", label: "Fair Use of This Policy" },
      { id: "link_to_contact", label: "Contact Us" },
    ],
    intro: [
      "At Luxonz, every piece of jewelry is crafted with exceptional attention to detail, quality, and love. We want every customer to feel confident and completely cared for from the moment you order to long after your jewelry arrives.",
      "This policy is designed to be honest, clear, and fair for you and for us. By placing an order with Luxonz, you agree to the terms outlined below.",
    ],
    sections: [
      {
        id: "link_to_summary",
        heading: "QUICK SUMMARY.",
        blocks: [
          {
            type: "ul",
            items: [
              "Standard, unmodified items: returnable within 30 days of delivery for a full refund; the customer is responsible for return shipping.",
              "Defective or incorrect items: Luxonz provides a fully prepaid return shipping label at no cost to you.",
              "Custom, bespoke, engraved, and personalized pieces: final sale and non-returnable, as stated on the product page and at checkout.",
            ],
          },
        ],
      },
      {
        id: "link_to_what_can_be_returned",
        heading: "WHAT CAN BE RETURNED.",
        blocks: [
          {
            type: "p",
            text: "The following items are eligible for return within 30 days of delivery, provided all conditions below are met:",
          },
          {
            type: "ul",
            items: [
              "Standard engagement rings and wedding bands ordered in their listed, unmodified configuration",
              "Items that are unused, unworn, and unaltered in any way",
              "Items returned with all original packaging, tags, care cards, and documentation intact",
              "Items accompanied by the IGI diamond grading certificate (required for diamonds 1 carat and above)",
            ],
          },
        ],
      },
      {
        id: "link_to_non_returnable",
        heading: "NON-RETURNABLE ITEMS.",
        blocks: [
          {
            type: "p",
            text: "Because Luxonz specializes in made-to-order fine jewelry, the following items are final sale. This is clearly communicated on the product page and at checkout before payment is completed:",
          },
          {
            type: "ul",
            items: [
              "Custom-designed jewelry ordered through a private consultation or bespoke design session",
              "Personalized or engraved pieces (names, initials, dates, or messages)",
              "Rings made to a customer's specific design specifications (metal type, stone, setting style, or shape)",
              "Items that have been resized, repaired, or modified after delivery",
              'Items marked as "Final Sale" at the time of purchase',
              "Gift cards",
            ],
          },
          {
            type: "p",
            text: 'All non-returnable items are clearly labeled "Custom / Final Sale Non-Returnable" on the product page and confirmed at checkout before payment.',
          },
        ],
      },
      {
        id: "link_to_eligibility",
        heading: "RETURN ELIGIBILITY CONDITIONS.",
        blocks: [
          {
            type: "p",
            text: "To qualify for a return, the item must:",
          },
          {
            type: "ul",
            items: [
              "Be unused and unworn — no signs of wear, scratches, perfume, lotions, or residue",
              "Show no evidence of resizing, modification, repair, cleaning, or tampering",
              "Be returned in its original packaging with all tags, certificates, and documentation",
              "Include the IGI grading certificate for diamonds of 1 carat or above",
            ],
          },
          {
            type: "p",
            text: "Items that do not meet these conditions will be rejected and shipped back to the customer at their expense.",
          },
        ],
      },
      {
        id: "link_to_request",
        heading: "HOW TO REQUEST A RETURN.",
        blocks: [
          {
            type: "p",
            text: "All returns require pre-authorization from Luxonz. Items sent without authorization will be refused and returned to the sender.",
          },
          {
            type: "p",
            text: "Step 1 — Contact us at [hello@luxumoon.com](mailto:hello@luxumoon.com) within your 30-day window.",
          },
          {
            type: "p",
            text: "Step 2 — Provide the following: your full name, order number, reason for return, and clear photos of the item from all angles including packaging.",
          },
          {
            type: "p",
            text: "Step 3 — Await your RMA. Our team will respond within 2–3 business days with a Return Merchandise Authorization (RMA) number and shipping instructions.",
          },
          {
            type: "p",
            text: "Step 4 — Ship within 5 business days of receiving your RMA using a trackable and insured courier. Write your RMA number clearly on the outside of the package.",
          },
        ],
      },
      {
        id: "link_to_shipping",
        heading: "RETURN SHIPPING.",
        blocks: [
          {
            type: "p",
            text: "Standard returns: The customer is responsible for all return shipping costs, including tracking and insurance coverage.",
          },
          {
            type: "p",
            text: "Defective or incorrect items: Luxonz will provide a fully prepaid return shipping label — no cost to the customer.",
          },
          {
            type: "p",
            text: "We strongly recommend shipping with FedEx, UPS, or DHL and retaining your tracking receipt until your refund is confirmed. Luxonz is not liable for items lost or damaged during return transit.",
          },
        ],
      },
      {
        id: "link_to_inspection",
        heading: "INSPECTION & REFUND PROCESSING.",
        blocks: [
          {
            type: "p",
            text: "Once received, every returned item is inspected by our quality control team under professional magnification. This process protects both you and us.",
          },
          {
            type: "p",
            text: "We verify: the authenticity of the original diamond and setting; presence of all documentation and certificates; overall condition showing no wear, tampering, or substitution; and that the item matches the original order specifications and pre-dispatch photographs.",
          },
          { type: "p", text: "If the return is approved:" },
          {
            type: "ul",
            items: [
              "A 100% refund is issued to your original payment method",
              "Refund processing time: 5–10 business days after inspection approval",
              "Your payment provider may take an additional 3–5 business days to reflect the credit",
            ],
          },
          {
            type: "p",
            text: "If your original payment method is no longer available (e.g. expired card or closed account), we will issue a refund via store credit or bank transfer. Please contact us to arrange this before shipping your return.",
          },
        ],
      },
      {
        id: "link_to_damaged",
        heading: "DAMAGED OR DEFECTIVE ITEMS.",
        blocks: [
          {
            type: "p",
            text: "We stand behind the quality of every piece we make. If your item arrives damaged or defective, please notify us within 7 days of delivery.",
          },
          {
            type: "p",
            text: "Email [hello@luxumoon.com](mailto:hello@luxumoon.com) and include: your order number, clear photos of the item from multiple angles, and photos of the original packaging (including any exterior damage).",
          },
          {
            type: "p",
            text: "After review, we will arrange a repair, replacement, or full refund and cover all return shipping costs. Reports submitted after 7 days of delivery may not qualify for a defect claim, as we are unable to verify whether damage occurred post-delivery.",
          },
        ],
      },
      {
        id: "link_to_resizing",
        heading: "FREE RESIZING.",
        blocks: [
          {
            type: "p",
            text: "We want your ring to fit perfectly. Luxonz offers one complimentary resize when the ring is shipped back to us within 14 days of delivery. To request resizing, email [hello@luxumoon.com](mailto:hello@luxumoon.com). The customer is responsible for return shipping to us; we will ship the resized ring back at no charge.",
          },
          {
            type: "p",
            text: "Please note: Once a ring has been resized, it is no longer eligible for return or exchange. Resizing constitutes a modification to the item and voids return eligibility.",
          },
        ],
      },
      {
        id: "link_to_certificate",
        heading: "DIAMOND CERTIFICATE REQUIREMENT.",
        blocks: [
          {
            type: "p",
            text: "All Luxonz diamonds of 1 carat or above are certified by the International Gemological Institute (IGI). This certificate must be returned with the item for any return to be accepted.",
          },
          {
            type: "ul",
            items: [
              "Missing certificate: the replacement cost (typically $150–$300 CAD) will be deducted from your refund",
              "Damaged certificate: a partial deduction may apply based on the current replacement cost",
              "Diamonds under 1 carat: no certificate required for return eligibility",
            ],
          },
          {
            type: "p",
            text: "We record every certificate number at the time of dispatch. This protects both parties in the event of any dispute.",
          },
        ],
      },
      {
        id: "link_to_exchanges",
        heading: "EXCHANGES.",
        blocks: [
          {
            type: "p",
            text: "To exchange your item for a different design, style, or size, contact us within 30 days of delivery. Exchange items must meet the same eligibility conditions as returns. Price differences will be charged or credited accordingly. Custom and personalized items are not eligible for exchange.",
          },
        ],
      },
      {
        id: "link_to_cancellations",
        heading: "ORDER CANCELLATIONS.",
        blocks: [
          {
            type: "ul",
            items: [
              "Orders cancelled within 24 hours of purchase receive a full refund",
              "After 24 hours, cancellation may not be possible if production has already begun",
              "Custom and bespoke orders cannot be cancelled once design approval has been given by the customer",
            ],
          },
          {
            type: "p",
            text: "To request a cancellation, email [hello@luxumoon.com](mailto:hello@luxumoon.com) immediately with your order number.",
          },
        ],
      },
      {
        id: "link_to_international",
        heading: "INTERNATIONAL ORDERS.",
        blocks: [
          {
            type: "p",
            text: "Luxonz ships to the USA, Canada, Europe, Australia, and select countries worldwide.",
          },
          {
            type: "ul",
            items: [
              "International customers are responsible for all return shipping costs",
              "Customs duties, import taxes, and government fees paid upon delivery are non-refundable",
              'Please mark all return packages clearly as "Returned Merchandise — No Commercial Value" to avoid additional customs charges',
              "Luxonz is not responsible for delays caused by international customs processing",
            ],
          },
        ],
      },
      {
        id: "link_to_fraud",
        heading: "FRAUD & QUALITY PROTECTION.",
        blocks: [
          {
            type: "p",
            text: "Because we work with certified, high-value diamonds and fine jewelry, Luxonz has thorough verification processes in place. These protect our genuine customers as much as they protect our business.",
          },
          {
            type: "p",
            text: "Every returned item is professionally inspected for: authenticity of the original diamond verified against certificate records and dispatch documentation; integrity of the setting with no evidence of stone removal or substitution; signs of tampering or use of non-original materials; and consistency with the original order and pre-shipment photographs taken at our facility.",
          },
          {
            type: "p",
            text: "If a returned item shows evidence of diamond substitution, tampering, stone swapping, or use of counterfeit materials, Luxonz reserves the right to:",
          },
          {
            type: "ul",
            items: [
              "Reject the return and ship the item back to the sender",
              "Withhold the refund pending further investigation",
              "Report the incident to the appropriate authorities and pursue legal action where warranted",
            ],
          },
          {
            type: "p",
            text: "We photograph and document every item before it leaves our facility. This documentation is used to verify all returns without exception.",
          },
        ],
      },
      {
        id: "link_to_dispute",
        heading: "DISPUTE RESOLUTION.",
        blocks: [
          {
            type: "p",
            text: "We genuinely want to resolve every concern quickly and fairly. If you are unhappy with your purchase or experience, please contact us first — we are committed to making it right.",
          },
          {
            type: "ul",
            items: [
              "Email: [hello@luxumoon.com](mailto:hello@luxumoon.com)",
              "Response time: 1–2 business days",
            ],
          },
          {
            type: "p",
            text: "If a resolution cannot be reached directly, you retain the right to pursue a dispute with your payment provider or bank. Please be aware that Luxonz maintains complete records of all orders including delivery confirmations, tracking history, pre-shipment photographs, and customer communications which will be submitted as evidence in any disputed transaction.",
          },
          {
            type: "p",
            text: "Initiating a chargeback without first contacting Luxonz may result in restriction of future purchase access. We strongly encourage direct communication as the fastest and simplest path to resolution.",
          },
        ],
      },
      {
        id: "link_to_refused",
        heading: "REFUSED OR UNDELIVERABLE ORDERS.",
        blocks: [
          {
            type: "p",
            text: "If an order is returned to us due to refusal of delivery, failure to pay applicable customs duties, or an incorrect shipping address provided at checkout, Luxonz will deduct the original outbound shipping cost and any incurred return shipping fees from the refund. The remaining balance will be refunded within 5–10 business days of the item being received back at our facility.",
          },
        ],
      },
      {
        id: "link_to_fair_use",
        heading: "FAIR USE OF THIS POLICY.",
        blocks: [
          {
            type: "p",
            text: "This policy exists to protect genuine customers and ensure every Luxonz purchase is a positive experience. We reserve the right to limit or decline returns where we identify patterns of excessive returns, misuse, or bad-faith engagement with this policy.",
          },
        ],
      },
      {
        id: "link_to_contact",
        heading: "CONTACT US.",
        blocks: [
          {
            type: "p",
            text: "We are always happy to help. For any questions about your order or this policy, please reach out:",
          },
          {
            type: "ul",
            items: [
              "Email: [hello@luxumoon.com](mailto:hello@luxumoon.com)",
              "Response time: 1–2 business days",
            ],
          },
        ],
      },
    ],
    footerNote: "© 2026 Luxonz. All rights reserved.",
  },
  {
    slug: "lifetime-warranty-policy",
    variant: "page",
    title: "Lifetime Warranty Policy",
    dateLine: "Effective date: April 2026",
    toc: [
      { id: "link_to_covered", label: "What Our Lifetime Warranty Covers" },
      { id: "link_to_not_covered", label: "What Is Not Covered" },
      { id: "link_to_claim", label: "How to Make a Warranty Claim" },
      { id: "link_to_conditions", label: "Warranty Claim Conditions" },
      { id: "link_to_shipping", label: "Shipping for Warranty Repairs" },
      { id: "link_to_fraud", label: "Fraud Prevention & Warranty Integrity" },
      { id: "link_to_notes", label: "Important Notes" },
      { id: "link_to_contact", label: "Contact Us" },
    ],
    intro: [
      "At Luxonz, we are proud of the craftsmanship that goes into every piece of jewelry we create. Our Lifetime Warranty reflects our commitment to standing behind the quality of our work — not just at the point of purchase, but for the life of your jewelry.",
      "This warranty applies to all Luxonz jewelry purchased directly through our website and covers specific manufacturing-related issues as outlined below.",
      "For guidance on caring for your jewelry to keep it in its best condition, see our Warranty & Care Guide.",
    ],
    sections: [
      {
        id: "link_to_covered",
        heading: "WHAT OUR LIFETIME WARRANTY COVERS.",
        blocks: [
          {
            type: "p",
            text: "Our Lifetime Warranty covers defects that result from the way your jewelry was made — not from how it was worn or cared for after purchase. Covered defects include:",
          },
          {
            type: "ul",
            items: [
              "Manufacturing defects in metalwork such as broken clasps, faulty solder joints, or structural failures not caused by impact or wear",
              "Stone loss resulting from a defective setting within 6 months of delivery (where the loss is due to a setting failure, not accidental impact)",
              "Prong failure not caused by accidental damage",
            ],
          },
        ],
      },
      {
        id: "link_to_not_covered",
        heading: "WHAT IS NOT COVERED.",
        blocks: [
          {
            type: "p",
            text: "This warranty does not cover damage or wear that occurs after the jewelry leaves our facility. The following are explicitly excluded:",
          },
          {
            type: "ul",
            items: [
              "Accidental damage — drops, knocks, bending, or impact",
              "Normal wear and tear — scratches, surface marks, and metal dulling over time",
              "Stone loss caused by accidental impact or improper care (after the 6-month defect window)",
              "Damage caused by exposure to chemicals, cleaning agents, chlorine, or saltwater",
              "Damage resulting from resizing or repairs carried out by a third-party jeweler not authorised by Luxonz",
              "Lost or stolen jewelry",
              "Damage caused by improper storage or negligence",
            ],
          },
          {
            type: "p",
            text: "If you are unsure whether your issue qualifies under this warranty, contact us — we are always happy to assess your situation fairly.",
          },
        ],
      },
      {
        id: "link_to_claim",
        heading: "HOW TO MAKE A WARRANTY CLAIM.",
        blocks: [
          {
            type: "p",
            text: 'Step 1 — Email us at [hello@luxumoon.com](mailto:hello@luxumoon.com) with the subject line "Warranty Claim — [Your Order Number]".',
          },
          {
            type: "p",
            text: "Step 2 — Include: your full name and order number, a clear description of the issue, close-up photos of the defect from multiple angles, and proof of purchase (your order confirmation email).",
          },
          {
            type: "p",
            text: "Step 3 — Our team reviews your claim within 2–3 business days and will confirm whether it qualifies under this warranty.",
          },
          {
            type: "p",
            text: "Step 4 — If approved, we provide full instructions for safely shipping the item back to us. Once received and inspected, repairs are typically completed within 7–14 business days. We ship the repaired piece back to you at no charge.",
          },
        ],
      },
      {
        id: "link_to_conditions",
        heading: "WARRANTY CLAIM CONDITIONS.",
        blocks: [
          {
            type: "ul",
            items: [
              "The jewelry must have been purchased directly from Luxonz",
              "The item must not have been modified, resized, or repaired by a jeweler not authorised by Luxonz",
              "The defect must be consistent with a manufacturing fault and not with accidental damage or wear",
              "Photos and proof of purchase must be submitted with your claim",
            ],
          },
          {
            type: "p",
            text: "Luxonz reserves the right to assess each claim individually and determine whether the issue falls within the scope of this warranty. Our decision is made in good faith based on a professional inspection of the item.",
          },
        ],
      },
      {
        id: "link_to_shipping",
        heading: "SHIPPING FOR WARRANTY REPAIRS.",
        blocks: [
          {
            type: "ul",
            items: [
              "For approved warranty repairs: Luxonz covers the return shipping cost back to you after repair",
              "The customer is responsible for shipping the item to Luxonz for inspection",
              "All items must be shipped using a trackable and insured courier — we recommend FedEx, UPS, or DHL",
              "Luxonz is not liable for items lost or damaged during transit to our facility",
            ],
          },
        ],
      },
      {
        id: "link_to_fraud",
        heading: "FRAUD PREVENTION & WARRANTY INTEGRITY.",
        blocks: [
          {
            type: "p",
            text: "Because our jewelry involves certified diamonds and high-value materials, every item submitted for a warranty claim is professionally inspected upon arrival. We verify that the item matches the original order using our pre-dispatch photographs, certificate records, and setting documentation. If an item shows evidence of tampering, stone substitution, or third-party modification, Luxonz reserves the right to decline the claim and return the item to the customer.",
          },
        ],
      },
      {
        id: "link_to_notes",
        heading: "IMPORTANT NOTES.",
        blocks: [
          {
            type: "ul",
            items: [
              "This warranty covers repair only — it does not include full item replacement unless the defect cannot be repaired",
              "This warranty is non-transferable and applies only to the original purchaser",
              "Warranty service is available for customers in all countries we ship to",
              "This warranty does not affect any statutory rights you may have under the consumer protection laws of your country",
            ],
          },
        ],
      },
      {
        id: "link_to_contact",
        heading: "CONTACT US.",
        blocks: [
          {
            type: "ul",
            items: [
              "Email: [hello@luxumoon.com](mailto:hello@luxumoon.com)",
              'Subject line: "Warranty Claim — [Your Order Number]"',
              "Response time: 1–2 business days",
            ],
          },
        ],
      },
    ],
    footerNote: "© 2026 Luxonz. All rights reserved. Effective date: April 2026.",
  },
  {
    slug: "ring-size-policy",
    variant: "page",
    title: "Ring Size Policy",
    dateLine: "Effective date: November 2026",
    toc: [
      { id: "link_to_finding", label: "Finding Your Ring Size" },
      { id: "link_to_responsibility", label: "Size Responsibility" },
      { id: "link_to_free_resize", label: "Free Resize — One Time, Ship Back Within 14 Days" },
      { id: "link_to_request", label: "How to Request a Resize" },
      { id: "link_to_non_resizable", label: "Rings That Cannot Be Resized" },
      { id: "link_to_paid", label: "Paid Resize Service" },
      { id: "link_to_return_eligibility", label: "Important — Resizing and Return Eligibility" },
      { id: "link_to_third_party", label: "Third-Party Resizing" },
      { id: "link_to_international", label: "International Resize Requests" },
      { id: "link_to_contact", label: "Contact Us" },
    ],
    intro: [
      "Getting your ring size right is one of the most important steps in your Luxonz journey. Because most of our rings are handcrafted to order, we want to make sure you have all the tools and guidance you need to order confidently, and a clear, fair process if a resize is ever needed after delivery.",
      "Please read this policy carefully before placing your order. For a full size chart and measuring instructions, visit our Ring Size Guide.",
    ],
    sections: [
      {
        id: "link_to_finding",
        heading: "FINDING YOUR RING SIZE.",
        blocks: [
          {
            type: "p",
            text: "We strongly recommend measuring your finger carefully before ordering, as most Luxonz rings are made to the size you specify at checkout.",
          },
          {
            type: "ul",
            items: [
              "Use our Ring Size Guide and chart before placing your order",
              "Measure at the end of the day when fingers are at their largest",
              "Temperature affects finger size — fingers are slightly larger in warm weather and smaller in cold",
              "If you are between two sizes, we recommend ordering the larger size",
              "For wide band rings (4mm and above), consider going half a size up for comfort",
            ],
          },
          {
            type: "p",
            text: "If you are unsure about your size, contact us at [hello@luxumoon.com](mailto:hello@luxumoon.com) before ordering — we are happy to guide you.",
          },
        ],
      },
      {
        id: "link_to_responsibility",
        heading: "SIZE RESPONSIBILITY.",
        blocks: [
          {
            type: "p",
            text: "The ring size selected at checkout is the size your ring will be crafted to. Because our jewelry is made-to-order, please ensure you have measured carefully and selected the correct size before completing your purchase.",
          },
          {
            type: "ul",
            items: [
              "The size entered at checkout is the customer's responsibility",
              "An incorrect size submitted at checkout is not considered a manufacturing defect and does not qualify for a free replacement",
              "If you are not sure of your size, please contact us before ordering",
            ],
          },
        ],
      },
      {
        id: "link_to_free_resize",
        heading: "FREE RESIZE — ONE TIME, SHIP BACK WITHIN 14 DAYS.",
        blocks: [
          {
            type: "p",
            text: "Luxonz offers one complimentary resize, provided the ring is shipped back to us within 14 days of your delivery date. To be eligible:",
          },
          {
            type: "ul",
            items: [
              "The ring must be shipped back to Luxonz within 14 days of the confirmed delivery date",
              "The ring must be in its original, unworn condition — no signs of wear, scratches, or damage",
              "The ring must not have been previously resized or modified by any jeweler",
              "The ring must be a resizable style (see non-resizable rings below)",
            ],
          },
        ],
      },
      {
        id: "link_to_request",
        heading: "HOW TO REQUEST A RESIZE.",
        blocks: [
          {
            type: "p",
            text: 'Step 1 — Email us at [hello@luxumoon.com](mailto:hello@luxumoon.com) with the subject line "Resize Request — [Your Order Number]" as soon as possible after delivery, so your ring can be shipped back within the 14-day window.',
          },
          {
            type: "p",
            text: "Step 2 — Include your full name, order number, current ring size, and the new size you need.",
          },
          {
            type: "p",
            text: "Step 3 — We confirm eligibility within 2–3 business days and provide return shipping instructions.",
          },
          {
            type: "p",
            text: "Step 4 — Ship the ring to us within 14 days of delivery using a trackable and insured courier. The customer is responsible for shipping costs to send the ring to Luxonz.",
          },
          {
            type: "p",
            text: "Step 5 — Once received, resizing typically takes 5–10 business days. We ship the resized ring back to you at no charge.",
          },
        ],
      },
      {
        id: "link_to_non_resizable",
        heading: "RINGS THAT CANNOT BE RESIZED.",
        blocks: [
          {
            type: "p",
            text: 'Due to their design or metal composition, certain Luxonz rings cannot be resized. These items are clearly labeled as "Non-Resizable" on the product page before purchase.',
          },
          {
            type: "ul",
            items: [
              "Full eternity bands — diamonds or gemstones set all the way around the band",
              "Pavé and micro-pavé rings — the continuous stone setting makes structural resizing impossible without risking stone loss",
              "Certain metal types including tungsten and titanium that do not respond safely to resizing techniques",
              "Rings with intricate engraving or design elements that wrap the full band",
            ],
          },
          {
            type: "p",
            text: "If you are unsure whether a specific ring can be resized, please contact us at [hello@luxumoon.com](mailto:hello@luxumoon.com) before placing your order.",
          },
        ],
      },
      {
        id: "link_to_paid",
        heading: "PAID RESIZE SERVICE.",
        blocks: [
          {
            type: "p",
            text: "After your one free resize has been used, or if the ring is not shipped back within the 14-day window, we offer a paid resize service subject to the ring being a resizable style.",
          },
          {
            type: "ul",
            items: [
              "Cost is determined based on ring style, metal type, and size change required — we will provide a quote before proceeding",
              "Customer is responsible for all shipping costs (to and from Luxonz)",
              "Turnaround time: 5–10 business days after receipt of the item",
              "To enquire, email [hello@luxumoon.com](mailto:hello@luxumoon.com) with your order number and resize details",
            ],
          },
        ],
      },
      {
        id: "link_to_return_eligibility",
        heading: "IMPORTANT — RESIZING AND RETURN ELIGIBILITY.",
        blocks: [
          {
            type: "ul",
            items: [
              "Once a ring has been resized — whether by Luxonz or any other jeweler — it is no longer eligible for return or exchange under our [Return & Refund Policy](/policies/return-and-refund-policy)",
              "Resizing constitutes a modification to the item and permanently changes its original condition",
              "If you are considering returning an item, do not request a resize first — contact us to discuss your options",
            ],
          },
        ],
      },
      {
        id: "link_to_third_party",
        heading: "THIRD-PARTY RESIZING.",
        blocks: [
          {
            type: "p",
            text: "We strongly advise against having your Luxonz ring resized by a local or third-party jeweler. Doing so will:",
          },
          {
            type: "ul",
            items: [
              "Immediately void your Luxonz [Lifetime Warranty](/policies/lifetime-warranty-policy) for any craftsmanship-related claims",
              "Make the item ineligible for any future resize service from Luxonz",
              "Potentially damage the setting, stones, or finish in ways we cannot be held responsible for",
            ],
          },
          {
            type: "p",
            text: "Always contact us first — we are here to help and will always do our best to find the right solution for you.",
          },
        ],
      },
      {
        id: "link_to_international",
        heading: "INTERNATIONAL RESIZE REQUESTS.",
        blocks: [
          {
            type: "p",
            text: 'We accept resize requests from all countries we ship to. International customers are responsible for all shipping costs associated with sending the ring to Luxonz for resizing. We recommend using a fully insured and trackable international courier such as FedEx, UPS, or DHL. Please mark all packages clearly as "Jewelry for Repair/Resize — No Commercial Value" to avoid customs complications.',
          },
        ],
      },
      {
        id: "link_to_contact",
        heading: "CONTACT US.",
        blocks: [
          {
            type: "ul",
            items: [
              "Email: [hello@luxumoon.com](mailto:hello@luxumoon.com)",
              'Subject line: "Resize Request — [Your Order Number]"',
              "Response time: 1–2 business days",
            ],
          },
        ],
      },
    ],
    footerNote: "© 2026 Luxonz. All rights reserved. Effective date: November 2026.",
  },
];

export const POLICY_BY_SLUG = new Map(POLICIES.map((p) => [p.slug, p]));
