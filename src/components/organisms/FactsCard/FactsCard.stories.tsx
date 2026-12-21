import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect } from 'storybook/test'

import { Status } from '@/components/molecules/Status'

import { FactsCard } from './FactsCard'

const meta = {
    component: FactsCard,
    tags: ['autodocs'],
    args: {
        facts: [
            { label: 'Role', value: 'Designer & developer' },
            { label: 'Based in', value: 'Torquay, Devon' },
            { label: 'Currently', value: 'Teaching computing' },
        ],
    },
} satisfies Meta<typeof FactsCard>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
    play: async ({ canvas }) => {
        await expect(canvas.getAllByRole('term')).toHaveLength(3)
        await expect(canvas.getByText('Torquay, Devon')).toBeVisible()
    },
}

export const WithStatus: Story = {
    args: { children: <Status>Open to full-time roles</Status> },
    play: async ({ canvas }) => {
        await expect(canvas.getByText('Open to full-time roles')).toBeVisible()
    },
}

export const Mobile: Story = {
    args: { children: <Status>Open to full-time roles</Status> },
    globals: { viewport: { value: 'mobile' } },
}
