import React from "react";
import { cn } from "@/lib/utils";

const sizeStyles = {
  sm: "h-8 px-2.5 text-sm rounded-md",
  md: "h-9 px-3 text-sm rounded-md",
} as const;

export type InputSize = keyof typeof sizeStyles;

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  inputSize?: InputSize;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, inputSize = "md", type = "text", ...props }, ref) => {
    return (
      <input
        type={type}
        ref={ref}
        className={cn(
          "w-full bg-white text-gray-900 placeholder:text-gray-400",
          "border border-gray-300",
          "transition-colors duration-150 ease-in-out",
          "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500",
          "disabled:cursor-not-allowed disabled:opacity-50",
          sizeStyles[inputSize],
          className
        )}
        {...props}
      />
    );
  }
);

Input.displayName = "Input";

export { Input };
