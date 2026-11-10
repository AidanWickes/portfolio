import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Divider } from "./Divider";

const meta = {
  title: "Atoms/Divider",
  component: Divider,
  tags: ["autodocs"],
  argTypes: {
    orientation: { control: "select", options: ["horizontal", "vertical"] }
  }
} satisfies Meta<typeof Divider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {
  render: () => (
    <div className="flex w-64 flex-col gap-4">
      <p className="text-sm text-muted-foreground">Section above</p>
      <Divider />
      <p className="text-sm text-muted-foreground">Section below</p>
    </div>
  )
};

export const Vertical: Story = {
  render: () => (
    <div className="flex h-12 items-center gap-4">
      <span className="text-sm text-muted-foreground">Left</span>
      <Divider orientation="vertical" />
      <span className="text-sm text-muted-foreground">Right</span>
    </div>
  )
};
