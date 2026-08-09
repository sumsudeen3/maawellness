import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppCta } from "@/components/ui/Cta";
import { siteConfig } from "@/config/site";

const steps = [
  { n: "01", title: "Talk To Us", body: "உங்களோட questions-ஐ share பண்ணுங்க." },
  {
    n: "02",
    title: "Understand",
    body: "Product & ingredients பற்றி clear-ஆ தெரிஞ்சிக்கோங்க.",
  },
  {
    n: "03",
    title: "Start",
    body: "உங்களோட wellness routine-ஐ start பண்ணுங்க.",
  },
  {
    n: "04",
    title: "Stay Consistent",
    body: "Healthy lifestyle-ஓட consistent-ஆ continue பண்ணுங்க.",
  },
];

export function Counselling() {
  return (
    <section id="counselling" className="section-y bg-cream">
      <div className="container-narrow">
        <Reveal>
          <p className="eyebrow">Still confused?</p>
          <h2 className="mt-4 h-section">பேசலாம். No Judgement.</h2>
        </Reveal>

        <Reveal delay={0.08}>
          <p className="mt-7 lede">
            Product வாங்குறதுக்கு முன்னாடி questions இருக்கலாம். Ingredients
            பற்றி... Usage பற்றி... உங்களோட wellness concern பற்றி... Ask us.
          </p>
          <p className="mt-5 lede">
            உங்க decision-ஐ நாங்க force பண்ண மாட்டோம். First understand
            பண்ணுங்க. Then decide பண்ணுங்க.
          </p>
        </Reveal>

        <Reveal delay={0.16}>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <WhatsAppCta
              source="counselling-call"
              href={siteConfig.whatsapp.counselling}
              label="Get 30 Mins Free Counselling Call"
              variant="solid"
              className="w-full sm:w-auto"
            />
            <WhatsAppCta source="counselling-chat" className="w-full sm:w-auto" />
          </div>
          <p className="mt-5 text-[0.8125rem] font-medium text-body">
            Private • Respectful • No Judgement
          </p>
        </Reveal>
      </div>

      <div className="container-page">
        <ol className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <Reveal as="li" key={step.n} delay={0.1 + i * 0.08}>
              <div className="h-full rounded-3xl border border-hairline bg-white p-7 shadow-[0_16px_44px_-36px_rgba(31,33,36,0.7)]">
                <span
                  className="grid size-11 place-items-center rounded-full bg-tint-200
                             text-[0.9375rem] font-extrabold tracking-tight text-brand-text"
                >
                  {step.n}
                </span>
                <h3 className="mt-4 h-card">{step.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed">
                  {step.body}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
