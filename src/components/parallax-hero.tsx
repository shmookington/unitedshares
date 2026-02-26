"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function ParallaxHero() {
    return (
        <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
            {/* Background Video */}
            <video autoPlay muted loop playsInline poster="/assets/tropical-beach-villa.png" className="absolute inset-0 w-full h-full object-cover z-0">
                <source src="/assets/hero-video.mp4" type="video/mp4" />
            </video>

            {/* Fallback image */}
            <div className="absolute inset-0 z-[1]">
                <Image src="/assets/tropical-beach-villa.png" alt="Luxury beachfront villa with infinity pool" fill className="object-cover object-center" priority quality={90} />
            </div>

            {/* Vibrant gradient overlay */}
            <div className="absolute inset-0 z-[2] bg-gradient-to-r from-navy-dark/80 via-navy/50 to-transparent" />
            <div className="absolute inset-0 z-[2] bg-gradient-to-t from-navy-dark/50 via-transparent to-navy-dark/30" />

            {/* Animated glow spots */}
            <div className="absolute inset-0 z-[3] pointer-events-none overflow-hidden" aria-hidden="true">
                <div className="absolute w-[600px] h-[600px] -top-40 -right-40 bg-gold/10 rounded-full blur-3xl animate-pulse" />
                <div className="absolute w-[400px] h-[400px] bottom-20 right-1/4 bg-gold-light/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "2s" }} />
            </div>

            {/* Content */}
            <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-32">
                <div className="max-w-3xl">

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
                        <span className="gradient-text tracking-[0.2em] uppercase text-sm font-bold">
                            Your Ticket to Paradise
                        </span>
                    </motion.div>

                    {/* Big, Bold Headline */}
                    <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white font-medium leading-[1.1] mb-6 flex flex-wrap">
                        {"Let's Build".split(" ").map((word, i) => (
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
                        <motion.span
                            initial={{ opacity: 0, y: 40, scale: 0.8 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{ duration: 0.8, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
                            className="inline-block mr-[0.25em] gradient-text"
                            style={{ WebkitTextFillColor: "transparent" }}
                        >
                            Serious Wealth.
                        </motion.span>
                    </h1>

                    {/* Energetic subtitle — no emojis */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 1.3, ease: [0.22, 1, 0.36, 1] }}
                        className="font-sans text-lg md:text-xl text-white/90 max-w-lg font-light leading-relaxed mb-10"
                    >
                        Luxury properties, killer returns, and a team that actually delivers.
                        No corporate fluff — just <span className="text-gold-light font-semibold">real results</span> with <span className="text-gold-light font-semibold">tropical style</span>.
                    </motion.p>

                    {/* Glowing CTA Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 1.5, ease: [0.22, 1, 0.36, 1] }}
                        className="flex flex-col sm:flex-row gap-4"
                    >
                        <Link
                            href="/investments"
                            className="px-10 py-5 bg-gradient-to-r from-gold to-gold-light text-navy font-bold text-sm tracking-[0.15em] uppercase rounded-xl btn-glow text-center"
                        >
                            Start Making Money
                        </Link>
                        <Link
                            href="/contact"
                            className="px-10 py-5 border-2 border-gold/60 text-white font-bold text-sm tracking-[0.15em] uppercase rounded-xl hover:bg-gold/20 hover:scale-105 hover:border-gold transition-all duration-300 text-center"
                        >
                            Let&apos;s Talk
                        </Link>
                    </motion.div>

                    {/* Fun animated badges — no emojis */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 2 }}
                        className="mt-8 flex flex-wrap gap-3"
                    >
                        {["#1 in Florida", "6 Countries", "$500M+ Portfolio"].map((badge, i) => (
                            <motion.span
                                key={badge}
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 2.2 + i * 0.2, type: "spring", bounce: 0.5 }}
                                className="inline-flex items-center bg-white/10 backdrop-blur-sm border border-gold/30 rounded-full px-5 py-2 text-gold-light text-xs font-bold tracking-wider animate-glow-pulse"
                                style={{ animationDelay: `${i * 0.7}s` }}
                            >
                                {badge}
                            </motion.span>
                        ))}
                    </motion.div>
                </div>

                {/* Stats — vibrant gradient numbers */}
                <div className="mt-20 flex flex-wrap gap-8 md:gap-12">
                    {[
                        { num: "12+", label: "Years Winning" },
                        { num: "41+", label: "Dream Team" },
                        { num: "14+", label: "Active Projects" },
                    ].map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 1.7 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <div className="text-3xl md:text-4xl font-serif gradient-text font-medium">{stat.num}</div>
                            <div className="text-white/60 text-xs tracking-widest uppercase mt-1">{stat.label}</div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Bottom gradient */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-navy-dark/50 to-transparent z-10" />
        </section>
    );
}
