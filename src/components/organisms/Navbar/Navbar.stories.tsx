import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect } from 'storybook/test'

import { Navbar } from './Navbar'

const meta = {
    component: Navbar,
    tags: ['autodocs'],
    parameters: {
        nextjs: { appDirectory: true, navigation: { pathname: '/projects' } },
    },
} satisfies Meta<typeof Navbar>

export default meta

type Story = StoryObj<typeof meta>

export const Desktop: Story = {
    globals: { viewport: { value: 'desktop' } },
    play: async ({ canvas }) => {
        await expect(
            canvas.getByRole('link', { name: 'Projects' })
        ).toHaveAttribute('aria-current', 'page')
    },
}

export const Mobile: Story = {
    globals: { viewport: { value: 'mobile' } },
    play: async ({ canvas, userEvent }) => {
        await userEvent.click(canvas.getByRole('button', { name: 'Open menu' }))
        await expect(canvas.getByRole('dialog')).toBeVisible()
        await userEvent.click(
            canvas.getByRole('button', { name: 'Close menu' })
        )
        await expect(canvas.queryByRole('dialog')).toBeNull()
    },
}

export const MobileMenuOpen: Story = {
    globals: { viewport: { value: 'mobile' } },
    play: async ({ canvas, userEvent }) => {
        await userEvent.click(canvas.getByRole('button', { name: 'Open menu' }))
        await expect(
            canvas.getByRole('link', { name: 'Projects' })
        ).toHaveAttribute('aria-current', 'page')
    },
}
