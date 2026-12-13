import figma from "@figma/code-connect";
import { Link } from "./Link";

figma.connect(Link, "https://www.figma.com/design/53EuPBBgCcryP7deHlJs8u/?node-id=0-4900", {
  props: {
    variant: figma.enum("Type", {
      "Default": "default",
      "Inline": "inline",
    }),
    children: figma.string("Label"),
  },
  example: ({ variant, children }) => (
    <Link variant={variant}>{children}</Link>
  ),
});
