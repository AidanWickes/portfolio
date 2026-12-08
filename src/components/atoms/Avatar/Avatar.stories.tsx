import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect } from 'storybook/test'

import { Avatar } from './Avatar'

const meta = {
    component: Avatar,
    tags: ['autodocs'],
    args: { name: 'Aidan Wickes' },
} satisfies Meta<typeof Avatar>

export default meta

type Story = StoryObj<typeof meta>

export const Small: Story = {
    args: { size: 's' },
    play: async ({ canvas }) => {
        await expect(
            canvas.getByRole('img', { name: 'Aidan Wickes' })
        ).toBeVisible()
    },
}

export const Medium: Story = {
    args: { size: 'm' },
}

export const Large: Story = {
    args: { size: 'l' },
}
