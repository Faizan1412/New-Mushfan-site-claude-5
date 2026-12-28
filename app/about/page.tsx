import type { Metadata } from "next";
import Image from "next/image";
import { CTA } from "@/components/sections/CTA";
import { Process } from "@/components/sections/Process";
import { StudioPhotos } from "@/components/sections/Studio";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { audiences, principles } from "@/data/pages";

/* No founding date, headcount, awards or figures here unless verifiable. */

const description =
  "Mushfan Digital Studio is a digital partner for businesses that want marketing, design and technology pulling in the same direction.";

export const metadata: Metadata = {
  title: "About",
  description,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="One team for the whole job"
        lede="We combine strategy, creative design, technology and digital marketing, run by one team and measured against the same goal."
        aside={
          <div className="media aspect-[3/2]">
            <Image
              src="/images/about/studio-1.jpg"
              alt="Our interview set with armchairs, microphones and studio lighting"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
              preload
            />
          </div>
        }
      >
        <p className="mt-6 inline-block rounded-2xl bg-white px-5 py-3 font-semibold">
          A unit of FN Group, parent company of FN News Channel &amp; Hamara Sports.
        </p>
      </PageHero>

      <section aria-labelledby="story-title" className="section">
        <div className="shell grid gap-8 lg:grid-cols-2 lg:gap-14">
          <h2 id="story-title" className="h-section">
            Most businesses buy their digital work in pieces
          </h2>
          <div className="space-y-4 text-ink-2">
            <p className="lede text-ink">
              A website from one vendor, campaigns from another, creative from a third. Each piece
              is fine on its own and disconnected in practice.
            </p>
            <p>
              It shows up as a campaign pointing at a page nobody designed for it, a brand that
              shifts between channels, and tracking that was never anyone&rsquo;s job.
            </p>
            <p>
              We build the whole system instead: the site, the campaigns, the creative and the
              automation behind them, so each part makes the others work harder. We work with
              founders and marketing teams across India and remotely, on anything from a single
              campaign to a full digital rebuild.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="principles-title" className="on-night section bg-night text-white">
        <div className="shell">
          <h2 id="principles-title" className="h-section">
            What we hold to on every project
          </h2>
          <ul className="mt-10 grid gap-5 md:grid-cols-2">
            {principles.map((principle, i) => (
              <Reveal
                key={principle.title}
                as="li"
                delay={(i % 2) * 90}
                className="rounded-3xl bg-night-2 p-7 sm:p-9"
              >
                <h3 className="text-2xl text-flame">{principle.title}</h3>
                <p className="mt-3 text-mist">{principle.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="photos-title" className="section">
        <div className="shell">
          <h2 id="photos-title" className="h-section mb-10">
            Inside the studio
          </h2>
          <StudioPhotos />
        </div>
      </section>

      <section aria-labelledby="audience-title" className="pb-20">
        <div className="shell">
          <h2 id="audience-title" className="h-section">
            Who we work with
          </h2>
          <ul className="mt-10 grid gap-8 md:grid-cols-3">
            {audiences.map((audience) => (
              <li key={audience.title} className="border-t-4 border-flame pt-5">
                <h3 className="text-2xl">{audience.title}</h3>
                <p className="mt-3 text-ink-2">{audience.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Process />
      <CTA />
    </>
  );
}
