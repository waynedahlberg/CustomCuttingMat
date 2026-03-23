"use client";

import type { MatConfig, PresetName } from "@/types/mat";
import type { useMatConfig } from "@/hooks/useMatConfig";
import { PRESETS } from "@/lib/presets";
import ColorPicker from "@/components/controls/ColorPicker";

type Store = ReturnType<typeof useMatConfig>;

interface Props {
  config: MatConfig;
  store: Store;
}

export default function SurfaceSection({ config, store }: Props) {
  return (
    <div className="panel-section">
      <h2 className="section-title">Surface</h2>
      <p className="section-description">
        Control the mat&apos;s color, choose from a preset or create your own.
      </p>

      {/* Preset grid */}
      <div className="flex flex-wrap gap-x-4 gap-y-2 mb-4">
        {PRESETS.map((preset) => (
          <button
            key={preset.name}
            onClick={() => store.setPreset(preset.name as PresetName)}
            className="flex items-center gap-1.5 cursor-pointer group"
            aria-pressed={config.preset === preset.name}
          >
            {/* Color dot / custom indicator */}
            {preset.name === "custom" ? (
              <span
                className={[
                  "w-3 h-3 rounded-full border flex items-center justify-center shrink-0",
                  config.preset === "custom"
                    ? "border-[#e5e5e5]"
                    : "border-[#555]",
                ].join(" ")}
                style={{
                  background:
                    "conic-gradient(#555 0deg, #888 90deg, #555 180deg, #888 270deg)",
                }}
              />
            ) : (
              <span
                className={[
                  "w-3 h-3 rounded-full shrink-0 ring-offset-[#1a1a1a]",
                  config.preset === preset.name
                    ? "ring-2 ring-offset-1 ring-white"
                    : "",
                ].join(" ")}
                style={{ backgroundColor: preset.dotColor }}
              />
            )}
            <span
              className={[
                "text-[11px] font-mono transition-colors",
                config.preset === preset.name
                  ? "text-[#e5e5e5]"
                  : "text-[#888] group-hover:text-[#bbb]",
              ].join(" ")}
            >
              {preset.label}
            </span>
          </button>
        ))}
      </div>

      {/* Custom color pickers — always visible but only meaningful on custom */}
      <div className="flex gap-3">
        <div className="flex-1">
          <ColorPicker
            label="Surface Color"
            value={config.surfaceColor}
            onChange={store.setSurfaceColor}
          />
        </div>
        <div className="flex-1">
          <ColorPicker
            label="Guide Color"
            value={config.guideColor}
            onChange={store.setGuideColor}
          />
        </div>
      </div>
    </div>
  );
}
