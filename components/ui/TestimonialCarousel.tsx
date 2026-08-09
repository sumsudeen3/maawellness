"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Lightbox } from "./Lightbox";

export type Testimonial = { src: string; alt: string };

export function TestimonialCarousel({ items }: { items: Testimonial[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const closeIndexRef = useRef(0);
  const trackRef = useRef<HTMLUListElement>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduced = useReducedMotion();

  const close = () => {
    triggerRefs.current[closeIndexRef.current]?.focus();
    setOpenIndex(null);
  };

  useEffect(() => {
    if (openIndex === null) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
    };
  }, [openIndex]);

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
                onClick={() => {
                  closeIndexRef.current = i;
                  setOpenIndex(i);
                }}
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
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <Lightbox
              items={items}
              initialIndex={openIndex}
              onClose={close}
              onIndexChange={(i) => {
                closeIndexRef.current = i;
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
