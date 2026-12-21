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

export const Teaching: Story = {
    args: { kind: 'teaching', children: 'In class until 4pm' },
}

export const Away: Story = {
    args: { kind: 'away', children: 'Back on Monday' },
}
