"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "@/components/ui/Icons";

type Props = {
  id: string;
  title: string;
  /** Cover image hosted by Vimeo. Without one the player itself is shown. */
  thumbnail?: string;
  /** CSS aspect-ratio of the video, e.g. "16 / 9". */
  aspect: string;
};

/**
 * A video streamed from Vimeo. Showing the cover first means Vimeo's player
 * only loads once someone presses play.
 */
export function VimeoPlayer({ id, title, thumbnail, aspect }: Props) {
  const [playing, setPlaying] = useState(false);
  const showCover = thumbnail && !playing;

  return (
    <div className="media bg-night" style={{ aspectRatio: aspect }}>
      {showCover ? (
        <>
          <Image src={thumbnail} alt="" fill unoptimized className="object-cover" />
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play video: ${title}`}
            className="absolute inset-0 grid place-items-center"
          >
            <span className="play-badge">
              <Play size={20} />
            </span>
          </button>
        </>
      ) : (
        <iframe
          src={`https://player.vimeo.com/video/${id}?dnt=1&title=0&byline=0&portrait=0${
            playing ? "&autoplay=1" : ""
          }`}
          title={title}
          loading={playing ? "eager" : "lazy"}
          allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      )}
    </div>
  );
}
