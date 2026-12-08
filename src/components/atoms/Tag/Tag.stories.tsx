import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect } from 'storybook/test'

import { Tag } from './Tag'

const meta = {
    component: Tag,
    tags: ['autodocs'],
    args: { children: 'Next.js' },
} satisfies Meta<typeof Tag>

export default meta

type Story = StoryObj<typeof meta>

export const Volt: Story = {
    play: async ({ canvas }) => {
        await expect(canvas.getByText('Next.js')).toBeVisible()
    },
}

export const Ember: Story = {
    args: { kind: 'ember' },
}

export const Ultra: Story = {
    args: { kind: 'ultra' },
}

export const Bloom: Story = {
    args: { kind: 'bloom' },
}

export const Tide: Story = {
    args: { kind: 'tide' },
}

export const Outline: Story = {
    args: { kind: 'outline', children: 'BTEC L3' },
}
