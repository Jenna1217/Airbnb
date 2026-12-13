import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Dropdown } from "./Dropdown";
import ccIcon from "./assets/cc-icon.svg";

const FIGMA_URL =
  "https://www.figma.com/design/53EuPBBgCcryP7deHlJs8u/?node-id=233-1865";

const sampleItems = [
  { value: "figma", label: "Figma" },
  { value: "tokens", label: "Design tokens" },
  { value: "storybook", label: "Storybook" },
  { value: "codeconnect", label: "Code Connect" },
];

const meta = {
  title: "Components/Dropdown",
  component: Dropdown,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "Select dropdown with label, optional icon, and loading state." }, story: { inline: false, iframeHeight: 560 } },
  },
  args: { label: "Design system", items: sampleItems, type: "default", size: "md", disabled: false, invalid: false, loading: false },
  argTypes: {
    type: { control: "inline-radio", options: ["default", "inline"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    disabled: { control: "boolean" },
    invalid: { control: "boolean" },
    loading: { control: "boolean" },
    label: { control: "text" },
  },
} satisfies Meta<typeof Dropdown>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { type: "default" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-dropdown")).toBeInTheDocument();
  },
};

export const WithLabel: Story = {
  args: { label: "Design system" },
};

export const WithoutLabel: Story = {
  args: { label: undefined, placeholder: "Select an option" },
};

export const WithCustomIcon: Story = {
  args: {
    label: "Payment method",
    icon: <img src={ccIcon} alt="" width={42} height={31} />,
  },
};

export const Loading: Story = {
  args: { label: "Loading...", loading: true },
};

export const LoadingWithIcon: Story = {
  args: {
    label: "Payment method",
    loading: true,
    icon: <img src={ccIcon} alt="" width={42} height={31} />,
  },
};

export const Disabled: Story = {
  args: { disabled: true },
};

export const Invalid: Story = {
  args: { invalid: true, helperText: "Please select an option" },
};

export const Inline: Story = {
  args: { type: "inline" },
};

export const Small: Story = {
  args: { size: "sm" },
};

export const Large: Story = {
  args: { size: "lg" },
};

/** All variants side by side for comparison. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 32, padding: 32, maxWidth: 800 }}>
      <div>
        <h3 style={{ marginBottom: 8 }}>Default</h3>
        <Dropdown {...args} label="Design system" />
      </div>
      <div>
        <h3 style={{ marginBottom: 8 }}>With Custom Icon</h3>
        <Dropdown {...args} label="Payment method" icon={<img src={ccIcon} alt="" width={42} height={31} />} />
      </div>
      <div>
        <h3 style={{ marginBottom: 8 }}>Loading</h3>
        <Dropdown {...args} label="Loading..." loading />
      </div>
      <div>
        <h3 style={{ marginBottom: 8 }}>Invalid</h3>
        <Dropdown {...args} label="Required field" invalid helperText="Please select an option" />
      </div>
    </div>
  ),
};
