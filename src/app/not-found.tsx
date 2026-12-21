import type { Metadata } from 'next'
import Link from 'next/link'

import { buttonVariants } from '@/components/atoms/Button'
import { Icon } from '@/components/atoms/Icon'

export const metadata: Metadata = { title: 'Page not found' }

export default function NotFound() {
    return (
        // Tall enough that the footer clears the Aurora, where its grey text keeps AA contrast
        <div className="flex min-h-150 flex-col items-start gap-5 pt-14 pb-20 lg:min-h-200 lg:gap-6 lg:pt-30 lg:pb-30">
            <h1 className="text-shimmer w-fit text-display-m text-balance lg:text-display-l xl:text-display-xl">
                Page not found.
            </h1>
            <p className="max-w-[540px] text-lead text-cream-300 lg:text-body-l">
                That link doesn’t go anywhere. Try the home page instead.
            </p>
            <Link href="/" className={buttonVariants({ size: 'l' })}>
                Back to home <Icon name="arrow-up-right" />
            </Link>
        </div>
    )
}
