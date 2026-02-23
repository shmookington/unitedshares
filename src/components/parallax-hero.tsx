"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export default function ParallaxHero() {
    const containerRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"],
    });

    // Layer 1: Foreground Archway (Scales up quickly and fades out)
    const scale1 = useTransform(scrollYProgress, [0, 0.4], [1, 3]);
    const opacity1 = useTransform(scrollYProgress, [0.2, 0.4], [1, 0]);

    // Layer 2: Midground Hallway (Scales slowly, acts as transition)
    const scale2 = useTransform(scrollYProgress, [0, 1], [1, 1.5]);
    const opacity2 = useTransform(scrollYProgress, [0.6, 0.9], [1, 0.5]);

    // Layer 3: Background Crest Wall (Holds firm, fades in)
    const scale3 = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
    const opacity3 = useTransform(scrollYProgress, [0.3, 0.6], [0, 1]);

    // Text Animations
    const text1Opacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
    const text1Y = useTransform(scrollYProgress, [0, 0.15], [0, -50]);

    const text2Opacity = useTransform(scrollYProgress, [0.3, 0.45, 0.6], [0, 1, 0]);
    const text2Y = useTransform(scrollYProgress, [0.3, 0.6], [50, -50]);

    const text3Opacity = useTransform(scrollYProgress, [0.7, 0.9], [0, 1]);
    const text3Y = useTransform(scrollYProgress, [0.7, 0.9], [50, 0]);

    return (
        <div ref={containerRef} className="relative h-[300vh] w-full bg-obsidian">
            {/* Sticky Container */}
            <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">

                {/* Layer 3: Background Crest Wall */}
                <motion.div
                    style={{ scale: scale3, opacity: opacity3 }}
                    className="absolute inset-0 w-full h-full object-cover z-0"
                >
                    <div className="absolute inset-0 bg-obsidian/40 z-10 mix-blend-multiply" />
                    <Image
                        src="/assets/manor/layer-3.png"
                        alt="Crest Wall Background"
                        fill
                        className="object-cover object-center"
                        priority
                    />
                </motion.div>

                {/* Layer 2: Midground Hallway */}
                <motion.div
                    style={{ scale: scale2, opacity: opacity2 }}
                    className="absolute inset-0 w-full h-full object-cover z-10"
                >
                    <Image
                        src="/assets/manor/layer-2.png"
                        alt="Hallway Midground"
                        fill
                        className="object-cover object-center"
                        priority
                    />
                </motion.div>

                {/* Layer 1: Foreground Archway */}
                <motion.div
                    style={{ scale: scale1, opacity: opacity1 }}
                    className="absolute inset-0 w-full h-full object-cover z-20 pointer-events-none"
                >
                    <Image
                        src="/assets/manor/layer-1.png"
                        alt="Archway Foreground"
                        fill
                        className="object-cover object-center"
                        priority
                    />
                </motion.div>

                {/* Text Container */}
                <div className="relative z-30 w-full max-w-7xl mx-auto px-6 h-full flex items-center justify-center text-center">

                    {/* Text 1: The Entrance */}
                    <motion.div
                        style={{ opacity: text1Opacity, y: text1Y }}
                        className="absolute inset-0 flex flex-col items-center justify-center"
                    >
                        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-pearl font-medium tracking-wide drop-shadow-xl pb-4">
                            Welcome to <span className="text-gold">United Shares</span>
                        </h1>
                        <p className="font-sans text-lg md:text-xl text-pearl/80 max-w-2xl font-light tracking-wide uppercase">
                            The Architecture of Sovereign Wealth
                        </p>
                    </motion.div>

                    {/* Text 2: The Hall of Wealth */}
                    <motion.div
                        style={{ opacity: text2Opacity, y: text2Y }}
                        className="absolute inset-0 flex flex-col items-center justify-center"
                    >
                        <h2 className="font-serif text-4xl md:text-6xl text-pearl font-medium tracking-wide drop-shadow-xl">
                            Elevating Real Estate
                        </h2>
                        <p className="font-sans text-lg md:text-xl text-pearl/80 mt-4 max-w-xl font-light">
                            An exclusive portfolio designed for those who demand absolute distinction and privacy.
                        </p>
                    </motion.div>

                    {/* Text 3: The Inner Sanctum */}
                    <motion.div
                        style={{ opacity: text3Opacity, y: text3Y }}
                        className="absolute inset-0 flex flex-col items-center justify-center"
                    >
                        <div className="flex flex-col items-center p-12 bg-obsidian/40 backdrop-blur-md border border-pearl/10 rounded-2xl shadow-2xl">
                            <h2 className="font-serif text-5xl md:text-7xl text-gold font-medium tracking-wide drop-shadow-xl">
                                Enter the Inner Sanctum
                            </h2>
                            <p className="font-sans text-xl text-pearl/90 mt-6 max-w-2xl font-light mb-10">
                                Discover investments that redefine luxury living. Real estate, reimagined for the elite.
                            </p>
                            <button className="px-8 py-4 bg-gold text-obsidian font-sans font-medium hover:bg-pearl hover:text-obsidian transition-colors duration-300 tracking-widest uppercase text-sm">
                                Explore The Manor
                            </button>
                        </div>
                    </motion.div>

                </div>
            </div>
        </div>
    );
}
