"use client";
// LightTrail — interactive WebGPU light trail for the home Hero (always on a black canvas).
// Layers, inside a Glow bloom: SolidColor base, a thin rainbow InkFlow with curl 0 (smooth,
// glossy ribbons that drift and fade) and a short white CursorTrail for the white-hot head.
// Both trails add light (linearDodge). Brightness softened on request: the glow only blooms
// brighter areas (threshold 0.2) and the white head is faint (opacity 0.35).
// Tuned by eye against helloshivam.com: curl > 0 or a big radius gives smoky edges; a wide
// low-opacity "wash" InkFlow showed the canvas edges; CursorTrail colour stops only drew a blob.
// Decorative only (aria-hidden). Without WebGPU the canvas stays transparent and the
// Hero's CSS glow shows instead.
import { CursorTrail, Glow, InkFlow, Shader, SolidColor } from "shaders/react";

export const TRAIL_BACKGROUND = "#000000";

export function LightTrail({ className }: { className?: string }) {
  return (
    <div aria-hidden className={className}>
      <Shader className="h-full w-full" disableTelemetry>
        <Glow intensity={1.1} threshold={0.2} size={72}>
          <SolidColor color={TRAIL_BACKGROUND} />
          <InkFlow
            colorMode="rainbow"
            colorSpeed={1.2}
            blendMode="linearDodge"
            radius={0.09}
            force={1.6}
            curl={0}
            decay={0.5}
            momentum={0.97}
          />
          <CursorTrail
            colorA="#ffffff"
            colorB="#ffffff"
            radius={0.4}
            length={0.25}
            shrink={1}
            softness={1}
            blendMode="linearDodge"
            opacity={0.35}
          />
        </Glow>
      </Shader>
    </div>
  );
}
