import {
  TouchableOpacity,
  TouchableOpacityProps,
  StyleSheet,
} from "react-native";
import { AppText as Text } from "./Text";
import { useContext } from "react";
import { ThemeContext } from "../../../src/theme";
import { spacing } from "../../constants/tokens";

export interface ButtonProps extends TouchableOpacityProps {
  label?: string;
  variant?:
    | "default"
    | "secondary"
    | "ghost"
    | "link"
    | "destructive"
    | "success"
    | "warning"
    | "accent"
    | "outline";
  size?: "sm" | "md" | "lg" | "xl";
}

export function useButtonVariants() {
  const { themeColors } = useContext(ThemeContext);
  return {
    default: {
      backgroundColor: themeColors.accent,
      borderColor: themeColors.accent,
    },
    secondary: {
      backgroundColor: themeColors.secondary,
      borderColor: themeColors.secondary,
    },
    ghost: {
      backgroundColor: "transparent",
      borderColor: "transparent",
    },
    link: {
      backgroundColor: "transparent",
      borderColor: "transparent",
      textDecorationLine: "underline",
    },
    destructive: {
      backgroundColor: themeColors.destructive,
      borderColor: themeColors.destructive,
    },
    success: {
      backgroundColor: themeColors.success,
      borderColor: themeColors.success,
    },
    warning: {
      backgroundColor: themeColors.warning,
      borderColor: themeColors.warning,
    },
    accent: {
      backgroundColor: themeColors.accent,
      borderColor: themeColors.accent,
    },
    outline: {
      backgroundColor: "transparent",
      borderColor: themeColors.text,
      border: 1,
    },
  };
}

export function Button({ label, ...props }: ButtonProps) {
  const { themeColors } = useContext(ThemeContext);
  const buttonVariants = useButtonVariants();
  const { variant = "default", size = "md" } = props;
  const variantStyle = buttonVariants[variant];
  const sizeStyles = {
    sm: {
      paddingVertical: spacing.p_sm.padding,
      paddingHorizontal: spacing.p_md.padding,
    },
    md: {
      paddingVertical: spacing.p_md.padding,
      paddingHorizontal: spacing.p_lg.padding,
    },
    lg: {
      paddingVertical: spacing.p_lg.padding,
      paddingHorizontal: spacing.p_xl.padding,
    },
    xl: {
      paddingVertical: spacing.p_xl.padding,
      paddingHorizontal: spacing.p_xl.padding * 1.5,
    },
  };

  const sizeStyle = sizeStyles[size];

  const combinedStyle = StyleSheet.flatten([variantStyle, sizeStyle]);

  return (
    <TouchableOpacity style={combinedStyle} {...props}>
      <Text weight="semibold">{label}</Text>
    </TouchableOpacity>
  );
}
