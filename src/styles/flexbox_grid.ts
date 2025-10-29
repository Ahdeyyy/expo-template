import { StyleSheet } from "react-native";

/**
 * Tailwind-like atomic flexbox helpers for React Native.
 *
 * Exports (short examples):
 * - `flex` -> { 0, 1, auto }
 * - `fd` -> flexDirection helpers: row, col, rowReverse, colReverse
 * - `wrap` -> flexWrap helpers: wrap, nowrap, wrapReverse
 * - `justify` -> justifyContent: start, center, end, between, around, evenly
 * - `items` -> alignItems: start, center, end, baseline, stretch
 * - `self` -> alignSelf: auto, start, center, end, stretch
 * - `grow` -> flexGrow: 0, 1
 * - `shrink` -> flexShrink: 0, 1
 *
 * Usage example:
 * import { fd, justify, items, flex } from "../styles/flexbox_grid";
 * <View style={[fd.row, justify.center, items.center, flex[1]]} />
 */

// Basic flex values: similar to Tailwind's `flex-0`, `flex-1`, `flex-auto`
export const flex = StyleSheet.create({
    0: { flex: 0 },
    1: { flex: 1 },
    auto: { flex: 1 },
});

// Flex direction helpers (camelCase: row, col, rowReverse, colReverse)
export const fd = StyleSheet.create({
    row: { flexDirection: "row" },
    col: { flexDirection: "column" },
    rowReverse: { flexDirection: "row-reverse" },
    colReverse: { flexDirection: "column-reverse" },
});

// Flex wrap helpers
export const wrap = StyleSheet.create({
    wrap: { flexWrap: "wrap" },
    nowrap: { flexWrap: "nowrap" },
    wrapReverse: { flexWrap: "wrap-reverse" },
});

/**
 * flex-basis helpers — mirrors sizing scale used elsewhere in the project.
 * Note: React Native accepts numbers (pixels) and percentage strings for flexBasis.
 */
export const basis = StyleSheet.create({
    xxxs: { flexBasis: 16 },
    xxs: { flexBasis: 32 },
    xs: { flexBasis: 64 },
    sm: { flexBasis: 128 },
    md: { flexBasis: 256 },
    lg: { flexBasis: 512 },
    xl: { flexBasis: 768 },
    xxl: { flexBasis: 1024 },
    xxxl: { flexBasis: 1280 },
    full: { flexBasis: "100%" },
    auto: { flexBasis: "auto" },
    0: { flexBasis: 0 },
});

/**
 * order helpers
 * Note: `order` is not supported by core React Native layouts (native). It is useful
 * for react-native-web or other web builds. For pure native apps you may need to
 * reorder children in JSX instead of relying on `order`.
 */
export const order = StyleSheet.create({
    first: { order: -9999 },
    last: { order: 9999 },
    '-1': { order: -1 },
    0: { order: 0 },
    1: { order: 1 },
    2: { order: 2 },
    3: { order: 3 },
} as any);

/**
 * gap helpers
 * Note: `gap` support varies across React Native versions and platforms. On platforms
 * that don't support `gap`, use the alternative pattern: give the container a
 * negative margin of half the gap and give each child padding of half the gap (or
 * use spacing utilities on children).
 */
export const gap = StyleSheet.create({
    0: { gap: 0 },
    1: { gap: 6 },
    2: { gap: 8 },
    3: { gap: 12 },
    4: { gap: 16 },
    5: { gap: 20 },
    6: { gap: 24 },
    8: { gap: 32 },
    10: { gap: 40 },
    12: { gap: 48 },
    16: { gap: 64 },
    20: { gap: 80 },
});


// justifyContent helpers (start/center/end/space-between/around/evenly)
export const justify = StyleSheet.create({
    start: { justifyContent: "flex-start" },
    center: { justifyContent: "center" },
    end: { justifyContent: "flex-end" },
    between: { justifyContent: "space-between" },
    around: { justifyContent: "space-around" },
    evenly: { justifyContent: "space-evenly" },
});

// alignItems helpers
export const items = StyleSheet.create({
    start: { alignItems: "flex-start" },
    center: { alignItems: "center" },
    end: { alignItems: "flex-end" },
    baseline: { alignItems: "baseline" },
    stretch: { alignItems: "stretch" },
});

// alignSelf helpers (per-item alignment)
export const self = StyleSheet.create({
    auto: { alignSelf: "auto" },
    start: { alignSelf: "flex-start" },
    center: { alignSelf: "center" },
    end: { alignSelf: "flex-end" },
    stretch: { alignSelf: "stretch" },
});

// flexGrow helpers (grow and grow-0)
export const grow = StyleSheet.create({
    0: { flexGrow: 0 },
    1: { flexGrow: 1 },
});

// flexShrink helpers (shrink and shrink-0)
export const shrink = StyleSheet.create({
    0: { flexShrink: 0 },
    1: { flexShrink: 1 },
});

// optional: center helpers for quick centering both axes
export const center = StyleSheet.create({
    center: { justifyContent: "center", alignItems: "center" },
});

/**
 * Grid helpers (primarily for web/react-native-web)
 *
 * Notes:
 * - React Native (native Android/iOS) does not support CSS Grid properties. These
 *   helpers are intended for web builds (react-native-web) or other platforms
 *   that implement CSS grid. We cast these style objects to `any` to avoid
 *   TypeScript errors while keeping helpers available.
 * - For native apps, use flexbox or reorder/wrapper patterns instead.
 */

// grid columns helpers: e.g. gridCols[2] -> gridTemplateColumns: 'repeat(2, minmax(0, 1fr))'
export const gridCols = StyleSheet.create({
    1: { gridTemplateColumns: "repeat(1, minmax(0, 1fr))" },
    2: { gridTemplateColumns: "repeat(2, minmax(0, 1fr))" },
    3: { gridTemplateColumns: "repeat(3, minmax(0, 1fr))" },
    4: { gridTemplateColumns: "repeat(4, minmax(0, 1fr))" },
    6: { gridTemplateColumns: "repeat(6, minmax(0, 1fr))" },
    12: { gridTemplateColumns: "repeat(12, minmax(0, 1fr))" },
} as any);

// grid rows helpers: simple repeat rows
export const gridRows = StyleSheet.create({
    1: { gridTemplateRows: "repeat(1, minmax(0, 1fr))" },
    2: { gridTemplateRows: "repeat(2, minmax(0, 1fr))" },
    3: { gridTemplateRows: "repeat(3, minmax(0, 1fr))" },
    4: { gridTemplateRows: "repeat(4, minmax(0, 1fr))" },
} as any);

// column/row span helpers (span N)
export const colSpan = StyleSheet.create({
    1: { gridColumn: "span 1 / span 1" },
    2: { gridColumn: "span 2 / span 2" },
    3: { gridColumn: "span 3 / span 3" },
    4: { gridColumn: "span 4 / span 4" },
    6: { gridColumn: "span 6 / span 6" },
} as any);

export const rowSpan = StyleSheet.create({
    1: { gridRow: "span 1 / span 1" },
    2: { gridRow: "span 2 / span 2" },
    3: { gridRow: "span 3 / span 3" },
    4: { gridRow: "span 4 / span 4" },
} as any);

// grid auto-flow helper
export const autoFlow = StyleSheet.create({
    row: { gridAutoFlow: "row" },
    column: { gridAutoFlow: "column" },
    dense: { gridAutoFlow: "dense" },
    rowDense: { gridAutoFlow: "row dense" },
    columnDense: { gridAutoFlow: "column dense" },
} as any);

// place helpers: combines align/justify for grid content/ items
export const place = StyleSheet.create({
    start: { placeItems: "start" },
    center: { placeItems: "center" },
    end: { placeItems: "end" },
    stretch: { placeItems: "stretch" },
    "start-start": { placeItems: "start start" },
    "center-center": { placeItems: "center center" },
} as any);

export default {
    flex,
    fd,
    wrap,
    basis,
    order,
    gap,
    gridCols,
    gridRows,
    colSpan,
    rowSpan,
    autoFlow,
    place,
    justify,
    items,
    self,
    grow,
    shrink,
    center,
};
