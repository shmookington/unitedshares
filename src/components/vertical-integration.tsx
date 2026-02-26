"use client";

import { FadeIn, SlideIn, StaggerContainer, StaggerItem, TextReveal, AnimatedDivider } from "./animations";

const steps = [
    { num: "01", title: "Deal Sourcing & Market Intelligence", desc: "Identifying high-potential opportunities through proprietary analytics and global market networks." },
    { num: "02", title: "Feasibility Studies & Risk Analysis", desc: "Rigorous due diligence, financial modeling, and risk assessment for every investment opportunity." },
    { num: "03", title: "Capital Syndication & Funding", desc: "Structuring capital stacks and syndicating investment opportunities for accredited investors." },
    { num: "04", title: "Development & Master Planning", desc: "Comprehensive master planning, architectural design, and entitlement management." },
    { num: "05", title: "Construction & Project Execution", desc: "Hands-on project management ensuring quality, timeline, and budget compliance." },
    { num: "06", title: "Sales & Exit Strategies", desc: "Strategic marketing, sales execution, and optimized exit strategies for maximum investor returns." },
];

export default function VerticalIntegration() {
    return (
        <section className="relative py-24 bg-navy overflow-hidden">
            {/* Subtle animated background pattern */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute w-96 h-96 -top-20 -left-20 bg-gold rounded-full blur-3xl animate-pulse" />
                <div className="absolute w-80 h-80 -bottom-20 -right-20 bg-gold rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
            </div>

            <div className="relative max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <FadeIn>
                        <div className="flex items-center justify-center gap-3 mb-4">
                            <AnimatedDivider className="h-[2px] w-10 bg-gold" />
                            <span className="text-gold tracking-widest uppercase text-xs font-semibold">Our Edge</span>
                            <AnimatedDivider className="h-[2px] w-10 bg-gold" />
                        </div>
                    </FadeIn>
                    <TextReveal text="Vertically Integrated Real Estate Powerhouse" className="font-serif text-3xl md:text-5xl text-white mb-4 justify-center" tag="h2" />
                    <FadeIn delay={0.3}>
                        <p className="text-white/60 font-light max-w-2xl mx-auto">
                            From deal sourcing to exit strategy — we control every phase of the investment lifecycle, hands-on.
                        </p>
                    </FadeIn>
                </div>

                <StaggerContainer staggerDelay={0.12} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {steps.map((step) => (
                        <StaggerItem key={step.num}>
                            <div className="group bg-white/5 border border-white/10 rounded-xl p-8 hover:bg-white/10 hover:border-gold/30 hover:-translate-y-2 transition-all duration-500 backdrop-blur-sm h-full">
                                <div className="text-gold font-serif text-4xl font-medium mb-4 opacity-30 group-hover:opacity-100 transition-opacity duration-500">
                                    {step.num}
                                </div>
                                <h3 className="font-serif text-lg text-white mb-3">{step.title}</h3>
                                <p className="text-white/50 font-light text-sm leading-relaxed">{step.desc}</p>
                            </div>
                        </StaggerItem>
                    ))}
                </StaggerContainer>
            </div>
        </section>
    );
}
