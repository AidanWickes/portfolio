import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Badge } from "./Badge";

const meta = {
  title: "Atoms/Badge",
  component: Badge,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "secondary", "outline", "destructive"]
    }
  }
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { variant: "default", children: "New" }
};

export const Secondary: Story = {
  args: { variant: "secondary", children: "Draft" }
};

export const Outline: Story = {
  args: { variant: "outline", children: "Beta" }
};

export const Destructive: Story = {
  args: { variant: "destructive", children: "Deprecated" }
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Badge variant="default">New</Badge>
      <Badge variant="secondary">Draft</Badge>
      <Badge variant="outline">Beta</Badge>
      <Badge variant="destructive">Deprecated</Badge>
    </div>
  )
};
