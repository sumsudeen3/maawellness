import { Reveal } from "@/components/ui/Reveal";
import { Icon, type IconName } from "@/components/ui/Icon";

const pillars: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "bolt",
    title: "Energy",
    body: "Daily energy & vitality-க்கு support.",
  },
  {
    icon: "muscle",
    title: "Stamina",
    body: "Physical vitality & active lifestyle-க்கு support.",
  },
  {
    icon: "flame",
    title: "Vitality",
    body: "Overall men's wellness-க்கு support.",
  },
  {
    icon: "heart",
    title: "Intimate Wellness",
    body: "Healthy intimate lifestyle-க்கு natural support.",
  },
];

export function MeetMrPerfect() {
  return (
    <section id="product" className="section-y bg-cream">
      <div className="container-page">
        <div className="mx-auto max-w-2xl">
          <Reveal>
            <p className="eyebrow">Meet Mr. Perfect</p>
            <h2 className="mt-4 h-section">
              Modern Men-க்காக. Traditional Ayurveda-ஓட.
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="mt-7 lede">
              Mr. Perfect Men Wellness என்பது 25+ herbal ingredients-ஓட
              carefully formulated செய்யப்பட்ட Ayurvedic men&apos;s wellness
              powder. இன்றைய modern lifestyle-ல இருக்கிற men-க்கு natural
              wellness support கொடுக்குற ஒரு simple daily routine-ஆ இதை
              உருவாக்கியிருக்கோம்.
            </p>
          </Reveal>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar, i) => (
            <Reveal as="li" key={pillar.title} delay={0.1 + i * 0.08}>
              <article
                className="group h-full rounded-3xl border border-hairline bg-white p-7
                           shadow-[0_16px_44px_-34px_rgba(31,33,36,0.7)]
                           transition-all duration-500
                           [transition-timing-function:var(--ease-brand)]
                           hover:-translate-y-1.5 hover:border-brand/30
                           hover:shadow-[0_24px_54px_-30px_rgba(255,22,22,0.4)]"
              >
                <span
                  className="grid size-12 place-items-center rounded-2xl bg-tint-200 text-brand
                             transition-transform duration-500
                             [transition-timing-function:var(--ease-brand)]
                             group-hover:scale-110"
                >
                  <Icon name={pillar.icon} className="size-6" />
                </span>
                <h3 className="mt-5 h-card">{pillar.title}</h3>
                <p className="mt-2.5 text-[0.9375rem] leading-relaxed">
                  {pillar.body}
                </p>
              </article>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={0.3}>
          <p className="mx-auto mt-12 max-w-2xl text-center text-xl font-extrabold tracking-tight text-ink sm:text-2xl">
            25+ Herbs. Ayurvedic Formula.{" "}
            <span className="text-brand-text">No Shortcuts.</span>
          </p>
        </Reveal>

        <Reveal delay={0.36}>
          <div className="mt-9 flex justify-center">
            <a
              href="#product-gallery"
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full
                         border border-hairline bg-white px-7 text-[0.9375rem] font-bold text-ink
                         shadow-sm transition-all duration-300
                         [transition-timing-function:var(--ease-brand)]
                         hover:-translate-y-0.5 hover:border-brand hover:text-brand-text"
            >
              Know What&apos;s Inside
              <Icon name="arrow" className="size-[18px]" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
