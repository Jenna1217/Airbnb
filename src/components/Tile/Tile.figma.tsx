import figma from "@figma/code-connect";
import { Tile } from "./Tile";

figma.connect(Tile, "https://www.figma.com/design/53EuPBBgCcryP7deHlJs8u/?node-id=0-5050", {
  props: {
    variant: figma.enum("Variant", {
      "Base": "base",
      "Clickable": "clickable",
      "Selectable": "selectable",
      "Expandable": "expandable",
    }),
    disabled: figma.boolean("Disabled"),
    selected: figma.boolean("Selected"),
    children: figma.string("Content"),
  },
  example: ({ variant, disabled, selected, children }) => (
    <Tile variant={variant} disabled={disabled} selected={selected}>{children}</Tile>
  ),
});
