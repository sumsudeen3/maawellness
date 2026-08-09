"use client";

import { useState } from "react";
import Image from "next/image";
import { Icon } from "./Icon";

/**
 * Click-to-play facade. No YouTube JS, cookies, or network requests until the
 * visitor actually asks for the video — this keeps mobile LCP/TBT clean.
 */
export function VideoEmbed({
  videoId,
  poster,
  label,
}: {
  videoId: string;
  poster: string;
  label: string;
}) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-3xl bg-brand-ink shadow-[0_30px_70px_-40px_rgba(31,33,36,0.8)]">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
          title={label}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 size-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={label}
          className="group absolute inset-0 size-full"
        >
          <Image
            src={poster}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 900px"
            className="object-cover opacity-80 transition-transform duration-700
                       [transition-timing-function:var(--ease-brand)] group-hover:scale-[1.03]"
          />
          <span className="absolute inset-0 grid place-items-center">
            <span
              className="grid size-[76px] place-items-center rounded-full bg-brand text-white
                         shadow-[0_16px_40px_-12px_rgba(255,22,22,0.8)]
                         transition-transform duration-500
                         [transition-timing-function:var(--ease-brand)]
                         group-hover:scale-110"
            >
              <Icon name="play" className="ml-1 size-8" strokeWidth={0} fill="currentColor" />
            </span>
          </span>
          <span className="absolute inset-x-0 bottom-0 p-5 text-center text-sm font-semibold text-white/90 sm:p-6">
            {label}
          </span>
        </button>
      )}
    </div>
  );
}
