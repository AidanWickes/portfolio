import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { SectionHeading } from "./SectionHeading";

const meta = {
  title: "Molecules/SectionHeading",
  component: SectionHeading,
  tags: ["autodocs"],
  argTypes: {
    level: { control: "select", options: ["h2", "h3", "h4"] }
  }
} satisfies Meta<typeof SectionHeading>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    eyebrow: "Projects",
    title: "Selected projects",
    description:
      "Things I've designed and built, from classroom tools to full-stack web apps."
  }
};

export const TitleOnly: Story = {
  args: { title: "About me" }
};

export const WithoutDescription: Story = {
  args: { eyebrow: "Contact", title: "Get in touch" }
};

export const SectionSequence: Story = {
  args: { title: "" },
  render: () => (
    <div className="flex flex-col gap-12">
      <SectionHeading
        eyebrow="About"
        title="About me"
        description="Computing lecturer and assessor in Torquay, Devon."
      />
      <SectionHeading
        eyebrow="Projects"
        title="Selected projects"
        description="Things I've designed and built."
      />
      <SectionHeading
        eyebrow="Teaching"
        title="Teaching & experience"
        description="BTEC Level 2 and 3, and FdSc Computing at Levels 4 and 5."
      />
    </div>
  )
};
