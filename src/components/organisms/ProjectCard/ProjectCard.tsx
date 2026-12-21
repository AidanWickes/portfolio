import { cx } from 'cva'
import Link from 'next/link'

import { Icon } from '@/components/atoms/Icon'
import { Tag } from '@/components/atoms/Tag'

// Full class names, so Tailwind can find them
const accents = {
    ultra: { from: 'from-ultra', large: 'bg-bloom', small: 'bg-tide' },
    ember: { from: 'from-ember', large: 'bg-volt', small: 'bg-bloom' },
    volt: { from: 'from-volt', large: 'bg-tide', small: 'bg-ultra' },
    bloom: { from: 'from-bloom', large: 'bg-ultra', small: 'bg-ember' },
}

type ProjectCardProps = {
    accent?: keyof typeof accents
    /** Position in the list, shown as 01, 02… */
    index: number
    title: string
    description: string
    /** Label over the image, e.g. "Mobile app · Flutter" */
    type: string
    tags: string[]
    caption: string
    href: string
    linkLabel?: string
}

export const ProjectCard = ({
    accent = 'ultra',
    index,
    title,
    description,
    type,
    tags,
    caption,
    href,
    linkLabel = 'Read more',
}: ProjectCardProps) => {
    const { from, large, small } = accents[accent]

    return (
        <article className="group relative isolate rounded-card p-[11px] surface-card before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] before:bg-cream-50 before:opacity-0 before:transition-opacity before:duration-350 before:ease-out-expo hover:before:opacity-4 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-volt has-focus-visible:before:opacity-4">
            <div className="relative h-55 overflow-hidden rounded-[20px] sm:h-80">
                <div
                    aria-hidden
                    className={cx(
                        'absolute inset-0 bg-linear-to-br/oklch to-ink-800 [transition:scale_800ms_var(--ease-out-expo),filter_350ms_var(--ease-out-expo)] group-hover:brightness-110 group-hover:saturate-110 group-has-focus-visible:brightness-110 group-has-focus-visible:saturate-110 motion-safe:group-hover:scale-103 motion-safe:group-has-focus-visible:scale-103',
                        from
                    )}
                >
                    <div
                        className={cx(
                            'absolute -right-[8%] -bottom-[38%] aspect-square w-[56%] rounded-full blur-[60px]',
                            large
                        )}
                    />
                    <div
                        className={cx(
                            'absolute -top-[25%] -right-[4%] aspect-square w-[38%] rounded-full blur-[50px]',
                            small
                        )}
                    />
                    <p className="absolute bottom-0 left-5 text-[150px] leading-[0.8] font-bold tracking-[-10px] opacity-90 sm:left-6 sm:text-[220px]">
                        {String(index).padStart(2, '0')}
                    </p>
                </div>
                <p className="absolute top-4 left-4 rounded-full border border-cream-50/18 bg-ink-800/70 px-[11px] py-[7px] font-mono text-mono-s uppercase backdrop-blur-xl sm:left-5">
                    {type}
                </p>
            </div>
            <div className="flex flex-col gap-3.5 px-4 pt-6 pb-3">
                <ul className="flex flex-wrap gap-2">
                    {tags.map((tag, i) => (
                        <li key={tag} className="flex">
                            <Tag kind={i === 0 ? accent : 'outline'}>{tag}</Tag>
                        </li>
                    ))}
                </ul>
                <h3 className="text-[26px]/[32px] font-semibold tracking-[-0.5px] sm:text-heading-m">
                    {title}
                </h3>
                <p className="text-body-m text-cream-300">{description}</p>
                <div className="flex items-center justify-between gap-3">
                    <p className="font-mono text-mono-s text-ink-500 uppercase">
                        {caption}
                    </p>
                    {/* The link's ::after covers the card, so all of it is clickable */}
                    <Link
                        href={href}
                        aria-label={`${linkLabel}: ${title}`}
                        className="inline-flex h-12 items-center gap-2 px-1 text-label-m outline-none after:absolute after:inset-0 after:rounded-card"
                    >
                        {linkLabel}
                        <Icon
                            name="arrow-up-right"
                            className="text-volt transition-transform duration-350 ease-out-expo motion-safe:group-hover:translate-x-[3px] motion-safe:group-hover:-translate-y-[3px] motion-safe:group-has-focus-visible:translate-x-[3px] motion-safe:group-has-focus-visible:-translate-y-[3px]"
                        />
                    </Link>
                </div>
            </div>
        </article>
    )
}
