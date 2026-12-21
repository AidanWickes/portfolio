import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect } from 'storybook/test'

import { RowList } from './RowList'

const meta = {
    component: RowList,
    tags: ['autodocs'],
    args: {
        title: 'The path so far',
        meta: '04 Chapters',
        rows: [
            {
                key: 'Now',
                title: 'Lecturer & assessor',
                detail: 'South Devon College · Hi-Tech and Digital Centre',
            },
            {
                key: '2025',
                title: 'Developer',
                detail: 'Full Fat Things · Dignity Funerals rebuild in Next.js',
            },
            {
                key: '2021–24',
                title: 'Frontend Web Developer',
                detail: 'Proctors · Accessibility, page builder, ordering system',
            },
            {
                key: '2017–21',
                title: 'BSc Internet Design (2:1)',
                detail: 'University of Plymouth',
            },
        ],
    },
} satisfies Meta<typeof RowList>

export default meta

type Story = StoryObj<typeof meta>

export const Desktop: Story = {
    globals: { viewport: { value: 'desktop' } },
    play: async ({ canvas }) => {
        await expect(
            canvas.getByRole('heading', { level: 2, name: 'The path so far' })
        ).toBeVisible()
        await expect(canvas.getAllByRole('listitem')).toHaveLength(4)
        await expect(canvas.getByText('04 Chapters')).toBeVisible()
    },
}

export const Mobile: Story = {
    globals: { viewport: { value: 'mobile' } },
}

export const Numbered: Story = {
    globals: { viewport: { value: 'desktop' } },
    args: {
        title: 'How I teach',
        meta: '04 Principles',
        rows: [
            {
                key: '01',
                title: 'Real briefs over worksheets',
                detail: 'Local clients and live problems',
            },
            {
                key: '02',
                title: 'Ship early, demo often',
                detail: 'Sprints, stand-ups and show-and-tell',
            },
        ],
    },
}

export const WithoutMeta: Story = {
    globals: { viewport: { value: 'desktop' } },
    args: { meta: undefined },
}
