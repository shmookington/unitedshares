"use client";

import { Globe, Users, ArrowUpRight, Award, Shield, BookOpen, Star } from "lucide-react";
import Image from "next/image";
import Navbar from "@/components/navbar";
import FooterSection from "@/components/footer-section";
import SilkBackground from "@/components/silk-background";

const expertise = [
    { icon: Globe, title: "International Portfolio", desc: "Developments and investments spanning Florida, Dominican Republic, Middle East, UK, Turkey, Thailand, and Egypt." },
    { icon: Users, title: "Expert Team", desc: "41+ professionals across development, brokerage, investment advisory, and property management." },
    { icon: Award, title: "Proven Track Record", desc: "Over 12 years of successful project delivery and double-digit investor returns." },
];

const values = [
    { icon: Shield, title: "Integrity in Every Deal", desc: "Transparent operations and honest communication form the foundation of every client relationship." },
    { icon: Star, title: "Uncompromising Quality", desc: "From materials to management, we insist on the highest standards in every aspect of our projects." },
    { icon: BookOpen, title: "Continuous Innovation", desc: "We embrace technology and creative thinking to deliver solutions that shape the future of real estate." },
];

export default function AboutPage() {
    return (
        <main className="min-h-screen text-navy font-sans">
            <Navbar />

            {/* Hero */}
            <section className="relative pt-32 pb-24 overflow-hidden silk-shimmer">
                <SilkBackground variant="dark" />
                <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
                    <div className="flex items-center justify-center gap-3 mb-6">
                        <div className="h-[2px] w-10 bg-gold" />
                        <span className="gradient-text tracking-[0.2em] uppercase text-sm font-bold">About Us</span>
                        <div className="h-[2px] w-10 bg-gold" />
                    </div>
                    <h1 className="font-serif text-4xl md:text-6xl text-white leading-[1.1] mb-8">
                        Building <span className="gradient-text" style={{ WebkitTextFillColor: "transparent" }}>Legacies</span> Since 2014
                    </h1>
                    <p className="text-white/70 text-lg font-light leading-relaxed max-w-2xl mx-auto">
                        Vertically integrated real estate powerhouse — from deal sourcing to exit strategy, we handle it all.
                    </p>
                </div>
            </section>

            {/* Tropical accent banner */}
            <div className="relative h-64 md:h-80 overflow-hidden">
                <Image src="/assets/tropical-ocean.png" alt="Tropical ocean" fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-b from-navy/30 to-navy/10" />
            </div>

            {/* Expertise */}
            <section className="relative py-24 overflow-hidden silk-shimmer">
                <SilkBackground variant="light" />
                <div className="relative z-10 max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <div className="flex items-center justify-center gap-3 mb-4">
                            <div className="h-[2px] w-10 bg-gold" />
                            <span className="text-gold tracking-widest uppercase text-xs font-semibold">What Sets Us Apart</span>
                            <div className="h-[2px] w-10 bg-gold" />
                        </div>
                        <h2 className="font-serif text-3xl md:text-5xl text-navy">Our Expertise</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {expertise.map((item) => (
                            <div key={item.title} className="group bg-white/80 backdrop-blur-sm border border-border rounded-xl p-8 hover:shadow-xl hover:-translate-y-2 hover:scale-[1.02] transition-all duration-500 cursor-pointer">
                                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-gold/20 to-gold-light/5 flex items-center justify-center mb-6 group-hover:animate-wiggle">
                                    <item.icon className="w-6 h-6 text-gold" />
                                </div>
                                <h3 className="font-serif text-xl text-navy mb-3 group-hover:text-gold transition-colors">{item.title}</h3>
                                <p className="text-medium-gray font-light text-sm leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Leadership */}
            <section className="relative py-24 overflow-hidden silk-shimmer">
                <SilkBackground variant="dark" />
                <div className="relative z-10 max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <div className="flex items-center justify-center gap-3 mb-4">
                            <div className="h-[2px] w-10 bg-gold" />
                            <span className="gradient-text tracking-widest uppercase text-xs font-bold">Leadership</span>
                            <div className="h-[2px] w-10 bg-gold" />
                        </div>
                        <h2 className="font-serif text-3xl md:text-5xl text-white">The Visionaries</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { name: "Ahmed Hamada", role: "Founder & CEO", desc: "25+ years leading real estate ventures across three continents." },
                            { name: "Ankur Garg", role: "Chief Financial Officer", desc: "Distinguished financial executive with extensive corporate finance experience." },
                            { name: "Omar Shawky", role: "Chief Investment Officer", desc: "Seasoned strategist with deep expertise in real estate capital markets." },
                        ].map((leader) => (
                            <div key={leader.name} className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 hover:bg-white/10 hover:border-gold/30 hover:-translate-y-2 transition-all duration-500 text-center">
                                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-gold/30 to-gold-light/10 flex items-center justify-center mx-auto mb-4">
                                    <span className="text-gold font-serif text-2xl font-bold">{leader.name.charAt(0)}</span>
                                </div>
                                <h3 className="font-serif text-xl text-white mb-1 group-hover:text-gold-light transition-colors">{leader.name}</h3>
                                <p className="text-gold text-sm mb-3">{leader.role}</p>
                                <p className="text-white/50 font-light text-sm">{leader.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="relative py-24 overflow-hidden silk-shimmer">
                <SilkBackground variant="light" />
                <div className="relative z-10 max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <div className="flex items-center justify-center gap-3 mb-4">
                            <div className="h-[2px] w-10 bg-gold" />
                            <span className="text-gold tracking-widest uppercase text-xs font-semibold">Our Values</span>
                            <div className="h-[2px] w-10 bg-gold" />
                        </div>
                        <h2 className="font-serif text-3xl md:text-5xl text-navy">What We Stand For</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {values.map((value) => (
                            <div key={value.title} className="group bg-white/80 backdrop-blur-sm border border-border rounded-xl p-8 hover:shadow-xl hover:-translate-y-2 hover:scale-[1.02] transition-all duration-500 cursor-pointer">
                                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-gold/20 to-gold-light/5 flex items-center justify-center mb-6 group-hover:animate-wiggle">
                                    <value.icon className="w-6 h-6 text-gold" />
                                </div>
                                <h3 className="font-serif text-xl text-navy mb-3 group-hover:text-gold transition-colors">{value.title}</h3>
                                <p className="text-medium-gray font-light text-sm leading-relaxed">{value.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Tropical accent banner */}
            <div className="relative h-64 md:h-80 overflow-hidden">
                <Image src="/assets/tropical-beach-villa.png" alt="Tropical beach villa" fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-b from-navy/20 to-navy/10" />
            </div>

            <FooterSection />
        </main>
    );
}
