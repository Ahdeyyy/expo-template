import { StyleSheet } from "react-native";

/**
 * Atomic border & outline helpers (Tailwind-like) for React Native / web.
 *
 * Exports:
 * - `border` -> borderWidth shortcuts (0, 1, 2, 4)
 * - `bt`, `br`, `bb`, `bl` -> side border widths
 * - `rounded` -> borderRadius scale (none, sm, md, lg, full)
 * - `borderColor` -> a small static set of colors (use `useThemedStyles` for theme-aware colors)
 * - `borderStyle` -> solid | dashed | dotted
 * - `outline` -> outlineWidth/outlineColor helpers (web-first; cast to any)
 *
 * Notes:
 * - `outline*` and `outlineColor`/`outlineWidth` are not part of core React Native
 *   on native iOS/Android. They work on web (react-native-web) and some platforms.
 *   We cast those helpers to `any` to keep TypeScript happy while making them
 *   available for web builds.
 * - For theme-aware border colors use `useThemedStyles()` from `src/styles/themed`
 *   which already exposes `border` color helpers.
 */

export const border = StyleSheet.create({
    0: { borderWidth: 0 },
    1: { borderWidth: 1 },
    2: { borderWidth: 2 },
    4: { borderWidth: 4 },
});

export const bt = StyleSheet.create({
    0: { borderTopWidth: 0 },
    1: { borderTopWidth: 1 },
    2: { borderTopWidth: 2 },
    4: { borderTopWidth: 4 },
});

export const br = StyleSheet.create({
    0: { borderRightWidth: 0 },
    1: { borderRightWidth: 1 },
    2: { borderRightWidth: 2 },
    4: { borderRightWidth: 4 },
});

export const bb = StyleSheet.create({
    0: { borderBottomWidth: 0 },
    1: { borderBottomWidth: 1 },
    2: { borderBottomWidth: 2 },
    4: { borderBottomWidth: 4 },
});

export const bl = StyleSheet.create({
    0: { borderLeftWidth: 0 },
    1: { borderLeftWidth: 1 },
    2: { borderLeftWidth: 2 },
    4: { borderLeftWidth: 4 },
});

export const rounded = StyleSheet.create({
    none: { borderRadius: 0 },
    sm: { borderRadius: 4 },
    md: { borderRadius: 8 },
    lg: { borderRadius: 16 },
    full: { borderRadius: 9999 },
});

// Small set of static border colors. Prefer themed.ts for theme colors.
export const borderColor = StyleSheet.create({
    transparent: { borderColor: "transparent" },
    black: { borderColor: "#000000" },
    white: { borderColor: "#FFFFFF" },
    gray: { borderColor: "#E5E7EB" },
    dark: { borderColor: "#374151" },
});

export const borderStyle = StyleSheet.create({
    solid: { borderStyle: "solid" },
    dashed: { borderStyle: "dashed" },
    dotted: { borderStyle: "dotted" },
});

// Outline helpers are primarily web-only; cast to any for TypeScript compatibility.
export const outline = StyleSheet.create({
    0: { outlineWidth: 0 },
    1: { outlineWidth: 1 },
    2: { outlineWidth: 2 },
    blue: { outlineColor: "#3B82F6" },
    black: { outlineColor: "#000000" },
    none: { outlineStyle: "none" },
} as any);

export default {
    border,
    bt,
    br,
    bb,
    bl,
    rounded,
    borderColor,
    borderStyle,
    outline,
};

