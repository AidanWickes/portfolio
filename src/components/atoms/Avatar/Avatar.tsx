/** Initials on the aurora gradient. Decorative: show the name next to it */
export const Avatar = ({ name }: { name: string }) => (
    <div
        aria-hidden
        className="inline-flex size-10 items-center justify-center rounded-full bg-aurora text-sm font-bold tracking-[-0.5px] text-ink-950"
    >
        {name
            .split(' ')
            .map((word) => word[0])
            .join('')}
    </div>
)
