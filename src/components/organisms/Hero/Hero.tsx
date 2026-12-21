import Link from 'next/link'

import { buttonVariants } from '@/components/atoms/Button'
import { Icon } from '@/components/atoms/Icon'
import { Stat } from '@/components/molecules/Stat'
import { Status } from '@/components/molecules/Status'

// Medium buttons on mobile, large from lg up
const largeFromLg = 'lg:h-[60px] lg:gap-2.5 lg:px-[30px] lg:text-label-l'

export const Hero = () => (
    <section className="relative flex flex-col items-start pt-12 pb-14 lg:py-24">
        {/* Dimmer below xl, where the text sits on the glow and needs AA contrast */}
        <div
            aria-hidden
            className="absolute inset-0 -z-10 *:absolute *:rounded-full *:opacity-40 md:*:opacity-25 xl:*:opacity-70"
        >
            <div className="top-0 right-1.5 size-60 bg-ultra blur-[100px] lg:top-10 lg:-right-22 lg:size-105 lg:blur-[140px]" />
            <div className="top-45 -right-2 size-[315px] bg-bloom blur-[100px] lg:top-[250px] lg:-right-27 lg:size-75 lg:blur-[120px]" />
            <div className="top-30 -right-15 size-[225px] bg-tide blur-[100px] lg:hidden" />
            <div className="top-[450px] right-[82px] size-55 bg-ember blur-[110px] max-xl:hidden" />
            <div className="top-15 -right-10 size-35 bg-volt blur-[90px] max-lg:hidden" />
        </div>
        <Status>Open to full-time roles</Status>
        <h1 className="mt-5 text-[46px]/[50px] font-bold text-balance max-md:tracking-[-1.5px] md:text-display-l lg:mt-8 xl:text-display-xl">
            I design and build{' '}
            <span className="block w-fit bg-[linear-gradient(to_right_in_oklch,var(--color-volt),var(--color-tide)_40%,var(--color-ultra)_70%,var(--color-bloom))] bg-clip-text text-transparent">
                for the web.
            </span>
        </h1>
        <div className="mt-5 flex gap-5 max-lg:flex-col lg:mt-10 lg:items-end lg:gap-16">
            <p className="max-w-[560px] text-[17px]/[26px] text-cream-300 lg:text-body-l">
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
