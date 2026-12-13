import type { Meta, StoryObj } from "@storybook/react";
import { Review } from "./Review";

const FIGMA_URL =
  "https://www.figma.com/design/53EuPBBgCcryP7deHlJs8u/?node-id=234-2300";

const sampleRatings = [
  { label: "Cleanliness", score: 4.8 },
  { label: "Accuracy", score: 4.8 },
  { label: "Communication", score: 4.8 },
  { label: "Location", score: 4.8 },
  { label: "Check-in", score: 4.8 },
  { label: "Value", score: 4.8 },
];

const meta = {
  title: "Components/Review",
  component: Review,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "Display user reviews and rating scales." } },
  },
  args: { variant: "review" },
  argTypes: {
    variant: { control: "inline-radio", options: ["review", "scale"] },
  },
} satisfies Meta<typeof Review>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    variant: "review",
    name: "Hanna",
    date: "January 2023",
    text: "We had a delightful stay! We loved soaking in the tub, hiking in the area, and wine tasting in Truckee.",
  },
};

export const WithoutAvatar: Story = {
  args: {
    variant: "review",
    name: "John",
    date: "March 2023",
    text: "Amazing place! Would definitely come back.",
  },
};

export const RatingScale: Story = {
  args: {
    variant: "scale",
    ratings: sampleRatings,
  },
};

export const CustomRatings: Story = {
  args: {
    variant: "scale",
    ratings: [
      { label: "Cleanliness", score: 5.0 },
      { label: "Accuracy", score: 4.5 },
      { label: "Communication", score: 4.9 },
      { label: "Location", score: 4.2 },
      { label: "Value", score: 3.8 },
    ],
  },
};

/** Both variants side by side for comparison. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "flex", gap: 48, padding: 32, alignItems: "flex-start" }}>
      <div>
        <h3 style={{ marginBottom: 16 }}>Review</h3>
        <Review
          {...args}
          variant="review"
          name="Hanna"
          date="January 2023"
          text="We had a delightful stay! We loved soaking in the tub, hiking in the area, and wine tasting in Truckee."
        />
      </div>
      <div>
        <h3 style={{ marginBottom: 16 }}>Rating Scale</h3>
        <Review {...args} variant="scale" ratings={sampleRatings} />
      </div>
    </div>
  ),
};
