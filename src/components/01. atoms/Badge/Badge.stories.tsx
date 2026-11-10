import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Badge } from "./Badge";

const meta = {
  title: "Atoms/Badge",
  component: Badge,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "outline"]
    }
  }
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: { variant: "primary", children: "Next.js" }
};

export const Secondary: Story = {
  args: { variant: "secondary", children: "In progress" }
};

export const Outline: Story = {
  args: { variant: "outline", children: "TypeScript" }
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Badge variant="primary">Next.js</Badge>
      <Badge variant="secondary">In progress</Badge>
      <Badge variant="outline">TypeScript</Badge>
    </div>
  )
};

export const TechStack: Story = {
  render: () => (
    <div className="flex max-w-sm flex-wrap gap-2">
      {["React", "TypeScript", "Tailwind", "Storybook", "Vitest", "Figma"].map(
        (tag) => (
          <Badge key={tag} variant="outline">
            {tag}
          </Badge>
        )
      )}
    </div>
  )
};
