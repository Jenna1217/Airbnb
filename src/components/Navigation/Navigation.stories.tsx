import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Navigation } from "./Navigation";

const FIGMA_URL =
  "https://www.figma.com/design/53EuPBBgCcryP7deHlJs8u/?node-id=235-2441";

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "Airbnb-style navigation bar with 3 variants: main header, compact search bar, and expanded search bar." } },
  },
  args: { variant: "main", onSearch: fn() },
  argTypes: {
    variant: { control: "inline-radio", options: ["main", "stays", "expanded-stays"] },
  },
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Main: Story = {
  args: { variant: "main" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const searchBtn = canvas.getByLabelText("Search");
    await userEvent.click(searchBtn);
    await expect(args.onSearch).toHaveBeenCalledTimes(1);
  },
};

export const Stays: Story = {
  args: { variant: "stays" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const searchBtn = canvas.getByLabelText("Search");
    await userEvent.click(searchBtn);
    await expect(args.onSearch).toHaveBeenCalledTimes(1);
  },
};

export const ExpandedStays: Story = {
  args: { variant: "expanded-stays" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const searchBtn = canvas.getByLabelText("Search");
    await userEvent.click(searchBtn);
    await expect(args.onSearch).toHaveBeenCalledTimes(1);
  },
};

/** All 3 Figma variants side by side for comparison. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 32, padding: 32 }}>
      <div>
        <h3 style={{ marginBottom: 8 }}>Main Navigation</h3>
        <Navigation {...args} variant="main" />
      </div>
      <div>
        <h3 style={{ marginBottom: 8 }}>Stays Navigation</h3>
        <Navigation {...args} variant="stays" />
      </div>
      <div>
        <h3 style={{ marginBottom: 8 }}>Expanded Stays Navigation</h3>
        <Navigation {...args} variant="expanded-stays" />
      </div>
    </div>
  ),
};
