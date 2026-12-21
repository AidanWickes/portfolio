import Link from 'next/link'

import { buttonVariants } from '@/components/atoms/Button'
import { Icon } from '@/components/atoms/Icon'
import { NavLink } from '@/components/molecules/NavLink'
import { Status } from '@/components/molecules/Status'

import { Brand } from './Brand'
import { links } from './links'
import { MobileMenu } from './MobileMenu'

export const Navbar = () => (
    <header className="relative z-10 flex items-center justify-between rounded-full p-[9px] surface-glass lg:p-[11px]">
        <Brand />
        <nav aria-label="Main" className="max-lg:hidden">
            <ul className="flex gap-1">
                {links.map(({ href, label }) => (
                    <li key={href}>
                        <NavLink href={href}>{label}</NavLink>
                    </li>
                ))}
            </ul>
        </nav>
        <div className="flex items-center gap-3 max-lg:hidden">
            <Status className="max-xl:hidden">Open to full-time roles</Status>
            <Link href="/contact" className={buttonVariants()}>
                Get in touch <Icon name="arrow-up-right" />
            </Link>
        </div>
        <div className="lg:hidden">
            <MobileMenu />
        </div>
    </header>
)
