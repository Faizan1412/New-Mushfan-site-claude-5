import { Showreel, type ShowreelItem } from "@/components/media/Showreel";
import { reels } from "@/data/content";
import { vimeoVideos } from "@/data/vimeo";

/**
 * Cover image and shape from Vimeo, checked again hourly. A video Vimeo won't
 * describe (e.g. a private one) keeps a plain cover and a vertical shape.
 */
async function fromVimeo({ id, title, category }: (typeof vimeoVideos)[number]) {
  const item = { slug: `vimeo-${id}`, vimeo: id, title, category, aspect: 9 / 16 };
  try {
    const response = await fetch(
      `https://vimeo.com/api/oembed.json?url=https://vimeo.com/${id}&width=640`,
      { next: { revalidate: 3600 }, signal: AbortSignal.timeout(8000) },
    );
    if (!response.ok) return item;
    const info = (await response.json()) as {
      thumbnail_url?: string;
      width: number;
      height: number;
    };
    if (!info.thumbnail_url) return item;
    return { ...item, poster: info.thumbnail_url, aspect: info.width / info.height };
  } catch {
    return item;
  }
}

/** The site's own reels, optionally with the Vimeo videos mixed in between. */
export async function ReelSection({ withVimeo = false }: { withVimeo?: boolean }) {
  const hosted = withVimeo ? await Promise.all(vimeoVideos.map(fromVimeo)) : [];
  const items: ShowreelItem[] = Array.from(
    { length: Math.max(hosted.length, reels.length) },
    (_, i) => [...hosted.slice(i, i + 1), ...reels.slice(i, i + 1)],
  ).flat();

  return (
    <section id="reels" aria-labelledby="reels-title" className="on-night section bg-night text-white">
      <div className="shell">
        <h2 id="reels-title" className="h-section">
          Video made to stop the scroll
        </h2>
        <p className="lede mt-3 mb-8 max-w-xl text-mist">
          Reels, ads and brand films we shot or edited. Tap any one to watch it with sound.
        </p>
        <Showreel items={items} />
      </div>
    </section>
  );
}
