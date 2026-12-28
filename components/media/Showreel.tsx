"use client";

import Image from "next/image";
import { useState, type SyntheticEvent } from "react";
import type { Reel, ReelCategory } from "@/data/content";
import { Play } from "@/components/ui/Icons";
import { openVideo } from "./Lightbox";
import { useReducedMotion } from "./PreviewVideo";

/** A reel served from this site, or one streamed from Vimeo. */
export type ShowreelItem =
  | Reel
  | {
      slug: string;
      title: string;
      category: ReelCategory;
      vimeo: string;
      aspect: number;
      poster?: string;
    };

const FILTERS: ("All" | ReelCategory)[] = ["All", "Brand film", "Ad creative", "Social", "Content"];

/** Filterable grid of reels: previews on hover, full video with sound on click. */
export function Showreel({ items }: { items: ShowreelItem[] }) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const reduced = useReducedMotion();
  const shown = filter === "All" ? items : items.filter((reel) => reel.category === filter);

  const preview = (event: SyntheticEvent<HTMLButtonElement>, play: boolean) => {
    const video = event.currentTarget.querySelector("video");
    if (!video) return;
    if (play && !reduced) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <>
      <div role="group" aria-label="Filter videos" className="flex flex-wrap gap-2">
        {FILTERS.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={filter === name}
            onClick={() => setFilter(name)}
            className="min-h-11 rounded-full border-2 border-night-line px-4 font-semibold text-mist transition-colors hover:border-mist aria-pressed:border-flame aria-pressed:bg-flame aria-pressed:text-ink"
          >
            {name}
          </button>
        ))}
      </div>

      <p className="sr-only" role="status">
        Showing {shown.length} videos
      </p>

      <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {shown.map((reel) => (
          <li key={reel.slug}>
            <button
              type="button"
              onClick={() => openVideo(reel)}
              onPointerEnter={(event) => event.pointerType === "mouse" && preview(event, true)}
              onPointerLeave={(event) => preview(event, false)}
              onFocus={(event) => preview(event, true)}
              onBlur={(event) => preview(event, false)}
              className="group block w-full text-left"
            >
              <span className="relative block aspect-[9/16] overflow-hidden rounded-2xl bg-night-2">
                {"preview" in reel ? (
                  <video
                    src={reel.preview}
                    poster={reel.poster}
                    muted
                    loop
                    playsInline
                    preload="none"
                    aria-hidden="true"
                    tabIndex={-1}
                    className="h-full w-full object-cover"
                  />
                ) : reel.poster ? (
                  <Image src={reel.poster} alt="" fill unoptimized className="object-cover" />
                ) : null}
                <span className="absolute inset-0 grid place-items-center">
                  <span className="play-badge">
                    <Play size={20} />
                  </span>
                </span>
              </span>
              <span className="mt-3 block font-semibold text-white">{reel.title}</span>
              <span className="block text-[0.9375rem] text-mist">{reel.category}</span>
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
