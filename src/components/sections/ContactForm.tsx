"use client";

import { useState } from "react";

import { cn } from "@/lib/utils/cn";

type FieldKey =
  | "naam"
  | "telefoon"
  | "email"
  | "plaats"
  | "projectType"
  | "bericht";

interface ContactFormProps {
  eyebrow: string;
  title: string;
  variant?: "dark" | "light";
  fields?: FieldKey[];
  projectTypes?: string[];
  successMessage?: string;
}

const DEFAULT_FIELDS: FieldKey[] = [
  "naam",
  "telefoon",
  "email",
  "projectType",
  "bericht",
];

const DEFAULT_PROJECT_TYPES = [
  "Particulier: Aanbouw of uitbouw",
  "Particulier: Dakopbouw of dakkapel",
  "Particulier: Renovatie",
  "Particulier: Nieuwbouw",
  "Zakelijk: Transformatie of splitsing",
  "Zakelijk: Onderhoud of MJOP",
  "Anders",
];

/**
 * Contactformulier — donkere variant (CTA-sectie) of lichte variant (contactpagina).
 * Bron: index.html .cta-form + styles.css .cta-form / .form-light.
 * Submit logt voorlopig naar console (echte /api/contact volgt in fase 6).
 */
export default function ContactForm({
  eyebrow,
  title,
  variant = "dark",
  fields = DEFAULT_FIELDS,
  projectTypes = DEFAULT_PROJECT_TYPES,
  successMessage = "Bedankt, we nemen binnen één werkdag contact op.",
}: ContactFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const isLight = variant === "light";

  const inputClass = cn(
    "w-full rounded-lg border px-4 py-3.5 text-sm transition-colors focus:outline-none",
    isLight
      ? "border-line bg-paper text-black placeholder:text-mist focus:border-black"
      : "border-line-on-dark bg-black/30 text-paper placeholder:text-mist focus:border-paper",
  );

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    // TODO fase 6: POST naar /api/contact (Resend).
    console.log("Contactformulier ingediend:", data);
    setSubmitted(true);
  }

  const has = (f: FieldKey) => fields.includes(f);

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        "rounded-2xl p-7 md:p-10",
        isLight ? "border border-line bg-snow" : "bg-graphite",
      )}
    >
      <div
        className={cn(
          "mb-3.5 text-xs font-medium uppercase tracking-[0.2em]",
          isLight ? "text-steel" : "text-mist",
        )}
      >
        {eyebrow}
      </div>
      <h3
        className={cn(
          "mb-7 text-[26px] font-medium leading-[1.2] tracking-[-0.015em]",
          isLight ? "text-black" : "text-paper",
        )}
      >
        {title}
      </h3>

      {submitted ? (
        <p
          className={cn(
            "rounded-lg border p-4 text-sm",
            isLight
              ? "border-line bg-paper text-black"
              : "border-line-on-dark bg-black/30 text-paper",
          )}
          role="status"
        >
          {successMessage}
        </p>
      ) : (
        <>
          {(has("naam") || has("telefoon")) && (
            <div className="mb-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {has("naam") && (
                <input
                  type="text"
                  name="naam"
                  placeholder="Naam"
                  required
                  className={inputClass}
                />
              )}
              {has("telefoon") && (
                <input
                  type="tel"
                  name="telefoon"
                  placeholder="Telefoon"
                  className={inputClass}
                />
              )}
            </div>
          )}
          {has("email") && (
            <div className="mb-3">
              <input
                type="email"
                name="email"
                placeholder="E-mailadres"
                required
                className={inputClass}
              />
            </div>
          )}
          {has("plaats") && (
            <div className="mb-3">
              <input
                type="text"
                name="plaats"
                placeholder="Plaats"
                className={inputClass}
              />
            </div>
          )}
          {has("projectType") && (
            <div className="mb-3">
              <select
                name="projectType"
                required
                defaultValue=""
                className={inputClass}
              >
                <option value="" disabled>
                  Type project (selecteer)
                </option>
                {projectTypes.map((pt) => (
                  <option key={pt}>{pt}</option>
                ))}
              </select>
            </div>
          )}
          {has("bericht") && (
            <div className="mb-3">
              <textarea
                name="bericht"
                placeholder="Vertel kort wat je in gedachten hebt..."
                className={cn(inputClass, "min-h-[100px] resize-y")}
              />
            </div>
          )}
          <button
            type="submit"
            className={cn(
              "mt-2 w-full rounded-lg px-4 py-4 text-sm font-semibold transition-all hover:-translate-y-px",
              isLight
                ? "bg-black text-paper hover:bg-graphite"
                : "bg-accent-yellow-bright text-graphite shadow-cta hover:bg-accent-yellow hover:text-snow hover:shadow-cta-hover",
            )}
          >
            Verstuur aanvraag →
          </button>
        </>
      )}
    </form>
  );
}
