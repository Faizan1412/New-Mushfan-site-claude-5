import { Reveal } from "@/components/ui/Reveal";
import { processSteps } from "@/data/content";

export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="section bg-fog">
      <div className="shell">
        <h2 id="process-title" className="h-section max-w-2xl">
          How a project runs, from first call to results
        </h2>

        <ol className="mt-12 grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">
          {processSteps.map((step, i) => (
            <Reveal
              key={step.index}
              as="li"
              delay={i * 80}
              className="border-t-4 border-flame pt-5"
            >
              <span aria-hidden="true" className="font-display text-lg font-bold text-flame-ink">
                Step {i + 1}
              </span>
              <h3 className="mt-2 text-2xl">{step.title}</h3>
              <p className="mt-3 text-[1rem] text-ink-2">{step.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
