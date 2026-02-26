"use client";

import { ArrowRight, Users, Building } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FadeIn, SlideIn, TextReveal, AnimatedDivider } from "./animations";

export default function LegacySection() {
    return (
        <section className="relative py-24 overflow-hidden">
            {/* Pool sunset background */}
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
                                <span className="text-gold tracking-widest uppercase text-xs font-semibold">Our Mission</span>
                            </div>
                            <TextReveal text="A creative, innovative, and people-oriented organization." className="font-serif text-3xl md:text-4xl text-white mb-6" tag="h2" />
                            <FadeIn delay={0.3}>
                                <p className="text-white/70 font-light leading-relaxed mb-8">
                                    Helping you with all of your real estate needs since 2014. Our commitment to excellence and
                                    expertise ensures your real estate needs are met with precision and care. Whether you are expanding
                                    your portfolio or seeking an exclusive residence, we deliver outstanding service.
                                </p>
                            </FadeIn>
                        </div>
                    </SlideIn>

                    <SlideIn direction="right">
                        <div className="grid grid-cols-2 gap-4">
                            <Link href="/careers" className="group bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-8 hover:bg-white/20 hover:border-gold/30 hover:-translate-y-2 transition-all duration-500 text-center">
                                <Users className="w-8 h-8 text-gold mx-auto mb-3" />
                                <h3 className="font-serif text-lg text-white mb-1 group-hover:text-gold transition-colors">Be Our Agent</h3>
                                <p className="text-white/50 text-xs font-light">Join our growing team</p>
                                <ArrowRight className="w-4 h-4 text-white/30 mx-auto mt-4 group-hover:text-gold group-hover:translate-x-1 transition-all" />
                            </Link>
                            <Link href="/brokerage" className="group bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-8 hover:bg-white/20 hover:border-gold/30 hover:-translate-y-2 transition-all duration-500 text-center">
                                <Building className="w-8 h-8 text-gold mx-auto mb-3" />
                                <h3 className="font-serif text-lg text-white mb-1 group-hover:text-gold transition-colors">Brokerage</h3>
                                <p className="text-white/50 text-xs font-light">Explore our services</p>
                                <ArrowRight className="w-4 h-4 text-white/30 mx-auto mt-4 group-hover:text-gold group-hover:translate-x-1 transition-all" />
                            </Link>
                        </div>
                    </SlideIn>
                </div>

                {/* Full-width tropical image */}
                <FadeIn>
                    <div className="relative rounded-2xl overflow-hidden h-80 md:h-[500px]">
                        <Image src="/assets/tropical-beach-villa.png" alt="Luxury tropical beachfront villa with infinity pool" fill className="object-cover hover:scale-105 transition-transform duration-1000" />
                        <div className="absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent" />
                        <div className="absolute bottom-0 left-0 right-0 p-10 md:p-16">
                            <TextReveal text="Experience Tropical Luxury Living" className="font-serif text-2xl md:text-4xl text-white" tag="h3" />
                        </div>
                    </div>
                </FadeIn>
            </div>
        </section>
    );
}
