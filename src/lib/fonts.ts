// Site fonts (next/font). Shared by app/layout.tsx and .storybook/preview.ts.
// Host Grotesk = everything (font-sans), Geist Mono = small details like numbers and captions (font-mono).
import { Geist_Mono, Host_Grotesk } from "next/font/google";

const hostGrotesk = Host_Grotesk({
  variable: "--font-host-grotesk",
  subsets: ["latin"]
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"]
});

/** Apply to <html> so the font CSS variables are available everywhere. */
export const fontVariables = [hostGrotesk, geistMono]
  .map((font) => font.variable)
  .join(" ");
