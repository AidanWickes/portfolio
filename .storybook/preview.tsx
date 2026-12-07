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
    },

    decorators: [
        (Story) => (
            <div className={`font-sans ${fontVariables}`}>
                <Story />
            </div>
        ),
    ],
}

export default preview
