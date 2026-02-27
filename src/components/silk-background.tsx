"use client";

/**
 * SilkBackground — Clean luxury backdrop.
 *
 * Variants:
 *   "light"  → Pure white with subtle gold shimmer
 *   "dark"   → Deep navy with gold accents
 *   "hero"   → Dramatic navy with stronger gold presence
 */

interface SilkBackgroundProps {
    variant?: "light" | "dark" | "hero";
    className?: string;
}

export default function SilkBackground({ variant = "light", className = "" }: SilkBackgroundProps) {
    const configs = {
        light: {
            base: "bg-white",
            layers: [
                "bg-[radial-gradient(ellipse_80%_60%_at_20%_40%,rgba(245,166,35,0.04),transparent)]",
                "bg-[radial-gradient(ellipse_60%_80%_at_80%_20%,rgba(245,166,35,0.03),transparent)]",
                "bg-[radial-gradient(ellipse_90%_50%_at_50%_80%,rgba(245,166,35,0.03),transparent)]",
            ],
        },
        dark: {
            base: "bg-gradient-to-br from-[#0F1D33] via-[#1B2A4A] to-[#0F1D33]",
            layers: [
                "bg-[radial-gradient(ellipse_80%_60%_at_20%_40%,rgba(245,166,35,0.10),transparent)]",
                "bg-[radial-gradient(ellipse_60%_80%_at_80%_20%,rgba(255,215,0,0.06),transparent)]",
                "bg-[radial-gradient(ellipse_90%_50%_at_50%_80%,rgba(196,135,58,0.08),transparent)]",
            ],
        },
        hero: {
            base: "bg-gradient-to-br from-[#0a1628] via-[#162040] to-[#0a1628]",
            layers: [
                "bg-[radial-gradient(ellipse_80%_60%_at_20%_40%,rgba(245,166,35,0.14),transparent)]",
                "bg-[radial-gradient(ellipse_60%_80%_at_80%_20%,rgba(255,215,0,0.10),transparent)]",
                "bg-[radial-gradient(ellipse_90%_50%_at_50%_80%,rgba(196,135,58,0.12),transparent)]",
            ],
        },
    };

    const config = configs[variant];

    return (
        <div className={`absolute inset-0 z-0 overflow-hidden ${className}`} aria-hidden="true">
            <div className={`absolute inset-0 ${config.base}`} />
            <div className={`absolute inset-[-50%] w-[200%] h-[200%] ${config.layers[0]} silk-flow-1`} />
            <div className={`absolute inset-[-50%] w-[200%] h-[200%] ${config.layers[1]} silk-flow-2`} />
            <div className={`absolute inset-[-50%] w-[200%] h-[200%] ${config.layers[2]} silk-flow-3`} />
        </div>
    );
}
