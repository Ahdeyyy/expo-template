import { StyleSheet } from "react-native";

export const spacingConstants = {
  sm: 10,
  md: 16,
  lg: 24,
  xl: 32,
};

export const sizeConstants = {
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
};

export const weightConstants = {
  light: "300" as const,
  regular: "400" as const,
  medium: "500" as const,
  semibold: "600" as const,
  bold: "700" as const,
};

export const p = StyleSheet.create({
  sm: {
    padding: spacingConstants.sm,
  },
  md: {
    padding: spacingConstants.md,
  },
  lg: {
    padding: spacingConstants.lg,
  },
  xl: {
    padding: spacingConstants.xl,
  },
});

export const m = StyleSheet.create({
  sm: {
    margin: spacingConstants.sm,
  },
  md: {
    margin: spacingConstants.md,
  },
  lg: {
    margin: spacingConstants.lg,
  },
  xl: {
    margin: spacingConstants.xl,
  },
});

export const text = StyleSheet.create({
  light: {
    fontWeight: weightConstants.light,
  },
  regular: {
    fontWeight: weightConstants.regular,
  },
  medium: {
    fontWeight: weightConstants.medium,
  },
  semibold: {
    fontWeight: weightConstants.semibold,
  },
  bold: {
    fontWeight: weightConstants.bold,
  },
});

export const textSizes = StyleSheet.create({
  sm: {
    fontSize: sizeConstants.sm,
  },
  md: {
    fontSize: sizeConstants.md,
  },
  lg: {
    fontSize: sizeConstants.lg,
  },
  xl: {
    fontSize: sizeConstants.xl,
  },
});
