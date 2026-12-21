'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, type ComponentProps } from 'react'

import { buttonVariants } from '@/components/atoms/Button'
import { Icon } from '@/components/atoms/Icon'
import { Status } from '@/components/molecules/Status'

import { Brand } from './Brand'
import { links } from './links'

const MenuButton = (props: ComponentProps<'button'>) => (
    <button
        type="button"
        className="flex size-11 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-full border border-cream-50/15 bg-cream-50/6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-volt"
        {...props}
    >
        <span className="h-0.5 w-[18px] bg-cream-50" />
        <span className="h-0.5 w-[18px] bg-cream-50" />
    </button>
)

export const MobileMenu = () => {
    const dialog = useRef<HTMLDialogElement>(null)
    const pathname = usePathname()
    const close = () => dialog.current?.close()

    // At lg the menu is hidden, but an open modal dialog would still block the page
    useEffect(() => {
        const desktop = matchMedia('(min-width: 64rem)')
        const closeOnDesktop = () => desktop.matches && dialog.current?.close()
        desktop.addEventListener('change', closeOnDesktop)
        return () => desktop.removeEventListener('change', closeOnDesktop)
    }, [])

    // Back and forward buttons change the page without clicking a menu link
    useEffect(() => {
        dialog.current?.close()
    }, [pathname])

    return (
        <>
            <MenuButton
                aria-label="Open menu"
                aria-haspopup="dialog"
                onClick={() => dialog.current?.showModal()}
            />
            <dialog
                ref={dialog}
                aria-label="Menu"
                className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-ink-950 px-6 py-4 text-cream-50"
            >
                <div className="flex items-center justify-between rounded-full p-[9px] surface-glass">
                    <Brand onClick={close} />
                    <MenuButton aria-label="Close menu" onClick={close} />
                </div>
                <nav aria-label="Main" className="pt-12">
                    <ul className="flex flex-col gap-1">
                        {links.map(({ href, label }, i) => (
                            <li key={href}>
                                <Link
                                    href={href}
                                    onClick={close}
                                    aria-current={
                                        pathname === href ? 'page' : undefined
                                    }
                                    className="group flex items-center justify-between rounded-lg py-1.5 focus-visible:outline-2 focus-visible:outline-volt aria-[current=page]:text-volt"
                                >
                                    <span className="text-[48px]/[56px] font-bold tracking-[-2px]">
                                        {label}
                                    </span>
                                    <span
                                        aria-hidden
                                        className="font-mono text-mono-s text-ink-500 group-aria-[current=page]:text-volt"
                                    >
                                        0{i + 1}
                                    </span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
                <div className="flex flex-col items-start gap-4 pt-8">
                    <Status>Open to full-time roles</Status>
                    <Link
                        href="/contact"
                        onClick={close}
                        className={buttonVariants({ size: 'l' })}
                    >
                        Get in touch <Icon name="arrow-up-right" />
                    </Link>
                </div>
            </dialog>
        </>
    )
}
