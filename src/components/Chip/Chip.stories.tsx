import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Chip } from "./Chip";

const FIGMA_URL =
  "https://www.figma.com/design/53EuPBBgCcryP7deHlJs8u/?node-id=234-2568";

const meta = {
  title: "Components/Chip",
  component: Chip,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "Selectable pill-shaped toggle button for filtering or selecting options." } },
  },
  args: { children: "1", selected: false, onToggle: fn() },
  argTypes: {
    selected: { control: "boolean" },
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { children: "1" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByTestId("ds-chip");
    await expect(chip).toBeInTheDocument();
    await userEvent.click(chip);
    await expect(args.onToggle).toHaveBeenCalledTimes(1);
  },
};

export const Selected: Story = {
  args: { children: "1", selected: true },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByTestId("ds-chip");
    await expect(chip).toBeInTheDocument();
    await expect(chip).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(chip);
    await expect(args.onToggle).toHaveBeenCalledTimes(1);
  },
};

export const Disabled: Story = {
  args: { children: "1", disabled: true },
};

export const WithText: Story = {
  args: { children: "Filter" },
};

export const Interactive: Story = {
  render: (args) => {
    const { useState } = require("react");
    const [selected, setSelected] = useState(false);
    return (
      <Chip {...args} selected={selected} onToggle={() => setSelected(!selected)}>
        Toggle me
      </Chip>
    );
  },
};

/** All states side by side for comparison. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "flex", gap: 16, padding: 32, alignItems: "center" }}>
      <div>
        <h3 style={{ marginBottom: 8 }}>Default</h3>
        <Chip {...args}>1</Chip>
      </div>
      <div>
        <h3 style={{ marginBottom: 8 }}>Selected</h3>
        <Chip {...args} selected>2</Chip>
      </div>
      <div>
        <h3 style={{ marginBottom: 8 }}>Disabled</h3>
        <Chip {...args} disabled>3</Chip>
      </div>
      <div>
        <h3 style={{ marginBottom: 8 }}>With Text</h3>
        <Chip {...args}>Filter</Chip>
      </div>
    </div>
  ),
};
