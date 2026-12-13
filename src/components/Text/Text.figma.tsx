import figma from "@figma/code-connect";
import { Text } from "./Text";

figma.connect(Text, "https://www.figma.com/design/53EuPBBgCcryP7deHlJs8u/?node-id=0-5000", {
  props: {
    as: figma.enum("Element", {
      "H1": "h1",
      "H2": "h2",
      "H3": "h3",
      "H4": "h4",
      "P": "p",
      "Span": "span",
    }),
    variant: figma.enum("Style", {
      "Title": "title",
      "Body": "body",
      "Body SM": "body-sm",
    }),
    children: figma.string("Content"),
  },
  example: ({ as, variant, children }) => (
    <Text as={as} variant={variant}>{children}</Text>
  ),
});
