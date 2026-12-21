import { cx } from 'cva'
import type { ComponentProps } from 'react'

export const Status = ({
    className,
    children,
    ...props
}: ComponentProps<'span'>) => (
    <span
        className={cx(
            'inline-flex items-center gap-2.5 rounded-full border border-cream-50/15 bg-cream-50/6 px-[13px] py-2 font-mono text-mono-s whitespace-nowrap text-cream-50 uppercase backdrop-blur-lg',
            className
        )}
        {...props}
    >
        <span className="size-2 rounded-full bg-current text-volt shadow-[0_0_10px_1px]" />
        {children}
    </span>
)
