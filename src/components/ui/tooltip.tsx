import React from "react";
import { cn } from "@/lib/utils";

export interface TooltipProps extends React.HTMLAttributes<HTMLDivElement> {
  content: string;
  /** Preferred side. Defaults to "top". */
  side?: "top" | "bottom";
}

const Tooltip = React.forwardRef<HTMLDivElement, TooltipProps>(
  ({ className, content, side = "top", children, ...props }, ref) => {
    const positionClasses =
      side === "top"
        ? "bottom-full left-1/2 -translate-x-1/2 mb-2"
        : "top-full left-1/2 -translate-x-1/2 mt-2";

    return (
      <div ref={ref} className={cn("relative group inline-flex", className)} {...props}>
        {children}
        <span
          role="tooltip"
          className={cn(
            "pointer-events-none absolute z-50 whitespace-nowrap",
            "rounded-md bg-gray-900 px-2.5 py-1 text-xs font-medium text-white shadow-sm",
            "opacity-0 scale-95 transition-all duration-150 ease-in-out",
            "group-hover:opacity-100 group-hover:scale-100",
            positionClasses
          )}
        >
          {content}
        </span>
      </div>
    );
  }
);

Tooltip.displayName = "Tooltip";

export { Tooltip };
