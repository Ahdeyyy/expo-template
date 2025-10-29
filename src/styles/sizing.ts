import { StyleSheet } from "react-native";

/**
 * Central size values so we can reuse them across width/height/min/max variants.
 * 'full' maps to the string '100%' which is valid for React Native width/height.
 */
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

type SizeKey = keyof typeof SIZE_VALUES;

type StyleName =
  | "width"
  | "minWidth"
  | "maxWidth"
  | "height"
  | "minHeight"
  | "maxHeight";

type SizeStyles = { [key in SizeKey]: { [key: string]: number | string } };

function buildStyles(prop: StyleName) {
  const out: SizeStyles = {} as SizeStyles;
  (Object.keys(SIZE_VALUES) as SizeKey[]).forEach((key) => {
    out[key] = { [prop]: SIZE_VALUES[key] as number | string };
  });
  return out;
}

/**
 * Exports that mirror the original API but now reuse shared size constants.
 * - `w`: width shortcuts
 * - `min_w`: minWidth shortcuts
 * - `max_w`: maxWidth shortcuts
 * - `h`: height shortcuts
 * - `min_h`: minHeight shortcuts
 * - `max_h`: maxHeight shortcuts
 *
 * Each contains the same keys: xxxs, xxs, xs, sm, md, lg, xl, xxl, xxxl, full
 */
export const w = StyleSheet.create(buildStyles("width"));
export const min_w = StyleSheet.create(buildStyles("minWidth"));
export const max_w = StyleSheet.create(buildStyles("maxWidth"));
export const h = StyleSheet.create(buildStyles("height"));
export const min_h = StyleSheet.create(buildStyles("minHeight"));
export const max_h = StyleSheet.create(buildStyles("maxHeight"));
