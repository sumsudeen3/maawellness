import { Reveal } from "@/components/ui/Reveal";
import { Counter } from "@/components/ui/Counter";
import { Icon, type IconName } from "@/components/ui/Icon";

/**
 * TODO: verify against business records before publishing —
 * customer count, award name/issuer/year, export country count and the
 * certification count must each be substantiated before this page runs ads.
 */
const stats: {
  icon: IconName;
  value: number | null;
  suffix?: string;
  display?: string;
  label: string;
}[] = [
  { icon: "users", value: 3, suffix: "L+", label: "Happy Customers" },
  {
    icon: "trophy",
    value: null,
    display: "News7",
    label: "Best Food Supplement Award 2025",
  },
  { icon: "globe", value: 55, suffix: "+", label: "Countries" },
  { icon: "certified", value: 15, suffix: "+", label: "Certifications" },
];

export function Trust() {
  return (
    <section id="trust" className="section-y bg-cream">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <p className="eyebrow">Why trust Maa Wellness?</p>
            <h2 className="mt-4 h-section">
              Trust Should Be Earned. Not Just Claimed.
            </h2>
          </Reveal>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal as="li" key={stat.label} delay={0.08 + i * 0.08}>
              <article
                className="flex h-full flex-col items-center rounded-3xl border border-hairline
                           bg-white px-6 py-9 text-center
                           shadow-[0_16px_44px_-36px_rgba(31,33,36,0.7)]"
              >
                <span className="grid size-12 place-items-center rounded-2xl bg-tint-200 text-brand">
                  <Icon name={stat.icon} className="size-6" />
                </span>
                <p className="mt-5 text-[2.25rem] font-extrabold leading-none tracking-tight text-ink">
                  {stat.value === null ? (
                    stat.display
                  ) : (
                    <Counter to={stat.value} suffix={stat.suffix} />
                  )}
                </p>
                <p className="mt-3 text-[0.875rem] font-semibold leading-snug text-body">
                  {stat.label}
                </p>
              </article>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={0.4}>
          <p className="mx-auto mt-12 max-w-xl text-center text-[1.0625rem] font-semibold leading-relaxed text-ink">
            Recognition is encouraging.{" "}
            <span className="text-brand-text">Trust is earned every day.</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
