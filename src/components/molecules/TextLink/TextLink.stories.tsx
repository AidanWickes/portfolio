import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect } from 'storybook/test'

import { TextLink } from './TextLink'

const meta = {
    component: TextLink,
    tags: ['autodocs'],
    args: { href: '/projects', children: 'All projects' },
    parameters: { nextjs: { appDirectory: true } },
} satisfies Meta<typeof TextLink>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
    play: async ({ canvas }) => {
        await expect(
            canvas.getByRole('link', { name: 'All projects' })
        ).toHaveAttribute('href', '/projects')
    },
}

export const Arrow: Story = {
    args: {
        arrow: true,
        href: 'https://github.com/AidanWickes',
        children: 'GitHub',
    },
}

export const Hover: Story = {
    parameters: { pseudo: { hover: true } },
    render: () => (
        <div className="flex gap-8">
            <TextLink href="/projects">All projects</TextLink>
            <TextLink href="https://github.com/AidanWickes" arrow>
                GitHub
            </TextLink>
        </div>
    ),
}

export const Focus: Story = {
    ...Hover,
    parameters: { pseudo: { focusVisible: true } },
}
