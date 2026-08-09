import { Reveal } from "@/components/ui/Reveal";
import { Accordion, type FaqItem } from "@/components/ui/Accordion";
import { Icon, type IconName } from "@/components/ui/Icon";

/**
 * Compliance note: answers 5–7 carry the required non-cure / consult-a-doctor
 * language. Do not shorten or soften them — they are what keeps this page
 * inside Meta's health & wellness ad policy.
 */
const faqs: FaqItem[] = [
  {
    q: "Mr. Perfect Men Wellness-ன்னா என்ன?",
    a: "Mr. Perfect Men Wellness என்பது 25+ herbal ingredients-ஓட உருவாக்கப்பட்ட Ayurvedic men's wellness formula. இது energy, vitality, stamina & intimate wellness-க்கு support கொடுக்க designed பண்ணப்பட்டது.",
  },
  {
    q: "இது Ayurvedic product-ஆ?",
    a: "Yes. Mr. Perfect traditional Ayurvedic herbal ingredients மற்றும் wellness principles-ஐ base பண்ணி formulate பண்ணப்பட்டது.",
  },
  {
    q: "என்ன ingredients இருக்கு?",
    a: "Mr. Perfect-ல 25+ herbal ingredients இருக்கு. Full ingredient details-ஐ product page-ல பார்க்கலாம்.",
  },
  {
    q: "எப்படி consume பண்ணணும்?",
    a: "Product packaging-ல கொடுக்கப்பட்ட recommended usage instructions-ஐ follow பண்ணுங்க.",
  },
  {
    q: "48 days-ல guaranteed result கிடைக்குமா?",
    a: "48 days என்பது ஒரு consistent wellness journey-ஆ position பண்ணப்பட்டுள்ளது; guaranteed result period கிடையாது. ஒவ்வொருத்தரோட body & lifestyle different.",
  },
  {
    q: "இது sexual problems-ஐ cure பண்ணுமா?",
    a: "Mr. Perfect ஒரு wellness product. இது medical condition-க்கு guaranteed cure-ஆ position பண்ணப்படவில்லை. Persistent health concerns இருந்தால் qualified healthcare professional-ஐ consult பண்ணுங்க.",
  },
  {
    q: "Medication use பண்ணிட்டு இருந்தா?",
    a: "Existing medical condition அல்லது regular medication இருந்தால், புதிய wellness product use பண்ணுவதற்கு முன்னாடி qualified healthcare professional-ஐ consult பண்ணுங்க.",
  },
];

const privacyPoints: { icon: IconName; label: string }[] = [
  { icon: "lock", label: "Private Support" },
  { icon: "package", label: "Discreet Packaging*" },
  { icon: "card", label: "Secure Payment" },
  { icon: "chat", label: "Personal Assistance" },
];

export function Faq() {
  return (
    <section id="faq" className="section-y bg-surface">
      <div className="container-narrow">
        <Reveal>
          <p className="eyebrow">Got questions?</p>
          <h2 className="mt-4 h-section">Let&apos;s Clear Them.</h2>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-10">
            <Accordion items={faqs} />
          </div>
        </Reveal>

        {/* ── Privacy ─────────────────────────────────────────────────────── */}
        <Reveal delay={0.14}>
          <h2 className="mt-20 h-section">
            உங்க Wellness Personal. அதை நாங்க Respect பண்றோம்.
          </h2>
          <p className="mt-7 lede">
            Some wellness decisions are personal. அதனால உங்க privacy-க்கு
            importance கொடுக்கிறோம்.
          </p>
        </Reveal>

        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {privacyPoints.map((point, i) => (
            <Reveal as="li" key={point.label} delay={0.16 + i * 0.06}>
              <div className="flex items-center gap-3.5 rounded-2xl border border-hairline bg-white px-5 py-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-tint-200 text-brand">
                  <Icon name={point.icon} className="size-5" />
                </span>
                <span className="text-[0.9375rem] font-bold text-ink">
                  {point.label}
                </span>
              </div>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={0.4}>
          <p className="mt-8 text-[1.0625rem] font-semibold leading-relaxed text-ink">
            Comfortable-ஆ கேளுங்க. Confident-ஆ decide பண்ணுங்க.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
