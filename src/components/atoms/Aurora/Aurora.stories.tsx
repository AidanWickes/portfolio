import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect } from 'storybook/test'

import { Aurora } from './Aurora'

const meta = {
    component: Aurora,
    tags: ['autodocs'],
    decorators: [
        (Story) => (
            <div className="relative isolate -m-6 h-[1000px] overflow-clip">
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof Aurora>

export default meta

type Story = StoryObj<typeof meta>

export const Desktop: Story = {
    globals: { viewport: { value: 'desktop' } },
    play: async ({ canvasElement }) => {
        await expect(canvasElement.querySelector('canvas')).toHaveAttribute(
            'aria-hidden',
            'true'
        )
    },
}

export const Mobile: Story = { globals: { viewport: { value: 'mobile' } } }
