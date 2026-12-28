import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@/components/ui/Icons";
import { contact } from "@/data/site";

/** Closing call to action. `service` pre-selects that option on the form. */
export function CTA({
  title = "Tell us what you want to grow",
  service,
}: {
  title?: string;
  service?: string;
}) {
  const href = service ? `/contact?service=${encodeURIComponent(service)}` : "/contact";

  return (
    <section aria-labelledby="cta-title" className="section">
      <div className="shell">
        <div className="on-flame grid overflow-hidden rounded-[2rem] bg-flame lg:grid-cols-[1.3fr_1fr]">
          <div className="p-7 sm:p-12 lg:p-16">
            <h2 id="cta-title" className="h-section">
              {title}
            </h2>
            <p className="lede mt-4 max-w-lg font-medium">
              We reply within {contact.responseWindow}, with scope, cost and timeline in writing
              before anything starts.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href={href} className="btn btn-ink">
                Start a project
                <ArrowRight />
              </Link>
              <a href={`tel:${contact.phoneHref}`} className="btn btn-line">
                Call {contact.phone}
              </a>
            </div>
          </div>
          <div className="relative min-h-64">
            <Image
              src="/images/services/dm-amplify.png"
              alt=""
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover object-[center_30%]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
