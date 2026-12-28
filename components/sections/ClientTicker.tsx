import { clientNames } from "@/data/content";

/** Scrolling list of who the work was made for. */
export function ClientTicker() {
  return (
    <section aria-labelledby="clients-title" className="border-b border-line py-8">
      <h2 id="clients-title" className="shell text-center text-base font-semibold text-ink-3">
        Work made for businesses like these
      </h2>
      <div className="mt-5 overflow-hidden">
        <div className="ticker">
          {[false, true].map((clone) => (
            <ul
              key={String(clone)}
              aria-hidden={clone || undefined}
              className={`flex flex-none flex-wrap justify-center motion-safe:flex-nowrap ${
                clone ? "ticker-clone" : ""
              }`}
            >
              {clientNames.map((name) => (
                <li
                  key={name}
                  className="flex items-center gap-8 pl-8 font-display text-2xl font-bold whitespace-nowrap"
                >
                  {name}
                  <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-flame" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
