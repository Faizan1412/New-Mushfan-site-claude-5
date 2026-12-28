import type { ReactNode } from "react";

/** Opening band for inner pages: title and lede, with optional media beside. */
export function PageHero({
  title,
  lede,
  children,
  aside,
}: {
  title: string;
  lede: string;
  children?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="bg-fog">
      <div
        className={`shell py-12 lg:py-20 ${
          aside ? "grid items-center gap-10 lg:grid-cols-2 lg:gap-14" : ""
        }`}
      >
        <div>
          <h1 className="h-page max-w-4xl">{title}</h1>
          <p className="lede mt-5 max-w-2xl text-ink-2">{lede}</p>
          {children}
        </div>
        {aside}
      </div>
    </section>
  );
}
