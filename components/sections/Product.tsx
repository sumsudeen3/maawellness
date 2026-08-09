import { Reveal } from "@/components/ui/Reveal";
import { Icon, type IconName } from "@/components/ui/Icon";
import { ProductSlider, type ProductImage } from "@/components/ui/ProductSlider";
import { PrimaryCta, BuyCta } from "@/components/ui/Cta";
import { siteConfig } from "@/config/site";

// Real product photography from maawellness.in — confirmed against the live
// product page (og:image/twitter:image) and its Mr. Perfect combo listings.
const images: ProductImage[] = [
  { src: "/product/mr-perfect-1.png", alt: "Mr. Perfect Men Wellness pack" },
  {
    src: "/product/mr-perfect-2.jpg",
    alt: "Mr. Perfect Ayurvedic Herbal Powder for Men's Stamina, Energy, and Timing",
  },
  {
    src: "/product/mr-perfect-3.jpg",
    alt: "Mr. Perfect Ayurvedic Herbal Powder for Men's Stamina, Energy, and Timing",
  },
  {
    src: "/product/mr-perfect-4.jpg",
    alt: "Mr. Perfect Ayurvedic Herbal Powder for Men's Stamina, Energy, and Timing",
  },
];

const highlights: { icon: IconName; label: string }[] = [
  { icon: "leaf", label: "25+ Ayurvedic Herbs" },
  { icon: "bolt", label: "Energy & Vitality" },
  { icon: "muscle", label: "Stamina Support" },
  { icon: "heart", label: "Intimate Wellness" },
];

const journey = [
  { day: "01", title: "Start", body: "உங்களோட wellness journey ஆரம்பிக்கிறது." },
  {
    day: "16",
    title: "Build",
    body: "உங்களோட routine-ல consistency-ஐ build பண்ணுங்க.",
  },
  {
    day: "32",
    title: "Continue",
    body: "Healthy habits-ஐ தொடர்ந்து follow பண்ணுங்க.",
  },
  {
    day: "48",
    title: "Reflect",
    body: "உங்களோட journey-ஐ reflect பண்ணி, better habits-ஐ continue பண்ணுங்க.",
  },
];

export function Product() {
  return (
    <section id="product-gallery" className="section-y bg-surface">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          <Reveal>
            <ProductSlider images={images} />
          </Reveal>

          <Reveal delay={0.1}>
            <p className="eyebrow">What&apos;s inside?</p>
            <h2 className="mt-4 h-section">{siteConfig.product}</h2>

            <p className="mt-6 lede">
              25+ carefully selected Ayurvedic herbs, combined into one
              formula — built as a simple daily routine for modern men&apos;s
              wellness. No single-herb shortcuts.
            </p>

            <ul className="mt-8 grid grid-cols-2 gap-3">
              {highlights.map((item) => (
                <li
                  key={item.label}
                  className="flex items-center gap-2.5 rounded-2xl border border-hairline
                             bg-white px-4 py-3 text-[0.875rem] font-bold text-ink"
                >
                  <Icon name={item.icon} className="size-[18px] shrink-0 text-brand" />
                  {item.label}
                </li>
              ))}
            </ul>

            <p className="mt-8 text-[3rem] font-extrabold leading-none tracking-tight text-ink">
              {siteConfig.price}
            </p>

            {/* This column runs narrower than the hero/final-offer width, so the
                pair stays stacked at every breakpoint instead of wrapping mid-label. */}
            <div className="mt-6 flex flex-col gap-3">
              <BuyCta source="product-gallery" full />
              <PrimaryCta source="product-gallery" full />
            </div>
            <p className="mt-3.5 text-[0.8125rem] text-body">
              {siteConfig.primaryCta.microcopy}
            </p>
          </Reveal>
        </div>

        {/* ── 48-day journey ────────────────────────────────────────────── */}
        <div className="mx-auto mt-24 max-w-2xl">
          <Reveal>
            <h2 className="h-section">48 Days. ஒரு Consistent Wellness Journey.</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-7 lede">
              ஒரு விஷயம் clear-ஆ சொல்லணும்... இது overnight magic இல்ல.
              Ayurveda-ன்னா consistency. Wellness-ன்னா discipline. Healthy
              lifestyle-ன்னா daily choices. அதனால 48 days-ஐ ஒரு consistent
              wellness journey-ஆ approach பண்ணுங்க.
            </p>
          </Reveal>
        </div>

        <ol className="relative mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* Connecting rail on desktop */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-[26px] hidden h-px
                       bg-gradient-to-r from-transparent via-brand/30 to-transparent lg:block"
          />
          {journey.map((stage, i) => (
            <Reveal as="li" key={stage.day} delay={0.1 + i * 0.1}>
              <div className="relative">
                <span
                  className="relative z-10 grid size-[52px] place-items-center rounded-full
                             border border-brand/25 bg-white text-sm font-extrabold text-brand-text
                             shadow-[0_8px_24px_-14px_rgba(255,22,22,0.6)]"
                >
                  {stage.day}
                </span>
                <p className="mt-5 text-[0.6875rem] font-extrabold uppercase tracking-[0.16em] text-body">
                  Day {stage.day}
                </p>
                <h3 className="mt-1.5 h-card">{stage.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed">
                  {stage.body}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={0.4}>
          <p className="mt-12 text-center text-[0.8125rem] text-body">
            Every body is different. Individual experience may vary.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
