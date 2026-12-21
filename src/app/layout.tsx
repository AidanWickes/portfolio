import { Aurora } from '@/components/atoms/Aurora'
import { Footer } from '@/components/organisms/Footer'
import { Navbar } from '@/components/organisms/Navbar'
import fontVariables from '@/lib/fonts'
import '@/styles/globals.css'
import { cx } from 'cva'
import type { Metadata } from 'next'
import type { ReactNode } from 'react'

// Descriptions come in Phase 5, with the copy in CONTENT.md
export const metadata: Metadata = {
    title: {
        default: 'Aidan Wickes · Designer and frontend developer',
        template: '%s · Aidan Wickes',
    },
}

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en">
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
                {/* Clips the glows at the window edge, not at the 1440 column */}
                <div className="isolate overflow-x-clip">
                    <div className="relative mx-auto max-w-[1440px] px-6 pt-4 lg:px-16 lg:pt-6">
                        <Aurora />
                        <Navbar />
                        <main id="main">{children}</main>
                        <Footer />
                    </div>
                </div>
            </body>
        </html>
    )
}
