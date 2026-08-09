"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";

export type ProductImage = { src: string; alt: string };

/**
 * Snap-scroll product gallery. Native horizontal scroll drives it — no
 * animation library — with dot indicators kept in sync via IntersectionObserver
 * so they're correct however the visitor gets there (swipe, arrow, or drag).
 */
export function ProductSlider({ images }: { images: ProductImage[] }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const slideRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) {
          const idx = slideRefs.current.findIndex((el) => el === visible.target);
          if (idx !== -1) setActive(idx);
        }
      },
      { root: track, threshold: [0.6] }
    );

    slideRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [images.length]);

  const goTo = useCallback((i: number) => {
    slideRefs.current[i]?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  }, []);

  return (
    <div className="relative">
      <ul
        ref={trackRef}
        className="hide-scrollbar flex snap-x snap-mandatory overflow-x-auto scroll-smooth"
        role="listbox"
        aria-label="Product photos"
      >
        {images.map((img, i) => (
          <li
            key={img.src}
            ref={(el) => {
              slideRefs.current[i] = el;
            }}
            role="option"
            aria-selected={active === i}
            className="w-full shrink-0 snap-center snap-always"
          >
            <div className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-3xl border border-hairline bg-white">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 640px) 90vw, 420px"
                className="object-cover"
                priority={i === 0}
              />
            </div>
          </li>
        ))}
      </ul>

      {images.length > 1 && (
        <div className="mt-5 flex justify-center gap-2">
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show photo ${i + 1} of ${images.length}`}
              aria-current={active === i}
              className={`h-2 rounded-full transition-all duration-300 ${
                active === i ? "w-6 bg-brand-cta" : "w-2 bg-hairline hover:bg-brand/40"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
