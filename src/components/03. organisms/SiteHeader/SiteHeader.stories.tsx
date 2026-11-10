import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { SiteHeader } from "./SiteHeader";

const meta = {
  title: "Organisms/SiteHeader",
  component: SiteHeader,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
  args: {
    name: "Aidan Wickes",
    tagline: ["Lecturer,", "Assessor,", "& Teacher."],
    status: ["Currently teaching at", "South Devon College"]
  },
  decorators: [
    (Story) => (
      <div className="relative h-56">
        <Story />
      </div>
    )
  ]
} satisfies Meta<typeof SiteHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Current page is underlined and marked aria-current. */
export const ActivePage: Story = {
  parameters: { nextjs: { navigation: { pathname: "/projects" } } }
};
