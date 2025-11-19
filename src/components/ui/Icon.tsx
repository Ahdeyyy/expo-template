import React from "react";
import { StyleProp, ViewStyle } from "react-native";
import { HugeiconsIcon } from "@hugeicons/react-native";
import { withUniwind } from "uniwind";

const StyledHugeiconsIcon = withUniwind(HugeiconsIcon, {
  color: {
    fromClassName: "colorClassName",
    styleProperty: "color",
  },
  size: {
    fromClassName: "sizeClassName",
    styleProperty: "width", // size applies to both width and height
  },
});

type IconProps = {
  icon: unknown;
  altIcon?: unknown;
  showAlt?: boolean;
  size?: number;
  color?: string;
  strokeWidth?: number;
  style?: StyleProp<ViewStyle>;
} & React.ComponentProps<typeof HugeiconsIcon>;

export function Icon({
  size = 16,
  color = "black",
  strokeWidth = 1.5,

  ...rest
}: IconProps) {
  return (
    <StyledHugeiconsIcon
      size={size}
      color={color}
      strokeWidth={strokeWidth}
      {...rest}
    />
  );
}
