import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "outline" | "ghost";
    size?: "sm" | "md" | "lg";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "primary", size = "md", ...props }, ref) => {
        return (
            <button
                ref={ref}
                className={cn(
                    "relative inline-flex items-center justify-center font-mono uppercase tracking-wider border transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-neon-green/50 active:scale-95 disabled:opacity-50 disabled:pointer-events-none",
                    {
                        "bg-foreground text-background border-transparent hover:bg-neon-green hover:text-background": variant === "primary",
                        "bg-transparent text-foreground border-white/20 hover:border-neon-green hover:text-neon-green": variant === "secondary",
                        "bg-transparent text-foreground border-white/20 hover:bg-white/5": variant === "outline",
                        "bg-transparent text-text-secondary hover:text-foreground": variant === "ghost",

                        "h-8 px-4 text-xs": size === "sm",
                        "h-10 px-6 text-xs": size === "md",
                        "h-12 px-8 text-sm": size === "lg",
                    },
                    className
                )}
                {...props}
            />
        );
    }
);

Button.displayName = "Button";

export { Button };
