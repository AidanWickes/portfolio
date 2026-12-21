import { cx } from 'cva'
import type { ReactNode } from 'react'

type FactsCardProps = {
    facts: { label: string; value: string }[]
    /** Shown under the facts, e.g. a Status */
    children?: ReactNode
    className?: string
}

export const FactsCard = ({ facts, children, className }: FactsCardProps) => (
    <div
        className={cx(
            'flex flex-col items-start gap-3 rounded-card border border-cream-50/18 bg-ink-950/55 p-6 backdrop-blur-[24px] backdrop-saturate-130 lg:gap-5 lg:p-8 xl:bg-ink-950/85',
            className
        )}
    >
        <dl className="grid gap-3 lg:gap-5">
            {facts.map(({ label, value }) => (
                <div key={label} className="grid gap-3 lg:gap-5">
                    <dt className="font-mono text-mono-s text-ink-500 uppercase">
                        {label}
                    </dt>
                    <dd className="text-[24px]/[30px] font-semibold tracking-[-0.5px] lg:text-heading-m">
                        {value}
                    </dd>
                </div>
            ))}
        </dl>
        {children}
    </div>
)
