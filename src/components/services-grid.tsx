"use client";

import { Briefcase, Building2, GraduationCap, BarChart3, Home, Wrench } from "lucide-react";
import Image from "next/image";
import { FadeIn, StaggerContainer, StaggerItem, TextReveal, AnimatedDivider } from "./animations";

const services = [
    { icon: Briefcase, title: "Real Estate Brokerage", desc: "Full-service residential and commercial brokerage across Florida and international markets." },
    { icon: Building2, title: "Development", desc: "End-to-end development from land acquisition through construction to delivery." },
    { icon: BarChart3, title: "Investment Advisory", desc: "Strategic investment counsel for accredited investors seeking high-yield real estate opportunities." },
    { icon: Home, title: "Property Management", desc: "Comprehensive management ensuring maximum asset performance and tenant satisfaction." },
    { icon: GraduationCap, title: "Real Estate School", desc: "Licensed pre-licensing courses for aspiring Florida real estate professionals." },
    { icon: Wrench, title: "Consulting", desc: "Expert consulting for feasibility studies, market analysis, and project management." },
];

export default function ServicesGrid() {
    return (
        <section className="relative py-24 overflow-hidden">
            <div className="absolute inset-0 z-0">
                <Image src="/assets/tropical-lobby.png" alt="" fill className="object-cover" />
                <div className="absolute inset-0 bg-navy/85" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <FadeIn>
                        <div className="flex items-center justify-center gap-3 mb-4">
                            <AnimatedDivider className="h-[2px] w-10 bg-gold" />
                            <span className="gradient-text tracking-widest uppercase text-xs font-bold">How We Make It Happen</span>
                            <AnimatedDivider className="h-[2px] w-10 bg-gold" />
                        </div>
                    </FadeIn>
                    <TextReveal text="We Handle It ALL" className="font-serif text-3xl md:text-5xl text-white mb-4 justify-center" tag="h2" />
                    <FadeIn delay={0.3}>
                        <p className="text-white/70 font-light max-w-2xl mx-auto text-lg">
                            From finding the deal to cashing the check — no middlemen, no mess, just <span className="text-gold-light font-semibold">money moves</span>.
                        </p>
                    </FadeIn>
                </div>

                <StaggerContainer staggerDelay={0.1} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service) => (
                        <StaggerItem key={service.title}>
                            <div className="group bg-white/10 backdrop-blur-md border border-white/15 rounded-xl p-8 hover:bg-white/20 hover:border-gold/40 hover:-translate-y-3 hover:scale-[1.02] transition-all duration-500 h-full cursor-pointer">
                                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-gold/30 to-gold-light/10 flex items-center justify-center mb-6 group-hover:animate-wiggle transition-all duration-500">
                                    <service.icon className="w-6 h-6 text-gold" />
                                </div>
                                <h3 className="font-serif text-xl text-white mb-3 group-hover:text-gold-light transition-colors duration-500">{service.title}</h3>
                                <p className="text-white/60 font-light text-sm leading-relaxed">{service.desc}</p>
                            </div>
                        </StaggerItem>
                    ))}
                </StaggerContainer>
            </div>
        </section>
    );
}
