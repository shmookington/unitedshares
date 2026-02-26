"use client";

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
        <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6">

                {/* Header */}
                <div className="text-center mb-16">
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <div className="h-[2px] w-10 bg-gold" />
                        <span className="text-gold tracking-widest uppercase text-xs font-semibold">United Shares Group</span>
                        <div className="h-[2px] w-10 bg-gold" />
                    </div>
                    <h2 className="font-serif text-3xl md:text-5xl text-navy mb-4">
                        Our Ecosystem
                    </h2>
                    <p className="text-medium-gray text-base font-light max-w-2xl mx-auto">
                        A fully integrated group of specialized divisions working in unison to deliver excellence across every facet of real estate.
                    </p>
                </div>

                {/* Divisions */}
                <div className="flex flex-wrap justify-center gap-3 mb-20">
                    {divisions.map((div) => (
                        <span
                            key={div}
                            className="bg-off-white border border-border rounded-full px-6 py-3 text-navy text-sm font-medium hover:bg-navy hover:text-white hover:border-navy transition-all duration-300 cursor-default"
                        >
                            {div}
                        </span>
                    ))}
                </div>

                {/* Partners & Governance */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Partners */}
                    <div className="bg-off-white border border-border rounded-xl p-10 hover:shadow-lg transition-all duration-300">
                        <Handshake className="w-8 h-8 text-gold mb-6" />
                        <h3 className="font-serif text-2xl text-navy mb-4">Partners & Affiliates</h3>
                        <p className="text-medium-gray font-light leading-relaxed text-sm mb-6">
                            United Shares maintains strategic partnerships with leading global entities including Fund Republic, Picasso Holdings, and NSK Vision, enabling us to offer comprehensive investment solutions and development expertise across multiple continents.
                        </p>
                        <div className="flex flex-wrap gap-2">
                            {["Fund Republic", "Picasso Holdings", "NSK Vision"].map(partner => (
                                <span key={partner} className="text-[11px] tracking-widest uppercase text-navy/60 border border-border rounded-full px-3 py-1 font-medium">
                                    {partner}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Governance */}
                    <div className="bg-off-white border border-border rounded-xl p-10 hover:shadow-lg transition-all duration-300">
                        <span className="font-serif text-3xl text-gold/40 block mb-6">§</span>
                        <h3 className="font-serif text-2xl text-navy mb-4">Corporate Governance</h3>
                        <p className="text-medium-gray font-light leading-relaxed text-sm">
                            At the core of our strategy is robust corporate governance, which drives sustainable business practices. We maintain strong governance frameworks that uphold transparency, accountability, and ethical decision-making. By maintaining strict regulatory compliance and aligning with global best practices, we cultivate a culture of integrity and responsibility across our operations.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
