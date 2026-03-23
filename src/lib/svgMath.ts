/**
 * svgMath.ts
 * Pure math utilities for building the cutting mat SVG.
 * No React, no DOM — all functions are deterministic given inputs.
 */

// ── Grid ────────────────────────────────────────────────────────────────────

/**
 * Build an SVG <path> d-string for a uniform grid.
 * Draws horizontal and vertical lines every `step` units.
 */
export function buildGridPath(
  width: number,
  height: number,
  step: number
): string {
  const lines: string[] = [];

  // Vertical lines
  for (let x = 0; x <= width; x += step) {
    lines.push(`M ${x} 0 L ${x} ${height}`);
  }

  // Horizontal lines
  for (let y = 0; y <= height; y += step) {
    lines.push(`M 0 ${y} L ${width} ${y}`);
  }

  return lines.join(" ");
}

// ── Edge ticks ──────────────────────────────────────────────────────────────

export interface Tick {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

type Edge = "top" | "bottom" | "left" | "right";

/**
 * Returns tick line coordinates for a given edge.
 * Minor ticks (every 1 unit) are shorter; major ticks (every 5) are taller.
 */
export function buildEdgeTicks(
  width: number,
  height: number,
  edge: Edge,
  minorLength = 0.4,
  majorLength = 0.9
): Tick[] {
  const ticks: Tick[] = [];
  const maxVal = edge === "top" || edge === "bottom" ? width : height;

  for (let i = 0; i <= maxVal; i++) {
    const len = i % 5 === 0 ? majorLength : minorLength;

    switch (edge) {
      case "top":
        ticks.push({ x1: i, y1: 0, x2: i, y2: len });
        break;
      case "bottom":
        ticks.push({ x1: i, y1: height, x2: i, y2: height - len });
        break;
      case "left":
        ticks.push({ x1: 0, y1: i, x2: len, y2: i });
        break;
      case "right":
        ticks.push({ x1: width, y1: i, x2: width - len, y2: i });
        break;
    }
  }

  return ticks;
}

// ── Numeric labels ───────────────────────────────────────────────────────────

export interface NumericLabel {
  x: number;
  y: number;
  value: number;
  textAnchor: "start" | "middle" | "end";
  dominantBaseline: "auto" | "middle" | "hanging";
  rotate?: number; // degrees, for left/right edges
}

/**
 * Returns label positions for every 5 units along an edge.
 * Offset nudges the text slightly inside the mat boundary.
 */
export function buildNumericLabels(
  width: number,
  height: number,
  edge: Edge,
  offset = 2
): NumericLabel[] {
  const labels: NumericLabel[] = [];
  const maxVal = edge === "top" || edge === "bottom" ? width : height;

  for (let i = 0; i <= maxVal; i += 5) {
    switch (edge) {
      case "top":
        labels.push({
          x: i,
          y: offset,
          value: i,
          textAnchor: "middle",
          dominantBaseline: "hanging",
        });
        break;
      case "bottom":
        labels.push({
          x: i,
          y: height - offset,
          value: i,
          textAnchor: "middle",
          dominantBaseline: "auto",
        });
        break;
      case "left":
        labels.push({
          x: offset,
          y: height - i, // labels go 0→max from bottom
          value: i,
          textAnchor: "middle",
          dominantBaseline: "middle",
          rotate: -90,
        });
        break;
      case "right":
        labels.push({
          x: width - offset,
          y: height - i,
          value: i,
          textAnchor: "middle",
          dominantBaseline: "middle",
          rotate: 90,
        });
        break;
    }
  }

  return labels;
}

// ── Radius arcs ──────────────────────────────────────────────────────────────

/**
 * Quarter-circle arc from the bottom-left corner origin, sweeping up and right.
 * Start: (originX, originY - r)  →  End: (originX + r, originY)
 */
export function buildQuarterArc(
  radius: number,
  originX: number,
  originY: number
): string {
  const startX = originX;
  const startY = originY - radius;
  const endX = originX + radius;
  const endY = originY;
  return `M ${startX} ${startY} A ${radius} ${radius} 0 0 1 ${endX} ${endY}`;
}

// ── Radius tick marks ────────────────────────────────────────────────────────

export interface ArcTick {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

/**
 * Returns tick mark line segments along a quarter-arc (0°–90°).
 * Ticks are RADIAL — they point outward from the arc's center (the origin),
 * producing the characteristic starburst pattern visible on real cutting mats.
 *
 * Point on arc at angle θ (from vertical): (originX + r·sin θ, originY - r·cos θ)
 * Radial outward direction at θ:            (sin θ, -cos θ)
 */
export function buildArcTicks(
  radius: number,
  originX: number,
  originY: number,
  angularSpacing: number,
  tickLength = 1
): ArcTick[] {
  const ticks: ArcTick[] = [];
  const halfTick = tickLength / 2;

  for (let deg = 0; deg <= 90; deg += angularSpacing) {
    const rad = (deg * Math.PI) / 180;

    // Point on the arc
    const px = originX + radius * Math.sin(rad);
    const py = originY - radius * Math.cos(rad);

    // Radial direction: outward from origin = same direction as the radius vector
    const rx = Math.sin(rad);
    const ry = -Math.cos(rad);

    ticks.push({
      x1: px - rx * halfTick,
      y1: py - ry * halfTick,
      x2: px + rx * halfTick,
      y2: py + ry * halfTick,
    });
  }

  return ticks;
}

// ── Angle guide lines ────────────────────────────────────────────────────────

export interface AngleLine {
  angle: number; // degrees
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  labelX: number;
  labelY: number;
}

const GUIDE_ANGLES = [15, 30, 45, 60];

/**
 * Returns dashed lines from the bottom-left corner at fixed angles.
 * The line extends to the mat boundary (whichever edge it hits first).
 *
 * labelOffset: distance FROM THE ORIGIN along the line where the label sits.
 * The target places labels clustered near the bottom-left, not near the far end.
 */
export function buildAngleGuides(
  width: number,
  height: number,
  originX: number,
  originY: number,
  labelOffset = 4
): AngleLine[] {
  return GUIDE_ANGLES.map((angleDeg) => {
    const rad = (angleDeg * Math.PI) / 180;

    // Direction from vertical, sweeping toward horizontal (SVG y increases down)
    const dx = Math.sin(rad);
    const dy = -Math.cos(rad);

    // Find t where line hits mat boundary
    const candidates: number[] = [];
    if (dx > 0) candidates.push((width  - originX) / dx);
    if (dx < 0) candidates.push((0      - originX) / dx);
    if (dy < 0) candidates.push((0      - originY) / dy);
    if (dy > 0) candidates.push((height - originY) / dy);

    const t = Math.min(...candidates.filter((v) => v > 0));

    const x2 = originX + dx * t;
    const y2 = originY + dy * t;

    // Label sits labelOffset units FROM the origin (near the bottom-left corner)
    const labelX = originX + dx * labelOffset;
    const labelY = originY + dy * labelOffset;

    return { angle: angleDeg, x1: originX, y1: originY, x2, y2, labelX, labelY };
  });
}

// ── Color utilities ──────────────────────────────────────────────────────────

/** Parse a hex color and return { r, g, b } 0–255 */
export function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const clean = hex.replace("#", "");
  const full = clean.length === 3
    ? clean.split("").map((c) => c + c).join("")
    : clean;
  return {
    r: parseInt(full.slice(0, 2), 16),
    g: parseInt(full.slice(2, 4), 16),
    b: parseInt(full.slice(4, 6), 16),
  };
}

/** Convert { r, g, b } 0–255 to hex string */
export function rgbToHex(r: number, g: number, b: number): string {
  return (
    "#" +
    [r, g, b]
      .map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0"))
      .join("")
  );
}

/** Convert HSL to hex */
export function hslToHex(h: number, s: number, l: number): string {
  const sNorm = s / 100;
  const lNorm = l / 100;
  const a = sNorm * Math.min(lNorm, 1 - lNorm);
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    const color = lNorm - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color)
      .toString(16)
      .padStart(2, "0");
  };
  return `#${f(0)}${f(8)}${f(4)}`;
}

/** Convert hex to HSL */
export function hexToHsl(hex: string): { h: number; s: number; l: number } {
  const { r, g, b } = hexToRgb(hex);
  const rNorm = r / 255;
  const gNorm = g / 255;
  const bNorm = b / 255;
  const max = Math.max(rNorm, gNorm, bNorm);
  const min = Math.min(rNorm, gNorm, bNorm);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case rNorm:
        h = ((gNorm - bNorm) / d + (gNorm < bNorm ? 6 : 0)) / 6;
        break;
      case gNorm:
        h = ((bNorm - rNorm) / d + 2) / 6;
        break;
      case bNorm:
        h = ((rNorm - gNorm) / d + 4) / 6;
        break;
    }
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
}
