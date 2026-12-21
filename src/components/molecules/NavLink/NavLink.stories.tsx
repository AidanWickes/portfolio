import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect } from 'storybook/test'

import { NavLink } from './NavLink'

const meta = {
    component: NavLink,
    tags: ['autodocs'],
    args: { href: '/projects', children: 'Projects' },
    parameters: {
        nextjs: { appDirectory: true, navigation: { pathname: '/' } },
    },
} satisfies Meta<typeof NavLink>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
    play: async ({ canvas }) => {
        const link = canvas.getByRole('link', { name: 'Projects' })
        await expect(link).not.toHaveAttribute('aria-current')
        await expect(link.getBoundingClientRect().height).toBe(39)
    },
}

export const Hover: Story = {
    parameters: { pseudo: { hover: true } },
}

export const Focus: Story = {
    parameters: { pseudo: { focusVisible: true } },
}

export const Active: Story = {
    parameters: {
        nextjs: { navigation: { pathname: '/projects' } },
    },
    play: async ({ canvas }) => {
        await expect(
            canvas.getByRole('link', { name: 'Projects' })
        ).toHaveAttribute('aria-current', 'page')
    },
}
