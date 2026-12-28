import type { Metadata } from "next";
import { CTA } from "@/components/sections/CTA";
import { caseProjects, ProjectCard } from "@/components/sections/ProjectCard";
import { ReelSection } from "@/components/sections/ReelSection";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";

const description =
  "Websites, apps, automation and video made by Mushfan Digital Studio, with links to the live work.";

export const metadata: Metadata = {
  title: "Work",
  description,
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <PageHero title="Our work" lede={description} />

      <section aria-labelledby="projects-title" className="section">
        <div className="shell">
          <h2 id="projects-title" className="sr-only">
            Projects
          </h2>
          <div className="grid gap-x-6 gap-y-16 md:grid-cols-2">
            {caseProjects.map((project, i) => (
              <Reveal
                key={project.slug}
                /* The first project leads at full width. */
                className={i === 0 ? "md:col-span-2" : ""}
              >
                <ProjectCard
                  project={project}
                  mediaClassName={i === 0 ? "aspect-[4/3] md:aspect-[2/1]" : "aspect-[4/3]"}
                  sizes={i === 0 ? "100vw" : "(min-width: 768px) 50vw, 100vw"}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ReelSection />
      <CTA title="Want something like this for your business?" />
    </>
  );
}
