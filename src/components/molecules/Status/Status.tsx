import { cva, cx, type VariantProps } from 'cva'
import type { ComponentProps } from 'react'

const dotVariants = cva({
    base: 'size-2 rounded-full bg-current shadow-[0_0_10px_1px]',
    variants: {
        kind: {
            available: 'text-volt',
            teaching: 'text-tide',
            away: 'text-ink-500',
        },
    },
    defaultVariants: { kind: 'available' },
})

type StatusProps = ComponentProps<'span'> & VariantProps<typeof dotVariants>

export const Status = ({
    kind,
    className,
    children,
    ...props
}: StatusProps) => (
    <span
        className={cx(
            'inline-flex items-center gap-2.5 rounded-full border border-cream-50/15 bg-cream-50/6 px-[13px] py-2 font-mono text-mono-s whitespace-nowrap text-cream-50 uppercase backdrop-blur-lg',
            className
        )}
        {...props}
    >
        <span className={dotVariants({ kind })} />
        {children}
    </span>
)
