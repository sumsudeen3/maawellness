"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";

export type LightboxItem = { src: string; alt: string };

const MAX_SCALE = 3;
const DOUBLE_TAP_SCALE = 2.4;
const DOUBLE_TAP_MS = 300;

/**
 * Pinch-to-zoom (two-finger) + double-tap/double-click zoom + drag-to-pan
 * once zoomed. Reports its zoom state up so the parent slide track can stop
 * swiping while the visitor is panning a zoomed-in image.
 */
function ZoomableImage({
  src,
  alt,
  priority,
  onZoomChange,
}: {
  src: string;
  alt: string;
  priority: boolean;
  onZoomChange: (zoomed: boolean) => void;
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  // Natural size, once known, lets the container shrink-wrap the actual
  // rendered photo (computed in px below) instead of the full letterboxed
  // box — that's what makes "tap outside the image" a real, reachable zone.
  const [natural, setNatural] = useState<{ w: number; h: number } | null>(null);
  const [box, setBox] = useState<{ w: number; h: number } | null>(null);
  const pinch = useRef<{ startDist: number; startScale: number } | null>(null);
  const lastTap = useRef(0);

  // CSS aspect-ratio alone won't shrink-fit a plain div against both
  // max-width and max-height (that's an object-fit trick, only for replaced
  // elements) — so compute the contain-fit box size directly.
  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!natural || !wrapper) return;

    const compute = () => {
      const { clientWidth: maxW, clientHeight: maxH } = wrapper;
      if (!maxW || !maxH) return;
      const fit = Math.min(maxW / natural.w, maxH / natural.h);
      setBox({ w: natural.w * fit, h: natural.h * fit });
    };

    compute();
    const observer = new ResizeObserver(compute);
    observer.observe(wrapper);
    return () => observer.disconnect();
  }, [natural]);

  const applyScale = (next: number) => {
    const clamped = Math.min(MAX_SCALE, Math.max(1, next));
    setScale(clamped);
    onZoomChange(clamped > 1.02);
  };

  const toggleZoom = () => applyScale(scale > 1.02 ? 1 : DOUBLE_TAP_SCALE);

  const onTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      const [a, b] = [e.touches[0], e.touches[1]];
      pinch.current = {
        startDist: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY),
        startScale: scale,
      };
    }
  };

  const onTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 2 && pinch.current) {
      const [a, b] = [e.touches[0], e.touches[1]];
      const dist = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
      applyScale(pinch.current.startScale * (dist / pinch.current.startDist));
    }
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (e.touches.length < 2) pinch.current = null;
    if (e.touches.length === 0) {
      const now = Date.now();
      if (now - lastTap.current < DOUBLE_TAP_MS) toggleZoom();
      lastTap.current = now;
    }
  };

  return (
    // Fills the slide; a tap anywhere in here that isn't on the sized photo
    // box below falls through to the slide's own onClick (closes).
    <div ref={wrapperRef} className="flex h-full w-full items-center justify-center">
      <div
        ref={containerRef}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        onDoubleClick={toggleZoom}
        onClick={(e) => e.stopPropagation()}
        style={box ? { width: box.w, height: box.h } : { width: 0, height: 0 }}
        className={`relative overflow-hidden ${
          scale > 1.02 ? "touch-none" : "touch-pan-x"
        }`}
      >
        <motion.div
          drag={scale > 1.02}
          dragConstraints={containerRef}
          dragElastic={0.1}
          dragMomentum={false}
          animate={{ scale }}
          transition={{ duration: 0.15 }}
          className="relative h-full w-full"
          style={{ cursor: scale > 1.02 ? "grab" : "zoom-in" }}
        >
          <Image
            src={src}
            alt={alt}
            fill
            sizes="92vw"
            className="pointer-events-none rounded-2xl object-contain"
            draggable={false}
            priority={priority}
            onLoad={(e) => {
              const img = e.currentTarget;
              setNatural({ w: img.naturalWidth, h: img.naturalHeight });
            }}
          />
        </motion.div>
      </div>
    </div>
  );
}

export function Lightbox({
  items,
  initialIndex,
  onClose,
  onIndexChange,
}: {
  items: LightboxItem[];
  initialIndex: number;
  onClose: () => void;
  onIndexChange?: (index: number) => void;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [index, setIndex] = useState(initialIndex);
  const [zoomed, setZoomed] = useState(false);

  // Jump to the tapped image immediately — no scroll animation on open.
  useEffect(() => {
    slideRefs.current[initialIndex]?.scrollIntoView({
      behavior: "instant",
      inline: "center",
      block: "nearest",
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const i = slideRefs.current.findIndex((el) => el === visible.target);
        if (i !== -1) {
          setIndex(i);
          onIndexChange?.(i);
        }
      },
      { root: track, threshold: [0.6] }
    );
    slideRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [items.length, onIndexChange]);

  const goTo = (i: number) => {
    const next = (i + items.length) % items.length;
    slideRefs.current[next]?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") goTo(index + 1);
      if (e.key === "ArrowLeft") goTo(index - 1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Customer testimonial"
      className="fixed inset-0 z-[60] bg-ink/95 backdrop-blur-sm"
    >
      {/* Top bar — always above the slide track, never affected by zoom/pan. */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between p-4">
        <p className="pointer-events-none rounded-full bg-white/10 px-3 py-1.5 text-[0.8125rem] font-bold text-white">
          {index + 1} / {items.length}
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="pointer-events-auto grid size-12 place-items-center rounded-full
                     bg-white/10 text-white transition-colors hover:bg-white/20 active:scale-95"
        >
          <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>

      <div
        ref={trackRef}
        className={`hide-scrollbar flex h-full snap-x snap-mandatory ${
          zoomed ? "overflow-hidden" : "overflow-x-auto"
        }`}
      >
        {items.map((item, i) => (
          <div
            key={item.src}
            ref={(el) => {
              slideRefs.current[i] = el;
            }}
            onClick={onClose}
            className="h-full w-full shrink-0 snap-center p-4 pt-20 pb-24"
          >
            <ZoomableImage
              src={item.src}
              alt={item.alt}
              priority={Math.abs(i - initialIndex) <= 1}
              onZoomChange={i === index ? setZoomed : () => {}}
            />
          </div>
        ))}
      </div>

      {/* Desktop arrows — mobile relies on swipe/pinch */}
      <button
        type="button"
        onClick={() => goTo(index - 1)}
        aria-label="Previous testimonial"
        className="absolute left-3 top-1/2 hidden -translate-y-1/2 rounded-full bg-white/10 p-3
                   text-white transition-colors hover:bg-white/20 md:grid md:place-items-center"
      >
        <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 5l-7 7 7 7" />
        </svg>
      </button>
      <button
        type="button"
        onClick={() => goTo(index + 1)}
        aria-label="Next testimonial"
        className="absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-full bg-white/10 p-3
                   text-white transition-colors hover:bg-white/20 md:grid md:place-items-center"
      >
        <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 5l7 7-7 7" />
        </svg>
      </button>

      <p className="pointer-events-none absolute inset-x-0 bottom-5 text-center text-[0.75rem] text-white/50">
        Swipe to browse • Pinch or double-tap to zoom
      </p>
    </div>
  );
}
