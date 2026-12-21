import { cva, type VariantProps } from 'cva'
import type { ComponentProps } from 'react'

export const buttonVariants = cva({
    base: 'veil relative isolate inline-flex cursor-pointer items-center rounded-full whitespace-nowrap focus-ring disabled:pointer-events-none disabled:opacity-50 hocus:before:opacity-8 motion-safe:hocus:[&_[data-icon=arrow-up-right]]:-translate-y-[3px] [&_svg]:size-6 [&_svg]:transition-transform [&_svg]:duration-350 [&_svg]:ease-out-expo motion-safe:hocus:[&_svg]:translate-x-[3px]',
    variants: {
        kind: {
            primary: 'bg-volt text-ink-950 shadow-glow-volt',
            secondary: 'border border-cream-50/20 bg-cream-50/8 text-cream-50',
            inverse:
                'bg-ink-950 text-cream-50 shadow-glow-ink [&_svg]:text-volt',
        },
        size: {
            m: 'h-[48px] gap-2 px-[22px] py-3 text-label-m',
            l: 'h-[60px] gap-2.5 px-[30px] py-[18px] text-label-l',
        },
    },
    defaultVariants: { kind: 'primary', size: 'm' },
})

type ButtonProps = ComponentProps<'button'> &
    VariantProps<typeof buttonVariants>

export const Button = ({ kind, size, className, ...props }: ButtonProps) => (
    <button className={buttonVariants({ kind, size, className })} {...props} />
)
