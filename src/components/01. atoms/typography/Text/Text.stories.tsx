import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Text } from "./Text";

const meta = {
  title: "Atoms/Typography/Text",
  component: Text,
  tags: ["autodocs"],
  argTypes: {
    as: {
      control: "select",
      options: ["p", "span", "div", "label", "strong", "em"]
    },
    size: { control: "select", options: ["xs", "sm", "md", "lg"] },
    weight: { control: "select", options: ["normal", "medium", "semibold"] },
    color: { control: "select", options: ["default", "muted", "inherit"] }
  }
} satisfies Meta<typeof Text>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children:
      "The quick brown fox jumps over the lazy dog. A sentence used to display typography."
  }
};

export const Muted: Story = {
  args: {
    color: "muted",
    size: "sm",
    children: "This is muted supporting text."
  }
};

export const Scale: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      <Text size="lg">Large — text-lg</Text>
      <Text size="md">Medium — text-base (default)</Text>
      <Text size="sm">Small — text-sm</Text>
      <Text size="xs">Extra small — text-xs</Text>
    </div>
  )
};

export const Colors: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      <Text color="default">Default foreground text</Text>
      <Text color="muted">Muted supporting text</Text>
    </div>
  )
};
