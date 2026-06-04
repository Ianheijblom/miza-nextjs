import Link from "next/link";

import MobileMenu from "@/components/layout/MobileMenu";
import Button from "@/components/ui/Button";
import { navGroups, navLinks } from "@/lib/constants";
import { cn } from "@/lib/utils/cn";
import type { Settings } from "@/types/cms";

interface HeaderProps {
  settings: Settings;
  activeRoute?: string;
}

function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "flex items-baseline gap-1.5 text-2xl font-bold tracking-tighter",
        className,
      )}
    >
      miza
      <small className="text-[10px] font-normal tracking-[0.18em] text-mist">
        GROUP
      </small>
    </Link>
  );
}

export default function Header({ settings, activeRoute }: HeaderProps) {
  return (
    <header className="sticky top-0 z-[100] border-b border-line-on-dark bg-graphite/[0.92] text-paper backdrop-blur-md">
      <div className="mx-auto flex max-w-container items-center justify-between px-5 py-3.5 md:px-8 md:py-[18px]">
        <Logo />

        <nav className="hidden lg:block">
          <ul className="flex list-none gap-9">
            {navGroups.map((group) => (
              <li key={group.label} className="group/dd relative">
                <Link
                  href={group.href}
                  className={cn(
                    "relative inline-flex items-center gap-1.5 text-sm font-normal transition-colors duration-150",
                    activeRoute === group.href
                      ? "text-paper"
                      : "text-mist hover:text-paper",
                  )}
                >
                  {group.label}
                  <span className="-mt-[3px] h-[5px] w-[5px] rotate-45 border-b-[1.5px] border-r-[1.5px] border-current opacity-70 transition-transform duration-200 group-hover/dd:mt-0.5 group-hover/dd:rotate-[225deg] group-focus-within/dd:mt-0.5 group-focus-within/dd:rotate-[225deg]" />
                </Link>

                <div
                  className={cn(
                    "invisible absolute -left-4 top-[calc(100%+22px)] z-50 min-w-[280px] -translate-y-2 rounded-[14px] border border-line-on-dark bg-black/[0.97] p-3.5 opacity-0 shadow-[0_24px_48px_rgba(0,0,0,0.4)] backdrop-blur-xl transition-all duration-200",
                    "before:absolute before:-top-[22px] before:left-0 before:right-0 before:h-[22px] before:content-['']",
                    "group-hover/dd:visible group-hover/dd:translate-y-0 group-hover/dd:opacity-100",
                    "group-focus-within/dd:visible group-focus-within/dd:translate-y-0 group-focus-within/dd:opacity-100",
                  )}
                >
                  {group.items.map((item) => (
                    <DropdownLink
                      key={item.label}
                      href={item.href}
                      accent={group.accent}
                    >
                      {item.label}
                    </DropdownLink>
                  ))}
                  <div className="mx-3.5 my-1.5 h-px bg-line-on-dark" />
                  <DropdownLink href={group.allLink.href} accent={group.accent}>
                    {group.allLink.label}
                  </DropdownLink>
                </div>
              </li>
            ))}

            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className={cn(
                    "text-sm font-normal transition-colors duration-150",
                    activeRoute === link.href
                      ? "text-paper"
                      : "text-mist hover:text-paper",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-5">
          <a
            href={`tel:${settings.phoneRaw}`}
            className="hidden items-center gap-2 text-sm text-mist transition-colors hover:text-paper lg:flex"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#6BAA7B]" />
            {settings.phone}
          </a>
          <Button href="/contact" variant="cta" className="hidden sm:inline-flex">
            Offerte aanvragen
          </Button>
          <MobileMenu settings={settings} />
        </div>
      </div>
    </header>
  );
}

function DropdownLink({
  href,
  accent,
  children,
}: {
  href: string;
  accent: "particulier" | "zakelijk";
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="flex items-center gap-2.5 rounded-lg px-3.5 py-[11px] text-sm font-normal text-paper transition-colors duration-150 hover:bg-white/[0.06]"
    >
      <span
        className={cn(
          "h-[5px] w-[5px] shrink-0 rounded-full",
          accent === "particulier"
            ? "bg-accent-yellow-bright"
            : "bg-accent-graphite-bright",
        )}
      />
      {children}
    </Link>
  );
}
