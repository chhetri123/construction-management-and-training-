"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<
  HTMLInputElement,
  InputProps & { error?: Boolean }
>(({ className, error, type, onChange, onBlur, ...props }, ref) => {
  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    if (type === "number" && e.target.value === "") {
      e.target.value = "0";
      onChange?.(e as any);
    }
    onBlur?.(e);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (type === "number") {
      const value = e.target.value.replace(/^0+/, "");
      e.target.value = value;
    }
    onChange?.(e);
  };

  return (
    <input
      type={type}
      className={cn(
        `flex h-14 w-full rounded-lg border ${
          error ? "border-[#FF7678]" : "border-none"
        } bg-input px-4 py-6 text-base ring-offset-background file:border-0 file:bg-transparent file:text-base file:font-medium placeholder:text-black-80 focus-visible:outline-none focus-visible:none focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 max-w-full`,
        className
      )}
      onChange={handleChange}
      onBlur={handleBlur}
      ref={ref}
      {...props}
    />
  );
});
Input.displayName = "Input";

export { Input };
