"use client";

import { siteConfig } from "@/config/site";
import { trackInitiateCheckout, trackLead } from "@/lib/tracking";
import { Icon } from "./Icon";

const base =
  "inline-flex items-center justify-center gap-2.5 min-h-[52px] px-7 rounded-full " +
  "font-bold text-[0.9375rem] tracking-tight transition-all duration-300 " +
  "[transition-timing-function:var(--ease-brand)] active:scale-[0.98] " +
  "focus-visible:outline-3 focus-visible:outline-offset-3";

type Props = {
  /** Where the click happened — sent to the pixel so campaigns can attribute. */
  source: string;
  className?: string;
  label?: string;
  full?: boolean;
};

/**
 * The authentic WhatsApp mark on a white disc, so it reads as the real logo
 * even sitting on the brand-red fill.
 */
export function WhatsAppMark({ compact = false }: { compact?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`grid shrink-0 place-items-center rounded-full bg-white text-whatsapp ${
        compact ? "size-5" : "size-6"
      }`}
    >
      <Icon name="whatsapp" className={compact ? "size-3" : "size-[15px]"} />
    </span>
  );
}

/**
 * Primary conversion action — opens WhatsApp to speak with a wellness expert.
 * Fires `Lead`.
 */
export function PrimaryCta({ source, className = "", label, full }: Props) {
  return (
    <a
      href={siteConfig.primaryCta.href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackLead(source)}
      className={`${base} cta-neon bg-brand-cta text-white hover:bg-brand-hover hover:-translate-y-0.5 ${
        full ? "w-full" : ""
      } ${className}`}
    >
      <WhatsAppMark />
      {label ?? siteConfig.primaryCta.label}
    </a>
  );
}

/**
 * Secondary action — straight to the product page on the store.
 * Fires `InitiateCheckout`.
 */
export function BuyCta({
  source,
  className = "",
  label,
  full,
  variant = "outline",
}: Props & { variant?: "outline" | "onDark" }) {
  const styles = {
    outline:
      "bg-white text-ink border border-hairline hover:border-brand hover:text-brand-text hover:-translate-y-0.5 shadow-sm",
    onDark:
      "bg-white/10 text-white border border-white/25 backdrop-blur hover:bg-white/20 hover:-translate-y-0.5",
  }[variant];

  return (
    <a
      href={siteConfig.secondaryCta.href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackInitiateCheckout(source)}
      className={`${base} ${styles} ${full ? "w-full" : ""} ${className}`}
    >
      {label ?? siteConfig.secondaryCta.label}
      <Icon name="arrow" className="size-[18px] shrink-0" />
    </a>
  );
}

/**
 * Plain WhatsApp button for the counselling section, where the copy is
 * section-specific. Fires `Lead`.
 */
export function WhatsAppCta({
  source,
  className = "",
  label,
  full,
  href,
  variant = "outline",
}: Props & {
  href?: string;
  variant?: "outline" | "solid" | "onDark";
}) {
  const styles = {
    outline:
      "bg-white text-ink border border-hairline hover:border-brand hover:text-brand-text hover:-translate-y-0.5 shadow-sm",
    // White on WhatsApp green is only 2.4:1, so the emphasised WhatsApp button
    // takes the brand fill instead and relies on the mark for recognition.
    solid:
      "bg-brand-cta text-white hover:bg-brand-hover hover:-translate-y-0.5 shadow-[0_10px_30px_-10px_rgba(255,22,22,0.6)]",
    onDark:
      "bg-white/10 text-white border border-white/25 backdrop-blur hover:bg-white/20 hover:-translate-y-0.5",
  }[variant];

  const mark =
    variant === "solid" ? (
      <WhatsAppMark />
    ) : (
      <Icon name="whatsapp" className="size-[19px] shrink-0 text-whatsapp-deep" />
    );

  return (
    <a
      href={href ?? siteConfig.whatsapp.enquiry}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackLead(source)}
      className={`${base} ${styles} ${full ? "w-full" : ""} ${className}`}
    >
      {mark}
      {label ?? "Chat on WhatsApp"}
    </a>
  );
}
