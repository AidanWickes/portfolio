import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { SiteHeader } from "./SiteHeader";

const meta = {
  title: "Organisms/SiteHeader",
  component: SiteHeader,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
  args: { name: "Aidan Wickes" },
  decorators: [
    (Story) => (
      <div className="relative h-48">
        <Story />
      </div>
    )
  ]
} satisfies Meta<typeof SiteHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const OnLightPage: Story = {};

/** Same header over the dark home canvas: mix-blend-difference flips it to light text. */
export const OnDarkHero: Story = {
  decorators: [
    (Story) => (
      <div className="h-48 bg-ink">
        <Story />
      </div>
    )
  ]
};

/** Current page is underlined and marked aria-current. */
export const ActivePage: Story = {
  parameters: { nextjs: { navigation: { pathname: "/projects" } } }
};
