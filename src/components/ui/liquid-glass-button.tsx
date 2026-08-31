import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

const liquidbuttonVariants = cva(
  "inline-flex items-center justify-center cursor-pointer gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all duration-300 disabled:pointer-events-none disabled:opacity-50 outline-none select-none relative overflow-hidden",
  {
    variants: {
      variant: {
        default: "bg-transparent text-white/90 hover:text-white",
        active: "text-white border border-[#8B5CF6] bg-[#8B5CF6]/20 shadow-[0_0_16px_rgba(139,92,246,0.5),inset_0_0_8px_rgba(139,92,246,0.25)] font-medium",
        ghost: "hover:bg-white/[0.08] text-white/80 hover:text-white",
      },
      size: {
        default: "px-4 py-1.5 sm:px-6 sm:py-2 text-xs sm:text-base",
        sm: "px-3 py-1 sm:px-4 sm:py-1.5 text-xs sm:text-sm",
        lg: "px-6 py-2.5 text-base",
        icon: "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface LiquidButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof liquidbuttonVariants> {}

const LiquidButton = React.forwardRef<HTMLButtonElement, LiquidButtonProps>(
  ({ className, variant, size, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        data-slot="button"
        className={cn(liquidbuttonVariants({ variant, size }), className)}
        {...props}
      >
        {/* Liquid Glass Highlight & Inner Reflection Layer */}
        <span
          aria-hidden="true"
          className="absolute inset-0 z-0 h-full w-full rounded-[inherit] pointer-events-none transition-all duration-300
            shadow-[inset_1.5px_1.5px_0.5px_-1px_rgba(255,255,255,0.4),inset_-1.5px_-1.5px_0.5px_-1px_rgba(255,255,255,0.2),inset_0_0_6px_2px_rgba(255,255,255,0.06),0_2px_8px_rgba(0,0,0,0.25)]"
        />

        {/* Content Wrapper */}
        <span className="relative z-10 flex items-center justify-center pointer-events-none">
          {children}
        </span>
      </button>
    );
  }
);

LiquidButton.displayName = "LiquidButton";

export { LiquidButton, liquidbuttonVariants };
