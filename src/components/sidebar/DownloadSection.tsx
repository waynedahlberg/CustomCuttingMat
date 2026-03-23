"use client";

import { useState } from "react";
import type { MatConfig, ExportFormat } from "@/types/mat";
import type { useMatConfig } from "@/hooks/useMatConfig";
import type { useExport } from "@/hooks/useExport";
import AppSelect from "@/components/controls/AppSelect";

const FORMAT_OPTIONS = [
  { value: "png", label: "PNG" },
  { value: "svg", label: "SVG" },
];

type Store = ReturnType<typeof useMatConfig>;
type Exporter = ReturnType<typeof useExport>;

interface Props {
  config: MatConfig;
  store: Store;
  exporter: Exporter;
}

export default function DownloadSection({ config, store, exporter }: Props) {
  const [copying, setCopying] = useState(false);

  const handleCopy = async () => {
    setCopying(true);
    await exporter.copyToClipboard();
    setTimeout(() => setCopying(false), 1500);
  };

  return (
    <div className="px-4 py-3 flex flex-col gap-2">
      {/* Format + Download row */}
      <div className="flex items-center gap-2">
        <AppSelect
          value={config.exportFormat}
          onChange={(v) => store.setExportFormat(v as ExportFormat)}
          options={FORMAT_OPTIONS}
          className="w-[80px]"
        />
        <button
          onClick={() => exporter.trigger(config.exportFormat)}
          className={[
            "flex-1 h-8 rounded text-xs font-mono font-medium",
            "bg-[#e5e5e5] text-[#111] hover:bg-white",
            "active:bg-[#ccc] transition-colors",
          ].join(" ")}
        >
          Download
        </button>
      </div>

      {/* Copy SVG to clipboard */}
      <button
        onClick={handleCopy}
        className={[
          "w-full h-8 rounded text-xs font-mono border border-[#2a2a2a] flex items-center justify-center gap-1.5",
          "transition-colors",
          copying
            ? "text-[#2dd4bf] border-[#2dd4bf]"
            : "text-[#666] hover:text-[#e5e5e5] hover:border-[#3a3a3a]",
        ].join(" ")}
      >
        {copying ? (
          <>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            Copied!
          </>
        ) : (
          <>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
            </svg>
            Copy SVG
          </>
        )}
      </button>
    </div>
  );
}
