import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { MapChip } from "./MapChip";

const FIGMA_URL =
  "https://www.figma.com/design/53EuPBBgCcryP7deHlJs8u/?node-id=234-2560";

const meta = {
  title: "Components/MapChip",
  component: MapChip,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "Map price indicator chip with selected, viewed, and favorited states." } },
  },
  args: { children: "$99", selected: false, viewed: false, favorited: false, onToggle: fn(), onFavorite: fn() },
  argTypes: {
    selected: { control: "boolean" },
    viewed: { control: "boolean" },
    favorited: { control: "boolean" },
  },
} satisfies Meta<typeof MapChip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { children: "$99" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByTestId("ds-map-chip");
    await expect(chip).toBeInTheDocument();
    await userEvent.click(chip);
    await expect(args.onToggle).toHaveBeenCalledTimes(1);
  },
};

export const Selected: Story = {
  args: { children: "$99", selected: true },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByTestId("ds-map-chip");
    await expect(chip).toBeInTheDocument();
    await expect(chip).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(chip);
    await expect(args.onToggle).toHaveBeenCalledTimes(1);
  },
};

export const Viewed: Story = {
  args: { children: "$99", viewed: true },
};

export const Favorited: Story = {
  args: { children: "$99", favorited: true },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const heart = canvas.getByTestId("ds-map-chip-heart");
    await expect(heart).toBeInTheDocument();
    await userEvent.click(heart);
    await expect(args.onFavorite).toHaveBeenCalledTimes(1);
  },
};

export const Pressed: Story = {
  args: { children: "$99" },
  parameters: {
    pseudo: "active",
  },
};

export const Hover: Story = {
  args: { children: "$99" },
  parameters: {
    pseudo: "hover",
  },
};

/** All states side by side for comparison. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "flex", gap: 16, padding: 32, alignItems: "center", flexWrap: "wrap" }}>
      <div>
        <h3 style={{ marginBottom: 8 }}>Default</h3>
        <MapChip {...args}>$99</MapChip>
      </div>
      <div>
        <h3 style={{ marginBottom: 8 }}>Selected</h3>
        <MapChip {...args} selected>$99</MapChip>
      </div>
      <div>
        <h3 style={{ marginBottom: 8 }}>Viewed</h3>
        <MapChip {...args} viewed>$99</MapChip>
      </div>
      <div>
        <h3 style={{ marginBottom: 8 }}>Favorited</h3>
        <MapChip {...args} favorited>$99</MapChip>
      </div>
    </div>
  ),
};
