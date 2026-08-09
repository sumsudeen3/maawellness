"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { siteConfig } from "@/config/site";
import { trackInitiateCheckout, trackLead } from "@/lib/tracking";
import { WhatsAppMark } from "./ui/Cta";

/**
 * The single most important conversion element: appears once the hero has
 * scrolled away and stays reachable for the rest of the page.
 */
export function StickyCta() {
  const [visible, setVisible] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      { rootMargin: "-40% 0px 0px 0px" }
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={reduced ? false : { y: "120%" }}
          animate={{ y: 0 }}
          exit={reduced ? undefined : { y: "120%" }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-x-0 bottom-0 z-50 lg:hidden
                     border-t border-hairline bg-white/95 backdrop-blur-md
                     pb-[env(safe-area-inset-bottom)]
                     shadow-[0_-8px_30px_-12px_rgba(31,33,36,0.25)]"
        >
          <div className="px-3 py-2.5">
            <div className="flex items-center gap-2">
              <a
                href={siteConfig.primaryCta.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackLead("sticky-bar")}
                className="cta-neon flex min-h-[52px] flex-[1.7] items-center justify-center gap-1.5
                           rounded-full bg-brand-cta px-2.5 text-[0.78rem] font-bold leading-tight
                           text-white transition-colors hover:bg-brand-hover active:scale-[0.99]"
              >
                <WhatsAppMark compact />
                {siteConfig.primaryCta.label}
              </a>
              <a
                href={siteConfig.secondaryCta.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackInitiateCheckout("sticky-bar")}
                className="flex min-h-[52px] flex-1 items-center justify-center
                           rounded-full border border-hairline bg-white px-2.5 text-[0.78rem]
                           font-bold leading-tight text-ink transition-colors
                           hover:border-brand hover:text-brand-text active:scale-[0.99]"
              >
                {siteConfig.secondaryCta.label}
              </a>
            </div>
            <p className="mt-1.5 text-center text-[0.6875rem] text-body">
              {siteConfig.primaryCta.microcopy}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
