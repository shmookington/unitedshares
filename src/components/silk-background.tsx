"use client";

/**
 * SilkBackground — An animated flowing silk backdrop.
 *
 * Variants:
 *   "light"  → white/cream silk with subtle gold sheen (for light sections)
 *   "dark"   → deep navy silk with gold thread highlights (for dark sections)
 *   "hero"   → dramatic dark silk with stronger movement (for hero sections)
 */

interface SilkBackgroundProps {
    variant?: "light" | "dark" | "hero";
    className?: string;
}

export default function SilkBackground({ variant = "light", className = "" }: SilkBackgroundProps) {
    const configs = {
        light: {
            base: "bg-gradient-to-br from-[#faf9f7] via-[#f5f3ef] to-[#faf8f5]",
            layers: [
                "bg-[radial-gradient(ellipse_80%_60%_at_20%_40%,rgba(196,175,140,0.08),transparent)]",
                "bg-[radial-gradient(ellipse_60%_80%_at_80%_20%,rgba(245,166,35,0.05),transparent)]",
                "bg-[radial-gradient(ellipse_90%_50%_at_50%_80%,rgba(200,185,160,0.06),transparent)]",
            ],
        },
        dark: {
            base: "bg-gradient-to-br from-[#0F1D33] via-[#1B2A4A] to-[#0F1D33]",
            layers: [
                "bg-[radial-gradient(ellipse_80%_60%_at_20%_40%,rgba(245,166,35,0.06),transparent)]",
                "bg-[radial-gradient(ellipse_60%_80%_at_80%_20%,rgba(255,215,0,0.04),transparent)]",
                "bg-[radial-gradient(ellipse_90%_50%_at_50%_80%,rgba(196,135,58,0.05),transparent)]",
            ],
        },
        hero: {
            base: "bg-gradient-to-br from-[#0a1628] via-[#162040] to-[#0a1628]",
            layers: [
                "bg-[radial-gradient(ellipse_80%_60%_at_20%_40%,rgba(245,166,35,0.08),transparent)]",
                "bg-[radial-gradient(ellipse_60%_80%_at_80%_20%,rgba(255,215,0,0.06),transparent)]",
                "bg-[radial-gradient(ellipse_90%_50%_at_50%_80%,rgba(196,135,58,0.07),transparent)]",
            ],
        },
    };

    const config = configs[variant];

    return (
        <div className={`absolute inset-0 z-0 overflow-hidden ${className}`} aria-hidden="true">
            {/* Base gradient */}
            <div className={`absolute inset-0 ${config.base}`} />

            {/* Animated silk layers — each moves on a different orbit to create flowing fabric */}
            <div
                className={`absolute inset-[-50%] w-[200%] h-[200%] ${config.layers[0]} silk-flow-1`}
            />
            <div
                className={`absolute inset-[-50%] w-[200%] h-[200%] ${config.layers[1]} silk-flow-2`}
            />
            <div
                className={`absolute inset-[-50%] w-[200%] h-[200%] ${config.layers[2]} silk-flow-3`}
            />

            {/* SVG filter for organic fabric texture */}
            <svg className="absolute w-0 h-0">
                <filter id="silk-texture">
                    <feTurbulence
                        type="fractalNoise"
                        baseFrequency="0.015"
                        numOctaves="3"
                        seed="2"
                        result="noise"
                    >
                        <animate
                            attributeName="baseFrequency"
                            values="0.015;0.02;0.015"
                            dur="20s"
                            repeatCount="indefinite"
                        />
                    </feTurbulence>
                    <feDisplacementMap in="SourceGraphic" in2="noise" scale="30" />
                </filter>
            </svg>

            {/* Subtle fabric-grain overlay */}
            <div
                className="absolute inset-0 opacity-[0.02]"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                }}
            />
        </div>
    );
}
