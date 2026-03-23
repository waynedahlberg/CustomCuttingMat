"use client";

import { useRef, useMemo, useState, useCallback, Suspense } from "react";
import { useMatConfig } from "@/hooks/useMatConfig";
import { useExport } from "@/hooks/useExport";
import Sidebar from "@/components/sidebar/Sidebar";
import MatPreview, { type MatPreviewHandle } from "@/components/mat/MatPreview";
import MobileDrawer from "@/components/MobileDrawer";

function App() {
  const matRef = useRef<MatPreviewHandle>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const store = useMatConfig();

  const svgRef = useMemo(
    () => ({
      get current() {
        return matRef.current?.svgElement ?? null;
      },
    }),
    []
  );

  const exporter = useExport(svgRef);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  const sidebarContent = (
    <Sidebar store={store} exporter={exporter} onClose={closeDrawer} />
  );

  return (
    <div className="flex h-full w-full overflow-hidden bg-[#111111]">

      {/* ── Desktop sidebar ── */}
      <aside className="hidden md:flex w-[320px] shrink-0 flex-col h-full border-r border-[#2a2a2a]">
        {sidebarContent}
      </aside>

      {/* ── Mat preview ── */}
      <div className="relative flex-1 flex flex-col overflow-hidden">
        <MatPreview ref={matRef} config={store.config} />

        {/* Mobile "Customize" button */}
        <div className="md:hidden absolute bottom-5 left-1/2 -translate-x-1/2">
          <button
            onClick={() => setDrawerOpen(true)}
            className={[
              "flex items-center gap-2 px-5 py-2.5 rounded-full",
              "bg-[#1a1a1a] border border-[#2a2a2a] text-[#e5e5e5]",
              "text-xs font-mono shadow-xl",
              "hover:bg-[#222] hover:border-[#3a3a3a] transition-colors",
              "active:scale-95",
            ].join(" ")}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="1.5"
              strokeLinecap="round" strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
            </svg>
            Customize
          </button>
        </div>
      </div>

      {/* ── Mobile drawer ── */}
      <MobileDrawer open={drawerOpen} onClose={closeDrawer}>
        {sidebarContent}
      </MobileDrawer>

    </div>
  );
}

// Suspense required for nuqs useSearchParams in Next.js 15 App Router
export default function Home() {
  return (
    <Suspense>
      <App />
    </Suspense>
  );
}
