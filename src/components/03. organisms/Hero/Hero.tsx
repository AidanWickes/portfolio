// Hero — full-viewport home opener: the interactive LightTrail canvas, always dark in both themes.
// The visible name lives in the SiteHeader; the h1 here is screen-reader only so the page
// still has a proper heading. A faint CSS glow shows when WebGPU is unavailable.
import { LightTrail, TRAIL_BACKGROUND } from "./LightTrail";

export interface HeroProps {
  title: string;
}

export function Hero({ title }: HeroProps) {
  return (
    <section
      className="relative isolate h-svh overflow-hidden bg-[radial-gradient(circle_at_60%_55%,#3b1d4a,transparent_45%)]"
      style={{ backgroundColor: TRAIL_BACKGROUND }}
    >
      <h1 className="sr-only">{title}</h1>
      <LightTrail className="absolute inset-0 -z-10" />
    </section>
  );
}
