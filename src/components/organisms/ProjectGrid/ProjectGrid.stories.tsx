import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect } from 'storybook/test'

import { projects } from '@/lib/projects'

import { ProjectGrid } from './ProjectGrid'

const meta = {
    component: ProjectGrid,
    tags: ['autodocs'],
    args: { projects },
    parameters: { nextjs: { appDirectory: true } },
} satisfies Meta<typeof ProjectGrid>

export default meta

type Story = StoryObj<typeof meta>

const titles = (canvas: Parameters<NonNullable<Story['play']>>[0]['canvas']) =>
    canvas.queryAllByRole('heading', { level: 3 }).map((h) => h.textContent)

export const All: Story = {
    play: async ({ canvas }) => {
        await expect(
            canvas.getByRole('button', { name: 'All · 02' })
        ).toHaveAttribute('aria-pressed', 'true')
        await expect(titles(canvas)).toEqual(['Actifind', 'PokéNext'])
    },
}

export const Filtered: Story = {
    play: async ({ canvas, userEvent }) => {
        await userEvent.click(canvas.getByRole('button', { name: 'Web' }))
        await expect(
            canvas.getByRole('button', { name: 'Web' })
        ).toHaveAttribute('aria-pressed', 'true')
        await expect(
            canvas.getByRole('button', { name: 'All · 02' })
        ).toHaveAttribute('aria-pressed', 'false')
        await expect(titles(canvas)).toEqual(['PokéNext'])
        await expect(canvas.getByText('1 project')).toHaveAttribute(
            'aria-live',
            'polite'
        )
        // Keeps its number from the full list
        await expect(canvas.getByText('02')).toBeInTheDocument()

        await userEvent.click(canvas.getByRole('button', { name: 'Mobile' }))
        await expect(titles(canvas)).toEqual(['Actifind'])

        await userEvent.click(canvas.getByRole('button', { name: 'All · 02' }))
        await expect(titles(canvas)).toEqual(['Actifind', 'PokéNext'])
        await expect(canvas.getByText('2 projects')).toBeInTheDocument()
    },
}

export const FilterHover: Story = {
    parameters: { pseudo: { hover: true } },
}

export const FilterFocus: Story = {
    parameters: { pseudo: { focusVisible: true } },
}
