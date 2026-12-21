import type { ReactNode } from 'react'
import { ViewTransition } from 'react'

// Remounts on every navigation, so the page content fades out and the new page rises in (globals.css)
export default function Template({ children }: { children: ReactNode }) {
    return (
        <ViewTransition enter="page-in" exit="page-out" default="none">
            {children}
        </ViewTransition>
    )
}
