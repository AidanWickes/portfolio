import { cva, type VariantProps } from 'cva'
import type { ComponentProps } from 'react'

export const tagVariants = cva({
    base: 'inline-flex rounded-full px-3 py-[7px] font-mono text-mono-s uppercase',
    variants: {
        kind: {
            volt: 'bg-volt text-ink-950',
            ember: 'bg-ember text-ink-950',
            ultra: 'bg-ultra text-ink-950',
            bloom: 'bg-bloom text-ink-950',
            tide: 'bg-tide text-ink-950',
            outline: 'text-cream-50 inset-ring inset-ring-cream-50/30',
        },
    },
    defaultVariants: { kind: 'volt' },
})

type TagProps = ComponentProps<'span'> & VariantProps<typeof tagVariants>

export const Tag = ({ kind, className, ...props }: TagProps) => (
    <span className={tagVariants({ kind, className })} {...props} />
)
