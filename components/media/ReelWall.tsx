"use client";

import { useState, type CSSProperties } from "react";
import { reels, type Reel } from "@/data/content";
import { Pause, Play } from "@/components/ui/Icons";
import { openVideo } from "./Lightbox";
import { PreviewVideo } from "./PreviewVideo";

/**
 * The hero's reel wall: three columns of real client video drifting past each
 * other. Each column lists its reels twice so the loop has no seam; the second
 * copy is hidden from keyboard and screen readers.
 */

const COLUMNS = [
  { items: [reels[0], reels[3], reels[6]], duration: "46s", reverse: false },
  { items: [reels[1], reels[4], reels[7]], duration: "54s", reverse: true },
  { items: [reels[2], reels[5], reels[0]], duration: "50s", reverse: false },
];

function Tile({ reel, paused, clone }: { reel: Reel; paused: boolean; clone: boolean }) {
  return (
    <li aria-hidden={clone || undefined} className={`pb-3 sm:pb-4 ${clone ? "motion-only" : ""}`}>
      <button
        type="button"
        tabIndex={clone ? -1 : undefined}
        onClick={() => openVideo(reel)}
        aria-label={`Play video: ${reel.title}`}
        className="relative block aspect-[9/16] w-full overflow-hidden rounded-xl bg-night-2 sm:rounded-2xl"
      >
        <PreviewVideo src={reel.preview} poster={reel.poster} paused={paused} />
        <span className="absolute inset-x-0 bottom-0 hidden bg-gradient-to-t from-black/80 to-transparent px-3 pt-10 pb-3 text-left text-sm font-semibold leading-tight text-white sm:block">
          {reel.title}
        </span>
      </button>
    </li>
  );
}

export function ReelWall() {
  const [paused, setPaused] = useState(false);

  return (
    <div className="relative">
      <div
        className={`grid h-[26rem] grid-cols-3 gap-3 overflow-hidden sm:h-[34rem] sm:gap-4 lg:h-[37rem] ${
          paused ? "is-paused" : ""
        }`}
      >
        {COLUMNS.map((column, c) => (
          <div key={c} className="drift-column min-w-0">
            <ul
              className={`drift ${column.reverse ? "drift-reverse" : ""}`}
              style={{ "--drift-duration": column.duration } as CSSProperties}
            >
              {[false, true].map((clone) =>
                column.items.map((reel) => (
                  <Tile
                    key={`${reel.slug}-${clone}`}
                    reel={reel}
                    paused={paused}
                    clone={clone}
                  />
                )),
              )}
            </ul>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => setPaused((value) => !value)}
        aria-pressed={paused}
        className="motion-only btn btn-white btn-sm absolute right-3 bottom-3 shadow-lg"
      >
        {paused ? <Play size={14} /> : <Pause size={14} />}
        {paused ? "Play reels" : "Pause reels"}
      </button>
    </div>
  );
}
