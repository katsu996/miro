import type { Arrowhead, ShapeKind } from "./types";

/** Pastel fills for sticky notes and shapes. */
export const FILL_COLORS = [
  "#FFF59D",
  "#FFCC80",
  "#EF9A9A",
  "#F8BBD0",
  "#CE93D8",
  "#90CAF9",
  "#80DEEA",
  "#A5D6A7",
  "#E6E9EF",
  "#FFFFFF",
];

/** Strong colors for strokes, pen, connectors and plain text. */
export const STROKE_COLORS = [
  "#1E293B",
  "#E03131",
  "#E8590C",
  "#F2B202",
  "#2F9E44",
  "#1971C2",
  "#9C36B5",
  "#868E96",
];

export const STROKE_WIDTHS = [2, 4, 8];

export const FONT_SIZES = [10, 12, 14, 16, 18, 20, 24, 28, 36, 48, 64, 96, 128];

export const SHAPE_KINDS: ShapeKind[] = [
  "rect",
  "round",
  "ellipse",
  "diamond",
  "triangle",
  "parallelogram",
];

export const ARROWHEADS: Arrowhead[] = ["none", "end", "both"];

export const MIN_ZOOM = 0.05;
export const MAX_ZOOM = 4;

export const DEFAULTS = {
  stickyFill: "#FFF59D",
  stickySize: 200,
  stickyFontSize: 24,
  shapeKind: "rect" as ShapeKind,
  shapeFill: "#FFFFFF",
  shapeStroke: "#1E293B",
  shapeStrokeWidth: 2,
  shapeFontSize: 18,
  shapeWidth: 180,
  shapeHeight: 120,
  textColor: "#1E293B",
  textFontSize: 20,
  textWidth: 260,
  penStroke: "#1E293B",
  penWidth: 4,
  connectorStroke: "#1E293B",
  connectorWidth: 2,
  connectorArrow: "end" as Arrowhead,
};
