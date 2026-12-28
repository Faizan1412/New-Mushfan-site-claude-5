"use client";

import { Play } from "@/components/ui/Icons";
import { openVideo, type VideoItem } from "./Lightbox";

/** A play badge that covers its (positioned) parent and opens the player. */
export function VideoPlayButton(item: VideoItem) {
  return (
    <button
      type="button"
      onClick={() => openVideo(item)}
      aria-label={`Play video: ${item.title}`}
      className="absolute inset-0 grid place-items-center"
    >
      <span className="play-badge">
        <Play size={20} />
      </span>
    </button>
  );
}
