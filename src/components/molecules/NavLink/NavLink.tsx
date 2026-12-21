'use client'

import { cva } from 'cva'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { ComponentProps } from 'react'

export const navLinkVariants = cva({
    base: 'veil relative isolate inline-flex h-[39px] items-center rounded-full px-[18px] text-label-m focus-ring',
    variants: {
        active: {
            // One name for whichever link is active, so a view transition slides the pill (globals.css)
            true: 'bg-cream-50 text-ink-950 [view-transition-name:nav-pill]',
            false: 'text-cream-50 hocus:before:opacity-8',
        },
    },
})

type NavLinkProps = Omit<ComponentProps<typeof Link>, 'href'> & { href: string }

export const NavLink = ({ href, className, ...props }: NavLinkProps) => {
    const active = usePathname() === href

    return (
        <Link
            href={href}
            aria-current={active ? 'page' : undefined}
            className={navLinkVariants({ active, className })}
            {...props}
        />
    )
}
