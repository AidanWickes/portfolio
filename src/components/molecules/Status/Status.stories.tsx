import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { Status } from './Status'

const meta = {
    component: Status,
    tags: ['autodocs'],
    args: { children: 'Open to full-time roles' },
} satisfies Meta<typeof Status>

export default meta

type Story = StoryObj<typeof meta>

export const Available: Story = {}
