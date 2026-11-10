"use client";
// LightTrail — interactive WebGPU light trail for the home Hero (always on a near-black canvas).
// Layers, inside a Glow bloom: SolidColor base, InkFlow (rainbow fluid ribbons that drift and fade)
// and a short white CursorTrail on top for the white-hot head. Both trails add light (linearDodge).
// Tuned by eye in screenshots: higher radius/lower decay fills the screen with smoke;
// ChromaticAberration made the edges blocky, so it's left out.
// Decorative only (aria-hidden). Without WebGPU the canvas stays transparent and the
// Hero's CSS glow shows instead.
import { CursorTrail, Glow, InkFlow, Shader, SolidColor } from "shaders/react";

export const TRAIL_BACKGROUND = "#0b0b0b";

export function LightTrail({ className }: { className?: string }) {
  return (
    <div aria-hidden className={className}>
      <Shader className="h-full w-full" disableTelemetry>
        <Glow intensity={1.8} threshold={0.05} size={72}>
          <SolidColor color={TRAIL_BACKGROUND} />
          <InkFlow
            colorMode="rainbow"
            colorSpeed={1.5}
            blendMode="linearDodge"
            radius={0.28}
            force={0.9}
            curl={8}
            decay={0.9}
            momentum={0.85}
          />
          <CursorTrail
            colorA="#ffffff"
            colorB="#ff2bd6"
            radius={0.7}
            length={0.35}
            shrink={1}
            softness={1}
            colorSpace="oklch"
            blendMode="linearDodge"
          />
        </Glow>
      </Shader>
    </div>
  );
}
