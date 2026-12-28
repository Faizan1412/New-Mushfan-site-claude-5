import Link from "next/link";
import { ArrowRight } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { caseProjects, ProjectCard } from "./ProjectCard";

/* Desktop column spans, alternating wide and narrow. */
const LAYOUT: Record<string, string> = {
  "thapa-sports": "lg:col-span-7",
  "gym-365-days": "lg:col-span-5",
  "fn-news-app": "lg:col-span-5",
  "delhi-darpan-automation": "lg:col-span-7",
};

export function SelectedWork() {
  const picks = Object.keys(LAYOUT)
    .map((slug) => caseProjects.find((project) => project.slug === slug))
    .filter((project) => project !== undefined);

  return (
    <section id="work" aria-labelledby="work-title" className="section">
      <div className="shell">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="work-title" className="h-section">
              Work you can open and check
            </h2>
            <p className="lede mt-3 max-w-xl text-ink-2">
              Stores, apps, automation and video built for real businesses.
            </p>
          </div>
          <Link href="/work" className="btn btn-line flex-none">
            All work
            <ArrowRight />
          </Link>
        </div>

        <div className="mt-12 grid gap-x-6 gap-y-14 lg:grid-cols-12">
          {picks.map((project) => (
            <Reveal key={project.slug} className={LAYOUT[project.slug]}>
              <ProjectCard
                project={project}
                mediaClassName="aspect-[4/3] lg:aspect-auto lg:h-[30rem]"
                sizes="(min-width: 1024px) 58vw, 100vw"
                showDescription={false}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
