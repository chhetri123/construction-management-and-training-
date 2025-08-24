"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center font-medium transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "justify-center items-center text-white bg-primary rounded-4xl font-normal text-sm cursor-pointer",
        outline:
          "justify-center items-center text-primary bg-white border border-primary rounded-4xl font-normal cursor-pointer",
        transparent:
          "justify-center items-center text-white bg-transparent border border-white rounded-4xl font-medium cursor-pointer",
        secondary:
          "justify-center items-center text-black-80 bg-secondary rounded-4xl px-8 py-3 font-bold cursor-pointer",
        ghost: "text-black-80 hover:bg-black-20 hover:text-black-100",
        link: "text-primary underline-offset-4 hover:underline",
      },

      radius: {
        default: "rounded-4xl",
        full: "rounded-full",
        none: "rounded-none",
      },
      size: {
        default: "px-7 py-2",
      },
    },
    defaultVariants: {
      variant: "default",
      radius: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  loading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, radius, loading, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          buttonVariants({ variant, radius, className }),
          loading && "opacity-50 pointer-events-none"
        )}
        disabled={loading}
        {...props}
      >
        {loading ? (
          <div className="flex items-center gap-2">
            <svg
              className="animate-spin h-4 w-4"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            <span>{children}</span>
          </div>
        ) : (
          children
        )}
      </button>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
