import Link from 'next/link'
import type { ComponentProps } from 'react'

import { Avatar } from '@/components/atoms/Avatar'

export const Brand = (props: Omit<ComponentProps<typeof Link>, 'href'>) => (
    <Link
        href="/"
        className="inline-flex items-center gap-3 rounded-full pr-3 text-label-l focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-volt"
        {...props}
    >
        <Avatar name="Aidan Wickes" size="s" aria-hidden />
        Aidan Wickes
    </Link>
)
