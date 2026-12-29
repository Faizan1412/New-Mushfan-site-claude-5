import Link from "next/link";
import { ReelWall } from "@/components/media/ReelWall";
import { ArrowRight } from "@/components/ui/Icons";
import { heroLede, stats } from "@/data/content";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="on-night bg-night text-white">
      <div className="shell grid items-center gap-10 py-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:py-9">
        <div>
          <h1 id="hero-title" className="h-hero">
            Websites, ads and reels that <span className="text-flame">bring you customers.</span>
          </h1>
          <p className="lede mt-6 max-w-xl text-mist">{heroLede}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="btn btn-flame">
              Start a project
              <ArrowRight />
            </Link>
            <Link href="/work" className="btn btn-line">
              See our work
            </Link>
          </div>

          <dl className="mt-8 grid max-w-xl grid-cols-3 gap-4 border-t-2 border-night-line pt-6">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-1 text-[0.9375rem] leading-snug font-semibold text-mist">{stat.label}</dt>
                <dd className="font-display text-4xl font-extrabold tracking-[-0.03em] tabular-nums sm:text-5xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <ReelWall />
      </div>
    </section>
  );
}
