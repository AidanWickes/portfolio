import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import type { ComponentProps } from 'react'
import { expect, fn } from 'storybook/test'

import { ContactForm, type ContactState } from './ContactForm'

type Action = ComponentProps<typeof ContactForm>['action']

const meta = {
    component: ContactForm,
    tags: ['autodocs'],
    args: {
        action: fn<Action>(async () => ({
            status: 'sent',
            message: 'Message sent',
        })),
    },
} satisfies Meta<typeof ContactForm>

export default meta

type Story = StoryObj<typeof meta>

const fillAndSend: Story['play'] = async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByLabelText('Name'), 'Sam Taylor')
    await userEvent.type(canvas.getByLabelText('Email'), 'sam@example.com')
    await userEvent.type(canvas.getByLabelText('Message'), 'Frontend role')
    await userEvent.click(canvas.getByRole('button', { name: 'Send message' }))
}

export const Default: Story = {}

export const Empty: Story = {
    play: async ({ args, canvas, userEvent }) => {
        await userEvent.click(
            canvas.getByRole('button', { name: 'Send message' })
        )
        await expect(args.action).not.toHaveBeenCalled()
    },
}

export const Sent: Story = {
    play: async (context) => {
        await fillAndSend(context)
        await expect(
            await context.canvas.findByText('Message sent')
        ).toBeVisible()
        await expect(context.canvas.getByLabelText('Name')).toHaveValue('')
    },
}

// React holds back other actions until this one ends, so finish it on cleanup
let finishSending = () => {}

export const Sending: Story = {
    args: {
        action: fn<Action>(
            () =>
                new Promise<ContactState>((resolve) => {
                    finishSending = () => resolve({ status: 'idle' })
                })
        ),
    },
    beforeEach: () => () => finishSending(),
    play: async (context) => {
        await fillAndSend(context)
        await expect(
            await context.canvas.findByRole('button', { name: 'Sending…' })
        ).toBeDisabled()
    },
}

export const Invalid: Story = {
    args: {
        action: fn<Action>(async (_, data) => ({
            status: 'error',
            message: 'Check the email field',
            errors: { email: 'Enter a full email address' },
            values: {
                name: String(data.get('name')),
                email: String(data.get('email')),
                message: String(data.get('message')),
            },
        })),
    },
    play: async (context) => {
        await fillAndSend(context)
        const email = context.canvas.getByLabelText('Email')
        await expect(
            await context.canvas.findByText('Enter a full email address')
        ).toBeVisible()
        await expect(email).toBeInvalid()
        await expect(email).toHaveValue('sam@example.com')
    },
}

export const Mobile: Story = {
    globals: { viewport: { value: 'mobile' } },
}
