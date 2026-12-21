import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect } from 'storybook/test'

import { ProjectCard } from './ProjectCard'

const meta = {
    component: ProjectCard,
    tags: ['autodocs'],
    args: {
        index: 1,
        title: 'Actifind',
        description:
            'A Flutter app for finding, joining and hosting local community sports, with live maps, a team finder and badges.',
        type: 'Mobile app · Flutter',
        tags: ['Flutter', 'Firebase'],
        caption: 'Personal project',
        href: 'https://github.com/AidanWickes/actifind',
        linkLabel: 'View code',
    },
    parameters: { nextjs: { appDirectory: true } },
    decorators: [
        (Story) => (
            <div className="max-w-[640px]">
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof ProjectCard>

export default meta

type Story = StoryObj<typeof meta>

export const Ultra: Story = {
    play: async ({ canvas }) => {
        await expect(
            canvas.getByRole('link', { name: 'View code: Actifind' })
        ).toHaveAttribute('href', 'https://github.com/AidanWickes/actifind')
    },
}

export const Ember: Story = {
    args: {
        accent: 'ember',
        index: 2,
        title: 'PokéNext',
        description:
            'A fast, responsive Pokédex on PokéAPI with search, type filters, evolution trees and saved favourites.',
        type: 'Web app · Next.js',
        tags: ['Next.js', 'Tailwind'],
        href: 'https://github.com/AidanWickes/pokedex-next',
    },
}

export const Volt: Story = { args: { accent: 'volt', index: 3 } }

export const Bloom: Story = { args: { accent: 'bloom', index: 4 } }

export const Hover: Story = { parameters: { pseudo: { hover: true } } }

export const Focus: Story = {
    play: async ({ canvas, userEvent }) => {
        await userEvent.tab()
        await expect(canvas.getByRole('link')).toHaveFocus()
    },
}

export const Mobile: Story = {
    globals: { viewport: { value: 'mobile' } },
}
