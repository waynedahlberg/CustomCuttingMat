"use client";

import * as Select from "@radix-ui/react-select";

interface Option {
  value: string;
  label: string;
}

interface Props {
  value: string;
  onChange: (value: string) => void;
  options: Option[];
  className?: string;
}

export default function AppSelect({ value, onChange, options, className = "" }: Props) {
  const current = options.find((o) => o.value === value);

  return (
    <Select.Root value={value} onValueChange={onChange}>
      <Select.Trigger
        className={[
          "flex items-center justify-between gap-2 h-8 px-3 rounded",
          "border border-[#2a2a2a] bg-[#1a1a1a] text-[#e5e5e5] text-xs font-mono",
          "hover:border-[#3a3a3a] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#2dd4bf]",
          "transition-colors cursor-pointer select-none",
          className,
        ].join(" ")}
        aria-label="Select option"
      >
        <Select.Value>{current?.label ?? value}</Select.Value>
        <Select.Icon className="text-[#666]">
          <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
            <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Select.Icon>
      </Select.Trigger>

      <Select.Portal>
        <Select.Content
          position="popper"
          sideOffset={4}
          className={[
            "z-50 min-w-[var(--radix-select-trigger-width)] rounded border border-[#2a2a2a]",
            "bg-[#1a1a1a] shadow-xl overflow-hidden",
            "animate-in fade-in-0 zoom-in-95",
          ].join(" ")}
        >
          <Select.Viewport className="p-1">
            {options.map((opt) => (
              <Select.Item
                key={opt.value}
                value={opt.value}
                className={[
                  "flex items-center px-3 py-1.5 text-xs font-mono rounded cursor-pointer",
                  "text-[#e5e5e5] outline-none select-none",
                  "data-[highlighted]:bg-[#2a2a2a] data-[highlighted]:text-white",
                  "data-[state=checked]:text-[#2dd4bf]",
                  "transition-colors",
                ].join(" ")}
              >
                <Select.ItemText>{opt.label}</Select.ItemText>
              </Select.Item>
            ))}
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
}
