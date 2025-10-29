import { StyleSheet } from "react-native";

export const font = StyleSheet.create({
  sans: {
    fontFamily: "System",
  },
  serif: {
    fontFamily: "Times New Roman",
  },
  mono: {
    fontFamily: "Courier New",
  },
  thin: {
    fontWeight: "100",
  },
  extralight: {
    fontWeight: "200",
  },
  light: {
    fontWeight: "300",
  },
  regular: {
    fontWeight: "400",
  },
  medium: {
    fontWeight: "500",
  },
  semibold: {
    fontWeight: "600",
  },
  bold: {
    fontWeight: "700",
  },
  extrabold: {
    fontWeight: "800",
  },
  black: {
    fontWeight: "900",
  },

  leading_none: {
    lineHeight: 1,
  },
  leading_tight: {
    lineHeight: 1.25,
  },
  leading_snug: {
    lineHeight: 1.375,
  },
  leading_normal: {
    lineHeight: 1.5,
  },
  leading_relaxed: {
    lineHeight: 1.625,
  },
  leading_loose: {
    lineHeight: 2,
  },

  italic: {
    fontStyle: "italic",
  },
  non_italic: {
    fontStyle: "normal",
  },
});

export const text = StyleSheet.create({
  sm: {
    fontSize: 12,
    lineHeight: 16,
  },
  md: {
    fontSize: 16,
    lineHeight: 20,
  },
  lg: {
    fontSize: 20,
    lineHeight: 24,
  },
  xl: {
    fontSize: 24,
    lineHeight: 32,
  },

  left: {
    textAlign: "left",
  },
  center: {
    textAlign: "center",
  },
  right: {
    textAlign: "right",
  },
  justify: {
    textAlign: "justify",
  },

  underline: {
    textDecorationLine: "underline",
  },
  line_through: {
    textDecorationLine: "line-through",
  },
  underline_none: {
    textDecorationLine: "none",
  },
  underline_line_through: {
    textDecorationLine: "underline line-through",
  },

  uppercase: {
    textTransform: "uppercase",
  },
  lowercase: {
    textTransform: "lowercase",
  },
  capitalize: {
    textTransform: "capitalize",
  },
  normal_case: {
    textTransform: "none",
  },

  truncate: {
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  ellipsis: {
    textOverflow: "ellipsis",
  },
  clip: {
    textOverflow: "clip",
  },
});

export const align = StyleSheet.create({
  auto: {
    verticalAlign: "auto",
  },
  top: {
    verticalAlign: "top",
  },
  middle: {
    verticalAlign: "middle",
  },
  bottom: {
    verticalAlign: "bottom",
  },
  text_top: {
    textAlignVertical: "top",
  },
  text_middle: {
    textAlignVertical: "center",
  },
  text_bottom: {
    textAlignVertical: "bottom",
  },
});
