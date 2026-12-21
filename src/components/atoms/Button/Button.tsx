import { cva, type VariantProps } from 'cva'
import type { ComponentProps } from 'react'

export const buttonVariants = cva({
    base: 'relative isolate inline-flex cursor-pointer items-center rounded-full whitespace-nowrap before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] before:bg-current before:opacity-0 before:transition-opacity before:duration-350 before:ease-out-expo focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-volt disabled:pointer-events-none disabled:opacity-50 hocus:before:opacity-8 motion-safe:hocus:[&_[data-icon=arrow-up-right]]:-translate-y-[3px] [&_svg]:size-6 [&_svg]:transition-transform [&_svg]:duration-350 [&_svg]:ease-out-expo motion-safe:hocus:[&_svg]:translate-x-[3px]',
    variants: {
        kind: {
            primary: 'bg-volt text-ink-950 shadow-glow-volt',
            secondary: 'border border-cream-50/20 bg-cream-50/8 text-cream-50',
            ghost: 'px-1 text-cream-50 before:-inset-x-2.5 before:inset-y-1 [&_svg]:text-volt',
            inverse:
                'bg-ink-950 text-cream-50 shadow-glow-ink [&_svg]:text-volt',
        },
        size: {
            m: 'h-[48px] gap-2 py-3 text-label-m',
            l: 'h-[60px] gap-2.5 py-[18px] text-label-l',
        },
    },
    compoundVariants: [
        {
            kind: ['primary', 'secondary', 'inverse'],
            size: 'm',
            class: 'px-[22px]',
        },
        {
            kind: ['primary', 'secondary', 'inverse'],
            size: 'l',
            class: 'px-[30px]',
        },
    ],
    defaultVariants: { kind: 'primary', size: 'm' },
})

type ButtonProps = ComponentProps<'button'> &
    VariantProps<typeof buttonVariants>

export const Button = ({ kind, size, className, ...props }: ButtonProps) => (
    <button className={buttonVariants({ kind, size, className })} {...props} />
)
