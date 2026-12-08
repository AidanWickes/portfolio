import { cva, type VariantProps } from 'cva'
import type { ComponentProps } from 'react'

export const avatarVariants = cva({
    base: 'inline-flex items-center justify-center rounded-full bg-aurora font-sans font-bold tracking-[-0.5px] text-ink-950',
    variants: {
        size: {
            s: 'size-10 text-sm',
            m: 'size-14 text-xl',
            l: 'size-28 text-[40px]',
        },
    },
    defaultVariants: { size: 'm' },
})

type AvatarProps = ComponentProps<'div'> &
    VariantProps<typeof avatarVariants> & { name: string }

export const Avatar = ({ name, size, className, ...props }: AvatarProps) => (
    <div
        className={avatarVariants({ size, className })}
        role="img"
        aria-label={name}
        {...props}
    >
        <span aria-hidden>
            {name
                .split(' ')
                .map((w) => w[0])
                .join('')}
        </span>
    </div>
)
