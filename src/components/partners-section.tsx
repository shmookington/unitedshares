"use client";

import { Handshake } from "lucide-react";
import Image from "next/image";
import { FadeIn, SlideIn, StaggerContainer, StaggerItem, TextReveal, AnimatedDivider } from "./animations";

const divisions = ["Advisory", "Development", "Capital", "Hospitality", "Construction", "Real Estate School", "Brokerage Sales & Marketing"];

export default function PartnersSection() {
    return (
        <section className="relative py-24 overflow-hidden">
            {/* Ocean background */}
            <div className="absolute inset-0 z-0">
                <Image src="/assets/tropical-ocean.png" alt="" fill className="object-cover" />
                <div className="absolute inset-0 bg-navy/80" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <FadeIn>
                        <div className="flex items-center justify-center gap-3 mb-4">
                            <AnimatedDivider className="h-[2px] w-10 bg-gold" />
                            <span className="text-gold tracking-widest uppercase text-xs font-semibold">United Shares Group</span>
                            <AnimatedDivider className="h-[2px] w-10 bg-gold" />
                        </div>
                    </FadeIn>
                    <TextReveal text="Our Ecosystem" className="font-serif text-3xl md:text-5xl text-white mb-4 justify-center" tag="h2" />
                    <FadeIn delay={0.3}>
                        <p className="text-white/60 text-base font-light max-w-2xl mx-auto">
                            A fully integrated group of specialized divisions working in unison to deliver excellence across every facet of real estate.
                        </p>
                    </FadeIn>
                </div>

                <StaggerContainer staggerDelay={0.08} className="flex flex-wrap justify-center gap-3 mb-20">
                    {divisions.map((div) => (
                        <StaggerItem key={div}>
                            <span className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-6 py-3 text-white text-sm font-medium hover:bg-gold hover:text-white hover:border-gold hover:scale-105 transition-all duration-300 cursor-default inline-block">
                                {div}
                            </span>
                        </StaggerItem>
                    ))}
                </StaggerContainer>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <SlideIn direction="left">
                        <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-xl p-10 hover:bg-white/15 hover:border-gold/30 hover:-translate-y-1 transition-all duration-500 h-full">
                            <Handshake className="w-8 h-8 text-gold mb-6" />
                            <h3 className="font-serif text-2xl text-white mb-4">Partners & Affiliates</h3>
                            <p className="text-white/60 font-light leading-relaxed text-sm mb-6">
                                United Shares maintains strategic partnerships with leading global entities including Fund Republic, Picasso Holdings, and NSK Vision.
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {["Fund Republic", "Picasso Holdings", "NSK Vision"].map(partner => (
                                    <span key={partner} className="text-[11px] tracking-widest uppercase text-white/50 border border-white/20 rounded-full px-3 py-1 font-medium hover:border-gold/50 hover:text-gold transition-all duration-300">
                                        {partner}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </SlideIn>

                    <SlideIn direction="right">
                        <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-xl p-10 hover:bg-white/15 hover:border-gold/30 hover:-translate-y-1 transition-all duration-500 h-full">
                            <span className="font-serif text-3xl text-gold/40 block mb-6">§</span>
                            <h3 className="font-serif text-2xl text-white mb-4">Corporate Governance</h3>
                            <p className="text-white/60 font-light leading-relaxed text-sm">
                                At the core of our strategy is robust corporate governance. We maintain strong governance frameworks that uphold transparency, accountability, and ethical decision-making across all operations.
                            </p>
                        </div>
                    </SlideIn>
                </div>
            </div>
        </section>
    );
}
