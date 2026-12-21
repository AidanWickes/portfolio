import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, fn } from 'storybook/test'

import { Icon } from '../Icon'
import { Button } from './Button'

const meta = {
    component: Button,
    tags: ['autodocs'],
    args: { children: 'Get in touch', onClick: fn() },
} satisfies Meta<typeof Button>

export default meta

type Story = StoryObj<typeof meta>

export const Primary: Story = {
    play: async ({ args, canvas, userEvent }) => {
        await userEvent.click(canvas.getByRole('button'))
        await expect(args.onClick).toHaveBeenCalled()
    },
}

export const Secondary: Story = {
    args: {
        kind: 'secondary',
        children: (
            <>
                View projects <Icon name="arrow-up-right" />
            </>
        ),
    },
}
export const Ghost: Story = {
    args: { kind: 'ghost', children: 'Read more' },
}

export const Inverse: Story = {
    args: {
        kind: 'inverse',
        children: 'View projects',
    },
    decorators: [
        (Story) => (
            <div className="bg-aurora p-10">
                <Story />
            </div>
        ),
    ],
}

export const Large: Story = {
    args: { size: 'l' },
}

export const Disabled: Story = {
    args: { disabled: true },
    play: async ({ canvas }) => {
        await expect(canvas.getByRole('button')).toBeDisabled()
    },
}

export const Hover: Story = {
    parameters: { pseudo: { hover: true } },
    render: () => (
        <div className="flex flex-wrap items-center gap-6">
            <Button>
                Primary button <Icon name={'arrow-up-right'}></Icon>
            </Button>
            <Button kind="secondary">
                Secondary button <Icon name={'arrow-up-right'}></Icon>
            </Button>
            <Button kind="ghost">
                Ghost button <Icon name={'arrow-up-right'}></Icon>
            </Button>
            <div className="bg-aurora p-4">
                <Button kind="inverse">
                    Inverse button <Icon name={'arrow-up-right'}></Icon>
                </Button>
            </div>
        </div>
    ),
}

export const Focus: Story = {
    parameters: { pseudo: { focusVisible: true } },
    render: () => (
        <div className="flex flex-wrap items-center gap-6">
            <Button>
                Primary button <Icon name={'arrow-up-right'}></Icon>
            </Button>
            <Button kind="secondary">
                Secondary button <Icon name={'arrow-up-right'}></Icon>
            </Button>
            <Button kind="ghost">
                Ghost button <Icon name={'arrow-up-right'}></Icon>
            </Button>
            <div className="bg-aurora p-4">
                <Button kind="inverse">
                    Inverse button <Icon name={'arrow-up-right'}></Icon>
                </Button>
            </div>
        </div>
    ),
}
