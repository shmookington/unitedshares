"use client";

import Image from "next/image";
import { FadeIn, StaggerContainer, StaggerItem, TextReveal, AnimatedDivider } from "./animations";

const steps = [
    { num: "01", title: "Find the Gold Mine", desc: "We scour the market for hidden gems — properties with MASSIVE upside that most people walk right past." },
    { num: "02", title: "Crunch the Numbers", desc: "Our analysts go deep — feasibility, ROI projections, risk analysis. If the numbers don't sing, we don't move." },
    { num: "03", title: "Stack the Capital", desc: "We bring the investors, structure the deal, and make sure everyone's set up to WIN." },
    { num: "04", title: "Design & Plan", desc: "Master planning, architecture, permits — we handle the boring stuff so you don't have to." },
    { num: "05", title: "Build It", desc: "Boots on the ground, hands-on management. On time. On budget. On point." },
    { num: "06", title: "Cash Out", desc: "Strategic sales, maximum returns, optimized exit strategy. This is the part everyone loves." },
];

export default function VerticalIntegration() {
    return (
        <section className="relative py-24 overflow-hidden">
            <div className="absolute inset-0 z-0">
                <Image src="/assets/tropical-ocean.png" alt="" fill className="object-cover" />
                <div className="absolute inset-0 bg-navy/90" />
            </div>

            {/* Vibrant glow orbs */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute w-96 h-96 -top-20 -left-20 bg-gold rounded-full blur-3xl opacity-10 animate-pulse" />
                <div className="absolute w-80 h-80 -bottom-20 -right-20 bg-gold-light rounded-full blur-3xl opacity-10 animate-pulse" style={{ animationDelay: "1s" }} />
                <div className="absolute w-64 h-64 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gold rounded-full blur-3xl opacity-5 animate-pulse" style={{ animationDelay: "2s" }} />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <FadeIn>
                        <div className="flex items-center justify-center gap-3 mb-4">
                            <AnimatedDivider className="h-[2px] w-10 bg-gold" />
                            <span className="gradient-text tracking-widest uppercase text-xs font-bold">Our Secret Sauce</span>
                            <AnimatedDivider className="h-[2px] w-10 bg-gold" />
                        </div>
                    </FadeIn>
                    <TextReveal text="We Own the WHOLE Process" className="font-serif text-3xl md:text-5xl text-white mb-4 justify-center" tag="h2" />
                    <FadeIn delay={0.3}>
                        <p className="text-white/70 font-light max-w-2xl mx-auto text-lg">
                            From finding the deal to cashing the check — no middlemen, no waiting, just <span className="text-gold-light font-semibold">straight results</span>.
                        </p>
                    </FadeIn>
                </div>

                <StaggerContainer staggerDelay={0.12} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {steps.map((step) => (
                        <StaggerItem key={step.num}>
                            <div className="group bg-white/5 border border-white/10 rounded-xl p-8 hover:bg-white/15 hover:border-gold/40 hover:-translate-y-3 hover:scale-[1.02] transition-all duration-500 backdrop-blur-sm h-full cursor-pointer">
                                <div className="gradient-text font-serif text-4xl font-medium mb-4 opacity-40 group-hover:opacity-100 transition-opacity duration-500">
                                    {step.num}
                                </div>
                                <h3 className="font-serif text-lg text-white mb-3 group-hover:text-gold-light transition-colors">{step.title}</h3>
                                <p className="text-white/50 font-light text-sm leading-relaxed">{step.desc}</p>
                            </div>
                        </StaggerItem>
                    ))}
                </StaggerContainer>
            </div>
        </section>
    );
}
