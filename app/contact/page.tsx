import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import { ContactForm } from "@/components/sections/ContactForm";
import { contact } from "@/data/site";
import { faqs, nextSteps } from "@/data/pages";

const description =
  "Tell us what you are building and where you need help. Get scope, cost and timeline in writing before anything starts.";

export const metadata: Metadata = {
  title: "Contact",
  description,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const channels = [
    { label: "Email", value: contact.email, href: `mailto:${contact.email}` },
    { label: "Phone", value: contact.phone, href: `tel:${contact.phoneHref}` },
    { label: "Hours", value: contact.hours },
  ];

  return (
    <>
      <section className="bg-fog">
        <div className="shell grid gap-10 py-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14 lg:py-16">
          <div>
            <h1 className="h-page">Let&rsquo;s talk about your project</h1>
            <p className="lede mt-5 max-w-xl text-ink-2">{description}</p>

            <dl className="mt-8 space-y-4">
              {channels.map((channel) => (
                <div key={channel.label}>
                  <dt className="text-[0.9375rem] font-semibold text-ink-3">{channel.label}</dt>
                  <dd className="font-display text-2xl font-bold break-words">
                    {channel.href ? (
                      <a href={channel.href} className="hover:text-flame-ink">
                        {channel.value}
                      </a>
                    ) : (
                      channel.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="media mt-10 hidden aspect-[3/2] lg:block">
              <Image
                src="/images/about/studio-3.jpg"
                alt="Our shooting floor with lights, teleprompter and green screen"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="self-start rounded-3xl bg-white p-6 shadow-[0_20px_60px_rgb(22_18_43/0.08)] sm:p-9">
            <Suspense fallback={<p className="min-h-[36rem] text-ink-3">Loading the form…</p>}>
              <ContactForm />
            </Suspense>
            <noscript>
              <p>
                The form needs JavaScript. Please email{" "}
                <a href={`mailto:${contact.email}`}>{contact.email}</a> instead.
              </p>
            </noscript>
          </div>
        </div>
      </section>

      <section aria-labelledby="next-title" className="section">
        <div className="shell">
          <h2 id="next-title" className="h-section">
            What happens after you send it
          </h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {nextSteps.map((step, i) => (
              <li key={step.title} className="border-t-4 border-flame pt-5">
                <span className="font-display font-bold text-flame-ink">Step {i + 1}</span>
                <h3 className="mt-2 text-2xl">{step.title}</h3>
                <p className="mt-3 text-ink-2">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="faq-title" className="section bg-fog">
        <div className="shell max-w-4xl">
          <h2 id="faq-title" className="h-section">
            Questions we get early
          </h2>
          <div className="mt-10 space-y-3">
            {faqs.map((faq) => (
              <details key={faq.question} className="group rounded-2xl bg-white px-6 py-5">
                <summary className="flex list-none items-center justify-between gap-4 font-display text-xl font-bold [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span
                    aria-hidden="true"
                    className="text-2xl text-flame-ink transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 text-ink-2">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
