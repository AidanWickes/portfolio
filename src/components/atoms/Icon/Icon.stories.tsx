import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect } from 'storybook/test'

import { Icon } from './Icon'

const meta = {
    component: Icon,
    tags: ['autodocs'],
    args: { name: 'arrow-right' },
} satisfies Meta<typeof Icon>

export default meta

type Story = StoryObj<typeof meta>

export const ArrowRight: Story = {
    play: async ({ canvasElement }) => {
        const element = canvasElement.querySelector('svg')
        await expect(element).toHaveAttribute('aria-hidden', 'true')
    },
}

export const ArrowUpRight: Story = {
    args: { name: 'arrow-up-right' },
}
export const Github: Story = {
    args: { name: 'github' },
}
export const Mail: Story = {
    args: { name: 'mail' },
}
export const Sparkle: Story = {
    args: { name: 'sparkle' },
}

export const Labelled: Story = {
    args: { name: 'mail', 'aria-label': 'Email' },
    play: async ({ canvas }) => {
        await expect(canvas.getByRole('img', { name: 'Email' })).toBeVisible()
    },
}

export const AllIcons: Story = {
    render: () => (
        <div className="flex gap-4">
            <Icon name="arrow-right"></Icon>
            <Icon name="arrow-up-right"></Icon>
            <Icon name="github"></Icon>
            <Icon name="mail"></Icon>
            <Icon name="sparkle"></Icon>
        </div>
    ),
}
