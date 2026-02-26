"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FadeIn, SlideIn, TextReveal, AnimatedDivider } from "./animations";

export default function LegacySection() {
    return (
        <section className="relative py-24 overflow-hidden">
            <div className="absolute inset-0 z-0">
                <Image src="/assets/tropical-pool-sunset.png" alt="" fill className="object-cover" />
                <div className="absolute inset-0 bg-navy/85" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
                    <SlideIn direction="left">
                        <div>
                            <div className="flex items-center gap-3 mb-4">
                                <AnimatedDivider className="h-[2px] w-10 bg-gold" />
                                <span className="gradient-text tracking-widest uppercase text-xs font-bold">Our Vibe</span>
                            </div>
                            <TextReveal text="We're Not Your Average Real Estate Company" className="font-serif text-3xl md:text-4xl text-white mb-6" tag="h2" />
                            <FadeIn delay={0.3}>
                                <p className="text-white/70 font-light leading-relaxed mb-8 text-lg">
                                    Since 2014, we&apos;ve been making moves — building properties, creating wealth, and having a blast doing it.
                                    While others play it safe, we go <span className="text-gold-light font-semibold">ALL IN</span>.
                                </p>
                            </FadeIn>
                        </div>
                    </SlideIn>

                    <SlideIn direction="right">
                        <div className="grid grid-cols-2 gap-4">
                            <Link href="/careers" className="group bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-8 hover:bg-white/20 hover:border-gold/40 hover:-translate-y-3 hover:scale-105 transition-all duration-500 text-center">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold/30 to-gold-light/10 flex items-center justify-center mx-auto mb-3 group-hover:animate-wiggle">
                                    <span className="text-gold font-serif text-xl font-bold">$</span>
                                </div>
                                <h3 className="font-serif text-lg text-white mb-1 group-hover:text-gold-light transition-colors">Join the Team</h3>
                                <p className="text-white/50 text-xs font-light">Let&apos;s build wealth together</p>
                                <ArrowRight className="w-4 h-4 text-white/30 mx-auto mt-4 group-hover:text-gold group-hover:translate-x-2 transition-all" />
                            </Link>
                            <Link href="/brokerage" className="group bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-8 hover:bg-white/20 hover:border-gold/40 hover:-translate-y-3 hover:scale-105 transition-all duration-500 text-center">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold/30 to-gold-light/10 flex items-center justify-center mx-auto mb-3 group-hover:animate-wiggle">
                                    <span className="text-gold font-serif text-xl font-bold">US</span>
                                </div>
                                <h3 className="font-serif text-lg text-white mb-1 group-hover:text-gold-light transition-colors">Browse Properties</h3>
                                <p className="text-white/50 text-xs font-light">Find your dream home</p>
                                <ArrowRight className="w-4 h-4 text-white/30 mx-auto mt-4 group-hover:text-gold group-hover:translate-x-2 transition-all" />
                            </Link>
                        </div>
                    </SlideIn>
                </div>

                <FadeIn>
                    <div className="relative rounded-2xl overflow-hidden h-80 md:h-[500px] group cursor-pointer">
                        <Image src="/assets/tropical-beach-villa.png" alt="Luxury tropical beachfront villa" fill className="object-cover group-hover:scale-110 transition-transform duration-1000" />
                        <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent" />
                        <div className="absolute bottom-0 left-0 right-0 p-10 md:p-16">
                            <TextReveal text="This Could Be YOUR View" className="font-serif text-2xl md:text-4xl text-white" tag="h3" />
                            <FadeIn delay={0.3}>
                                <p className="text-white/80 font-light mt-2 text-lg">Luxury living starts with one smart investment.</p>
                            </FadeIn>
                        </div>
                    </div>
                </FadeIn>
            </div>
        </section>
    );
}
