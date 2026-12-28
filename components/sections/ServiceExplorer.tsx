"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "@/components/ui/Icons";
import { services } from "@/data/services";

/** The five services as tabs, each with its artwork and deliverables. */
export function ServiceExplorer() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
    let next: number;
    if (step) next = (active + step + services.length) % services.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = services.length - 1;
    else return;

    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="services" aria-labelledby="services-title" className="section bg-fog">
      <div className="shell">
        <h2 id="services-title" className="h-section max-w-2xl">
          Five services that work better together
        </h2>

        <div className="mt-10 grid gap-8 lg:grid-cols-[18rem_1fr] lg:gap-10">
          <div
            role="tablist"
            aria-label="Services"
            aria-orientation="vertical"
            onKeyDown={onKeyDown}
            className="flex flex-wrap gap-2 lg:flex-col lg:flex-nowrap"
          >
            {services.map((service, i) => (
              <button
                key={service.slug}
                ref={(node) => {
                  tabs.current[i] = node;
                }}
                type="button"
                role="tab"
                id={`tab-${service.slug}`}
                aria-controls={`panel-${service.slug}`}
                aria-selected={i === active}
                tabIndex={i === active ? 0 : -1}
                onClick={() => setActive(i)}
                className="min-h-12 rounded-full bg-white px-5 text-left font-display font-bold transition-colors hover:bg-peach aria-selected:bg-ink aria-selected:text-white lg:rounded-2xl lg:py-4 lg:text-xl"
              >
                {service.title}
              </button>
            ))}
          </div>

          {services.map((service, i) => (
            <div
              key={service.slug}
              role="tabpanel"
              id={`panel-${service.slug}`}
              aria-labelledby={`tab-${service.slug}`}
              hidden={i !== active}
              className="overflow-hidden rounded-3xl bg-white"
            >
              {service.image ? (
                <div className="relative aspect-[4/3] md:aspect-[16/9]">
                  <Image
                    src={service.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 940px, 100vw"
                    className="object-cover"
                  />
                </div>
              ) : null}
              <div className="grid gap-6 p-6 sm:p-9 md:grid-cols-[1.3fr_1fr] md:gap-10">
                <div>
                  <h3 className="text-2xl sm:text-3xl">{service.title}</h3>
                  <p className="mt-3 text-ink-2">{service.summary}</p>
                  <Link href={`/services/${service.slug}`} className="btn btn-flame mt-6">
                    Explore {service.title}
                    <ArrowRight />
                  </Link>
                </div>
                <ul className="space-y-3 md:border-l md:border-line md:pl-8">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex gap-3 font-semibold">
                      <Check size={18} className="mt-1 flex-none text-flame-ink" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
