import type { Meta, StoryObj } from "@storybook/react";
import { TextInput } from "./TextInput";
import calendarIcon from "./assets/calendar.svg";

const FIGMA_URL =
  "https://www.figma.com/design/53EuPBBgCcryP7deHlJs8u/?node-id=208-2159";

const meta = {
  title: "Components/TextInput",
  component: TextInput,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "Text input with label, helper text, optional trailing icon, and error state." } },
  },
  args: { label: "Label", placeholder: "Placeholder text", helperText: "Optional helper text", size: "md" },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
  },
} satisfies Meta<typeof TextInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};

export const WithLabel: Story = {
  args: { label: "Label" },
};

export const WithHelperText: Story = {
  args: { label: "Label", helperText: "Optional helper text" },
};

export const WithIcon: Story = {
  args: {
    label: "Label",
    icon: <img src={calendarIcon} alt="" width={16} height={16} />,
  },
};

export const WithLabelHelperAndIcon: Story = {
  args: {
    label: "Label",
    helperText: "Optional helper text",
    icon: <img src={calendarIcon} alt="" width={16} height={16} />,
  },
};

export const Error: Story = {
  args: {
    label: "Label",
    helperText: "Error message",
    invalid: true,
    icon: <img src={calendarIcon} alt="" width={16} height={16} />,
  },
};

export const ErrorWithoutIcon: Story = {
  args: {
    label: "Label",
    helperText: "Error message",
    invalid: true,
  },
};

export const Filled: Story = {
  args: {
    label: "Label",
    value: "Filled value",
    helperText: "Optional helper text",
    icon: <img src={calendarIcon} alt="" width={16} height={16} />,
  },
};

export const NoLabel: Story = {
  args: {
    placeholder: "Placeholder text",
    helperText: "Optional helper text",
    icon: <img src={calendarIcon} alt="" width={16} height={16} />,
  },
};

export const Minimal: Story = {
  args: {
    placeholder: "Placeholder text",
  },
};

export const Loading: Story = {
  args: {
    label: "Label",
    loading: true,
    placeholder: "Searching...",
  },
};

export const LoadingWithIcon: Story = {
  args: {
    label: "Label",
    loading: true,
    icon: <img src={calendarIcon} alt="" width={16} height={16} />,
  },
};

/** All variants side by side for comparison. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32, padding: 32, maxWidth: 1200 }}>
      <div>
        <h3 style={{ marginBottom: 8 }}>Default</h3>
        <TextInput {...args} label="Label" helperText="Optional helper text" icon={<img src={calendarIcon} alt="" width={16} height={16} />} />
      </div>
      <div>
        <h3 style={{ marginBottom: 8 }}>Error</h3>
        <TextInput {...args} label="Label" helperText="Error message" invalid icon={<img src={calendarIcon} alt="" width={16} height={16} />} />
      </div>
      <div>
        <h3 style={{ marginBottom: 8 }}>Loading</h3>
        <TextInput {...args} label="Label" loading placeholder="Searching..." />
      </div>
      <div>
        <h3 style={{ marginBottom: 8 }}>With Icon</h3>
        <TextInput {...args} label="Label" icon={<img src={calendarIcon} alt="" width={16} height={16} />} />
      </div>
      <div>
        <h3 style={{ marginBottom: 8 }}>Filled</h3>
        <TextInput {...args} label="Label" value="Filled value" icon={<img src={calendarIcon} alt="" width={16} height={16} />} />
      </div>
      <div>
        <h3 style={{ marginBottom: 8 }}>Minimal</h3>
        <TextInput {...args} placeholder="Placeholder text" />
      </div>
    </div>
  ),
};
