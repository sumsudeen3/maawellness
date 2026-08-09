import { Reveal } from "@/components/ui/Reveal";
import { VideoEmbed } from "@/components/ui/VideoEmbed";
import {
  TestimonialCarousel,
  type Testimonial,
} from "@/components/ui/TestimonialCarousel";

/**
 * Real customer WhatsApp screenshots.
 * TODO: verify against business records before publishing — confirm written
 * customer consent is on file for each of these before the page goes live.
 */
const testimonials: Testimonial[] = Array.from({ length: 10 }, (_, i) => ({
  src: `/testimonials/testimonial-${String(i + 1).padStart(2, "0")}.png`,
  alt: `Customer WhatsApp conversation screenshot ${i + 1}`,
}));

const VIDEO_ID = "X3pk-uvX2bc";

export function VideoTestimonials() {
  return (
    <section id="video" className="section-y bg-surface">
      <div className="container-page">
        <div className="mx-auto max-w-2xl">
          <Reveal>
            <p className="eyebrow">Watch &amp; understand</p>
            <h2 className="mt-4 h-section">
              Mr. Perfect பற்றி கொஞ்சம் Open-ஆ பேசலாம்.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-7 lede">
              Product-ஐ மட்டும் பார்த்துட்டு decide பண்ண வேண்டாம். எங்களோட
              approach என்ன? என்ன ingredients? ஏன் natural wellness? கொஞ்சம்
              time எடுத்துப் புரிஞ்சிக்கோங்க.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.14}>
          <div className="mx-auto mt-10 max-w-3xl">
            <VideoEmbed
              videoId={VIDEO_ID}
              poster="/video-poster.png"
              label="Watch The Video"
            />
          </div>
        </Reveal>

        {/* ── Testimonials ───────────────────────────────────────────────── */}
        <div className="mx-auto mt-24 max-w-2xl">
          <Reveal>
            <p className="eyebrow">Real people. Real experiences.</p>
            <h2 className="mt-4 h-section">
              &ldquo;நான் மட்டும் தான் இப்படி இருக்கேன்னு நினைச்சேன்...&rdquo;
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-7 lede">
              ஒவ்வொருத்தரோட wellness journey-ம் different. ஆனா எங்களை contact
              பண்ணின customers, அவங்களோட experience-ஐ share பண்ணியிருக்காங்க.
            </p>
          </Reveal>
        </div>
      </div>

      {/* Full-bleed track so cards can run to the screen edge on mobile */}
      <Reveal delay={0.14}>
        <div className="mt-10 md:container-page">
          <TestimonialCarousel items={testimonials} />
        </div>
      </Reveal>

      <div className="container-page">
        <Reveal delay={0.2}>
          <p className="mt-8 text-center text-[0.8125rem] text-body">
            Customer experiences are individual and may vary.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
