import React from "react";
import { cn } from "@/lib/utils";

interface RadioButtonProps {
  name: string;
  value: string;
  checked: boolean;
  onChange: (value: string) => void;
  label: string;
  icon?: string;
  className?: string;
}

const RadioButton: React.FC<RadioButtonProps> = ({
  name,
  value,
  checked,
  onChange,
  label,
  icon,
  className,
}) => {
  return (
    <label
      className={cn(
        "flex items-center gap-2 cursor-pointer border rounded-lg p-4 px-8 transition-all duration-200 bg-[#121B24]",
        checked
          ? "border-[#F88F21]  border-[0.5px] text-white"
          : "border-none border-[#A4A4A4] text-white/70",
        className
      )}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={(e) => onChange(e.target.value)}
        className="sr-only"
      />
      <span className="flex items-center gap-4">
        {icon && <span className="text-xl">{icon}</span>}
        {label}
      </span>
    </label>
  );
};

export default RadioButton;
