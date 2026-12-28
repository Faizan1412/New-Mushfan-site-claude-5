import { Showreel } from "@/components/media/Showreel";

export function ReelSection() {
  return (
    <section id="reels" aria-labelledby="reels-title" className="on-night section bg-night text-white">
      <div className="shell">
        <h2 id="reels-title" className="h-section">
          Video made to stop the scroll
        </h2>
        <p className="lede mt-3 mb-8 max-w-xl text-mist">
          Reels, ads and brand films we shot or edited. Tap any one to watch it with sound.
        </p>
        <Showreel />
      </div>
    </section>
  );
}
