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

/** Move the cursor across the canvas to draw a glowing, colour-cycling light trail. */
export const Default: Story = {
  args: { title: "Aidan Wickes — computing lecturer" }
};
