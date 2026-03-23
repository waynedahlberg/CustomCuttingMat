"use client";

import { useCallback } from "react";
import {
  parseAsBoolean,
  parseAsFloat,
  parseAsInteger,
  parseAsString,
  parseAsStringLiteral,
  useQueryStates,
} from "nuqs";
import { DEFAULT_CONFIG, MatConfig, Unit, PresetName, RadiusEntry, ExportFormat } from "@/types/mat";
import { getPreset } from "@/lib/presets";

// nuqs parsers for each field
const parsers = {
  unit: parseAsStringLiteral(["cm", "in", "px"] as const).withDefault(
    DEFAULT_CONFIG.unit
  ),
  width: parseAsFloat.withDefault(DEFAULT_CONFIG.width),
  height: parseAsFloat.withDefault(DEFAULT_CONFIG.height),
  preset: parseAsStringLiteral([
    "classic",
    "monochrome",
    "neutral",
    "dark-red",
    "blue",
    "warm-orange",
    "pink",
    "teal",
    "custom",
  ] as const).withDefault(DEFAULT_CONFIG.preset),
  surfaceColor: parseAsString.withDefault(DEFAULT_CONFIG.surfaceColor),
  guideColor: parseAsString.withDefault(DEFAULT_CONFIG.guideColor),
  edgeTicks: parseAsBoolean.withDefault(DEFAULT_CONFIG.edgeTicks),
  numericGuides: parseAsBoolean.withDefault(DEFAULT_CONFIG.numericGuides),
  font: parseAsString.withDefault(DEFAULT_CONFIG.font),
  grid: parseAsBoolean.withDefault(DEFAULT_CONFIG.grid),
  gridOpacity: parseAsInteger.withDefault(DEFAULT_CONFIG.gridOpacity),
  radiusGuides: parseAsBoolean.withDefault(DEFAULT_CONFIG.radiusGuides),
  // Radii stored as comma-separated values in URL: "10,20,30"
  radiiValues: parseAsString.withDefault("10,20,30"),
  tickMarks: parseAsBoolean.withDefault(DEFAULT_CONFIG.tickMarks),
  angularSpacing: parseAsInteger.withDefault(DEFAULT_CONFIG.angularSpacing),
  angleGuides: parseAsBoolean.withDefault(DEFAULT_CONFIG.angleGuides),
  exportFormat: parseAsStringLiteral(["svg", "png"] as const).withDefault(
    DEFAULT_CONFIG.exportFormat
  ),
  lineThickness: parseAsFloat.withDefault(DEFAULT_CONFIG.lineThickness),
  labelFontScale: parseAsFloat.withDefault(DEFAULT_CONFIG.labelFontScale),
};

function parseRadii(raw: string): RadiusEntry[] {
  return raw
    .split(",")
    .filter(Boolean)
    .slice(0, 3)
    .map((v, i) => ({ id: `r${i + 1}`, value: parseFloat(v) || 10 }));
}

function serializeRadii(radii: RadiusEntry[]): string {
  return radii.map((r) => r.value).join(",");
}

export function useMatConfig() {
  const [state, setState] = useQueryStates(parsers, {
    history: "replace",
    shallow: true,
  });

  const config: MatConfig = {
    unit: state.unit as Unit,
    width: state.width,
    height: state.height,
    preset: state.preset as PresetName,
    surfaceColor: state.surfaceColor,
    guideColor: state.guideColor,
    edgeTicks: state.edgeTicks,
    numericGuides: state.numericGuides,
    font: state.font,
    grid: state.grid,
    gridOpacity: state.gridOpacity,
    radiusGuides: state.radiusGuides,
    radii: parseRadii(state.radiiValues),
    tickMarks: state.tickMarks,
    angularSpacing: state.angularSpacing,
    angleGuides: state.angleGuides,
    exportFormat: state.exportFormat as ExportFormat,
    lineThickness: state.lineThickness,
    labelFontScale: state.labelFontScale,
  };

  // ── Updaters ────────────────────────────────────────────────────────────

  const setUnit = useCallback(
    (unit: Unit) => setState({ unit }),
    [setState]
  );
  const setWidth = useCallback(
    (width: number) => setState({ width }),
    [setState]
  );
  const setHeight = useCallback(
    (height: number) => setState({ height }),
    [setState]
  );

  const setPreset = useCallback(
    (preset: PresetName) => {
      if (preset === "custom") {
        setState({ preset });
      } else {
        const p = getPreset(preset);
        setState({ preset, surfaceColor: p.surfaceColor, guideColor: p.guideColor });
      }
    },
    [setState]
  );

  const setSurfaceColor = useCallback(
    (surfaceColor: string) => setState({ surfaceColor, preset: "custom" }),
    [setState]
  );
  const setGuideColor = useCallback(
    (guideColor: string) => setState({ guideColor, preset: "custom" }),
    [setState]
  );

  const setEdgeTicks = useCallback(
    (edgeTicks: boolean) => setState({ edgeTicks }),
    [setState]
  );
  const setNumericGuides = useCallback(
    (numericGuides: boolean) => setState({ numericGuides }),
    [setState]
  );
  const setFont = useCallback(
    (font: string) => setState({ font }),
    [setState]
  );
  const setGrid = useCallback(
    (grid: boolean) => setState({ grid }),
    [setState]
  );
  const setGridOpacity = useCallback(
    (gridOpacity: number) => setState({ gridOpacity }),
    [setState]
  );
  const setRadiusGuides = useCallback(
    (radiusGuides: boolean) => setState({ radiusGuides }),
    [setState]
  );

  const setRadii = useCallback(
    (radii: RadiusEntry[]) => setState({ radiiValues: serializeRadii(radii) }),
    [setState]
  );
  const addRadius = useCallback(() => {
    const current = parseRadii(state.radiiValues);
    if (current.length >= 3) return;
    const last = current[current.length - 1]?.value ?? 10;
    const next = [...current, { id: `r${current.length + 1}`, value: last + 10 }];
    setState({ radiiValues: serializeRadii(next) });
  }, [state.radiiValues, setState]);

  const removeRadius = useCallback(
    (id: string) => {
      const current = parseRadii(state.radiiValues);
      const next = current
        .filter((r) => r.id !== id)
        .map((r, i) => ({ ...r, id: `r${i + 1}` }));
      setState({ radiiValues: serializeRadii(next) });
    },
    [state.radiiValues, setState]
  );

  const updateRadius = useCallback(
    (id: string, value: number) => {
      const current = parseRadii(state.radiiValues);
      const next = current.map((r) => (r.id === id ? { ...r, value } : r));
      setState({ radiiValues: serializeRadii(next) });
    },
    [state.radiiValues, setState]
  );

  const setTickMarks = useCallback(
    (tickMarks: boolean) => setState({ tickMarks }),
    [setState]
  );
  const setAngularSpacing = useCallback(
    (angularSpacing: number) => setState({ angularSpacing }),
    [setState]
  );
  const setAngleGuides = useCallback(
    (angleGuides: boolean) => setState({ angleGuides }),
    [setState]
  );
  const setExportFormat = useCallback(
    (exportFormat: ExportFormat) => setState({ exportFormat }),
    [setState]
  );
  const setLineThickness = useCallback(
    (lineThickness: number) => setState({ lineThickness }),
    [setState]
  );
  const setLabelFontScale = useCallback(
    (labelFontScale: number) => setState({ labelFontScale }),
    [setState]
  );

  const resetConfig = useCallback(
    () =>
      setState({
        unit: DEFAULT_CONFIG.unit,
        width: DEFAULT_CONFIG.width,
        height: DEFAULT_CONFIG.height,
        preset: DEFAULT_CONFIG.preset,
        surfaceColor: DEFAULT_CONFIG.surfaceColor,
        guideColor: DEFAULT_CONFIG.guideColor,
        edgeTicks: DEFAULT_CONFIG.edgeTicks,
        numericGuides: DEFAULT_CONFIG.numericGuides,
        font: DEFAULT_CONFIG.font,
        grid: DEFAULT_CONFIG.grid,
        gridOpacity: DEFAULT_CONFIG.gridOpacity,
        radiusGuides: DEFAULT_CONFIG.radiusGuides,
        radiiValues: serializeRadii(DEFAULT_CONFIG.radii),
        tickMarks: DEFAULT_CONFIG.tickMarks,
        angularSpacing: DEFAULT_CONFIG.angularSpacing,
        angleGuides: DEFAULT_CONFIG.angleGuides,
        exportFormat: DEFAULT_CONFIG.exportFormat,
        lineThickness: DEFAULT_CONFIG.lineThickness,
        labelFontScale: DEFAULT_CONFIG.labelFontScale,
      }),
    [setState]
  );

  return {
    config,
    setUnit,
    setWidth,
    setHeight,
    setPreset,
    setSurfaceColor,
    setGuideColor,
    setEdgeTicks,
    setNumericGuides,
    setFont,
    setGrid,
    setGridOpacity,
    setRadiusGuides,
    setRadii,
    addRadius,
    removeRadius,
    updateRadius,
    setTickMarks,
    setAngularSpacing,
    setAngleGuides,
    setExportFormat,
    setLineThickness,
    setLabelFontScale,
    resetConfig,
  };
}
