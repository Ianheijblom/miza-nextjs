"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

import Button from "@/components/ui/Button";
import { navGroups, navLinks } from "@/lib/constants";
import { cn } from "@/lib/utils/cn";
import type { Settings } from "@/types/cms";

interface MobileMenuProps {
  settings: Settings;
}

/**
 * Hamburger-toggle (zichtbaar < lg) + full-screen overlay-menu.
 * Bron: styles.css .mobile-menu / .mobile-nav + scripts.js openMenu/closeMenu.
 * - Body scroll-lock zolang open
 * - Escape sluit
 * - Klik op een link sluit
 */
export default function MobileMenu({ settings }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  // Body scroll-lock
  useEffect(() => {
    if (!open) return;
    document.body.classList.add("overflow-hidden");
    return () => document.body.classList.remove("overflow-hidden");
  }, [open]);

  // Escape sluit het menu
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close]);

  // Mobile-nav-items voor stagger: groepen (met sub) + losse links
  let itemIndex = 0;
  const nextDelay = () => `${0.1 + itemIndex++ * 0.06}s`;

  return (
    <>
      <button
        type="button"
        aria-label="Menu openen"
        aria-controls="mobileMenu"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] p-2 lg:hidden"
      >
        <span className="block h-[1.5px] w-[22px] bg-paper" />
        <span className="block h-[1.5px] w-[22px] bg-paper" />
        <span className="block h-[1.5px] w-[22px] bg-paper" />
      </button>

      <div
        id="mobileMenu"
        aria-hidden={!open}
        className={cn(
          "fixed inset-0 z-[1000] flex flex-col overflow-y-auto bg-black/[0.98] px-8 pb-12 pt-24 backdrop-blur-2xl transition-all duration-300",
          open
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-3 opacity-0",
        )}
      >
        <Link
          href="/"
          onClick={close}
          className="absolute left-8 top-7 flex items-baseline gap-1.5 text-2xl font-bold tracking-tighter text-paper"
        >
          miza
          <small className="text-[10px] font-normal tracking-[0.18em] text-mist">
            GROUP
          </small>
        </Link>
        <button
          type="button"
          aria-label="Menu sluiten"
          onClick={close}
          className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full border border-line-on-dark text-2xl leading-none text-paper transition-colors hover:border-paper hover:bg-graphite"
        >
          &times;
        </button>

        <nav className="mt-6 flex max-w-[480px] flex-1 flex-col gap-2">
          {navGroups.map((group) => (
            <div
              key={group.label}
              style={{ transitionDelay: open ? nextDelay() : "0s" }}
              className={cn(
                "transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                open
                  ? "translate-y-0 opacity-100"
                  : "translate-y-5 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100",
              )}
            >
              <Link
                href={group.href}
                onClick={close}
                className="block py-3 text-[32px] font-medium leading-[1.15] tracking-tight text-paper"
              >
                {group.label}
              </Link>
              <div className="mb-2 ml-1 flex flex-col gap-0.5 border-l border-line-on-dark pb-2 pl-[18px]">
                {group.mobileItems.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={close}
                    className="flex items-center gap-2.5 py-2 text-[15px] text-mist transition-colors hover:text-paper"
                  >
                    <span
                      className={cn(
                        "h-1 w-1 rounded-full",
                        group.accent === "particulier"
                          ? "bg-accent-yellow-bright"
                          : "bg-accent-graphite-bright",
                      )}
                    />
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}

          {navLinks.map((link) => (
            <div
              key={link.label}
              style={{ transitionDelay: open ? nextDelay() : "0s" }}
              className={cn(
                "transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                open
                  ? "translate-y-0 opacity-100"
                  : "translate-y-5 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100",
              )}
            >
              <Link
                href={link.href}
                onClick={close}
                className="block py-3 text-[32px] font-medium leading-[1.15] tracking-tight text-paper"
              >
                {link.label}
              </Link>
            </div>
          ))}
        </nav>

        <div className="mt-8 flex flex-col gap-3.5 border-t border-line-on-dark pt-8 text-sm text-mist">
          <a
            href={`tel:${settings.phoneRaw}`}
            onClick={close}
            className="text-[17px] font-medium text-paper"
          >
            {settings.phone}
          </a>
          <span>{settings.email}</span>
          <Button
            href="/contact"
            variant="cta"
            onClick={close}
            className="mt-1 self-start"
          >
            Plan een gesprek →
          </Button>
        </div>
      </div>
    </>
  );
}
