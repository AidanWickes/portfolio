import type { Preview } from '@storybook/nextjs-vite'
import React from 'react'
import fontVariables from '../src/lib/fonts'
import '../src/styles/globals.css'

const preview: Preview = {
    parameters: {
        controls: {
            matchers: {
                color: /(background|color)$/i,
                date: /Date$/i,
            },
        },
        a11y: {
            test: 'error',
        },
        viewport: {
            options: {
                desktop: {
                    name: 'Desktop',
                    styles: { width: '1440px', height: '900px' },
                },
                mobile: {
                    name: 'Mobile',
                    styles: { width: '390px', height: '844px' },
                },
            },
        },
    },

    decorators: [
        (Story) => (
            <div
                className={`bg-ink-950 p-6 font-sans text-cream-50 ${fontVariables}`}
            >
                <Story />
            </div>
        ),
    ],
}

export default preview
