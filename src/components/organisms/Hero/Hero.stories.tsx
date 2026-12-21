import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect } from 'storybook/test'

import { Hero } from './Hero'

const meta = {
    component: Hero,
    tags: ['autodocs'],
    parameters: { nextjs: { appDirectory: true } },
    decorators: [
        (Story) => (
            <div className="isolate -m-6 overflow-clip p-6 lg:px-16">
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof Hero>

export default meta

type Story = StoryObj<typeof meta>

export const Desktop: Story = {
    globals: { viewport: { value: 'desktop' } },
    play: async ({ canvas }) => {
        await expect(
            canvas.getByRole('heading', {
                level: 1,
                name: 'I design and build for the web.',
            })
        ).toBeVisible()
    },
}

export const Mobile: Story = {
    globals: { viewport: { value: 'mobile' } },
}
