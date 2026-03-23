"use client";

import {
  useRef,
  useEffect,
  useState,
  useCallback,
  forwardRef,
  useImperativeHandle,
} from "react";
import type { MatConfig } from "@/types/mat";
import CuttingMatSVG from "./CuttingMatSVG";

interface Props {
  config: MatConfig;
}

export interface MatPreviewHandle {
  svgElement: SVGSVGElement | null;
}

const MatPreview = forwardRef<MatPreviewHandle, Props>(function MatPreview(
  { config },
  ref
) {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [containerSize, setContainerSize] = useState({ w: 800, h: 600 });

  // Expose the SVG element to the parent (for export)
  useImperativeHandle(ref, () => ({
    get svgElement() {
      return svgRef.current;
    },
  }));

  // Observe container size changes
  const measure = useCallback(() => {
    if (!containerRef.current) return;
    const { width, height } = containerRef.current.getBoundingClientRect();
    setContainerSize({ w: width, h: height });
  }, []);

  useEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (containerRef.current) ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, [measure]);

  // Calculate the largest size the mat can be while fitting the container
  // with consistent padding on all sides
  const PADDING = 48; // px around the mat
  const availW = containerSize.w - PADDING * 2;
  const availH = containerSize.h - PADDING * 2;
  const matAspect = config.width / config.height;
  const containerAspect = availW / availH;

  let displayW: number;
  let displayH: number;

  if (matAspect > containerAspect) {
    // Mat is wider relative to container — constrain by width
    displayW = availW;
    displayH = availW / matAspect;
  } else {
    // Mat is taller — constrain by height
    displayH = availH;
    displayW = availH * matAspect;
  }

  return (
    <div
      ref={containerRef}
      className="relative flex-1 flex items-center justify-center overflow-hidden bg-[#111111]"
      style={{
        // Subtle dot grid background — same as the original
        backgroundImage:
          "radial-gradient(circle, #2a2a2a 1px, transparent 1px)",
        backgroundSize: "20px 20px",
      }}
    >
      <div
        style={{
          width: displayW,
          height: displayH,
          flexShrink: 0,
          // Subtle shadow so the mat lifts off the background
          filter: "drop-shadow(0 8px 32px rgba(0,0,0,0.6))",
        }}
      >
        <CuttingMatSVG ref={svgRef} config={config} />
      </div>
    </div>
  );
});

MatPreview.displayName = "MatPreview";

export default MatPreview;
