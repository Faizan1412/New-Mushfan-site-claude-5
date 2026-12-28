"use client";

import { useEffect, useRef, useState } from "react";
import { Close } from "@/components/ui/Icons";

/**
 * One video player for the whole site. Any component can call `openVideo`;
 * the full file is only requested at that point.
 */

export type VideoItem = { title: string; poster?: string } & (
  | { video: string }
  | { vimeo: string; aspect: number }
);

const OPEN_VIDEO = "mushfan:open-video";

export function openVideo(item: VideoItem) {
  window.dispatchEvent(new CustomEvent<VideoItem>(OPEN_VIDEO, { detail: item }));
}

export function Lightbox() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [item, setItem] = useState<VideoItem | null>(null);

  useEffect(() => {
    const onOpen = (event: Event) => setItem((event as CustomEvent<VideoItem>).detail);
    window.addEventListener(OPEN_VIDEO, onOpen);
    return () => window.removeEventListener(OPEN_VIDEO, onOpen);
  }, []);

  useEffect(() => {
    if (item && !dialog.current?.open) dialog.current?.showModal();
  }, [item]);

  return (
    <dialog
      ref={dialog}
      className="lightbox on-night"
      aria-label={item?.title ?? "Video player"}
      onClose={() => setItem(null)}
      onClick={(event) => {
        if (event.target === dialog.current) dialog.current?.close();
      }}
      data-lenis-prevent
    >
      {item ? (
        <>
          <div className="flex w-full max-w-4xl items-center justify-between gap-4">
            <p className="font-display text-lg font-bold">{item.title}</p>
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              aria-label="Close video"
              className="grid h-11 w-11 flex-none place-items-center rounded-full bg-white text-ink"
            >
              <Close size={18} />
            </button>
          </div>
          {"vimeo" in item ? (
            <iframe
              key={item.vimeo}
              src={`https://player.vimeo.com/video/${item.vimeo}?dnt=1&autoplay=1&title=0&byline=0&portrait=0`}
              title={item.title}
              allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
              allowFullScreen
              style={{ aspectRatio: item.aspect, width: `min(100%, calc(80dvh * ${item.aspect}))` }}
              className="min-h-0 rounded-2xl border-0 bg-black"
            />
          ) : (
            <video
              key={item.video}
              src={encodeURI(item.video)}
              poster={item.poster}
              controls
              autoPlay
              playsInline
              className="max-h-[80dvh] min-h-0 w-auto max-w-full rounded-2xl bg-black"
            />
          )}
        </>
      ) : null}
    </dialog>
  );
}
