import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { Stat } from './Stat'

const meta = {
    component: Stat,
    tags: ['autodocs'],
    args: { value: '4+', caption: 'Years in industry' },
} satisfies Meta<typeof Stat>

export default meta

type Story = StoryObj<typeof meta>

export const Volt: Story = {}

export const Bloom: Story = {
    args: {
        kind: 'bloom',
        value: 'WCAG 2.1',
        caption: 'Accessibility built in',
    },
}

export const Tide: Story = {
    args: { kind: 'tide', value: 'BSc', caption: 'Internet Design, 2:1' },
}
