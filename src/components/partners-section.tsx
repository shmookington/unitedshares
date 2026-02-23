"use client";

import { motion } from "framer-motion";
import { Handshake } from "lucide-react";

const divisions = [
    "Advisory",
    "Development",
    "Capital",
    "Hospitality",
    "Construction",
    "Real Estate School",
    "Brokerage Sales & Marketing",
];

export default function PartnersSection() {
    return (
        <section className="py-32 bg-[#030303] relative border-t border-pearl/5 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 relative z-10">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-20"
                >
                    <div className="flex items-center justify-center gap-4 mb-6">
                        <div className="h-[1px] w-12 bg-gold" />
                        <span className="text-gold tracking-widest uppercase text-sm font-medium">United Shares Group</span>
                        <div className="h-[1px] w-12 bg-gold" />
                    </div>
                    <h2 className="font-serif text-4xl md:text-5xl text-pearl mb-6">
                        Our <span className="text-gold italic">Ecosystem</span>
                    </h2>
                    <p className="font-sans text-pearl/50 text-lg font-light max-w-2xl mx-auto">
                        A fully integrated group of specialized divisions working in unison to deliver excellence across every facet of real estate.
                    </p>
                </motion.div>

                {/* Divisions Ring */}
                <div className="flex flex-wrap justify-center gap-4 mb-24">
                    {divisions.map((div, index) => (
                        <motion.div
                            key={div}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: index * 0.08 }}
                            className="bg-obsidian border border-pearl/10 rounded-full px-6 py-3 hover:border-gold/30 hover:bg-[#0A0A0A] transition-all duration-300 cursor-default"
                        >
                            <span className="text-pearl/60 text-sm font-light tracking-wider">{div}</span>
                        </motion.div>
                    ))}
                </div>

                {/* Partners & Governance */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Partners */}
                        <div className="bg-obsidian border border-pearl/8 rounded-2xl p-10 hover:border-pearl/15 transition-all duration-300">
                            <Handshake className="w-8 h-8 text-gold/40 mb-6" />
                            <h3 className="font-serif text-2xl text-pearl mb-4">Partners & Affiliates</h3>
                            <p className="font-sans text-pearl/50 font-light leading-relaxed text-sm mb-6">
                                United Shares maintains strategic partnerships with leading global entities including Fund Republic, Picasso Holdings, and NSK Vision, enabling us to offer comprehensive investment solutions and development expertise across multiple continents.
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {["Fund Republic", "Picasso Holdings", "NSK Vision"].map(partner => (
                                    <span key={partner} className="text-[10px] tracking-widest uppercase text-pearl/30 border border-pearl/10 rounded-full px-3 py-1">
                                        {partner}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Governance */}
                        <div className="bg-obsidian border border-pearl/8 rounded-2xl p-10 hover:border-pearl/15 transition-all duration-300">
                            <span className="font-serif text-3xl text-gold/20 block mb-6">§</span>
                            <h3 className="font-serif text-2xl text-pearl mb-4">Corporate Governance</h3>
                            <p className="font-sans text-pearl/50 font-light leading-relaxed text-sm">
                                At the core of our strategy is robust corporate governance, which drives sustainable business practices. We maintain strong governance frameworks that uphold transparency, accountability, and ethical decision-making. By maintaining strict regulatory compliance and aligning with global best practices, we cultivate a culture of integrity and responsibility across our operations.
                            </p>
                        </div>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
