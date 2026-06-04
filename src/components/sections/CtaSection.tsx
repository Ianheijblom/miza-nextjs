import ContactForm from "@/components/sections/ContactForm";
import SectionHeader from "@/components/ui/SectionHeader";
import Container from "@/components/ui/Container";
import type { Settings } from "@/types/cms";

interface CtaSectionProps {
  eyebrow: string;
  title: React.ReactNode;
  description: string;
  settings: Settings;
  formEyebrow?: string;
  formTitle?: string;
}

function PhoneIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#F4EFE8" strokeWidth="1.5">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#F4EFE8" strokeWidth="1.5">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#F4EFE8" strokeWidth="1.5">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

/**
 * Donkere CTA-sectie met contactopties links en contactformulier rechts.
 * Bron: index.html .cta-section + styles.css .cta-section / .cta-grid.
 */
export default function CtaSection({
  eyebrow,
  title,
  description,
  settings,
  formEyebrow = "Vrijblijvende offerte",
  formTitle = "Vertel ons over je project.",
}: CtaSectionProps) {
  const options = [
    {
      icon: <PhoneIcon />,
      label: "Bel ons direct",
      value: settings.phone,
    },
    { icon: <MailIcon />, label: "Mail ons", value: settings.email },
    {
      icon: <PinIcon />,
      label: "Werkgebied",
      value: "Rotterdam tot Apeldoorn",
    },
  ];

  return (
    <section id="contact" className="relative overflow-hidden bg-black py-24 text-paper md:py-32">
      <Container>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <div>
            <SectionHeader
              eyebrow={eyebrow}
              title={title}
              variant="light"
            />
            <p className="mt-6 max-w-[480px] text-lg leading-[1.55] text-hairline">
              {description}
            </p>
            <div className="mt-10 flex flex-col">
              {options.map((opt, i) => (
                <div
                  key={opt.label}
                  className={`flex items-center gap-5 border-t border-line-on-dark py-6 ${
                    i === options.length - 1 ? "border-b" : ""
                  }`}
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-graphite">
                    {opt.icon}
                  </span>
                  <div className="flex-1">
                    <div className="mb-1 text-xs uppercase tracking-[0.1em] text-mist">
                      {opt.label}
                    </div>
                    <div className="text-[17px] font-medium">{opt.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <ContactForm eyebrow={formEyebrow} title={formTitle} variant="dark" />
        </div>
      </Container>
    </section>
  );
}
