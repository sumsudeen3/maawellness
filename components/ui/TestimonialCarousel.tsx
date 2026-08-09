"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

export type Testimonial = { src: string; alt: string };

export function TestimonialCarousel({ items }: { items: Testimonial[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduced = useReducedMotion();

  const close = useCallback(() => {
    setOpenIndex((current) => {
      if (current !== null) triggerRefs.current[current]?.focus();
      return null;
    });
  }, []);

  const step = useCallback(
    (delta: number) =>
      setOpenIndex((current) =>
        current === null
          ? current
          : (current + delta + items.length) % items.length
      ),
    [items.length]
  );

  useEffect(() => {
    if (openIndex === null) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);

    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [openIndex, close, step]);

  const scrollBy = (dir: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: dir * track.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <>
      <div className="relative">
        <ul
          ref={trackRef}
          className="hide-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto
                     scroll-px-5 px-5 pb-2 md:px-0"
        >
          {items.map((item, i) => (
            <li
              key={item.src}
              className="w-[62vw] max-w-[260px] shrink-0 snap-start sm:w-[240px]"
            >
              <button
                ref={(el) => {
                  triggerRefs.current[i] = el;
                }}
                type="button"
                onClick={() => setOpenIndex(i)}
                aria-label={`${item.alt} — tap to enlarge`}
                className="group relative block h-[320px] w-full overflow-hidden rounded-2xl
                           border border-hairline bg-white shadow-[0_12px_34px_-22px_rgba(31,33,36,0.5)]
                           transition-transform duration-500
                           [transition-timing-function:var(--ease-brand)]
                           hover:-translate-y-1 hover:shadow-[0_20px_44px_-22px_rgba(31,33,36,0.45)]"
              >
                {/* Real screenshots vary wildly in aspect ratio — contain
                    rather than crop so no message text ever gets cut off. */}
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 62vw, 240px"
                  className="object-contain object-top p-2"
                  loading="lazy"
                />
              </button>
            </li>
          ))}
        </ul>

        {/* Desktop arrows — mobile uses native swipe */}
        <div className="mt-6 hidden justify-center gap-3 md:flex">
          <button
            type="button"
            onClick={() => scrollBy(-1)}
            aria-label="Previous testimonials"
            className="grid size-12 place-items-center rounded-full border border-hairline
                       bg-white text-ink transition-colors hover:border-brand hover:text-brand-text"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => scrollBy(1)}
            aria-label="Next testimonials"
            className="grid size-12 place-items-center rounded-full border border-hairline
                       bg-white text-ink transition-colors hover:border-brand hover:text-brand-text"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {openIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Customer testimonial"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={close}
            className="fixed inset-0 z-[60] grid place-items-center bg-ink/90 p-4 backdrop-blur-sm"
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute right-4 top-4 grid size-12 place-items-center rounded-full
                         bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>

            <motion.div
              initial={reduced ? false : { scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={reduced ? undefined : { scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative h-[85vh] w-[92vw] max-w-lg"
            >
              <Image
                src={items[openIndex].src}
                alt={items[openIndex].alt}
                fill
                sizes="92vw"
                className="rounded-2xl object-contain"
                priority
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
