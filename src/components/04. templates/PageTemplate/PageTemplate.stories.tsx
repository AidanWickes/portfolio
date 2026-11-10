import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Text } from "../../01. atoms/typography/Text/Text";
import { SiteHeader } from "../../03. organisms/SiteHeader/SiteHeader";
import { PageTemplate } from "./PageTemplate";

const meta = {
  title: "Templates/PageTemplate",
  component: PageTemplate,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    nextjs: { navigation: { pathname: "/about" } }
  }
} satisfies Meta<typeof PageTemplate>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithHeader: Story = {
  args: {
    title: "About",
    description: "Computing lecturer and assessor at South Devon College."
  },
  render: (args) => (
    <div className="relative">
      <SiteHeader
        name="Aidan Wickes"
        tagline={["Lecturer,", "Assessor,", "& Teacher."]}
        status={["Currently teaching at", "South Devon College"]}
      />
      <PageTemplate {...args}>
        <Text className="max-w-prose">Page content goes here.</Text>
      </PageTemplate>
    </div>
  )
};
