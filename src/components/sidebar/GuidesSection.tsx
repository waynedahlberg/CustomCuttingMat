"use client";

import type { MatConfig } from "@/types/mat";
import type { useMatConfig } from "@/hooks/useMatConfig";
import { FONT_OPTIONS } from "@/lib/fonts";
import Toggle from "@/components/controls/Toggle";
import RangeSlider from "@/components/controls/RangeSlider";
import AppSelect from "@/components/controls/AppSelect";
import NumberInput from "@/components/controls/NumberInput";

type Store = ReturnType<typeof useMatConfig>;

interface Props {
  config: MatConfig;
  store: Store;
}

function Row({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between py-2">
      <span className="control-label">{label}</span>
      {children}
    </div>
  );
}

const FONT_SELECT_OPTIONS = FONT_OPTIONS.map((f) => ({
  value: f.value,
  label: f.label,
}));

export default function GuidesSection({ config, store }: Props) {
  return (
    <div className="panel-section">
      <h2 className="section-title">Guides</h2>
      <p className="section-description">
        Configure alignment and measurement guides.
      </p>

      <div className="divide-y divide-[#222]">

        {/* Edge Ticks */}
        <Row label="Edge Ticks">
          <Toggle checked={config.edgeTicks} onCheckedChange={store.setEdgeTicks} />
        </Row>

        {/* Numeric Guides */}
        <Row label="Numeric Guides">
          <Toggle checked={config.numericGuides} onCheckedChange={store.setNumericGuides} />
        </Row>

        {/* Typography */}
        <div className="py-2 flex items-center justify-between gap-3">
          <span className="control-label shrink-0">Typography</span>
          <AppSelect
            value={config.font}
            onChange={store.setFont}
            options={FONT_SELECT_OPTIONS}
            className="flex-1"
          />
        </div>

        {/* Line Thickness */}
        <div className="py-2">
          <div className="flex items-center justify-between mb-2">
            <span className="control-label">Line Thickness</span>
            <span className="text-[11px] font-mono text-[#888]">
              {config.lineThickness.toFixed(2)}×
            </span>
          </div>
          <RangeSlider
            value={config.lineThickness}
            onChange={store.setLineThickness}
            min={0.25}
            max={4}
            step={0.05}
          />
        </div>

        {/* Label Font Size */}
        <div className="py-2">
          <div className="flex items-center justify-between mb-2">
            <span className="control-label">Label Size</span>
            <span className="text-[11px] font-mono text-[#888]">
              {config.labelFontScale.toFixed(2)}×
            </span>
          </div>
          <RangeSlider
            value={config.labelFontScale}
            onChange={store.setLabelFontScale}
            min={0.25}
            max={4}
            step={0.05}
          />
        </div>

        {/* Grid */}
        <Row label="Grid">
          <Toggle checked={config.grid} onCheckedChange={store.setGrid} />
        </Row>

        {/* Grid Opacity — only shown when grid is on */}
        {config.grid && (
          <div className="py-2">
            <div className="flex items-center justify-between mb-2">
              <span className="control-label">Grid Opacity</span>
              <span className="text-[11px] font-mono text-[#888]">
                {config.gridOpacity}%
              </span>
            </div>
            <RangeSlider
              value={config.gridOpacity}
              onChange={store.setGridOpacity}
              min={0}
              max={100}
              step={1}
            />
          </div>
        )}

        {/* Radius Guides */}
        <Row label="Radius Guides">
          <Toggle
            checked={config.radiusGuides}
            onCheckedChange={store.setRadiusGuides}
          />
        </Row>

        {/* Radii list — shown when radius guides are on */}
        {config.radiusGuides && (
          <div className="py-2 flex flex-col gap-2">
            {config.radii.map((r, idx) => (
              <div key={r.id} className="flex items-center gap-2">
                <span className="control-label w-8 shrink-0">
                  R{idx + 1}
                </span>
                <NumberInput
                  value={r.value}
                  onChange={(v) => store.updateRadius(r.id, v)}
                  min={1}
                  max={9999}
                  step={1}
                  className="flex-1"
                />
                <button
                  onClick={() => store.removeRadius(r.id)}
                  className={[
                    "w-6 h-6 flex items-center justify-center rounded",
                    "text-[#666] hover:text-[#e5e5e5] hover:bg-[#2a2a2a]",
                    "text-sm font-mono transition-colors shrink-0",
                  ].join(" ")}
                  aria-label={`Remove R${idx + 1}`}
                >
                  −
                </button>
              </div>
            ))}

            {/* Add radius button — shown when fewer than 3 */}
            {config.radii.length < 3 && (
              <button
                onClick={store.addRadius}
                className={[
                  "flex items-center gap-1.5 text-[11px] font-mono text-[#666]",
                  "hover:text-[#2dd4bf] transition-colors mt-1 w-fit",
                ].join(" ")}
              >
                <span className="text-base leading-none">+</span>
                <span>Add radius</span>
              </button>
            )}
          </div>
        )}

        {/* Tick Marks (on arcs) */}
        {config.radiusGuides && (
          <Row label="Tick Marks">
            <Toggle
              checked={config.tickMarks}
              onCheckedChange={store.setTickMarks}
            />
          </Row>
        )}

        {/* Angular Spacing — shown when tick marks are on */}
        {config.radiusGuides && config.tickMarks && (
          <div className="py-2">
            <div className="flex items-center justify-between mb-2">
              <span className="control-label">Angular Spacing</span>
              <span className="text-[11px] font-mono text-[#888]">
                {config.angularSpacing}°
              </span>
            </div>
            <RangeSlider
              value={config.angularSpacing}
              onChange={store.setAngularSpacing}
              min={1}
              max={45}
              step={1}
            />
          </div>
        )}

        {/* Angle Guides */}
        <Row label="Angle Guides">
          <Toggle
            checked={config.angleGuides}
            onCheckedChange={store.setAngleGuides}
          />
        </Row>

      </div>
    </div>
  );
}
