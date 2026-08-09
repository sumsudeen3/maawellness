import { Reveal } from "@/components/ui/Reveal";
import { Icon, type IconName } from "@/components/ui/Icon";

const values: { icon: IconName; label: string }[] = [
  { icon: "heart", label: "Love" },
  { icon: "handshake", label: "Trust" },
  { icon: "care", label: "Care" },
  { icon: "sparkle", label: "Confidence" },
  { icon: "respect", label: "Respect" },
  { icon: "users", label: "Presence" },
];

const habits = [
  "Better food",
  "Better sleep",
  "Regular movement",
  "Stress management",
  "Healthy lifestyle",
];

export function Philosophy() {
  return (
    <section id="philosophy" className="section-y bg-surface">
      <div className="container-narrow">
        <Reveal>
          <p className="eyebrow">Let&apos;s change the way we look at intimacy</p>
          <h2 className="mt-4 h-section">Intimacy-ன்னா Just Performance இல்ல.</h2>
        </Reveal>

        <Reveal delay={0.08}>
          <p className="mt-7 lede">
            Intimacy-ன்னா stopwatch இல்ல. Competition இல்ல. Performance test-ம்
            இல்ல. அது இரண்டு பேரோட Connection.
          </p>
        </Reveal>

        <ul className="mt-9 flex flex-wrap justify-center gap-2.5 sm:gap-3">
          {values.map((value, i) => (
            <Reveal as="li" key={value.label} delay={0.1 + i * 0.05}>
              <span
                className="inline-flex items-center gap-2 rounded-full border border-hairline
                           bg-white px-4 py-2.5 text-[0.875rem] font-bold text-ink
                           shadow-[0_8px_24px_-20px_rgba(31,33,36,0.7)]"
              >
                <Icon name={value.icon} className="size-[18px] text-brand" />
                {value.label}
              </span>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={0.24}>
          <p className="mt-10 lede">
            ஒரு healthy intimate relationship-ல... &ldquo;எவ்வளவு
            நேரம்?&rdquo; என்பது மட்டும் important இல்ல. &ldquo;எவ்வளவு
            close-ஆ?&rdquo; என்பதும் important.
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <blockquote
            className="relative mt-12 rounded-3xl bg-brand-ink px-7 py-12 text-center
                       sm:px-12 sm:py-14"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-3xl opacity-80"
              style={{
                background:
                  "radial-gradient(90% 120% at 50% 0%, rgba(255,22,22,0.35) 0%, transparent 62%)",
              }}
            />
            <p className="relative text-2xl font-extrabold leading-snug tracking-tight text-white sm:text-[2rem]">
              Intimacy is love expressed with respect.
            </p>
            <Icon
              name="heart"
              className="relative mx-auto mt-4 size-6 text-brand"
              strokeWidth={0}
              fill="currentColor"
            />
          </blockquote>
        </Reveal>

        <Reveal delay={0.36}>
          <h3 className="mt-14 h-card text-ink">
            Quick Fix தேட வேண்டாம். Natural Wellness-ஐ Build பண்ணுங்க.
          </h3>
          <ul className="mt-6 flex flex-wrap gap-2.5">
            {habits.map((habit) => (
              <li
                key={habit}
                className="rounded-full bg-tint-200 px-4 py-2 text-[0.8125rem] font-semibold text-brand-deep"
              >
                {habit}
              </li>
            ))}
          </ul>
          <p className="mt-6 lede">
            அதோட traditional Ayurveda-ல பயன்படுத்தப்பட்ட herbal
            ingredients-ஓட natural support.
          </p>
        </Reveal>

        <Reveal delay={0.42}>
          <p
            className="mt-10 border-l-[3px] border-brand bg-white py-5 pl-6 pr-5
                       text-[1.0625rem] font-semibold leading-relaxed text-ink"
          >
            Wellness-ன்னா ஒரு overnight trick இல்ல. அது ஒரு consistent journey.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
