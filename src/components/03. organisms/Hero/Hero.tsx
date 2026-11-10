// Hero — full-viewport opener: interactive paint-mixing shader with the name in a solid slab.
// The slab (solid background + 2px border) keeps the h1 readable over any paint colour.
// Fallback when WebGPU is unavailable: CSS radial "paint blobs" in the palette.
import Container from "@/components/01. atoms/Container/Container";
import { Heading } from "@/components/01. atoms/typography/Heading/Heading";

import { PaintBackground } from "./PaintBackground";

export interface HeroProps {
  name: string;
}

export function Hero({ name }: HeroProps) {
  return (
    <section className="relative isolate flex min-h-svh items-end overflow-hidden border-b-2 border-foreground bg-forest bg-[radial-gradient(circle_at_25%_30%,var(--sand),transparent_35%),radial-gradient(circle_at_75%_65%,var(--fern),transparent_45%),radial-gradient(circle_at_55%_20%,var(--olive),transparent_30%)]">
      <PaintBackground className="absolute inset-0 -z-10" />
      <Container className="pointer-events-none pb-10 sm:pb-16">
        <Heading
          as="h1"
          className="pointer-events-auto inline-block border-2 border-foreground bg-background px-4 py-3 sm:px-6"
        >
          {name}
        </Heading>
      </Container>
    </section>
  );
}
