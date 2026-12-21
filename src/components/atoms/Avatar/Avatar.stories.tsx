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

export const Default: Story = {
    play: async ({ canvas }) => {
        await expect(canvas.getByText('AW')).toBeVisible()
    },
}
