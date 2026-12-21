import { cva } from 'cva'
import Link from 'next/link'
import type { ComponentProps } from 'react'

import { Icon } from '@/components/atoms/Icon'

export const textLinkVariants = cva({
    base: 'relative inline-flex items-center gap-1.5 font-mono text-mono-s text-cream-50 uppercase focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-volt',
    variants: {
        arrow: {
            true: '[&_svg]:size-3.5 [&_svg]:text-volt [&_svg]:transition-transform [&_svg]:duration-350 [&_svg]:ease-out-expo motion-safe:hocus:[&_svg]:translate-x-[2px] motion-safe:hocus:[&_svg]:-translate-y-[2px]',
            false: 'after:absolute after:inset-x-0 after:-bottom-[3px] after:h-[1.5px] after:origin-right after:scale-x-0 after:bg-current after:duration-350 after:ease-out-expo motion-safe:after:transition-transform hocus:after:origin-left hocus:after:scale-x-100',
        },
    },
    defaultVariants: { arrow: false },
})

type TextLinkProps = ComponentProps<typeof Link> & { arrow?: boolean }

export const TextLink = ({
    arrow = false,
    className,
    children,
    ...props
}: TextLinkProps) => (
    <Link className={textLinkVariants({ arrow, className })} {...props}>
        {children}
        {arrow && <Icon name="arrow-up-right" />}
    </Link>
)
