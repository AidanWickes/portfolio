import Link from 'next/link'

import { buttonVariants } from '@/components/atoms/Button'
import { Icon } from '@/components/atoms/Icon'

export const ContactCta = () => (
    <section className="relative flex flex-col items-start gap-5 rounded-[48px] bg-aurora p-7 text-ink-950 [--aurora-angle:144deg] lg:gap-6 lg:p-20 lg:[--aurora-angle:108deg]">
        <p className="font-mono text-mono-s uppercase">Hiring?</p>
        <h2 className="text-[40px]/[44px] font-bold tracking-[-2px] max-lg:max-w-[286px] lg:text-display-l">
            Let’s build something good.
        </h2>
        <p className="max-w-[560px] text-[17px]/[26px] text-ink-900 lg:text-body-l">
            I’m open to full-time design and frontend roles. Tell me about the
            team and what you’re building.
        </p>
        <div className="flex gap-3 max-sm:flex-col max-sm:items-start">
            <Link
                href="/contact"
                className={buttonVariants({ kind: 'inverse', size: 'l' })}
            >
                Get in touch <Icon name="mail" />
            </Link>
            <Link
                href="https://github.com/AidanWickes"
                className={buttonVariants({ kind: 'inverse', size: 'l' })}
            >
                GitHub <Icon name="github" />
            </Link>
        </div>
        <Icon
            name="sparkle"
            className="absolute top-6 right-7 size-16 rotate-14 min-[1440px]:top-20 min-[1440px]:right-[92px] min-[1440px]:size-60 [&_path]:[vector-effect:non-scaling-stroke]"
        />
    </section>
)
