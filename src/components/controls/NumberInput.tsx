"use client";

import { useCallback } from "react";

interface Props {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  className?: string;
}

export default function NumberInput({
  value,
  onChange,
  min = 1,
  max = 9999,
  step = 1,
  className = "",
}: Props) {
  const clamp = useCallback(
    (v: number) => Math.min(max, Math.max(min, v)),
    [min, max]
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = parseFloat(e.target.value);
    if (!isNaN(raw)) onChange(clamp(raw));
  };

  const increment = () => onChange(clamp(value + step));
  const decrement = () => onChange(clamp(value - step));

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") { e.preventDefault(); increment(); }
    if (e.key === "ArrowDown") { e.preventDefault(); decrement(); }
  };

  return (
    <div
      className={[
        "flex items-center h-8 rounded border border-[#2a2a2a] bg-[#1a1a1a]",
        "focus-within:border-[#3a3a3a] transition-colors",
        className,
      ].join(" ")}
    >
      <input
        type="number"
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        min={min}
        max={max}
        step={step}
        className={[
          "w-full bg-transparent text-[#e5e5e5] text-xs font-mono",
          "px-2 py-0 focus:outline-none text-center",
        ].join(" ")}
      />
      <div className="flex flex-col border-l border-[#2a2a2a] shrink-0">
        <button
          type="button"
          onClick={increment}
          className="flex items-center justify-center w-5 h-4 text-[#666] hover:text-[#e5e5e5] hover:bg-[#2a2a2a] transition-colors"
          tabIndex={-1}
          aria-label="Increment"
        >
          <svg width="6" height="4" viewBox="0 0 6 4" fill="none">
            <path d="M3 0.5L5.5 3.5H0.5L3 0.5Z" fill="currentColor" />
          </svg>
        </button>
        <button
          type="button"
          onClick={decrement}
          className="flex items-center justify-center w-5 h-4 text-[#666] hover:text-[#e5e5e5] hover:bg-[#2a2a2a] transition-colors border-t border-[#2a2a2a]"
          tabIndex={-1}
          aria-label="Decrement"
        >
          <svg width="6" height="4" viewBox="0 0 6 4" fill="none">
            <path d="M3 3.5L0.5 0.5H5.5L3 3.5Z" fill="currentColor" />
          </svg>
        </button>
      </div>
    </div>
  );
}
