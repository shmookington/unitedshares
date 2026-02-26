"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function ParallaxHero() {
    return (
        <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
            {/* Background Video — autoplay, muted, looping */}
            <video
                autoPlay
                muted
                loop
                playsInline
                poster="/assets/tropical-beach-villa.png"
                className="absolute inset-0 w-full h-full object-cover z-0"
            >
                <source src="/assets/hero-video.mp4" type="video/mp4" />
            </video>

            {/* Fallback image */}
            <div className="absolute inset-0 z-[1]">
                <Image
                    src="/assets/tropical-beach-villa.png"
                    alt="Luxury beachfront villa with infinity pool"
                    fill
                    className="object-cover object-center"
                    priority
                    quality={90}
                />
            </div>

            {/* Dark overlay */}
            <div className="absolute inset-0 z-[2] bg-gradient-to-r from-navy-dark/85 via-navy/60 to-navy/30" />
            <div className="absolute inset-0 z-[2] bg-gradient-to-t from-navy-dark/60 via-transparent to-navy-dark/40" />

            {/* Content */}
            <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-32">
                <div className="max-w-2xl">

                    {/* Label */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="flex items-center gap-3 mb-6"
                    >
                        <motion.div
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: 0.6, delay: 0.5 }}
                            className="h-[2px] w-10 bg-gold origin-left"
                        />
                        <span className="text-gold tracking-[0.2em] uppercase text-xs font-medium">
                            Real Estate & Investments
                        </span>
                    </motion.div>

                    {/* Headline — each word dances in */}
                    <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white font-medium leading-[1.1] mb-6 flex flex-wrap">
                        {"Building Legacies".split(" ").map((word, i) => (
                            <motion.span
                                key={i}
                                initial={{ opacity: 0, y: 40, rotateX: 50 }}
                                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                                transition={{ duration: 0.7, delay: 0.5 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                                className="inline-block mr-[0.25em]"
                            >
                                {word}
                            </motion.span>
                        ))}
                        <br />
                        {"Since 2014".split(" ").map((word, i) => (
                            <motion.span
                                key={`sub-${i}`}
                                initial={{ opacity: 0, y: 40, rotateX: 50 }}
                                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                                transition={{ duration: 0.7, delay: 0.9 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                                className="inline-block mr-[0.25em] text-gold-light"
                            >
                                {word}
                            </motion.span>
                        ))}
                    </h1>

                    {/* Subtitle */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 1.3, ease: [0.22, 1, 0.36, 1] }}
                        className="font-sans text-lg md:text-xl text-white/80 max-w-lg font-light leading-relaxed mb-10"
                    >
                        Vertically integrated real estate development, brokerage, and investment solutions — from deal sourcing to exit strategy.
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 1.5, ease: [0.22, 1, 0.36, 1] }}
                        className="flex flex-col sm:flex-row gap-4"
                    >
                        <Link
                            href="/investments"
                            className="px-8 py-4 bg-gold text-white font-medium text-sm tracking-[0.15em] uppercase rounded hover:bg-gold-light hover:scale-105 transition-all duration-300 text-center"
                        >
                            Explore Investments
                        </Link>
                        <Link
                            href="/contact"
                            className="px-8 py-4 border-2 border-white/40 text-white font-medium text-sm tracking-[0.15em] uppercase rounded hover:bg-white/10 hover:scale-105 transition-all duration-300 text-center"
                        >
                            Contact Us
                        </Link>
                    </motion.div>
                </div>

                {/* Trust Indicators */}
                <div className="mt-20 flex flex-wrap gap-8 md:gap-12">
                    {[
                        { num: "12+", label: "Years Experience" },
                        { num: "41+", label: "Team Members" },
                        { num: "14+", label: "Active Projects" },
                    ].map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 1.7 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <div className="text-3xl md:text-4xl font-serif text-white font-medium">{stat.num}</div>
                            <div className="text-white/50 text-xs tracking-widest uppercase mt-1">{stat.label}</div>
                        </motion.div>
                    ))}
                    <motion.div
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: 1 }}
                        transition={{ duration: 0.5, delay: 1.8 }}
                        className="w-px h-12 bg-white/20 hidden md:block origin-top"
                        style={{ gridColumn: "2", gridRow: "1" }}
                    />
                </div>
            </div>

            {/* Bottom fade to white */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent z-10" />
        </section>
    );
}
