export type FaqBlock =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] };

export interface FaqItem {
  question: string;
  answer: FaqBlock[];
}

export interface FaqCategory {
  id: string;
  label: string;
  items: FaqItem[];
}

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: "shipping-delivery",
    label: "Shipping & Delivery",
    items: [
      {
        question: "How long does it take to receive my order?",
        answer: [
          { type: "p", text: "Most Luxonz jewelry pieces are made-to-order, meaning they are crafted specifically after your order is placed." },
          { type: "p", text: "Typical timeline:" },
          { type: "ul", items: ["Production: 15–20 business days", "Shipping: 3 business days (Canada & USA)"] },
          { type: "p", text: "Once your order is ready, you will receive a shipping confirmation email with tracking information." },
        ],
      },
      {
        question: "Do you offer free shipping?",
        answer: [
          { type: "p", text: "Yes. Luxonz offers free shipping to Canada and the United States on all orders." },
          { type: "p", text: "All shipments are fully insured and require a signature upon delivery for security." },
        ],
      },
      {
        question: "Which shipping carriers do you use?",
        answer: [
          { type: "p", text: "Luxonz works with trusted carriers including:" },
          { type: "ul", items: ["UPS", "FedEx", "Canada Post"] },
          { type: "p", text: "The shipping provider may vary depending on destination and availability." },
        ],
      },
      {
        question: "Do you offer expedited shipping?",
        answer: [
          { type: "p", text: "Yes. Expedited shipping options may be available for an additional cost." },
          { type: "p", text: "Please note that expedited shipping only affects delivery time and does not reduce the production time for made-to-order jewelry." },
        ],
      },
      {
        question: "Do you ship internationally?",
        answer: [
          { type: "p", text: "Yes. Luxonz ships to many international destinations including:" },
          { type: "ul", items: ["Europe", "Australia", "Gulf countries"] },
          { type: "p", text: "International shipping times may vary depending on location and customs processing." },
        ],
      },
      {
        question: "Will I have to pay customs duties?",
        answer: [
          { type: "p", text: "For orders outside Canada and the United States, customers may be responsible for customs duties, import taxes, or other local fees required by their country." },
          { type: "p", text: "These charges are determined by the destination country’s customs authority." },
        ],
      },
      {
        question: "Can I change my shipping address after placing an order?",
        answer: [
          { type: "p", text: "Shipping addresses can be changed before the order has shipped." },
          { type: "p", text: "Once the order is shipped, the delivery address cannot be modified for security reasons." },
        ],
      },
      {
        question: "What happens if my package cannot be delivered?",
        answer: [
          { type: "p", text: "Carriers usually attempt delivery up to three times. If delivery fails, the package may be held at a nearby carrier location or returned to Luxonz." },
          { type: "p", text: "Additional shipping charges may apply for reshipment." },
        ],
      },
    ],
  },
  {
    id: "returns-exchanges",
    label: "Returns & Exchanges",
    items: [
      {
        question: "What is your return policy?",
        answer: [
          { type: "p", text: "Luxonz offers a 30-day return window from the date your order is delivered for eligible items." },
          { type: "p", text: "To qualify for a return:" },
          { type: "ul", items: ["Item must be unused and unworn", "Item must be in original condition", "All packaging and certificates must be included"] },
          { type: "p", text: "Custom or personalized items may not be eligible for return." },
        ],
      },
      {
        question: "How do I request a return?",
        answer: [
          { type: "p", text: "To request a return, contact: hello@luxumoon.com" },
          { type: "p", text: "Please include:" },
          { type: "ul", items: ["Order number", "Full name", "Reason for return"] },
          { type: "p", text: "Our team will guide you through the return process." },
        ],
      },
      {
        question: "Can I exchange my item?",
        answer: [
          { type: "p", text: "Yes. Exchanges may be possible within 30 days of delivery, subject to eligibility and availability. Price differences may apply." },
        ],
      },
      {
        question: "How long does it take to receive a refund?",
        answer: [
          { type: "p", text: "Once your returned item is received and inspected, refunds are typically processed within 5–10 business days to the original payment method." },
        ],
      },
      {
        question: "Who pays for return shipping?",
        answer: [
          { type: "p", text: "Customers are usually responsible for return shipping costs, unless the return is due to a manufacturing defect or incorrect item." },
        ],
      },
      {
        question: "What if my item arrives damaged?",
        answer: [
          { type: "p", text: "If your order arrives damaged or defective, please contact us within 48 hours of delivery and include photos of the item and packaging." },
        ],
      },
    ],
  },
  {
    id: "payment-financing",
    label: "Payment & Financing",
    items: [
      {
        question: "What payment methods do you accept?",
        answer: [
          { type: "p", text: "Luxonz accepts secure payments through:" },
          { type: "ul", items: ["Credit cards", "Debit cards", "Shop Pay", "Other Shopify-supported checkout methods"] },
          { type: "p", text: "All payments are processed through secure encrypted payment systems." },
        ],
      },
      {
        question: "Do you offer installment payments?",
        answer: [
          { type: "p", text: "Yes. Luxonz offers Shop Pay Installments, allowing eligible customers to split their purchase into convenient payments over time." },
          { type: "p", text: "Customers may have options such as:" },
          { type: "ul", items: ["4 interest-free payments", "Monthly installment plans"] },
        ],
      },
      {
        question: "Where is Shop Pay Installments available?",
        answer: [
          { type: "p", text: "Shop Pay Installments may be available to eligible customers located in:" },
          { type: "ul", items: ["United States", "Canada", "United Kingdom"] },
          { type: "p", text: "Availability depends on eligibility requirements set by Shop Pay." },
        ],
      },
      {
        question: "How do I use Shop Pay Installments?",
        answer: [
          { type: "p", text: "At checkout, select Shop Pay as your payment method. If eligible, you will be able to choose installment payment options." },
        ],
      },
      {
        question: "Does Luxonz approve financing applications?",
        answer: [
          { type: "p", text: "No. Financing approval decisions are handled directly by Shop Pay and its lending partners." },
        ],
      },
      {
        question: "Will installment payments affect my order processing?",
        answer: [
          { type: "p", text: "No. Once payment is approved, your order will be processed normally." },
        ],
      },
    ],
  },
  {
    id: "warranty-repairs",
    label: "Warranty & Repairs",
    items: [
      {
        question: "Do Luxonz products come with a warranty?",
        answer: [
          { type: "p", text: "Yes. Luxonz offers a Lifetime Manufacturing Warranty covering defects in materials or craftsmanship." },
        ],
      },
      {
        question: "What does the warranty cover?",
        answer: [
          { type: "p", text: "The warranty may cover:" },
          { type: "ul", items: ["Manufacturing defects", "Structural issues with settings", "Loose prongs caused by production defects"] },
        ],
      },
      {
        question: "What is not covered under warranty?",
        answer: [
          { type: "p", text: "The warranty does not cover:" },
          { type: "ul", items: ["Normal wear and tear", "Accidental damage", "Lost or stolen jewelry", "Damage caused by misuse"] },
        ],
      },
      {
        question: "Are hidden halo or pavé stones covered?",
        answer: [
          { type: "p", text: "If a small accent diamond becomes loose due to a manufacturing defect within the first 6 months, Luxonz may repair or replace it." },
          { type: "p", text: "After this period, stone loss is generally considered normal wear and tear." },
        ],
      },
      {
        question: "Can Luxonz repair jewelry outside warranty?",
        answer: [
          { type: "p", text: "Yes. Repair services may still be available for a reasonable service fee." },
        ],
      },
      {
        question: "Will third-party repairs affect the warranty?",
        answer: [
          { type: "p", text: "Yes. Jewelry modified or repaired by another jeweler may void the Luxonz Lifetime Warranty." },
        ],
      },
    ],
  },
  {
    id: "ring-sizing",
    label: "Ring Sizing",
    items: [
      {
        question: "How do I determine my ring size?",
        answer: [
          { type: "p", text: "We recommend confirming your ring size through:" },
          { type: "ul", items: ["A professional jeweler", "A ring sizing tool", "Measuring an existing ring"] },
        ],
      },
      {
        question: "Do you offer ring resizing?",
        answer: [
          { type: "p", text: "Luxonz may offer one complimentary resizing for eligible rings when the ring is shipped back to us within 14 days of delivery." },
        ],
      },
      {
        question: "Are all rings resizable?",
        answer: [
          { type: "p", text: "No. Some styles such as eternity bands or full pavé rings may not be resizable." },
        ],
      },
      {
        question: "How long does resizing take?",
        answer: [
          { type: "p", text: "Resizing typically requires 1–2 weeks after the ring is received." },
        ],
      },
      {
        question: "What happens if I order the wrong ring size?",
        answer: [
          { type: "p", text: "Contact our support team to determine whether resizing or remaking the ring is the best solution." },
        ],
      },
    ],
  },
  {
    id: "diamond-education",
    label: "Diamond & Jewelry Education",
    items: [
      {
        question: "Are lab-grown diamonds real diamonds?",
        answer: [
          { type: "p", text: "Yes. Lab-grown diamonds have the same chemical, physical, and optical properties as natural diamonds." },
        ],
      },
      {
        question: "Are your diamonds certified?",
        answer: [
          { type: "p", text: "Many Luxonz diamonds are graded by recognized laboratories such as IGI (International Gemological Institute)." },
        ],
      },
      {
        question: "Are your diamonds conflict-free?",
        answer: [
          { type: "p", text: "Yes. Our suppliers follow responsible sourcing standards and comply with the Kimberley Process for natural diamond supply chains." },
        ],
      },
      {
        question: "What is the difference between natural and lab-grown diamonds?",
        answer: [
          { type: "p", text: "Natural diamonds form in the earth over millions of years, while lab-grown diamonds are created in controlled environments using advanced technology. Both are chemically identical." },
        ],
      },
      {
        question: "Are lab-grown diamonds environmentally friendly?",
        answer: [
          { type: "p", text: "Lab-grown diamonds generally require fewer natural resources than traditional mining." },
        ],
      },
    ],
  },
  {
    id: "jewelry-care",
    label: "Jewelry Care & Cleaning",
    items: [
      {
        question: "How should I clean my Luxonz jewelry?",
        answer: [
          { type: "p", text: "Clean your jewelry using warm water, mild soap, and a soft brush, then dry with a lint-free cloth." },
        ],
      },
      {
        question: "How often should jewelry be cleaned?",
        answer: [
          { type: "p", text: "Jewelry worn regularly should be cleaned every few weeks." },
        ],
      },
      {
        question: "Should I remove jewelry during certain activities?",
        answer: [
          { type: "p", text: "Yes. Remove jewelry during:" },
          { type: "ul", items: ["sports activities", "heavy lifting", "swimming", "household cleaning"] },
        ],
      },
      {
        question: "Can perfumes or chemicals damage jewelry?",
        answer: [
          { type: "p", text: "Yes. Chemicals from perfumes, lotions, and cleaning products may affect metals and stones." },
        ],
      },
      {
        question: "How should I store my jewelry?",
        answer: [
          { type: "p", text: "Store pieces separately in a soft pouch or jewelry box to avoid scratches." },
        ],
      },
      {
        question: "Does jewelry require professional inspection?",
        answer: [
          { type: "p", text: "Yes. Luxonz recommends professional inspection every 6–12 months to ensure stones remain secure." },
        ],
      },
    ],
  },
  {
    id: "engraving",
    label: "Engraving",
    items: [
      {
        question: "Do you offer engraving?",
        answer: [
          { type: "p", text: "Yes. Luxonz offers engraving services on selected jewelry pieces for an additional fee." },
        ],
      },
      {
        question: "Can engraved items be returned?",
        answer: [
          { type: "p", text: "Engraved jewelry is considered personalized and may be final sale." },
        ],
      },
      {
        question: "Is engraving covered under warranty?",
        answer: [
          { type: "p", text: "No. Engraving is not covered under the Luxonz Lifetime Warranty. Luxonz cannot guarantee engraving durability after resizing, polishing, or wear." },
        ],
      },
      {
        question: "Can engraving be modified later?",
        answer: [
          { type: "p", text: "Once engraving is completed, it cannot usually be modified or removed." },
        ],
      },
      {
        question: "Can engraving affect resizing or repairs?",
        answer: [
          { type: "p", text: "Yes. Some resizing or repair services may affect or remove the engraving." },
        ],
      },
    ],
  },
  {
    id: "custom-jewelry",
    label: "Custom Jewelry",
    items: [
      {
        question: "Do you offer custom jewelry design?",
        answer: [
          { type: "p", text: "Yes. Luxonz may offer custom design services depending on the request." },
        ],
      },
      {
        question: "How long does a custom order take?",
        answer: [
          { type: "p", text: "Custom jewelry typically requires 3–6 weeks depending on the design." },
        ],
      },
      {
        question: "Can I personalize a ring?",
        answer: [
          { type: "p", text: "Yes. Custom options may include engraving, diamond selection, or design modifications." },
        ],
      },
      {
        question: "Are custom items returnable?",
        answer: [
          { type: "p", text: "Custom or personalized items may be non-returnable." },
        ],
      },
      {
        question: "How do I request a custom design?",
        answer: [
          { type: "p", text: "Contact our team at: hello@luxumoon.com" },
        ],
      },
    ],
  },
  {
    id: "account-orders",
    label: "My Account & Orders",
    items: [
      {
        question: "Do I need an account to place an order?",
        answer: [
          { type: "p", text: "No. Customers can check out as guests." },
        ],
      },
      {
        question: "What are the benefits of creating an account?",
        answer: [
          { type: "p", text: "Creating an account allows you to:" },
          { type: "ul", items: ["Track orders", "Save addresses", "View order history"] },
        ],
      },
      {
        question: "How can I track my order?",
        answer: [
          { type: "p", text: "Once your order ships, you will receive a tracking number via email." },
        ],
      },
      {
        question: "Can I cancel my order?",
        answer: [
          { type: "p", text: "Orders may be cancelled within 24 hours, provided production has not started." },
        ],
      },
      {
        question: "What if I forget my password?",
        answer: [
          { type: "p", text: "Use the “Forgot Password” option on the login page." },
        ],
      },
    ],
  },
  {
    id: "insurance-appraisal",
    label: "Insurance & Appraisal",
    items: [
      {
        question: "Do you provide appraisal documents?",
        answer: [
          { type: "p", text: "Documentation may be available for insurance purposes depending on the item." },
        ],
      },
      {
        question: "Should I insure my jewelry?",
        answer: [
          { type: "p", text: "Yes. We recommend insuring valuable jewelry purchases through a reputable jewelry insurance provider." },
        ],
      },
      {
        question: "Can Luxonz help with insurance documentation?",
        answer: [
          { type: "p", text: "Yes. Contact our support team if you need documents for insurance." },
        ],
      },
    ],
  },
  {
    id: "pricing-promotions",
    label: "Pricing & Promotions",
    items: [
      {
        question: "Do you offer promotions or discounts?",
        answer: [
          { type: "p", text: "Luxonz occasionally offers seasonal promotions and special offers." },
        ],
      },
      {
        question: "How can I stay informed about promotions?",
        answer: [
          { type: "p", text: "Subscribe to our newsletter to receive updates about new collections and exclusive offers." },
        ],
      },
      {
        question: "Why are Luxonz prices competitive?",
        answer: [
          { type: "p", text: "Because Luxonz operates primarily online and uses lab-grown diamonds, we can offer high-quality jewelry at more accessible prices." },
        ],
      },
    ],
  },
];

export const FAQ_CONTACT_ITEM: FaqItem = {
  question: "I have a question that isn't listed here.",
  answer: [
    { type: "p", text: "If your question is not listed here, please contact:" },
    { type: "p", text: "Luxonz Customer Support" },
    { type: "p", text: "Email: hello@luxumoon.com" },
  ],
};
