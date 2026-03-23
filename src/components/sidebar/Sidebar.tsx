"use client";

import { useRef, useEffect, useState } from "react";
import type { useMatConfig } from "@/hooks/useMatConfig";
import type { useExport } from "@/hooks/useExport";
import MatSizeSection from "./MatSizeSection";
import SurfaceSection from "./SurfaceSection";
import GuidesSection from "./GuidesSection";
import DownloadSection from "./DownloadSection";

type Store = ReturnType<typeof useMatConfig>;
type Exporter = ReturnType<typeof useExport>;

interface Props {
  store: Store;
  exporter: Exporter;
  /** Called when the mobile close / backdrop is tapped */
  onClose?: () => void;
}

export default function Sidebar({ store, exporter, onClose }: Props) {
  const { config } = store;
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);

  // Shadow under the header when the panel is scrolled
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const onScroll = () => setScrolled(el.scrollTop > 4);
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="flex flex-col h-full bg-[#111111]">

      {/* ── Sticky header ── */}
      <div
        className={[
          "shrink-0 px-4 py-4 border-b border-[#2a2a2a] transition-shadow duration-150",
          scrolled ? "shadow-[0_4px_12px_rgba(0,0,0,0.5)]" : "",
        ].join(" ")}
      >
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-sm font-bold font-mono leading-none">
            <span className="bg-[#2dd4bf] text-[#0a1a16] px-1 py-0.5 rounded-sm">
              Cutting mat bg generator
            </span>
          </h1>
          <div className="flex items-center gap-2">
            {/* Reset */}
            <button
              onClick={store.resetConfig}
              className="text-[#555] hover:text-[#e5e5e5] transition-colors"
              aria-label="Reset to defaults"
              title="Reset to defaults"
            >
              <svg
                width="16" height="16" viewBox="0 0 24 24"
                fill="none" stroke="currentColor"
                strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="3" />
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
              </svg>
            </button>
            {/* Mobile close button */}
            {onClose && (
              <button
                onClick={onClose}
                className="md:hidden text-[#555] hover:text-[#e5e5e5] transition-colors"
                aria-label="Close panel"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="1.5"
                  strokeLinecap="round" strokeLinejoin="round"
                >
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        </div>
        <p className="text-[11px] text-[#555] leading-relaxed">
          Fully customizable SVG cutting mat. Adjust size, grid, ticks, colors,
          and typography. Use it for backgrounds, and wallpapers.
        </p>
      </div>

      {/* ── Scrollable sections ── */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto">
        <MatSizeSection config={config} store={store} />
        <SurfaceSection config={config} store={store} />
        <GuidesSection config={config} store={store} />

        {/* Spacer so download section doesn't abut the last guide row */}
        <div className="h-4" />
      </div>

      {/* ── Sticky download + footer ── */}
      <div className="shrink-0 border-t border-[#2a2a2a]">
        <DownloadSection config={config} store={store} exporter={exporter} />
        <div className="px-4 pb-3">
          <p className="text-[10px] text-[#333] font-mono">
            Made by{" "}
            <a
              href="https://x.com/waynedahlberg"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#555] hover:text-[#777] transition-colors"
            >
              @waynedahlberg
            </a>
          </p>
        </div>
      </div>

    </div>
  );
}
