import { cva, type VariantProps } from 'cva'

const valueVariants = cva({
    base: 'text-[56px] leading-none font-bold tracking-[-2px]',
    variants: {
        kind: {
            volt: 'text-volt',
            bloom: 'text-bloom',
            tide: 'text-tide',
        },
    },
    defaultVariants: { kind: 'volt' },
})

type StatProps = VariantProps<typeof valueVariants> & {
    value: string
    caption: string
}

export const Stat = ({ kind, value, caption }: StatProps) => (
    <div className="flex flex-col gap-1">
        <p className={valueVariants({ kind })}>{value}</p>
        <p className="font-mono text-mono-s text-ink-500 uppercase">
            {caption}
        </p>
    </div>
)
