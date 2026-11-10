import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Heading } from "./Heading";

const meta = {
  title: "Atoms/Typography/Heading",
  component: Heading,
  tags: ["autodocs"],
  argTypes: {
    as: {
      control: "select",
      options: ["h1", "h2", "h3", "h4", "h5", "h6"]
    },
    size: {
      control: "select",
      options: ["4xl", "3xl", "2xl", "xl", "lg", "md"]
    }
  }
} satisfies Meta<typeof Heading>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { as: "h2", children: "The quick brown fox" }
};

export const Scale: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <Heading as="h1">Heading 1 — 4xl</Heading>
      <Heading as="h2">Heading 2 — 3xl</Heading>
      <Heading as="h3">Heading 3 — 2xl</Heading>
      <Heading as="h4">Heading 4 — xl</Heading>
      <Heading as="h5">Heading 5 — lg</Heading>
      <Heading as="h6">Heading 6 — md</Heading>
    </div>
  )
};
