import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Stack } from "./Stack";

const meta = {
  title: "Atoms/Layout/Stack",
  component: Stack,
  tags: ["autodocs"],
  argTypes: {
    direction: { control: "select", options: ["col", "row"] },
    gap: {
      control: "select",
      options: ["none", "xs", "sm", "md", "lg", "xl", "2xl"]
    },
    align: {
      control: "select",
      options: ["start", "center", "end", "stretch", "baseline"]
    },
    justify: {
      control: "select",
      options: ["start", "center", "end", "between", "around"]
    }
  }
} satisfies Meta<typeof Stack>;

export default meta;
type Story = StoryObj<typeof meta>;

const Box = ({ label }: { label: string }) => (
  <div className="rounded bg-secondary px-3 py-2 text-sm text-secondary-foreground">
    {label}
  </div>
);

export const Vertical: Story = {
  render: () => (
    <Stack direction="col" gap="md">
      <Box label="Item 1" />
      <Box label="Item 2" />
      <Box label="Item 3" />
    </Stack>
  )
};

export const Horizontal: Story = {
  render: () => (
    <Stack direction="row" gap="md" align="center">
      <Box label="Item 1" />
      <Box label="Item 2" />
      <Box label="Item 3" />
    </Stack>
  )
};

export const GapScale: Story = {
  render: () => (
    <Stack direction="col" gap="lg">
      {(["xs", "sm", "md", "lg", "xl"] as const).map((g) => (
        <div key={g}>
          <p className="mb-1 text-xs text-muted-foreground">gap={g}</p>
          <Stack direction="row" gap={g}>
            <Box label="A" />
            <Box label="B" />
            <Box label="C" />
          </Stack>
        </div>
      ))}
    </Stack>
  )
};
