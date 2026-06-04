interface JsonLdProps {
  /** Een schema.org object (of array van objecten). */
  data: Record<string, unknown> | Record<string, unknown>[];
}

/**
 * Rendert schema.org structured data als <script type="application/ld+json">.
 * Server component — wordt per pagina ingeladen (zie docs/SEO.md).
 */
export default function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
