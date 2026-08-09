import Image from "next/image";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-brand-ink pb-[calc(2.5rem+var(--sticky-bar-h))] pt-14 lg:pb-14">
      <div className="container-page">
        <div className="flex flex-col items-start gap-8 sm:flex-row sm:items-center sm:justify-between">
          <Image
            src="/brand/logo-white.png"
            alt="Maa Wellness"
            width={1300}
            height={275}
            sizes="150px"
            className="h-auto w-[150px]"
            loading="lazy"
          />
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-7 gap-y-3 text-[0.875rem] font-semibold text-white/70">
              <li>
                <a
                  href={siteConfig.legal.privacy}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center transition-colors hover:text-white"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.legal.terms}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center transition-colors hover:text-white"
                >
                  Terms
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.legal.contact}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center transition-colors hover:text-white"
                >
                  Contact
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-10 space-y-4 border-t border-white/10 pt-8 text-[0.75rem] leading-relaxed text-white/60">
          <p>
            These statements have not been evaluated by the Food Safety and
            Standards Authority of India or any other regulatory authority. This
            product is a wellness supplement and is not intended to diagnose,
            treat, cure or prevent any disease. Individual experience may vary.
            If you have an existing medical condition, are on regular
            medication, or your concern persists, please consult a qualified
            healthcare professional before use.
          </p>
          <p>
            *Discreet packaging and delivery are provided where the delivery
            partner supports it.
          </p>
          <p>
            © {new Date().getFullYear()} {siteConfig.brand}. All rights
            reserved. WhatsApp: {siteConfig.whatsapp.display}
          </p>
        </div>
      </div>
    </footer>
  );
}
