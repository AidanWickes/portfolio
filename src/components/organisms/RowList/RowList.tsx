type RowListProps = {
    title: string
    /** Small caption at the right of the header, e.g. "04 Chapters". Desktop only */
    meta?: string
    rows: { key: string; title: string; detail: string }[]
    className?: string
}

/** A titled list of hairline-separated rows: key and title on the left, detail on the right */
export const RowList = ({ title, meta, rows, className }: RowListProps) => (
    <section className={className}>
        <div className="flex items-end justify-between gap-6 pb-3 lg:pb-8">
            <h2 className="text-[40px]/[44px] font-bold tracking-[-2px] lg:text-display-l">
                {title}
            </h2>
            {meta && (
                <p className="font-mono text-mono-s text-ink-500 uppercase max-lg:hidden">
                    {meta}
                </p>
            )}
        </div>
        <ul className="flex flex-col gap-3 lg:gap-0">
            {rows.map((row) => (
                <li
                    key={row.key}
                    className="flex flex-col gap-1.5 border-t border-ink-700 py-5 lg:min-h-24 lg:flex-row lg:items-center lg:gap-0 lg:py-7"
                >
                    <p className="font-mono text-mono-s text-volt uppercase lg:w-32 lg:shrink-0 xl:w-50">
                        {row.key}
                    </p>
                    <p className="text-[24px]/[30px] font-semibold tracking-[-0.5px] lg:shrink-0 lg:text-heading-m">
                        {row.title}
                    </p>
                    <p className="text-body-m text-cream-300 lg:ml-auto lg:pl-8 lg:text-right">
                        {row.detail}
                    </p>
                </li>
            ))}
        </ul>
    </section>
)
