import { Reveal } from "@/components/ui/Reveal";

const thoughts = [
  "நான் okay-ஆ இருப்பேனா?",
  "எனக்கு control இருக்குமா?",
  "அவங்களுக்கு happy-ஆ இருக்குமா?",
];

const factors = [
  "Stress",
  "Poor Sleep",
  "Unhealthy Food",
  "Overthinking",
  "Lifestyle",
];

export function Problem() {
  return (
    <section id="problem" className="section-y bg-cream">
      <div className="container-narrow">
        <Reveal>
          <p className="eyebrow">Let&apos;s talk about something real</p>
          <h2 className="mt-4 h-section">Love இருக்கு... ஆனா Confidence இல்லையா?</h2>
        </Reveal>

        <Reveal delay={0.08}>
          <p className="mt-7 lede">
            உங்க wife-ஐ நீங்க love பண்றீங்க. அவங்கள care பண்றீங்க.
            Family-க்காக hard work பண்றீங்க. அவங்களை happy-ஆ வச்சிக்கணும்னு
            genuinely நினைக்கிறீங்க.
          </p>
          <p className="mt-5 lede">
            ஆனா intimacy time-ல மட்டும்...
          </p>
        </Reveal>

        <ul className="mt-7 space-y-3">
          {thoughts.map((thought, i) => (
            <Reveal as="li" key={thought} delay={0.12 + i * 0.07}>
              <span
                className="block rounded-2xl border border-hairline bg-white px-5 py-4
                           text-[1.0625rem] font-semibold italic leading-relaxed text-ink
                           shadow-[0_10px_30px_-24px_rgba(31,33,36,0.6)]"
              >
                <span className="mr-1.5 text-brand-text">“</span>
                {thought}
                <span className="ml-1 text-brand-text">”</span>
              </span>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={0.3}>
          <p className="mt-7 lede">
            இந்த மாதிரி thoughts வருதா? Sometimes, problem-ஐ விட அந்த
            thought-ஏ ஒரு pressure-ஆ மாறிடும்.
          </p>
        </Reveal>

        <Reveal delay={0.36}>
          <p
            className="mt-8 rounded-2xl bg-tint-100 px-6 py-5 text-center text-[0.9688rem]
                       font-medium leading-relaxed text-body"
          >
            Bedroom-க்கு போன உடனே brain meeting start ஆகிடும். 😂
          </p>
        </Reveal>

        <Reveal delay={0.42}>
          <ul className="mt-12 flex flex-wrap justify-center gap-2.5">
            {factors.map((factor) => (
              <li
                key={factor}
                className="rounded-full border border-hairline bg-white px-4 py-2
                           text-[0.8125rem] font-semibold text-body"
              >
                {factor}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-center text-[0.9375rem] leading-relaxed">
            இவையெல்லாம் overall wellness-ஐ affect பண்ணலாம்.
          </p>
          <p className="mt-3 text-center text-lg font-extrabold tracking-tight text-ink">
            Body + Mind + Lifestyle — மூன்றுமே important.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
