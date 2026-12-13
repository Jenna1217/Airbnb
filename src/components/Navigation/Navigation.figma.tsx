import figma from "@figma/code-connect";
import { Navigation } from "./Navigation";

figma.connect(Navigation, "https://www.figma.com/design/53EuPBBgCcryP7deHlJs8u/?node-id=0-4950", {
  props: {
    variant: figma.enum("Variant", {
      "Main": "main",
      "Stays": "stays",
      "Expanded stays": "expanded-stays",
    }),
  },
  example: ({ variant }) => (
    <Navigation variant={variant} />
  ),
});
