"use client";

import { motion, useInView } from "framer-motion";
import { useRef, ReactNode } from "react";

// ─── Fade up on scroll ───
export function FadeIn({
    children,
    delay = 0,
    duration = 0.7,
    className = "",
    y = 40,
}: {
    children: ReactNode;
    delay?: number;
    duration?: number;
    className?: string;
    y?: number;
}) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y }}
            transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

// ─── Slide in from left or right ───
export function SlideIn({
    children,
    direction = "left",
    delay = 0,
    duration = 0.8,
    className = "",
}: {
    children: ReactNode;
    direction?: "left" | "right";
    delay?: number;
    duration?: number;
    className?: string;
}) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });
    const x = direction === "left" ? -80 : 80;

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, x }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x }}
            transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

// ─── Scale up on scroll ───
export function ScaleIn({
    children,
    delay = 0,
    duration = 0.7,
    className = "",
}: {
    children: ReactNode;
    delay?: number;
    duration?: number;
    className?: string;
}) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

// ─── Staggered children container ───
export function StaggerContainer({
    children,
    staggerDelay = 0.1,
    className = "",
}: {
    children: ReactNode;
    staggerDelay?: number;
    className?: string;
}) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    return (
        <motion.div
            ref={ref}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={{
                hidden: {},
                visible: {
                    transition: {
                        staggerChildren: staggerDelay,
                    },
                },
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

// ─── Stagger child item ───
export function StaggerItem({
    children,
    className = "",
}: {
    children: ReactNode;
    className?: string;
}) {
    return (
        <motion.div
            variants={{
                hidden: { opacity: 0, y: 30 },
                visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
                },
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

// ─── Text reveal: each word dances in ───
export function TextReveal({
    text,
    className = "",
    delay = 0,
    tag: Tag = "div",
}: {
    text: string;
    className?: string;
    delay?: number;
    tag?: "h1" | "h2" | "h3" | "p" | "span" | "div";
}) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });
    const words = text.split(" ");

    return (
        <Tag ref={ref} className={`${className} flex flex-wrap`}>
            {words.map((word, i) => (
                <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 20, rotateX: 45 }}
                    animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : { opacity: 0, y: 20, rotateX: 45 }}
                    transition={{
                        duration: 0.5,
                        delay: delay + i * 0.05,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-block mr-[0.3em]"
                >
                    {word}
                </motion.span>
            ))}
        </Tag>
    );
}

// ─── Parallax image on scroll ───
export function ParallaxImage({
    src,
    alt,
    className = "",
}: {
    src: string;
    alt: string;
    className?: string;
}) {
    return (
        <motion.div
            className={`overflow-hidden ${className}`}
            whileInView={{ scale: 1 }}
            initial={{ scale: 1.1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
            <motion.img
                src={src}
                alt={alt}
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6 }}
            />
        </motion.div>
    );
}

// ─── Counter animation ───
export function AnimatedCounter({
    target,
    suffix = "",
    prefix = "",
    className = "",
}: {
    target: number;
    suffix?: string;
    prefix?: string;
    className?: string;
    duration?: number;
}) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    return (
        <motion.span
            ref={ref}
            className={className}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
            {prefix}{target}{suffix}
        </motion.span>
    );
}

// ─── Divider line animation ───
export function AnimatedDivider({ className = "" }: { className?: string }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    return (
        <motion.div
            ref={ref}
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className={`origin-left ${className}`}
        />
    );
}
