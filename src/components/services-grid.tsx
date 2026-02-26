"use client";

import { Key, LineChart, Home, Briefcase, Building2, ShieldCheck } from "lucide-react";

const services = [
    { name: "Buy", icon: Home, desc: "Acquire premium properties tailored to your lifestyle and investment goals." },
    { name: "Sell", icon: Key, desc: "Strategic, targeted sales of luxury real estate with maximum return." },
    { name: "Develop", icon: Building2, desc: "Transform visionary concepts into landmark developments." },
    { name: "Invest", icon: LineChart, desc: "Strategic placements yielding high-tier financial returns." },
    { name: "Rent", icon: Briefcase, desc: "Exclusive leasing for short-term and long-term residencies." },
    { name: "Manage", icon: ShieldCheck, desc: "Comprehensive asset management ensuring preservation and growth." },
];

export default function ServicesGrid() {
    return (
        <section id="brokerage" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6">

                {/* Header */}
                <div className="flex flex-col md:flex-row gap-12 justify-between items-start mb-16">
                    <div className="md:w-1/2">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="h-[2px] w-10 bg-gold" />
                            <span className="text-gold tracking-widest uppercase text-xs font-semibold">Our Services</span>
                        </div>
                        <h2 className="font-serif text-3xl md:text-5xl text-navy leading-tight">
                            Helping you with all of your real estate needs <span className="text-gold">since 1998</span>.
                        </h2>
                    </div>
                    <div className="md:w-1/2 flex items-end">
                        <p className="text-medium-gray text-base font-light leading-relaxed">
                            Our commitment to excellence and expertise ensures your real estate needs are met with precision and care. Whether expanding your portfolio or seeking an exclusive residence, we deliver outstanding service.
                        </p>
                    </div>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service) => (
                        <div
                            key={service.name}
                            className="bg-off-white border border-border rounded-xl p-8 group hover:bg-navy hover:border-navy transition-all duration-500 cursor-pointer"
                        >
                            <service.icon className="w-8 h-8 text-gold mb-6" />

                            <h3 className="font-sans text-xl text-navy font-semibold tracking-wide uppercase mb-3 group-hover:text-white transition-colors duration-500">
                                {service.name}
                            </h3>

                            <p className="text-medium-gray font-light leading-relaxed group-hover:text-white/70 transition-colors duration-500">
                                {service.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
