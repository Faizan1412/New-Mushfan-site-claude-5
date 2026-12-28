"use client";

import { useRef } from "react";
import { usePathname } from "next/navigation";
import { contact, primaryNav, site } from "@/data/site";
import { ArrowRight, Close } from "@/components/ui/Icons";
import { NavLink } from "./NavLink";
import { Wordmark } from "./Wordmark";

/**
 * Sticky header with a native modal dialog for the mobile menu. `showModal`
 * supplies the focus trap, Escape handling and inert background, and puts the
 * menu in the top layer so nothing on the page can overlap it.
 */
export function Header() {
  const pathname = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper">
      <div className="shell flex h-[4.75rem] items-center justify-between gap-6">
        <NavLink href="/" aria-label={`${site.name} — home`} className="rounded-lg">
          <Wordmark />
        </NavLink>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {primaryNav.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <NavLink
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`inline-flex min-h-11 items-center rounded-full px-4 font-semibold transition-colors hover:bg-fog ${
                      active ? "bg-fog text-ink" : "text-ink-2"
                    }`}
                  >
                    {item.label}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <NavLink href="/contact" className="btn btn-flame btn-sm hidden sm:inline-flex">
            Start a project
            <ArrowRight />
          </NavLink>
          <button
            type="button"
            onClick={() => menu.current?.showModal()}
            aria-haspopup="dialog"
            aria-label="Open menu"
            className="grid h-11 w-11 place-items-center rounded-full bg-fog lg:hidden"
          >
            <span aria-hidden="true" className="flex w-5 flex-col gap-[5px]">
              <span className="h-0.5 w-full bg-ink" />
              <span className="h-0.5 w-full bg-ink" />
              <span className="h-0.5 w-full bg-ink" />
            </span>
          </button>
        </div>
      </div>

      <dialog ref={menu} className="menu-sheet" aria-label="Site menu" data-lenis-prevent>
        <div className="shell flex min-h-full flex-col pb-8">
          <div className="flex h-[4.75rem] items-center justify-between">
            <Wordmark />
            <button
              type="button"
              onClick={close}
              aria-label="Close menu"
              className="grid h-11 w-11 place-items-center rounded-full bg-fog"
            >
              <Close size={18} />
            </button>
          </div>

          <nav aria-label="Mobile">
            <ul className="mt-4">
              {primaryNav.map((item) => (
                <li key={item.href} className="border-b border-line">
                  <NavLink
                    href={item.href}
                    onClick={close}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className="flex items-center justify-between py-4 font-display text-3xl font-bold aria-[current=page]:text-flame-ink"
                  >
                    {item.label}
                    <ArrowRight size={20} />
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-auto flex flex-col gap-3 pt-10">
            <NavLink href="/contact" onClick={close} className="btn btn-flame">
              Start a project
              <ArrowRight />
            </NavLink>
            <a href={`tel:${contact.phoneHref}`} className="btn btn-line">
              Call {contact.phone}
            </a>
          </div>
        </div>
      </dialog>
    </header>
  );
}
