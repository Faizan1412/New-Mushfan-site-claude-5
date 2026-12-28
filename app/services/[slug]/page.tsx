import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CTA } from "@/components/sections/CTA";
import { caseProjects, ProjectCard } from "@/components/sections/ProjectCard";
import { ReelSection } from "@/components/sections/ReelSection";
import { VimeoGallery } from "@/components/sections/VimeoGallery";
import { ArrowRight, Check } from "@/components/ui/Icons";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import {
  getServiceBySlug,
  services,
  SHOW_CASE_STUDIES_NOTICE,
  type Service,
} from "@/data/services";

type Props = { params: Promise<{ slug: string }> };

/** Per-service extras: the contact form option and the related projects. */
const EXTRAS: Record<string, { option: string; projects: string[] }> = {
  "digital-marketing": { option: "Digital Marketing", projects: [] },
  "video-creative": { option: "Video & Creative", projects: ["tbo-academy-video"] },
  "website-app-development": {
    option: "Website Development",
    projects: ["thapa-sports", "gym-365-days", "fn-news-app"],
  },
  "ai-automation": { option: "AI & Automation", projects: ["delhi-darpan-automation"] },
  seo: { option: "SEO", projects: [] },
};

const MARKETING_IMAGES = [
  { src: "/images/services/dm-amplify.png", alt: "Hand holding a megaphone" },
  { src: "/images/services/dm-content.png", alt: "Phone showing a short-form reel" },
  { src: "/images/services/dm-results.png", alt: "Rising bar chart from reach to growth" },
];

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service not found" };

  return {
    title: service.title,
    description: service.summary,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const extras = EXTRAS[service.slug];
  const related = caseProjects.filter((project) => extras.projects.includes(project.slug));

  return (
    <>
      <PageHero
        title={service.title}
        lede={service.summary}
        aside={
          service.image ? (
            <div className="media aspect-[4/3] bg-white">
              <Image
                src={service.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
                preload
              />
            </div>
          ) : null
        }
      >
        <Link
          href={`/contact?service=${encodeURIComponent(extras.option)}`}
          className="btn btn-flame mt-8"
        >
          Start a project
          <ArrowRight />
        </Link>
      </PageHero>

      {service.slug === "video-creative" ? <VimeoGallery /> : null}

      <section aria-labelledby="overview-title" className="section">
        <div className="shell grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
          <div>
            <h2 id="overview-title" className="h-section">
              What we do
            </h2>
            <p className="lede mt-5 text-ink-2">{service.overview}</p>
          </div>
          <div className="self-start rounded-3xl bg-fog p-7">
            <h3 className="text-2xl">What you get</h3>
            <CheckList items={service.deliverables} />
          </div>
        </div>

        {service.channels ? (
          <ul className="shell mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {service.channels.map((channel) => (
              <li key={channel.name} className="rounded-3xl border border-line p-6">
                <h3 className="text-xl">{channel.name}</h3>
                <p className="mt-3 text-[1rem] text-ink-2">{channel.body}</p>
              </li>
            ))}
          </ul>
        ) : null}

        {service.slug === "digital-marketing" ? (
          <div className="shell mt-12 grid gap-5 sm:grid-cols-3">
            {MARKETING_IMAGES.map((image) => (
              <div key={image.src} className="media media-zoom aspect-[9/10]">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 640px) 33vw, 100vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        ) : null}
      </section>

      <Approach service={service} />

      {related.length > 0 ? (
        <section aria-labelledby="related-title" className="section">
          <div className="shell">
            <h2 id="related-title" className="h-section">
              Related work
            </h2>
            <div className={`mt-10 grid gap-10 ${related.length > 1 ? "md:grid-cols-3" : "max-w-3xl"}`}>
              {related.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {service.slug === "video-creative" ? <ReelSection /> : null}

      <section aria-labelledby="outcomes-title" className="section pb-0">
        <div className="shell grid gap-8 lg:grid-cols-2 lg:gap-14">
          <h2 id="outcomes-title" className="h-section">
            What you walk away with
          </h2>
          <CheckList items={service.outcomes} />
        </div>
      </section>

      {service.caseStudies ? (
        <section aria-labelledby="examples-title" className="section pb-0">
          <div className="shell">
            <h2 id="examples-title" className="h-section">
              Example campaigns
            </h2>
            {SHOW_CASE_STUDIES_NOTICE ? (
              <p className="mt-3 text-ink-2">
                These are illustrations of how we would approach a brief, not past client results.
              </p>
            ) : null}
            <ul className="mt-10 grid gap-5 lg:grid-cols-3">
              {service.caseStudies.map((study) => (
                <li key={study.id} className="rounded-3xl bg-fog p-7">
                  <span className="chip bg-white">{study.channel}</span>
                  <h3 className="mt-4 text-2xl">{study.client}</h3>
                  <dl className="mt-4 space-y-3 text-[1rem]">
                    {[
                      ["Goal", study.goal],
                      ["Approach", study.approach],
                      ["Outcome", study.outcome],
                    ].map(([term, detail]) => (
                      <div key={term}>
                        <dt className="font-bold">{term}</dt>
                        <dd className="text-ink-2">{detail}</dd>
                      </div>
                    ))}
                  </dl>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <nav aria-label="Other services" className="section pb-0">
        <div className="shell">
          <h2 className="text-2xl">Other services</h2>
          <ul className="mt-5 flex flex-wrap gap-3">
            {services
              .filter((other) => other.slug !== service.slug)
              .map((other) => (
                <li key={other.slug}>
                  <Link href={`/services/${other.slug}`} className="btn btn-line">
                    {other.title}
                    <ArrowRight />
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      </nav>

      <CTA title={service.ctaTitle} service={extras.option} />
    </>
  );
}

/** The engagement's stages, in order. */
function Approach({ service }: { service: Service }) {
  return (
    <section aria-labelledby="approach-title" className="on-night section bg-night text-white">
      <div className="shell">
        <h2 id="approach-title" className="h-section">
          How we run it
        </h2>
        <ol
          className={`mt-10 grid gap-5 sm:grid-cols-2 ${
            service.approach.length > 4 ? "lg:grid-cols-5" : "lg:grid-cols-4"
          }`}
        >
          {service.approach.map((step, i) => (
            <Reveal key={step.title} as="li" delay={i * 80} className="rounded-3xl bg-night-2 p-6">
              <span className="font-display font-bold text-flame">Step {i + 1}</span>
              <h3 className="mt-2 text-xl">{step.title}</h3>
              <p className="mt-3 text-[1rem] text-mist">{step.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 font-semibold">
          <Check size={18} className="mt-1 flex-none text-flame-ink" />
          {item}
        </li>
      ))}
    </ul>
  );
}
