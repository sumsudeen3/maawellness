/**
 * Single source of truth for everything a marketer needs to change.
 * Nothing below should be duplicated inside components.
 */

// WhatsApp number as it appears on maawellness.in (+91 90425 12304),
// normalised to the digits-only form wa.me requires.
const WHATSAPP_NUMBER = "919042512304";

const waLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const siteConfig = {
  brand: "Maa Wellness",
  product: "Mr. Perfect Men Wellness",

  // Displayed price. Placeholder until finance confirms the ad-landing SKU price.
  price: "₹XXXX",

  whatsapp: {
    number: WHATSAPP_NUMBER,
    display: "+91 90425 12304",
    // Generic enquiry — used by every secondary "Chat on WhatsApp" button.
    enquiry: waLink(
      "Hi, I'd like to know more about Mr. Perfect Men Wellness"
    ),
    // Primary action — "Talk to a Wellness Expert".
    expert: waLink(
      "Hi, I'd like to talk to a wellness expert about Mr. Perfect Men Wellness"
    ),
    // Counselling-specific, so the sales team can see intent in the first message.
    counselling: waLink(
      "Hi, I'd like to book the 30 mins free counselling call for Mr. Perfect Men Wellness"
    ),
    // Purchase intent — used by "Start My Wellness Journey".
    order: waLink(
      "Hi, I'd like to order Mr. Perfect Men Wellness. Please share the details."
    ),
  },

  // Live product page on the store — the "Buy Mr. Perfect" destination.
  productUrl: "https://maawellness.in/mr-perfect-mens-health-supplements/",

  /**
   * Primary conversion action: a WhatsApp conversation with a wellness expert.
   * Deliberately softer than a buy button — this audience converts through
   * reassurance, so the purchase route sits second.
   * Fires the `Lead` pixel event.
   */
  primaryCta: {
    label: "Talk to a Wellness Expert",
    href: waLink(
      "Hi, I'd like to talk to a wellness expert about Mr. Perfect Men Wellness"
    ),
    microcopy: "Private • No Judgement • Up to 30 mins guidance",
  },

  /** Secondary action: straight to the product page. Fires `InitiateCheckout`. */
  secondaryCta: {
    label: "Buy Mr. Perfect",
    href: "https://maawellness.in/mr-perfect-mens-health-supplements/",
  },

  // Meta Pixel — set NEXT_PUBLIC_META_PIXEL_ID in .env.local.
  // When unset the pixel is skipped entirely (no script, no console noise).
  metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "",

  siteUrl: "https://www.maawellness.in",

  legal: {
    privacy: "/privacy-policy",
    terms: "/terms",
    contact: "/contact",
  },
} as const;
