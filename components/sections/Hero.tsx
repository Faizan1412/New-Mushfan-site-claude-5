import Link from "next/link";
import { ReelWall } from "@/components/media/ReelWall";
import { ArrowRight } from "@/components/ui/Icons";
import { heroLede, stats } from "@/data/content";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="on-flame bg-flame text-ink">
      <div className="shell grid items-center gap-10 py-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:py-9">
        <div>
          <h1 id="hero-title" className="h-hero">
            Websites, ads and reels that bring you customers.
          </h1>
          <p className="lede mt-6 max-w-xl font-medium">{heroLede}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="btn btn-ink">
              Start a project
              <ArrowRight />
            </Link>
            <Link href="/work" className="btn btn-line">
              See our work
            </Link>
          </div>

          <dl className="mt-8 grid max-w-xl grid-cols-3 gap-4 border-t-2 border-ink/25 pt-6">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-1 text-[0.9375rem] leading-snug font-semibold">{stat.label}</dt>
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
