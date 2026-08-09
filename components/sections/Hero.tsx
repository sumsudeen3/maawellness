"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { BuyCta, PrimaryCta } from "@/components/ui/Cta";
import { Icon, type IconName } from "@/components/ui/Icon";
import { siteConfig } from "@/config/site";

/**
 * Trust strip. Split into a bold value + supporting label so the row is
 * scannable in the second or two a Meta visitor gives the hero.
 * TODO: verify against business records before publishing —
 * award name/year, country count and certification count must be substantiated.
 */
const badges: { icon: IconName; value: string; label: string; gold?: boolean }[] =
  [
    { icon: "leaf", value: "25+", label: "Ayurvedic Herbs" },
    {
      icon: "trophy",
      value: "News7",
      label: "Best Food Supplement Award 2025",
      gold: true,
    },
    { icon: "globe", value: "55+", label: "Countries" },
    { icon: "certified", value: "15+", label: "Certifications" },
  ];

export function Hero() {
  const reduced = useReducedMotion();

  const rise = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 26 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <section
      id="hero"
      className="grain relative overflow-hidden bg-brand-ink pt-10 pb-16 sm:pt-20 sm:pb-20"
    >
      {/* Ambient brand glow — pure CSS, no image cost */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 80% at 50% -10%, rgba(255,22,22,0.55) 0%, rgba(255,22,22,0.14) 38%, transparent 68%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/2 size-[520px] -translate-x-1/2 rounded-full opacity-40 blur-[110px]"
        style={{ background: "rgba(255,22,22,0.5)" }}
      />

      <div className="container-page relative">
        <motion.div {...rise(0)} className="flex justify-center">
          <Image
            src="/brand/logo-white.png"
            alt="Maa Wellness"
            width={1300}
            height={275}
            priority
            sizes="(max-width: 640px) 140px, 200px"
            className="h-auto w-[140px] sm:w-[200px]"
          />
        </motion.div>

        <motion.p
          {...rise(0.08)}
          className="mt-6 text-center text-[0.6875rem] font-extrabold uppercase tracking-[0.18em] text-brand sm:mt-10 sm:text-xs"
        >
          For men who want more from their married life
        </motion.p>

        <motion.h1
          {...rise(0.16)}
          className="mx-auto mt-4 max-w-3xl text-center text-white h-hero"
        >
          என்னோட Wife-ஐ Happy-ஆ வச்சிருக்கேன்... ஆனா Intimacy-ல மட்டும் அவங்களை
          Fully Satisfy பண்ண முடியல... இதுதான் உங்க Problem-ஆ?
        </motion.h1>

        <motion.p
          {...rise(0.24)}
          className="mx-auto mt-5 max-w-2xl text-center lede text-white/70"
        >
          Love இருக்கு. Care இருக்கு. Relationship நல்லாதான் இருக்கு. ஆனா
          intimate moments-ல மட்டும் confidence, control &amp; stamina குறைஞ்ச
          மாதிரி feel ஆகுதா?
        </motion.p>

        <motion.p
          {...rise(0.3)}
          className="mx-auto mt-6 max-w-2xl rounded-2xl border border-white/12 bg-white/[0.06] p-5
                     text-center text-[0.9375rem] leading-[1.8] text-white/80 backdrop-blur-sm sm:p-6 sm:text-base"
        >
          <strong className="font-extrabold text-white">
            Mr. Perfect Men Wellness
          </strong>{" "}
          — 25+ Ayurvedic herbs-ஓட உருவாக்கப்பட்ட natural men&apos;s wellness
          formula. உங்களோட energy, vitality, stamina &amp; intimate wellness-க்கு
          natural support கொடுக்க, no shortcuts approach-ல formulate
          பண்ணப்பட்டது.
        </motion.p>

        {/* Grid so the reassurance line sits directly under the primary on
            mobile, and spans beneath both buttons once they go side by side. */}
        <motion.div
          {...rise(0.38)}
          className="mt-6 grid justify-items-center gap-3 sm:mt-9 sm:grid-cols-[auto_auto]
                     sm:justify-center sm:gap-x-3"
        >
          <PrimaryCta
            source="hero"
            className="w-full sm:col-start-1 sm:row-start-1 sm:w-auto"
          />
          <p
            className="text-[0.8125rem] text-white/60 sm:col-span-2 sm:row-start-2
                       sm:mt-1 sm:text-center"
          >
            {siteConfig.primaryCta.microcopy}
          </p>
          <BuyCta
            source="hero"
            variant="onDark"
            className="w-full sm:col-start-2 sm:row-start-1 sm:w-auto"
          />
        </motion.div>

        <motion.p
          {...rise(0.44)}
          className="mt-5 text-center text-[0.8125rem] text-white/55"
        >
          Discreet Support • Secure Payment • Personal Assistance
        </motion.p>

        <motion.div {...rise(0.52)} className="relative mx-auto mt-12 max-w-3xl">
          {/* Hairline of brand light across the top edge of the strip */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 -top-px h-px
                       bg-gradient-to-r from-transparent via-brand/60 to-transparent"
          />

          <ul
            className="grid grid-cols-2 overflow-hidden rounded-3xl border border-white/12
                       bg-white/[0.05] backdrop-blur-sm sm:grid-cols-4"
          >
            {badges.map((badge, i) => (
              <li
                key={badge.label}
                className={`flex flex-col items-center gap-3 border-white/10 px-4 py-6 text-center
                            ${i < 2 ? "border-b sm:border-b-0" : ""}
                            ${i % 2 === 0 ? "border-r sm:border-r-0" : ""}
                            ${i > 0 ? "sm:border-l" : ""}`}
              >
                <Icon
                  name={badge.icon}
                  className={`size-7 ${badge.gold ? "text-gold" : "text-brand"}`}
                />
                <span className="flex flex-col gap-1">
                  <span className="text-[1.0625rem] font-extrabold leading-none tracking-tight text-white">
                    {badge.value}
                  </span>
                  <span className="text-[0.75rem] font-medium leading-snug text-white/60">
                    {badge.label}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
