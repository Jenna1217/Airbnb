import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { PropertyType } from "./PropertyType";
import {
  PropertyTypeHouseIcon,
  PropertyTypeApartmentIcon,
  PropertyTypeGuesthouseIcon,
  PropertyTypeHotelIcon,
} from "./PropertyTypeIcons";

const FIGMA_URL =
  "https://www.figma.com/design/53EuPBBgCcryP7deHlJs8u/?node-id=234-2853";

const meta = {
  title: "Components/PropertyType",
  component: PropertyType,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "Selectable property type card with icon and label." } },
  },
  args: { label: "House", icon: <PropertyTypeHouseIcon />, selected: false, onToggle: fn() },
  argTypes: {
    selected: { control: "boolean" },
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof PropertyType>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { label: "House", icon: <PropertyTypeHouseIcon /> },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-property-type");
    await expect(card).toBeInTheDocument();
    await userEvent.click(card);
    await expect(args.onToggle).toHaveBeenCalledTimes(1);
  },
};

export const Selected: Story = {
  args: { label: "House", icon: <PropertyTypeHouseIcon />, selected: true },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-property-type");
    await expect(card).toBeInTheDocument();
    await expect(card).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(card);
    await expect(args.onToggle).toHaveBeenCalledTimes(1);
  },
};

export const Disabled: Story = {
  args: { label: "House", icon: <PropertyTypeHouseIcon />, disabled: true },
};

export const Apartment: Story = {
  args: { label: "Apartment", icon: <PropertyTypeApartmentIcon /> },
};

export const Guesthouse: Story = {
  args: { label: "Guesthouse", icon: <PropertyTypeGuesthouseIcon /> },
};

export const Hotel: Story = {
  args: { label: "Hotel", icon: <PropertyTypeHotelIcon /> },
};

/** Interactive demo with toggle state. */
export const Interactive: Story = {
  render: (args) => {
    const { useState } = require("react");
    const [selected, setSelected] = useState(false);
    return (
      <PropertyType
        {...args}
        label="House"
        icon={<PropertyTypeHouseIcon />}
        selected={selected}
        onToggle={() => setSelected(!selected)}
      />
    );
  },
};

/** All property types side by side. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "flex", gap: 16, padding: 32, alignItems: "flex-start", flexWrap: "wrap" }}>
      <PropertyType {...args} label="House" icon={<PropertyTypeHouseIcon />} />
      <PropertyType {...args} label="Apartment" icon={<PropertyTypeApartmentIcon />} />
      <PropertyType {...args} label="Guesthouse" icon={<PropertyTypeGuesthouseIcon />} />
      <PropertyType {...args} label="Hotel" icon={<PropertyTypeHotelIcon />} />
    </div>
  ),
};

/** All states for House type. */
export const States: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "flex", gap: 16, padding: 32, alignItems: "flex-start" }}>
      <div>
        <h3 style={{ marginBottom: 8 }}>Default</h3>
        <PropertyType {...args} label="House" icon={<PropertyTypeHouseIcon />} />
      </div>
      <div>
        <h3 style={{ marginBottom: 8 }}>Selected</h3>
        <PropertyType {...args} label="House" icon={<PropertyTypeHouseIcon />} selected />
      </div>
      <div>
        <h3 style={{ marginBottom: 8 }}>Disabled</h3>
        <PropertyType {...args} label="House" icon={<PropertyTypeHouseIcon />} disabled />
      </div>
    </div>
  ),
};
