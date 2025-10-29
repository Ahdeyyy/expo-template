// styles that require theme variables
import { StyleSheet } from "react-native";
import { useContext } from "react";
import { ThemeContext } from "../theme";

export const useThemedStyles = () => {
  const { themeColors } = useContext(ThemeContext);

  const bg = StyleSheet.create({
    transparent: { backgroundColor: "transparent" },
    inherit: { backgroundColor: "inherit" },
    black: { backgroundColor: "#000000" },
    white: { backgroundColor: "#FFFFFF" },
    background: { backgroundColor: themeColors.background },
    secondary: { backgroundColor: themeColors.secondary },
    success: { backgroundColor: themeColors.success },
    warning: { backgroundColor: themeColors.warning },
    destructive: { backgroundColor: themeColors.destructive },
    card: { backgroundColor: themeColors.card },
  });

  const border = StyleSheet.create({
    transparent: { borderColor: "transparent" },
    inherit: { borderColor: "inherit" },
    black: { borderColor: "#000000" },
    white: { borderColor: "#FFFFFF" },
    background: { borderColor: themeColors.background },
    secondary: { borderColor: themeColors.secondary },
    success: { borderColor: themeColors.success },
    warning: { borderColor: themeColors.warning },
    destructive: { borderColor: themeColors.destructive },
    card: { borderColor: themeColors.card },
  });

  const text = StyleSheet.create({
    transparent: { color: "transparent" },
    inherit: { color: "inherit" },
    black: { color: "#000000" },
    white: { color: "#FFFFFF" },
    background: { color: themeColors.background },
    secondary: { color: themeColors.secondary },
    success: { color: themeColors.success },
    warning: { color: themeColors.warning },
    destructive: { color: themeColors.destructive },
    card: { color: themeColors.card },
  });

  const decoration = StyleSheet.create({
    transparent: { textDecorationColor: "transparent" },
    inherit: { textDecorationColor: "inherit" },
    black: { textDecorationColor: "#000000" },
    white: { textDecorationColor: "#FFFFFF" },
    background: { textDecorationColor: themeColors.background },
    secondary: { textDecorationColor: themeColors.secondary },
    success: { textDecorationColor: themeColors.success },
    warning: { textDecorationColor: themeColors.warning },
    destructive: { textDecorationColor: themeColors.destructive },
    card: { textDecorationColor: themeColors.card },
  });

  const outline = StyleSheet.create({
    transparent: { outlineColor: "transparent" },
    inherit: { outlineColor: "inherit" },
    black: { outlineColor: "#000000" },
    white: { outlineColor: "#FFFFFF" },
    background: { outlineColor: themeColors.background },
    secondary: { outlineColor: themeColors.secondary },
    success: { outlineColor: themeColors.success },
    warning: { outlineColor: themeColors.warning },
    destructive: { outlineColor: themeColors.destructive },
    card: { outlineColor: themeColors.card },
  });

  return { bg, border, outline, text, decoration };
};
