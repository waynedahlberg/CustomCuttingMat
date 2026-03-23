"use client";

import type { MatConfig, Unit } from "@/types/mat";
import type { useMatConfig } from "@/hooks/useMatConfig";
import NumberInput from "@/components/controls/NumberInput";
import AppSelect from "@/components/controls/AppSelect";

const UNIT_OPTIONS = [
  { value: "cm", label: "cm" },
  { value: "in", label: "in" },
  { value: "px", label: "px" },
];

// Sensible bounds per unit
const BOUNDS: Record<Unit, { min: number; max: number; step: number }> = {
  cm: { min: 1, max: 300, step: 1 },
  in: { min: 1, max: 120, step: 0.5 },
  px: { min: 100, max: 10000, step: 10 },
};

type Store = ReturnType<typeof useMatConfig>;

interface Props {
  config: MatConfig;
  store: Store;
}

export default function MatSizeSection({ config, store }: Props) {
  const bounds = BOUNDS[config.unit];

  return (
    <div className="panel-section">
      <h2 className="section-title">Mat Size</h2>

      <div className="flex items-end gap-3 mt-3">
        {/* Unit */}
        <div className="flex flex-col gap-1">
          <span className="control-label">Unit</span>
          <AppSelect
            value={config.unit}
            onChange={(v) => store.setUnit(v as Unit)}
            options={UNIT_OPTIONS}
            className="w-[72px]"
          />
        </div>

        {/* Width */}
        <div className="flex flex-col gap-1 flex-1">
          <span className="control-label">Width</span>
          <NumberInput
            value={config.width}
            onChange={store.setWidth}
            min={bounds.min}
            max={bounds.max}
            step={bounds.step}
          />
        </div>

        {/* Height */}
        <div className="flex flex-col gap-1 flex-1">
          <span className="control-label">Height</span>
          <NumberInput
            value={config.height}
            onChange={store.setHeight}
            min={bounds.min}
            max={bounds.max}
            step={bounds.step}
          />
        </div>
      </div>
    </div>
  );
}
