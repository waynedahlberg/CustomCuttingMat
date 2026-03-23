"use client";

import { forwardRef, memo } from "react";
import type { MatConfig } from "@/types/mat";
import { getFontFamily } from "@/lib/fonts";
import {
  buildGridPath,
  buildEdgeTicks,
  buildNumericLabels,
  buildQuarterArc,
  buildArcTicks,
  buildAngleGuides,
} from "@/lib/svgMath";

// ── Opacity constants (independent of scale) ─────────────────────────────────
const MINOR_GRID_OPACITY = 0.22;
const MAJOR_GRID_OPACITY = 0.42;
const TICK_OPACITY = 0.75;
const LABEL_OPACITY = 0.85;
const ARC_OPACITY = 0.65;
const ARC_TICK_OPACITY = 0.70;  // radial spokes need to be clearly visible
const ANGLE_OPACITY = 0.6;

/**
 * All dimensional constants derived from the mat's shorter dimension.
 *
 * Calibrated against the target render (50×35 mat):
 *   ref = 35
 *   labelFontSize = 35 * 0.030 = 1.05 SVG units — fine, readable
 *   labelOffset   = 35 * 0.036 = 1.26 units     — nearly flush with edge
 *   arcTickLength = 35 * 0.055 = 1.925 units     — produces clear radial spokes
 *   angleLabelOff = 35 * 0.13  = 4.55 units      — label near origin, not end
 */
function computeScale(width: number, height: number) {
  const ref = Math.min(width, height);

  return {
    cornerRadius:   ref * 0.04,
    minorTick:      ref * 0.010,   // 1-unit tick
    majorTick:      ref * 0.022,   // 5-unit tick — visibly taller
    arcTickLength:  ref * 0.055,   // radial spokes on arcs — prominent
    labelFontSize:  ref * 0.030,   // edge numeric labels — small and tight
    angleFontSize:  ref * 0.028,   // angle guide labels — slightly smaller
    labelOffset:    ref * 0.036,   // inset from mat edge — nearly flush
    angleLabelOff:  ref * 0.13,    // distance FROM origin for angle labels
    minorGridWidth: ref * 0.003,
    majorGridWidth: ref * 0.006,
    guideStroke:    ref * 0.006,
    tickStroke:     ref * 0.005,
    dashArray:      `${ref * 0.04} ${ref * 0.04}`,
  };
}

interface Props {
  config: MatConfig;
}

const CuttingMatSVG = forwardRef<SVGSVGElement, Props>(function CuttingMatSVG(
  { config },
  ref
) {
  const {
    width,
    height,
    surfaceColor,
    guideColor,
    edgeTicks,
    numericGuides,
    font,
    grid,
    gridOpacity,
    radiusGuides,
    radii,
    tickMarks,
    angularSpacing,
    angleGuides,
    lineThickness,
    labelFontScale,
  } = config;

  const sc = computeScale(width, height);
  const fontFamily = getFontFamily(font);

  // Apply user multipliers on top of the computed scale
  const strokeMul = lineThickness;
  const fontMul   = labelFontScale;
  const originX = 0;
  const originY = height;

  // ── Geometry ──────────────────────────────────────────────────────────────

  const minorGridPath = grid ? buildGridPath(width, height, 1) : null;
  const majorGridPath = grid ? buildGridPath(width, height, 5) : null;

  const topTicks    = edgeTicks ? buildEdgeTicks(width, height, "top",    sc.minorTick, sc.majorTick) : [];
  const bottomTicks = edgeTicks ? buildEdgeTicks(width, height, "bottom", sc.minorTick, sc.majorTick) : [];
  const leftTicks   = edgeTicks ? buildEdgeTicks(width, height, "left",   sc.minorTick, sc.majorTick) : [];
  const rightTicks  = edgeTicks ? buildEdgeTicks(width, height, "right",  sc.minorTick, sc.majorTick) : [];

  const topLabels    = numericGuides ? buildNumericLabels(width, height, "top",    sc.labelOffset) : [];
  const bottomLabels = numericGuides ? buildNumericLabels(width, height, "bottom", sc.labelOffset) : [];
  const leftLabels   = numericGuides ? buildNumericLabels(width, height, "left",   sc.labelOffset) : [];
  const rightLabels  = numericGuides ? buildNumericLabels(width, height, "right",  sc.labelOffset) : [];

  const arcPaths = radiusGuides
    ? radii.map((r) => ({
        id: r.id,
        d: buildQuarterArc(r.value, originX, originY),
        ticks: tickMarks
          ? buildArcTicks(r.value, originX, originY, angularSpacing, sc.arcTickLength)
          : [],
      }))
    : [];

  const angleLines = angleGuides
    ? buildAngleGuides(width, height, originX, originY, sc.angleLabelOff)
    : [];

  // ── Render ────────────────────────────────────────────────────────────────

  return (
    <svg
      ref={ref}
      viewBox={`0 0 ${width} ${height}`}
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: "block", width: "100%", height: "100%" }}
    >
      <defs>
        <clipPath id="mat-clip">
          <rect
            x={0} y={0}
            width={width} height={height}
            rx={sc.cornerRadius} ry={sc.cornerRadius}
          />
        </clipPath>
      </defs>

      {/* Layer 1: Background */}
      <rect
        x={0} y={0}
        width={width} height={height}
        rx={sc.cornerRadius} ry={sc.cornerRadius}
        fill={surfaceColor}
      />

      <g clipPath="url(#mat-clip)">

        {/* Layer 2: Minor grid */}
        {minorGridPath && (
          <path
            d={minorGridPath}
            stroke={guideColor}
            strokeWidth={sc.minorGridWidth * strokeMul}
            strokeOpacity={MINOR_GRID_OPACITY * (gridOpacity / 100)}
            fill="none"
          />
        )}

        {/* Layer 3: Major grid */}
        {majorGridPath && (
          <path
            d={majorGridPath}
            stroke={guideColor}
            strokeWidth={sc.majorGridWidth * strokeMul}
            strokeOpacity={MAJOR_GRID_OPACITY * (gridOpacity / 100)}
            fill="none"
          />
        )}

        {/* Layer 4: Angle guide lines + labels */}
        {angleLines.map((line) => (
          <g key={line.angle}>
            <line
              x1={line.x1} y1={line.y1}
              x2={line.x2} y2={line.y2}
              stroke={guideColor}
              strokeWidth={sc.guideStroke * strokeMul}
              strokeOpacity={ANGLE_OPACITY}
              strokeDasharray={sc.dashArray}
              fill="none"
            />
            <text
              x={line.labelX}
              y={line.labelY}
              fill={guideColor}
              fillOpacity={LABEL_OPACITY}
              fontSize={sc.angleFontSize * fontMul}
              fontFamily={fontFamily}
              textAnchor="middle"
              dominantBaseline="middle"
            >
              {line.angle}°
            </text>
          </g>
        ))}

        {/* Layer 5: Radius arcs + tick marks on arcs */}
        {arcPaths.map(({ id, d, ticks }) => (
          <g key={id}>
            <path
              d={d}
              stroke={guideColor}
              strokeWidth={sc.guideStroke * strokeMul}
              strokeOpacity={ARC_OPACITY}
              strokeDasharray={sc.dashArray}
              fill="none"
            />
            {ticks.map((tick, i) => (
              <line
                key={i}
                x1={tick.x1} y1={tick.y1}
                x2={tick.x2} y2={tick.y2}
                stroke={guideColor}
                strokeWidth={sc.tickStroke * strokeMul}
                strokeOpacity={ARC_TICK_OPACITY}
              />
            ))}
          </g>
        ))}

        {/* Layer 6: Edge ticks — all four sides */}
        {[...topTicks, ...bottomTicks, ...leftTicks, ...rightTicks].map(
          (tick, i) => (
            <line
              key={i}
              x1={tick.x1} y1={tick.y1}
              x2={tick.x2} y2={tick.y2}
              stroke={guideColor}
              strokeWidth={sc.tickStroke * strokeMul}
              strokeOpacity={TICK_OPACITY}
            />
          )
        )}

        {/* Layer 7: Numeric labels — top & bottom */}
        {[...topLabels, ...bottomLabels].map((label, i) => (
          <text
            key={i}
            x={label.x}
            y={label.y}
            fill={guideColor}
            fillOpacity={LABEL_OPACITY}
            fontSize={sc.labelFontSize * fontMul}
            fontFamily={fontFamily}
            textAnchor={label.textAnchor}
            dominantBaseline={label.dominantBaseline}
          >
            {label.value}
          </text>
        ))}

        {/* Layer 8: Numeric labels — left & right (rotated) */}
        {[...leftLabels, ...rightLabels].map((label, i) => (
          <text
            key={i}
            x={label.x}
            y={label.y}
            fill={guideColor}
            fillOpacity={LABEL_OPACITY}
            fontSize={sc.labelFontSize * fontMul}
            fontFamily={fontFamily}
            textAnchor={label.textAnchor}
            dominantBaseline={label.dominantBaseline}
            transform={
              label.rotate !== undefined
                ? `rotate(${label.rotate}, ${label.x}, ${label.y})`
                : undefined
            }
          >
            {label.value}
          </text>
        ))}

      </g>
    </svg>
  );
});

CuttingMatSVG.displayName = "CuttingMatSVG";

export default memo(CuttingMatSVG);
