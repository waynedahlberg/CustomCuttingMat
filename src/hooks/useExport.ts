"use client";

import { useCallback } from "react";
import { toPng } from "html-to-image";
import type { ExportFormat } from "@/types/mat";

export function useExport(svgRef: React.RefObject<SVGSVGElement | null>) {
  const downloadSvg = useCallback(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const serializer = new XMLSerializer();
    const source = serializer.serializeToString(svg);
    const blob = new Blob(
      ['<?xml version="1.0" standalone="no"?>\r\n' + source],
      { type: "image/svg+xml;charset=utf-8" }
    );
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "cutting-mat.svg";
    link.click();
    URL.revokeObjectURL(url);
  }, [svgRef]);

  const downloadPng = useCallback(async () => {
    const svg = svgRef.current;
    if (!svg) return;

    // Get the actual SVG dimensions (not the scaled preview size)
    const width = svg.viewBox.baseVal.width;
    const height = svg.viewBox.baseVal.height;

    // Scale up to a reasonable resolution (96px per unit, capped at 8000px wide)
    const scale = Math.min(8000 / width, 96);
    const pixelWidth = Math.round(width * scale);
    const pixelHeight = Math.round(height * scale);

    try {
      const dataUrl = await toPng(svg as unknown as HTMLElement, {
        width: pixelWidth,
        height: pixelHeight,
        style: {
          width: `${pixelWidth}px`,
          height: `${pixelHeight}px`,
        },
      });

      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = "cutting-mat.png";
      link.click();
    } catch (err) {
      console.error("PNG export failed:", err);
    }
  }, [svgRef]);

  const copyToClipboard = useCallback(async () => {
    const svg = svgRef.current;
    if (!svg) return;

    const serializer = new XMLSerializer();
    const source = serializer.serializeToString(svg);

    try {
      await navigator.clipboard.writeText(source);
    } catch (err) {
      console.error("Clipboard copy failed:", err);
    }
  }, [svgRef]);

  const trigger = useCallback(
    async (format: ExportFormat) => {
      if (format === "svg") {
        downloadSvg();
      } else {
        await downloadPng();
      }
    },
    [downloadSvg, downloadPng]
  );

  return { trigger, downloadSvg, downloadPng, copyToClipboard };
}
