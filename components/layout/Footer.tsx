import { contact, footerServices, primaryNav, site, socials } from "@/data/site";
import { NavLink } from "./NavLink";
import { Wordmark } from "./Wordmark";

export function Footer() {
  const year = new Date().getFullYear();
  const link = "text-mist transition-colors hover:text-white";

  return (
    <footer className="on-night bg-night text-white">
      <div className="shell py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.7fr_1.2fr_1fr]">
          <div className="max-w-sm">
            <Wordmark />
            <p className="mt-5 text-mist">{site.tagline}</p>
            <p className="mt-3 text-[0.9375rem] text-mist">
              A unit of <span className="font-semibold text-white">FN Group</span>, home of FN News
              Channel &amp; Hamara Sports.
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="text-lg">Explore</h2>
            <ul className="mt-4 space-y-2.5">
              {primaryNav
                // Service pages are already listed in the next column.
                .filter((item) => !footerServices.some((service) => service.href === item.href))
                .map((item) => (
                <li key={item.href}>
                  <NavLink href={item.href} className={link}>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-lg">Services</h2>
            <ul className="mt-4 space-y-2.5">
              {footerServices.map((item) => (
                <li key={item.href}>
                  <NavLink href={item.href} className={link}>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-lg">Talk to us</h2>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a href={`mailto:${contact.email}`} className={link}>
                  {contact.email}
                </a>
              </li>
              <li>
                <a href={`tel:${contact.phoneHref}`} className={link}>
                  {contact.phone}
                </a>
              </li>
              <li className="text-mist">{contact.hours}</li>
            </ul>
            <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-[0.9375rem]">
              {socials.map((social) => (
                <li key={social.label}>
                  <a href={social.href} target="_blank" rel="noopener noreferrer" className={link}>
                    {social.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-14 border-t border-night-line pt-6 text-[0.9375rem] text-mist">
          © {year} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
