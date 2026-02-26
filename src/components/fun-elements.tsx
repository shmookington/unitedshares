"use client";

import { useEffect, useState } from "react";

// Floating emojis that drift across the screen
export function FloatingEmojis({ emojis = ["🌴", "💰", "🏝️", "✨", "🤑", "🏖️", "💎", "🔥", "🎉", "🌊"], count = 12 }: { emojis?: string[]; count?: number }) {
    const [items, setItems] = useState<{ id: number; emoji: string; left: number; delay: number; duration: number; size: number }[]>([]);

    useEffect(() => {
        setItems(
            Array.from({ length: count }, (_, i) => ({
                id: i,
                emoji: emojis[i % emojis.length],
                left: Math.random() * 100,
                delay: Math.random() * 10,
                duration: 8 + Math.random() * 12,
                size: 16 + Math.random() * 24,
            }))
        );
    }, [count, emojis]);

    return (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden" aria-hidden="true">
            {items.map((item) => (
                <div
                    key={item.id}
                    className="absolute animate-float"
                    style={{
                        left: `${item.left}%`,
                        top: `${-10 + Math.random() * 100}%`,
                        fontSize: `${item.size}px`,
                        animationDelay: `${item.delay}s`,
                        animationDuration: `${item.duration}s`,
                        opacity: 0.4,
                    }}
                >
                    {item.emoji}
                </div>
            ))}
        </div>
    );
}

// Sparkle burst effect
export function Sparkles({ color = "#FFD700" }: { color?: string }) {
    return (
        <span className="relative inline-block">
            {[0, 1, 2, 3].map((i) => (
                <span
                    key={i}
                    className="absolute w-2 h-2 rounded-full animate-sparkle"
                    style={{
                        backgroundColor: color,
                        top: `${-5 + Math.random() * 30}px`,
                        left: `${-5 + i * 15}px`,
                        animationDelay: `${i * 0.5}s`,
                    }}
                />
            ))}
        </span>
    );
}

// Bouncy emoji badge
export function EmojiBadge({ emoji, text, className = "" }: { emoji: string; text: string; className?: string }) {
    return (
        <span className={`inline-flex items-center gap-2 bg-gradient-to-r from-gold/20 to-gold-light/20 border border-gold/30 rounded-full px-5 py-2 text-sm font-bold animate-bounce-slow ${className}`}>
            <span className="text-xl">{emoji}</span>
            <span className="gradient-text font-bold">{text}</span>
        </span>
    );
}

// Party banner with scrolling text
export function PartyBanner({ text, emoji = "🎉" }: { text: string; emoji?: string }) {
    return (
        <div className="bg-gradient-to-r from-gold via-gold-light to-gold overflow-hidden py-3">
            <div className="whitespace-nowrap animate-[shimmer_20s_linear_infinite] flex gap-8 items-center">
                {Array.from({ length: 6 }).map((_, i) => (
                    <span key={i} className="inline-flex items-center gap-3 text-navy font-bold text-sm tracking-widest uppercase">
                        <span>{emoji}</span> {text} <span>{emoji}</span>
                    </span>
                ))}
            </div>
        </div>
    );
}
