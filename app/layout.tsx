import type { Metadata } from "next";

import { SiteHeader } from "@/components/03. organisms/SiteHeader/SiteHeader";
import { fontVariables } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: { template: "%s — Aidan Wickes", default: "Aidan Wickes" },
  description:
    "Aidan Wickes — computing lecturer and assessor at South Devon College."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fontVariables} h-full antialiased`}>
      <body className="relative flex min-h-full flex-col">
        <SiteHeader
          name="Aidan Wickes"
          tagline={["Lecturer,", "Assessor,", "& Teacher."]}
          status={["Currently teaching at", "South Devon College"]}
        />
        {children}
      </body>
    </html>
  );
}
