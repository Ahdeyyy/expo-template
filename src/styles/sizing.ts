import { StyleSheet } from "react-native";

const SIZE_VALUES = {
  xxxs: 16,
  xxs: 32,
  xs: 64,
  sm: 128,
  md: 256,
  lg: 512,
  xl: 768,
  xxl: 1024,
  xxxl: 1280,
  full: "100%",
} as const;

export const w = StyleSheet.create({
  xxxs: { width: SIZE_VALUES.xxxs },
  xxs: { width: SIZE_VALUES.xxs },
  xs: { width: SIZE_VALUES.xs },
  sm: { width: SIZE_VALUES.sm },
  md: { width: SIZE_VALUES.md },
  lg: { width: SIZE_VALUES.lg },
  xl: { width: SIZE_VALUES.xl },
  xxl: { width: SIZE_VALUES.xxl },
  xxxl: { width: SIZE_VALUES.xxxl },
  full: { width: SIZE_VALUES.full },
});

export const min_w = StyleSheet.create({
  xxxs: { minWidth: SIZE_VALUES.xxxs },
  xxs: { minWidth: SIZE_VALUES.xxs },
  xs: { minWidth: SIZE_VALUES.xs },
  sm: { minWidth: SIZE_VALUES.sm },
  md: { minWidth: SIZE_VALUES.md },
  lg: { minWidth: SIZE_VALUES.lg },
  xl: { minWidth: SIZE_VALUES.xl },
  xxl: { minWidth: SIZE_VALUES.xxl },
  xxxl: { minWidth: SIZE_VALUES.xxxl },
  full: { minWidth: SIZE_VALUES.full },
});

export const max_w = StyleSheet.create({
  xxxs: { maxWidth: SIZE_VALUES.xxxs },
  xxs: { maxWidth: SIZE_VALUES.xxs },
  xs: { maxWidth: SIZE_VALUES.xs },
  sm: { maxWidth: SIZE_VALUES.sm },
  md: { maxWidth: SIZE_VALUES.md },
  lg: { maxWidth: SIZE_VALUES.lg },
  xl: { maxWidth: SIZE_VALUES.xl },
  xxl: { maxWidth: SIZE_VALUES.xxl },
  xxxl: { maxWidth: SIZE_VALUES.xxxl },
  full: { maxWidth: SIZE_VALUES.full },
});

export const h = StyleSheet.create({
  xxxs: { height: SIZE_VALUES.xxxs },
  xxs: { height: SIZE_VALUES.xxs },
  xs: { height: SIZE_VALUES.xs },
  sm: { height: SIZE_VALUES.sm },
  md: { height: SIZE_VALUES.md },
  lg: { height: SIZE_VALUES.lg },
  xl: { height: SIZE_VALUES.xl },
  xxl: { height: SIZE_VALUES.xxl },
  xxxl: { height: SIZE_VALUES.xxxl },
  full: { height: SIZE_VALUES.full },
});

export const min_h = StyleSheet.create({
  xxxs: { minHeight: SIZE_VALUES.xxxs },
  xxs: { minHeight: SIZE_VALUES.xxs },
  xs: { minHeight: SIZE_VALUES.xs },
  sm: { minHeight: SIZE_VALUES.sm },
  md: { minHeight: SIZE_VALUES.md },
  lg: { minHeight: SIZE_VALUES.lg },
  xl: { minHeight: SIZE_VALUES.xl },
  xxl: { minHeight: SIZE_VALUES.xxl },
  xxxl: { minHeight: SIZE_VALUES.xxxl },
  full: { minHeight: SIZE_VALUES.full },
});

export const max_h = StyleSheet.create({
  xxxs: { maxHeight: SIZE_VALUES.xxxs },
  xxs: { maxHeight: SIZE_VALUES.xxs },
  xs: { maxHeight: SIZE_VALUES.xs },
  sm: { maxHeight: SIZE_VALUES.sm },
  md: { maxHeight: SIZE_VALUES.md },
  lg: { maxHeight: SIZE_VALUES.lg },
  xl: { maxHeight: SIZE_VALUES.xl },
  xxl: { maxHeight: SIZE_VALUES.xxl },
  xxxl: { maxHeight: SIZE_VALUES.xxxl },
  full: { maxHeight: SIZE_VALUES.full },
});
