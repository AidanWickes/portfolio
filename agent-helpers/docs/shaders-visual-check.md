# Visually checking `shaders` (WebGPU) components

Shader output can't be judged from code — screenshot it. Headless shell has no WebGPU; use headed Chromium.

```js
// run from the repo root (needs the `playwright` devDependency); start `npx next dev -p 3124` first
import { chromium } from "playwright";
const browser = await chromium.launch({
  executablePath: process.env.EXE, // a Chromium under ~/Library/Caches/ms-playwright/chromium-*/…/MacOS/*
  headless: false,
  args: ["--enable-unsafe-webgpu"] // or ["--disable-features=WebGPU", "--disable-gpu"] to test the CSS fallback
});
const page = await browser.newPage({
  viewport: { width: 1280, height: 800 },
  colorScheme: "dark"
});
await page.goto("http://localhost:3124/", { waitUntil: "networkidle" });
await page.waitForTimeout(2500);
// simulate a brush stroke for pointer-driven shaders (Liquify, InkFlow)
for (let i = 0; i <= 50; i++)
  await page.mouse.move(200 + i * 18, 280 + Math.sin(i / 7) * 140, {
    steps: 2
  });
await page.screenshot({ path: "out.png" });
```

- Component props + defaults: `node_modules/shaders/dist/core/shaders/<Name>/index.d.ts`.
- Effects (Liquify, Watercolor) wrap children: `<Liquify><FlowingGradient /></Liquify>`.
- To compare variants, render several `<Shader>`s in a temporary `app/lab/page.tsx` grid; delete it and `.next/` after (stale route types break `tsc`).
- Hero tuning notes (LightTrail): big InkFlow radius or low decay fills the screen with smoke; ChromaticAberration makes edges blocky. Small radius (~0.28), decay ~0.9, curl ~8, a white CursorTrail head and Glow(size 72) match the reference. Earlier paint version: Marble read as camo, FlowingGradient + Liquify read as paint.
