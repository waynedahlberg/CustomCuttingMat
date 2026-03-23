"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import * as Popover from "@radix-ui/react-popover";
import { hexToHsl, hslToHex } from "@/lib/svgMath";

interface Props {
  value: string;      // hex color
  onChange: (hex: string) => void;
  label: string;
}

export default function ColorPicker({ value, onChange, label }: Props) {
  const { h, s, l } = hexToHsl(value);

  // Local HSL state — committed to parent on every change
  const [hue, setHue] = useState(h);
  const [sat, setSat] = useState(s);
  const [lit, setLit] = useState(l);
  const [hexInput, setHexInput] = useState(value);
  const [open, setOpen] = useState(false);

  // Sync local state when external value changes (e.g. preset switch)
  useEffect(() => {
    const { h: nh, s: ns, l: nl } = hexToHsl(value);
    setHue(nh);
    setSat(ns);
    setLit(nl);
    setHexInput(value);
  }, [value]);

  const commit = useCallback(
    (nh: number, ns: number, nl: number) => {
      const hex = hslToHex(nh, ns, nl);
      setHexInput(hex);
      onChange(hex);
    },
    [onChange]
  );

  const handleHue = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const v = parseInt(e.target.value);
      setHue(v);
      commit(v, sat, lit);
    },
    [sat, lit, commit]
  );

  // 2D saturation/lightness pad
  const padRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const pickFromPad = useCallback(
    (clientX: number, clientY: number) => {
      if (!padRef.current) return;
      const rect = padRef.current.getBoundingClientRect();
      const nx = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      const ny = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
      // x = saturation 0→100, y = lightness 100→0 (top is light)
      const ns = Math.round(nx * 100);
      const nl = Math.round((1 - ny) * 100);
      setSat(ns);
      setLit(nl);
      commit(hue, ns, nl);
    },
    [hue, commit]
  );

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (dragging.current) pickFromPad(e.clientX, e.clientY);
    };
    const onUp = () => { dragging.current = false; };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
  }, [pickFromPad]);

  const handleHexInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    setHexInput(raw);
    const cleaned = raw.startsWith("#") ? raw : `#${raw}`;
    if (/^#[0-9a-fA-F]{6}$/.test(cleaned)) {
      const { h: nh, s: ns, l: nl } = hexToHsl(cleaned);
      setHue(nh);
      setSat(ns);
      setLit(nl);
      onChange(cleaned);
    }
  };

  // Thumb position on the 2D pad
  const thumbX = `${sat}%`;
  const thumbY = `${100 - lit}%`;
  const currentColor = hslToHex(hue, sat, lit);

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <div className="flex flex-col gap-1">
        <span className="control-label">{label}</span>
        <Popover.Trigger asChild>
          <button
            className={[
              "w-full h-9 rounded border border-[#2a2a2a] cursor-pointer",
              "hover:border-[#3a3a3a] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#2dd4bf]",
              "transition-colors",
            ].join(" ")}
            style={{ backgroundColor: value }}
            aria-label={`Pick ${label}`}
          />
        </Popover.Trigger>
      </div>

      <Popover.Portal>
        <Popover.Content
          sideOffset={8}
          align="start"
          className={[
            "z-50 w-56 rounded-lg border border-[#2a2a2a] bg-[#1a1a1a] p-3 shadow-2xl",
            "focus:outline-none",
          ].join(" ")}
        >
          {/* 2D Saturation/Lightness pad */}
          <div
            ref={padRef}
            className="relative w-full rounded mb-3 cursor-crosshair select-none"
            style={{
              height: 120,
              background: [
                `linear-gradient(to top, #000, transparent)`,
                `linear-gradient(to right, #fff, hsl(${hue}, 100%, 50%))`,
              ].join(", "),
            }}
            onMouseDown={(e) => {
              dragging.current = true;
              pickFromPad(e.clientX, e.clientY);
            }}
          >
            {/* Thumb */}
            <div
              className="absolute w-3 h-3 rounded-full border-2 border-white shadow -translate-x-1/2 -translate-y-1/2 pointer-events-none"
              style={{
                left: thumbX,
                top: thumbY,
                backgroundColor: currentColor,
              }}
            />
          </div>

          {/* Hue slider */}
          <div className="mb-3">
            <input
              type="range"
              min={0}
              max={360}
              value={hue}
              onChange={handleHue}
              className="w-full h-3 rounded cursor-pointer appearance-none"
              style={{
                background: `linear-gradient(to right,
                  hsl(0,100%,50%), hsl(30,100%,50%), hsl(60,100%,50%),
                  hsl(90,100%,50%), hsl(120,100%,50%), hsl(150,100%,50%),
                  hsl(180,100%,50%), hsl(210,100%,50%), hsl(240,100%,50%),
                  hsl(270,100%,50%), hsl(300,100%,50%), hsl(330,100%,50%),
                  hsl(360,100%,50%))`,
              }}
            />
          </div>

          {/* Hex input + preview chip */}
          <div className="flex items-center gap-2">
            <div
              className="w-6 h-6 rounded shrink-0 border border-[#2a2a2a]"
              style={{ backgroundColor: currentColor }}
            />
            <input
              type="text"
              value={hexInput}
              onChange={handleHexInput}
              spellCheck={false}
              className={[
                "flex-1 bg-[#111] border border-[#2a2a2a] rounded px-2 py-1",
                "text-xs font-mono text-[#e5e5e5] focus:outline-none focus:border-[#3a3a3a]",
              ].join(" ")}
              placeholder="#000000"
            />
          </div>

          <Popover.Arrow className="fill-[#2a2a2a]" />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
