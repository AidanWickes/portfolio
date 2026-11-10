import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { fn } from "storybook/test";

import { Text } from "../typography/Text/Text";
import { Link } from "./Link";

const meta = {
  title: "Atoms/Link",
  component: Link,
  tags: ["autodocs"],
  args: { href: "#", onClick: fn() },
  argTypes: {
    variant: {
      control: "select",
      options: ["inline", "primary", "secondary", "outline", "ghost"]
    },
    size: { control: "select", options: ["sm", "md", "lg"] }
  }
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Inline: Story = {
  args: { children: "read the case study" },
  render: (args) => (
    <Text className="max-w-prose">
      Every project has a full write-up — you can <Link {...args} /> or browse
      the source on GitHub.
    </Text>
  )
};

export const ButtonStyles: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-6">
      <Link {...args} variant="primary">
        View projects
      </Link>
      <Link {...args} variant="secondary">
        Download CV
      </Link>
      <Link {...args} variant="outline">
        Get in touch
      </Link>
      <Link {...args} variant="ghost">
        Read more
      </Link>
    </div>
  )
};

export const Sizes: Story = {
  render: (args) => (
    <div className="flex items-center gap-6">
      <Link {...args} variant="primary" size="sm">
        Small
      </Link>
      <Link {...args} variant="primary" size="md">
        Medium
      </Link>
      <Link {...args} variant="primary" size="lg">
        Large
      </Link>
    </div>
  )
};
