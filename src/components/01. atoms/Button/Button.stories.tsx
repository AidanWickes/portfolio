import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { fn } from "storybook/test";

import { Button } from "./Button";

const meta = {
  title: "Atoms/Button",
  component: Button,
  tags: ["autodocs"],
  args: { onClick: fn() },
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "outline", "ghost"]
    },
    size: { control: "select", options: ["sm", "md", "lg"] },
    disabled: { control: "boolean" }
  }
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: { variant: "primary", children: "View projects" }
};

export const Secondary: Story = {
  args: { variant: "secondary", children: "Download CV" }
};

export const Outline: Story = {
  args: { variant: "outline", children: "Get in touch" }
};

export const Ghost: Story = {
  args: { variant: "ghost", children: "Read more" }
};

export const AllVariants: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-6">
      <Button {...args} variant="primary">
        Primary
      </Button>
      <Button {...args} variant="secondary">
        Secondary
      </Button>
      <Button {...args} variant="outline">
        Outline
      </Button>
      <Button {...args} variant="ghost">
        Ghost
      </Button>
    </div>
  )
};

export const Sizes: Story = {
  render: (args) => (
    <div className="flex items-center gap-6">
      <Button {...args} size="sm">
        Small
      </Button>
      <Button {...args} size="md">
        Medium
      </Button>
      <Button {...args} size="lg">
        Large
      </Button>
    </div>
  )
};

export const Disabled: Story = {
  args: { children: "Disabled", disabled: true }
};
