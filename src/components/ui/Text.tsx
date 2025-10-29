import { textSizes, fontWeights } from "../../../src/constants/tokens";
import { ThemeContext } from "@/src/theme";
import { useContext } from "react";
import { Text, TextProps, StyleSheet } from "react-native";

export interface AppTextProps extends TextProps {
  children: React.ReactNode;
  variant?: "sm" | "md" | "lg" | "xl";
  muted?: boolean;
  weight?: "light" | "regular" | "medium" | "semibold" | "bold";
}

export function AppText({
  children,
  style,
  muted = false,
  variant = "md",
  weight = "regular",
  ...props
}: AppTextProps) {
  const { themeColors } = useContext(ThemeContext);
  const size = textSizes[variant];
  const opacityStyle = muted ? { opacity: 0.6 } : {};
  const color = { color: themeColors.text };
  const weightStyle = fontWeights[weight];
  const computedStyle = StyleSheet.flatten([
    size,
    opacityStyle,
    color,
    weightStyle,
    style,
  ]);
  return (
    <Text style={computedStyle} {...props}>
      {children}
    </Text>
  );
}
