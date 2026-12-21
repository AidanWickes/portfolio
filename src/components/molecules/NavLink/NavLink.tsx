'use client'

import { cva } from 'cva'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { ComponentProps } from 'react'

export const navLinkVariants = cva({
    base: 'relative isolate inline-flex h-[39px] items-center rounded-full px-[18px] text-label-m before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] before:bg-current before:opacity-0 before:transition-opacity before:duration-350 before:ease-out-expo focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-volt',
    variants: {
        active: {
            true: 'bg-cream-50 text-ink-950',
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
