import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect } from 'storybook/test'

import { Icon } from './Icon'

const meta = {
    component: Icon,
    tags: ['autodocs'],
    args: { name: 'arrow-up-right' },
} satisfies Meta<typeof Icon>

export default meta

type Story = StoryObj<typeof meta>

export const ArrowUpRight: Story = {
    play: async ({ canvasElement }) => {
        const element = canvasElement.querySelector('svg')
        await expect(element).toHaveAttribute('aria-hidden', 'true')
    },
}

export const Check: Story = {
    args: { name: 'check' },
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
            <Icon name="arrow-up-right" />
            <Icon name="check" />
            <Icon name="github" />
            <Icon name="mail" />
            <Icon name="sparkle" />
        </div>
    ),
}
