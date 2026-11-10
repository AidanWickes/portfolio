import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Hero } from "./Hero";

const meta = {
  title: "Organisms/Hero",
  component: Hero,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" }
} satisfies Meta<typeof Hero>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Drag across the canvas to pour paint; the marble underneath smears around the cursor. */
export const Default: Story = {
  args: { name: "Aidan Wickes" }
};
