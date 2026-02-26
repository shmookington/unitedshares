"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Image from "next/image";
import { FadeIn, StaggerContainer, StaggerItem, TextReveal, AnimatedDivider } from "./animations";

const faqs = [
    { question: "Do you offer property management services?", answer: "Yes, we provide comprehensive property management services ensuring asset preservation, high occupancy rates, and maximum return on investment for global real estate owners." },
    { question: "How do I invest in pre-identified private opportunities?", answer: "Accredited investors can invest through a United Shares Fund. We offer minimum entry points into exclusive developments, often establishing separate Limited Liability Companies (LLCs) for limited financial exposure." },
    { question: "What regions do you specialize in?", answer: "We focus on major high-growth markets including Central Florida (Orlando, Kissimmee), South Florida (Miami, Hutchinson Island), Punta Cana, and prime international locations like London, Manchester, and Marbella." },
    { question: "Can I join your team as a Real Estate Agent?", answer: "Absolutely. We are always looking for high-caliber, driven professionals. You can apply through our 'Become Our Agent' page or join our associated Real Estate School to begin your licensing journey." },
];

export default function FaqSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section id="faq" className="relative py-24 overflow-hidden">
            {/* Lobby background */}
            <div className="absolute inset-0 z-0">
                <Image src="/assets/tropical-lobby.png" alt="" fill className="object-cover" />
                <div className="absolute inset-0 bg-white/90" />
            </div>

            <div className="relative z-10 max-w-3xl mx-auto px-6">
                <div className="text-center mb-12">
                    <FadeIn>
                        <div className="flex items-center justify-center gap-3 mb-4">
                            <AnimatedDivider className="h-[2px] w-10 bg-gold" />
                            <span className="text-gold tracking-widest uppercase text-xs font-semibold">FAQ</span>
                            <AnimatedDivider className="h-[2px] w-10 bg-gold" />
                        </div>
                    </FadeIn>
                    <TextReveal text="Frequently Asked Questions" className="font-serif text-3xl md:text-5xl text-navy mb-3 justify-center" tag="h2" />
                    <FadeIn delay={0.3}>
                        <p className="text-medium-gray text-base font-light">
                            Answers to common questions about our services and investment opportunities.
                        </p>
                    </FadeIn>
                </div>

                <StaggerContainer staggerDelay={0.1} className="space-y-3">
                    {faqs.map((faq, index) => (
                        <StaggerItem key={index}>
                            <div className={`border rounded-xl overflow-hidden transition-all duration-300 backdrop-blur-sm ${openIndex === index ? "bg-white/95 border-navy/20 shadow-lg" : "bg-white/80 border-border hover:border-navy/15"}`}>
                                <button
                                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                    className="w-full text-left px-7 py-5 flex justify-between items-center group"
                                >
                                    <span className={`font-sans text-base font-medium transition-colors ${openIndex === index ? "text-navy" : "text-navy/70 group-hover:text-navy"}`}>
                                        {faq.question}
                                    </span>
                                    <ChevronDown className={`w-5 h-5 shrink-0 ml-4 transition-transform duration-300 ${openIndex === index ? "transform rotate-180 text-gold" : "text-medium-gray"}`} />
                                </button>
                                <div className={`px-7 overflow-hidden transition-all duration-500 ease-in-out ${openIndex === index ? "max-h-96 pb-6 opacity-100" : "max-h-0 opacity-0"}`}>
                                    <p className="font-light text-medium-gray leading-relaxed text-sm pt-2 border-t border-border">{faq.answer}</p>
                                </div>
                            </div>
                        </StaggerItem>
                    ))}
                </StaggerContainer>
            </div>
        </section>
    );
}
