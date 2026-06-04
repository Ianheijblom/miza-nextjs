"use client";

import { useEffect } from "react";

import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    // In productie: hier naar een logging-service sturen.
    console.error(error);
  }, [error]);

  return (
    <section className="bg-paper py-24 md:py-32">
      <Container className="text-center">
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-mist">
          Er ging iets mis
        </p>
        <h1 className="text-4xl font-medium tracking-tight text-black md:text-5xl">
          Onverwachte fout.
        </h1>
        <p className="mx-auto mt-5 max-w-narrow text-lg text-steel">
          Probeer het opnieuw. Blijft de fout terugkomen, neem dan contact met
          ons op.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button variant="primary" onClick={reset}>
            Opnieuw proberen
          </Button>
          <Button href="/" variant="outline">
            Terug naar home
          </Button>
        </div>
      </Container>
    </section>
  );
}
