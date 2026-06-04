import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

export default function NotFound() {
  return (
    <section className="bg-paper py-24 md:py-32">
      <Container className="text-center">
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-mist">
          404
        </p>
        <h1 className="text-4xl font-medium tracking-tight text-black md:text-5xl">
          Deze pagina bestaat niet.
        </h1>
        <p className="mx-auto mt-5 max-w-narrow text-lg text-steel">
          De pagina die je zoekt is verplaatst of bestaat niet meer. Ga terug
          naar de homepage of neem contact met ons op.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button href="/" variant="primary">
            Terug naar home
          </Button>
          <Button href="/contact" variant="outline">
            Contact opnemen
          </Button>
        </div>
      </Container>
    </section>
  );
}
