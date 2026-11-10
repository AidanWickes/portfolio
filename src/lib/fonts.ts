// Site fonts (next/font). Shared by app/layout.tsx and .storybook/preview.ts.
// Fraunces = headings (font-serif), Geist = body (font-sans), Geist Mono = labels/buttons (font-mono).
import { Fraunces, Geist, Geist_Mono } from "next/font/google";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz"]
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"]
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"]
});

/** Apply to <html> so the font CSS variables are available everywhere. */
export const fontVariables = [fraunces, geistSans, geistMono]
  .map((font) => font.variable)
  .join(" ");
