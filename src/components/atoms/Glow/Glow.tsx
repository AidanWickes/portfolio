import { cx } from 'cva'

/**
 * The blurred colour orbs behind the top of the inner pages. Place it inside a
 * `relative` parent. Dimmer below xl, where text sits on it and needs AA contrast.
 */
export const Glow = ({ className }: { className?: string }) => (
    <div
        aria-hidden
        className={cx(
            'pointer-events-none absolute inset-x-0 top-0 -z-10 *:absolute *:rounded-full *:opacity-40 md:*:opacity-25 xl:*:opacity-70',
            className
        )}
    >
        <div className="top-14 right-4 size-[315px] bg-bloom blur-[130px] lg:top-[116px] lg:right-24 lg:size-105" />
        <div className="top-[176px] -right-[35px] size-[225px] bg-tide blur-[110px] lg:top-[336px] lg:right-0 lg:size-75" />
        <div className="top-14 right-[30px] size-60 bg-ultra blur-[120px] lg:top-[396px] lg:right-[356px] lg:size-80" />
    </div>
)
