"use client";

import * as Switch from "@radix-ui/react-switch";

interface Props {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  id?: string;
}

export default function Toggle({ checked, onCheckedChange, id }: Props) {
  return (
    <Switch.Root
      id={id}
      checked={checked}
      onCheckedChange={onCheckedChange}
      className={[
        "relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent",
        "transition-colors duration-200 ease-in-out focus-visible:outline-none",
        "focus-visible:ring-2 focus-visible:ring-[#2dd4bf] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1a1a1a]",
        checked ? "bg-[#2dd4bf]" : "bg-[#2e2e2e]",
      ].join(" ")}
    >
      <Switch.Thumb
        className={[
          "pointer-events-none block h-4 w-4 rounded-full bg-white shadow-md",
          "transition-transform duration-150 ease-in-out",
          checked ? "translate-x-4" : "translate-x-0",
        ].join(" ")}
      />
    </Switch.Root>
  );
}
