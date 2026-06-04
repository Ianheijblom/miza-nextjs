import Link from "next/link";

import SocialIcons from "@/components/layout/SocialIcons";
import Container from "@/components/ui/Container";
import { footerColumns } from "@/lib/constants";
import type { Settings } from "@/types/cms";

interface FooterProps {
  settings: Settings;
}

const currentYear = 2026;

/**
 * Donkere footer: about + socials, particulier, zakelijk, bedrijf + bottom bar.
 * Bron: index.html footer + styles.css footer.
 */
export default function Footer({ settings }: FooterProps) {
  return (
    <footer className="bg-graphite pb-8 pt-20 text-paper">
      <Container>
        <div className="mb-16 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:mb-16 lg:grid-cols-[2fr_1fr_1fr_1fr] lg:gap-12">
          <div>
            <div className="mb-6 flex items-baseline gap-1.5 text-2xl font-bold tracking-tighter">
              miza
              <small className="text-[10px] font-normal tracking-[0.18em] text-mist">
                GROUP
              </small>
            </div>
            <p className="max-w-[380px] text-sm leading-relaxed text-hairline">
              Renovatie, verbouw en onderhoud voor woning en vastgoed. Met de
              structuur en zekerheid van een professionele partner. Werkzaam in
              de hele Randstad.
            </p>
            <SocialIcons socials={settings.socials} />
          </div>

          {footerColumns.map((col) => (
            <div key={col.heading}>
              <h4 className="mb-5 text-[13px] font-medium uppercase tracking-[0.15em] text-mist">
                {col.heading}
              </h4>
              <ul className="list-none">
                {col.links.map((link) => (
                  <li key={link.label} className="mb-3">
                    <Link
                      href={link.href}
                      className="text-sm text-paper transition-colors duration-150 hover:text-mist"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col flex-wrap gap-3 border-t border-line-on-dark pt-8 text-[13px] text-mist sm:flex-row sm:justify-between sm:gap-6">
          <div>
            © {currentYear} Miza Group BV. KvK {settings.kvk}
          </div>
          <div className="flex gap-5 sm:gap-0">
            <Link href="/privacy" className="text-mist sm:ml-6">
              Privacy
            </Link>
            <Link href="/voorwaarden" className="text-mist sm:ml-6">
              Voorwaarden
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
