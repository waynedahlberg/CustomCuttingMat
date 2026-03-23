"use client";

import * as Slider from "@radix-ui/react-slider";

interface Props {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
}

export default function RangeSlider({
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
}: Props) {
  return (
    <Slider.Root
      value={[value]}
      onValueChange={([v]) => onChange(v)}
      min={min}
      max={max}
      step={step}
      className="relative flex items-center select-none touch-none w-full h-4 cursor-pointer"
    >
      <Slider.Track className="relative bg-[#2a2a2a] rounded-full h-[3px] w-full grow">
        <Slider.Range className="absolute bg-[#2dd4bf] rounded-full h-full" />
      </Slider.Track>
      <Slider.Thumb
        className={[
          "block w-3.5 h-3.5 bg-white rounded-full shadow",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2dd4bf]",
          "focus-visible:ring-offset-1 focus-visible:ring-offset-[#1a1a1a]",
          "hover:bg-[#f0f0f0] transition-colors",
        ].join(" ")}
        aria-label="Value"
      />
    </Slider.Root>
  );
}
