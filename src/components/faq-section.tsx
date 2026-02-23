"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
    {
        question: "Do you offer property management services?",
        answer: "Yes, we provide comprehensive property management services ensuring asset preservation, high occupancy rates, and maximum return on investment for global real estate owners."
    },
    {
        question: "How do I invest in pre-identified private opportunities?",
        answer: "Accredited investors can invest through a United Shares Fund. We offer minimum entry points into exclusive developments, often establishing separate Limited Liability Companies (LLCs) for limited financial exposure."
    },
    {
        question: "What regions do you specialize in?",
        answer: "We focus on major high-growth markets including Central Florida (Orlando, Kissimmee), South Florida (Miami, Hutchinson Island), Punta Cana, and prime international locations like London, Manchester, and Marbella."
    },
    {
        question: "Can I join your team as a Real Estate Agent?",
        answer: "Absolutely. We are always looking for high-caliber, driven professionals. You can apply through our 'Become Our Agent' page or join our associated Real Estate School to begin your licensing journey."
    }
];

export default function FaqSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section id="faq" className="py-32 bg-obsidian relative border-t border-pearl/5">
            <div className="max-w-4xl mx-auto px-6">

                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="font-serif text-4xl md:text-5xl text-pearl mb-4">
                            Frequently Asked <span className="text-gold italic">Questions</span>
                        </h2>
                        <p className="font-sans text-pearl/50 text-lg font-light">
                            Clarity and transparency on your sovereign real estate journey.
                        </p>
                    </motion.div>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={`border rounded-2xl overflow-hidden transition-all duration-300 ${openIndex === index ? "bg-[#0A0A0A] border-gold/30" : "bg-transparent border-pearl/10 hover:border-pearl/30"
                                }`}
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                className="w-full text-left px-8 py-6 flex justify-between items-center group"
                            >
                                <span className={`font-sans text-lg font-medium transition-colors ${openIndex === index ? "text-gold" : "text-pearl group-hover:text-pearl/80"}`}>
                                    {faq.question}
                                </span>
                                <ChevronDown
                                    className={`w-5 h-5 transition-transform duration-300 ${openIndex === index ? "transform rotate-180 text-gold" : "text-pearl/40"
                                        }`}
                                />
                            </button>

                            <div
                                className={`px-8 overflow-hidden transition-all duration-500 ease-in-out ${openIndex === index ? "max-h-96 pb-6 opacity-100" : "max-h-0 opacity-0"
                                    }`}
                            >
                                <p className="font-light text-pearl/60 leading-relaxed pt-2 border-t border-pearl/5">
                                    {faq.answer}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}
