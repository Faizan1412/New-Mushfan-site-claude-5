import { VimeoPlayer } from "@/components/media/VimeoPlayer";
import { vimeoIds } from "@/data/vimeo";

type VimeoInfo = {
  thumbnail_url: string;
  width: number;
  height: number;
};

/**
 * Cover image and shape of a video, checked again hourly. Null when Vimeo
 * won't share them, e.g. while the video is private.
 */
async function getInfo(id: string): Promise<VimeoInfo | null> {
  try {
    const response = await fetch(
      `https://vimeo.com/api/oembed.json?url=https://vimeo.com/${id}&width=640`,
      { next: { revalidate: 3600 }, signal: AbortSignal.timeout(8000) },
    );
    if (!response.ok) return null;
    const info = (await response.json()) as VimeoInfo;
    return info.thumbnail_url ? info : null;
  } catch {
    return null;
  }
}

export async function VimeoGallery() {
  const videos = await Promise.all(
    vimeoIds.map(async (id) => ({ id, info: await getInfo(id) })),
  );
  const portrait = videos.every(({ info }) => info && info.height > info.width);
  // An odd number of landscape videos leads with a full-width one.
  const feature = !portrait && videos.length % 2 === 1;

  return (
    <section id="videos" aria-labelledby="videos-title" className="section pb-0">
      <div className="shell">
        <h2 id="videos-title" className="h-section">
          Watch our videos
        </h2>
        {/* Vertical videos wrap and stay centred, so a short last row looks intended. */}
        <ul
          className={`mt-10 gap-5 ${
            portrait ? "flex flex-wrap justify-center" : "grid items-start md:grid-cols-2"
          }`}
        >
          {videos.map(({ id, info }, i) => (
            <li
              key={id}
              className={
                portrait
                  ? "w-[calc(50%-0.625rem)] md:w-[calc(33.333%-0.84rem)] lg:w-[calc(20%-1rem)]"
                  : feature && i === 0
                    ? "md:col-span-2"
                    : undefined
              }
            >
              <VimeoPlayer
                id={id}
                title={`Mushfan video ${i + 1}`}
                thumbnail={info?.thumbnail_url}
                // One shape for vertical videos keeps each row level.
                aspect={
                  portrait ? "9 / 16" : info ? `${info.width} / ${info.height}` : "16 / 9"
                }
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
