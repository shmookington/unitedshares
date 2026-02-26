"use client";

import Image from "next/image";
import Link from "next/link";

export default function ParallaxHero() {
    return (
        <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
            {/* Background Video — autoplay, muted, looping */}
            <video
                autoPlay
                muted
                loop
                playsInline
                poster="/assets/hero-luxury.png"
                className="absolute inset-0 w-full h-full object-cover z-0"
            >
                {/* Drop your cinematic MP4 here: /public/assets/hero-video.mp4 */}
                <source src="/assets/hero-video.mp4" type="video/mp4" />
            </video>

            {/* Fallback image (shows while video loads or if video missing) */}
            <div className="absolute inset-0 z-[1]">
                <Image
                    src="/assets/hero-luxury.png"
                    alt="Luxury oceanfront villa at sunset"
                    fill
                    className="object-cover object-center"
                    priority
                    quality={90}
                />
            </div>

            {/* Dark overlay for text readability */}
            <div className="absolute inset-0 z-[2] bg-gradient-to-r from-navy-dark/85 via-navy/60 to-navy/30" />
            <div className="absolute inset-0 z-[2] bg-gradient-to-t from-navy-dark/60 via-transparent to-navy-dark/40" />

            {/* Content */}
            <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-32">
                <div className="max-w-2xl">

                    {/* Label */}
                    <div className="flex items-center gap-3 mb-6">
                        <div className="h-[2px] w-10 bg-gold" />
                        <span className="text-gold tracking-[0.2em] uppercase text-xs font-medium">
                            Real Estate & Investments
                        </span>
                    </div>

                    {/* Headline */}
                    <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white font-medium leading-[1.1] mb-6">
                        Building Legacies<br />
                        <span className="text-gold-light">Since 1998</span>
                    </h1>

                    {/* Subtitle */}
                    <p className="font-sans text-lg md:text-xl text-white/80 max-w-lg font-light leading-relaxed mb-10">
                        Vertically integrated real estate development, brokerage, and investment solutions — from deal sourcing to exit strategy.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4">
                        <Link
                            href="/investments"
                            className="px-8 py-4 bg-gold text-white font-medium text-sm tracking-[0.15em] uppercase rounded hover:bg-gold-light transition-colors duration-300 text-center"
                        >
                            Explore Investments
                        </Link>
                        <Link
                            href="/contact"
                            className="px-8 py-4 border-2 border-white/40 text-white font-medium text-sm tracking-[0.15em] uppercase rounded hover:bg-white/10 transition-colors duration-300 text-center"
                        >
                            Contact Us
                        </Link>
                    </div>
                </div>

                {/* Trust Indicators */}
                <div className="mt-20 flex flex-wrap gap-8 md:gap-12">
                    <div>
                        <div className="text-3xl md:text-4xl font-serif text-white font-medium">12+</div>
                        <div className="text-white/50 text-xs tracking-widest uppercase mt-1">Years Experience</div>
                    </div>
                    <div className="w-px h-12 bg-white/20 hidden md:block" />
                    <div>
                        <div className="text-3xl md:text-4xl font-serif text-white font-medium">41+</div>
                        <div className="text-white/50 text-xs tracking-widest uppercase mt-1">Team Members</div>
                    </div>
                    <div className="w-px h-12 bg-white/20 hidden md:block" />
                    <div>
                        <div className="text-3xl md:text-4xl font-serif text-white font-medium">14+</div>
                        <div className="text-white/50 text-xs tracking-widest uppercase mt-1">Active Projects</div>
                    </div>
                </div>
            </div>

            {/* Bottom fade to white */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent z-10" />
        </section>
    );
}
