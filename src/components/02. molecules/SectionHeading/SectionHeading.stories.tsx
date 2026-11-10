import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Divider } from "../../01. atoms/Divider/Divider";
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
    eyebrow: "02 — Projects",
    title: "Selected projects",
    description:
      "Things I've designed and built, from classroom tools to full-stack web apps."
  }
};

export const TitleOnly: Story = {
  args: { title: "About me" }
};

export const WithoutDescription: Story = {
  args: { eyebrow: "04 — Contact", title: "Get in touch" }
};

export const SectionSequence: Story = {
  args: { title: "" },
  render: () => (
    <div className="flex flex-col gap-12">
      <SectionHeading
        eyebrow="01 — About"
        title="About me"
        description="Computing lecturer and assessor in Torquay, Devon."
      />
      <Divider />
      <SectionHeading
        eyebrow="02 — Projects"
        title="Selected projects"
        description="Things I've designed and built."
      />
      <Divider />
      <SectionHeading
        eyebrow="03 — Teaching"
        title="Teaching & experience"
        description="BTEC Level 2 and 3, and FdSc Computing at Levels 4 and 5."
      />
    </div>
  )
};
