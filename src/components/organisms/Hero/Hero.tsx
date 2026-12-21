import Link from 'next/link'

import { buttonVariants } from '@/components/atoms/Button'
import { Icon } from '@/components/atoms/Icon'
import { Stat } from '@/components/molecules/Stat'
import { Status } from '@/components/molecules/Status'

// Medium buttons on mobile, large from lg up
const largeFromLg = 'lg:h-[60px] lg:gap-2.5 lg:px-[30px] lg:text-label-l'

export const Hero = () => (
    <section className="flex flex-col items-start pt-12 pb-14 lg:py-24">
        <Status>Open to full-time roles</Status>
        <h1 className="mt-5 text-[46px]/[50px] font-bold text-balance max-md:tracking-[-1.5px] md:text-display-l lg:mt-8 xl:text-display-xl">
            I design and build{' '}
            <span className="block w-fit bg-[linear-gradient(to_right_in_oklch,var(--color-volt),var(--color-tide)_40%,var(--color-ultra)_70%,var(--color-bloom))] bg-clip-text text-transparent">
                for the web.
            </span>
        </h1>
        <div className="mt-5 flex gap-5 max-lg:flex-col lg:mt-10 lg:items-end lg:gap-16">
            <p className="max-w-[560px] text-lead text-cream-300 lg:text-body-l">
                Designer and frontend developer working in Next.js, TypeScript
                and Drupal. Currently teaching computing at South Devon College.
            </p>
            <div className="flex shrink-0 flex-wrap gap-2.5 lg:gap-3">
                <Link
                    href="/contact"
                    className={buttonVariants({ className: largeFromLg })}
                >
                    Get in touch <Icon name="arrow-up-right" />
                </Link>
                <Link
                    href="/projects"
                    className={buttonVariants({
                        kind: 'secondary',
                        className: largeFromLg,
                    })}
                >
                    <span className="sm:hidden">Projects</span>
                    <span className="max-sm:hidden">View projects</span>
                    <Icon name="arrow-up-right" />
                </Link>
            </div>
        </div>
        <div className="mt-5 flex gap-5 max-md:flex-col md:gap-16 lg:mt-18 lg:gap-24">
            <Stat value="4+" caption="Years in industry" />
            <Stat
                kind="bloom"
                value="WCAG 2.1"
                caption="Accessibility built in"
            />
            <Stat kind="tide" value="BSc" caption="Internet Design, 2:1" />
        </div>
    </section>
)
