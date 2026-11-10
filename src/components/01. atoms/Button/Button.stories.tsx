import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Button } from "./Button";

const meta = {
  title: "Atoms/Button",
  component: Button,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "ghost", "outline", "destructive"]
    },
    size: { control: "select", options: ["sm", "md", "lg"] },
    disabled: { control: "boolean" }
  }
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: { variant: "primary", children: "Primary" }
};

export const Secondary: Story = {
  args: { variant: "secondary", children: "Secondary" }
};

export const Ghost: Story = {
  args: { variant: "ghost", children: "Ghost" }
};

export const Outline: Story = {
  args: { variant: "outline", children: "Outline" }
};

export const Destructive: Story = {
  args: { variant: "destructive", children: "Destructive" }
};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
  )
};

export const Disabled: Story = {
  args: { children: "Disabled", disabled: true }
};
