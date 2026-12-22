import { Aurora } from '@/components/atoms/Aurora'
import { Footer } from '@/components/organisms/Footer'
import { Navbar } from '@/components/organisms/Navbar'
import fontVariables from '@/lib/fonts'
import '@/styles/globals.css'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { cx } from 'cva'
import type { Metadata } from 'next'
import type { ReactNode } from 'react'

// Vercel sets this at build time; social images need an absolute URL
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL

export const metadata: Metadata = {
    metadataBase: new URL(host ? `https://${host}` : 'http://localhost:3000'),
    title: {
        default: 'Aidan Wickes · Designer and frontend developer',
        template: '%s · Aidan Wickes',
    },
    description:
        'I’m Aidan Wickes, a designer and frontend developer in Devon building accessible, fast sites in Next.js, TypeScript and Drupal. Open to full-time roles.',
    openGraph: { siteName: 'Aidan Wickes', locale: 'en_GB', type: 'website' },
    twitter: { card: 'summary_large_image' },
}

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en-GB">
            <body
                className={cx(
                    'min-h-screen bg-ink-950 font-sans text-cream-50 antialiased',
                    fontVariables
                )}
            >
                <a
                    href="#main"
                    className="sr-only rounded-full bg-volt px-4 py-2 text-label-m text-ink-950 focus-ring focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2"
                >
                    Skip to content
                </a>
                {/* Clips the Aurora at the window edge and at the page bottom (short pages like the 404) */}
                <div className="isolate overflow-clip">
                    <div className="relative mx-auto max-w-[1440px] px-6 pt-4 lg:px-16 lg:pt-6">
                        <Aurora />
                        <Navbar />
                        <main id="main">{children}</main>
                        <Footer />
                    </div>
                </div>
                {/* Vercel's cookieless page views and Core Web Vitals; they only send on Vercel */}
                <Analytics />
                <SpeedInsights />
            </body>
        </html>
    )
}
