import { cva, type VariantProps } from 'cva'
import type { ComponentProps } from 'react'

export const buttonVariants = cva({
    base: [
        'inline-flex cursor-pointer items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-volt disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-6',
        'transition duration-200 ease-out motion-reduce:transition-none [&_svg]:transition [&_svg]:duration-200 [&_svg]:ease-out',
        'motion-safe:hover:[&_[data-icon=arrow-up-right]]:-translate-y-0.5 motion-safe:hover:[&_svg]:translate-x-0.5',
    ],
    variants: {
        kind: {
            primary:
                'bg-volt text-ink-950 shadow-glow-volt hover:shadow-glow-volt-hover motion-safe:hover:-translate-y-0.5',
            secondary:
                'border border-cream-50/20 bg-cream-50/8 text-cream-50 hover:border-cream-50/40 hover:bg-cream-50/14',
            ghost: 'px-1 text-cream-50 hover:text-volt [&_svg]:text-volt',
            inverse:
                'bg-ink-950 text-cream-50 shadow-glow-ink hover:bg-ink-800 hover:shadow-glow-ink-hover motion-safe:hover:-translate-y-0.5 [&_svg]:text-volt',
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
