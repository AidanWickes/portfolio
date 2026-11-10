"use client";
// PaintBackground — interactive "paint mixing" WebGPU canvas for the Hero.
// Layers: FlowingGradient (glossy palette ribbons) smeared by Liquify (cursor drags the paint
// like a palette knife), with InkFlow on top (cursor pours sand paint, hardLight-blended so it
// mixes into the ribbons rather than sitting on top like smoke).
// Tuned by eye against Marble/Swirl/Watercolor alternatives, which read as camo or grain.
// Decorative only (aria-hidden). The gradient stops drifting under prefers-reduced-motion.
// Without WebGPU the canvas stays transparent and the parent's CSS background shows instead.
import { useSyncExternalStore } from "react";
import { FlowingGradient, InkFlow, Liquify, Shader } from "shaders/react";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const query = matchMedia(REDUCED_MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

// Raw palette values: the shader runs on the GPU and can't read CSS variables.
const palette = {
  forest: "#14281d",
  fern: "#355834",
  olive: "#6e633d",
  sand: "#c2a878"
};

export function PaintBackground({ className }: { className?: string }) {
  const reduceMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => matchMedia(REDUCED_MOTION).matches,
    () => false
  );

  return (
    <div aria-hidden className={className}>
      <Shader className="h-full w-full" disableTelemetry>
        <Liquify intensity={18} stiffness={3} damping={2}>
          <FlowingGradient
            colorA={palette.forest}
            colorB={palette.fern}
            colorC={palette.olive}
            colorD={palette.sand}
            colorSpace="oklab"
            distortion={1.2}
            speed={reduceMotion ? 0 : 0.6}
          />
        </Liquify>
        <InkFlow
          colorMode="single"
          color={palette.sand}
          blendMode="hardLight"
          radius={0.4}
          curl={30}
          decay={0.4}
          momentum={0.85}
        />
      </Shader>
    </div>
  );
}
