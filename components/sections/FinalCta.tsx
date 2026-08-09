import { Reveal } from "@/components/ui/Reveal";
import { BuyCta, PrimaryCta } from "@/components/ui/Cta";
import { Icon, type IconName } from "@/components/ui/Icon";
import { siteConfig } from "@/config/site";

const wants = [
  "Love",
  "Care",
  "Attention",
  "Understanding",
  "Respect",
  "Presence",
];

const productPoints = [
  "25+ Ayurvedic Herbs",
  "Natural Wellness Approach",
  "48-Day Wellness Journey",
];

const trustPoints: { icon: IconName; label: string }[] = [
  { icon: "lock", label: "Secure Payment" },
  { icon: "package", label: "Discreet Delivery*" },
  { icon: "chat", label: "Customer Support" },
];

export function FinalCta() {
  return (
    <section
      id="offer"
      className="grain relative overflow-hidden bg-brand-ink section-y"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(110% 70% at 50% 0%, rgba(255,22,22,0.42) 0%, rgba(255,22,22,0.1) 40%, transparent 70%)",
        }}
      />

      <div className="container-narrow relative">
        <Reveal>
          <p className="eyebrow eyebrow-on-dark">For the man who cares</p>
          <h2 className="mt-4 text-white h-section">
            You Don&apos;t Just Want To Be A Better Performer. You Want To Be A
            Better Partner.
          </h2>
        </Reveal>

        <Reveal delay={0.08}>
          <p className="mt-7 lede text-white/70">
            உங்க wife-க்கு just performance மட்டும் வேண்டாம்.
          </p>
          <ul className="mt-5 flex flex-wrap gap-2.5">
            {wants.map((want) => (
              <li
                key={want}
                className="rounded-full border border-white/15 bg-white/[0.07] px-4 py-2
                           text-[0.8125rem] font-semibold text-white/85"
              >
                {want} வேணும்.
              </li>
            ))}
          </ul>
          <p className="mt-7 lede text-white/70">
            அதே நேரத்தில் நீங்களும்:{" "}
            <span className="font-bold text-white">
              Confident-ஆ, Comfortable-ஆ, Connected-ஆ
            </span>{" "}
            feel பண்ணணும்.
          </p>
        </Reveal>

        {/* Product / price block */}
        <Reveal delay={0.16}>
          <div className="mt-12 rounded-3xl border border-white/12 bg-white/[0.06] p-7 backdrop-blur-sm sm:p-9">
            <h3 className="text-2xl font-extrabold tracking-tight text-white">
              {siteConfig.product}
            </h3>
            <ul className="mt-5 space-y-2.5">
              {productPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-3 text-[0.9375rem] text-white/80"
                >
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand/20 text-brand">
                    <Icon name="leaf" className="size-3.5" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>

            <p className="mt-7 text-[3rem] font-extrabold leading-none tracking-tight text-white">
              {siteConfig.price}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <PrimaryCta source="final-offer" full className="sm:w-auto sm:flex-1" />
              <BuyCta
                source="final-offer"
                variant="onDark"
                full
                className="sm:w-auto sm:flex-1"
              />
            </div>
            <p className="mt-3.5 text-[0.8125rem] text-white/60">
              {siteConfig.primaryCta.microcopy}
            </p>

            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-3">
              {trustPoints.map((point) => (
                <li
                  key={point.label}
                  className="flex items-center gap-2 text-[0.8125rem] font-semibold text-white/65"
                >
                  <Icon name={point.icon} className="size-4 text-brand" />
                  {point.label}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* Closing brand statement */}
        <Reveal delay={0.24}>
          <div className="mt-16 text-center">
            <p className="text-xl font-extrabold leading-snug tracking-tight text-white sm:text-2xl">
              Because Your Married Life Deserves More Than A Quick Fix.
            </p>
            <p className="mx-auto mt-6 max-w-md lede text-white/65">
              உங்க body-ஐ care பண்ணுங்க. உங்க mind-ஐ care பண்ணுங்க. உங்க
              relationship-ஐ care பண்ணுங்க.
            </p>
            <p className="mt-7 text-lg font-extrabold tracking-tight text-white">
              A Better You Means A Better Relationship.
            </p>
            <p className="mt-7 text-[1.0625rem] font-semibold text-brand">
              Intimacy is love expressed with respect.{" "}
              <Icon
                name="heart"
                className="inline-block size-[18px] align-[-0.15em]"
                strokeWidth={0}
                fill="currentColor"
              />
            </p>
            <p className="mt-10 text-[0.875rem] font-extrabold tracking-tight text-white/80">
              {siteConfig.brand} · {siteConfig.product}
            </p>
            <p className="mt-2.5 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-white/60">
              25+ Ayurvedic Herbs • No Shortcuts • Natural Wellness
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
