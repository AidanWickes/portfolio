import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect } from 'storybook/test'

import { ContactCta } from './ContactCta'

const meta = {
    component: ContactCta,
    tags: ['autodocs'],
    parameters: { nextjs: { appDirectory: true } },
} satisfies Meta<typeof ContactCta>

export default meta

type Story = StoryObj<typeof meta>

export const Desktop: Story = {
    globals: { viewport: { value: 'desktop' } },
    play: async ({ canvas }) => {
        await expect(
            canvas.getByRole('link', { name: 'Get in touch' })
        ).toHaveAttribute('href', '/contact')
    },
}

export const Mobile: Story = {
    globals: { viewport: { value: 'mobile' } },
}
