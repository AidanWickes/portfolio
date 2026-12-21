import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { Glow } from './Glow'

const meta = {
    component: Glow,
    tags: ['autodocs'],
    decorators: [
        (Story) => (
            <div className="relative isolate -m-6 h-[800px] overflow-clip">
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof Glow>

export default meta

type Story = StoryObj<typeof meta>

export const Desktop: Story = { globals: { viewport: { value: 'desktop' } } }

export const Mobile: Story = { globals: { viewport: { value: 'mobile' } } }
