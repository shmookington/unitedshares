"use client";

import { motion } from "framer-motion";
import { Key, LineChart, Home, Briefcase, Building2, ShieldCheck } from "lucide-react";

const services = [
    { name: "Buy", icon: Home, desc: "Acquire premium assets tailored to your sovereign lifestyle." },
    { name: "Sell", icon: Key, desc: "Discreet and highly targeted sales of luxury real estate." },
    { name: "Develop", icon: Building2, desc: "Transform visionary concepts into physical landmarks." },
    { name: "Invest", icon: LineChart, desc: "Strategic placements yielding high-tier financial returns." },
    { name: "Rent", icon: Briefcase, desc: "Exclusive leasing for short-term and long-term residencies." },
    { name: "Manage", icon: ShieldCheck, desc: "Comprehensive oversight ensuring asset preservation." },
];

export default function ServicesGrid() {
    return (
        <section id="brokerage" className="py-32 bg-obsidian relative border-t border-pearl/5">

            <div className="max-w-7xl mx-auto px-6">

                {/* Header */}
                <div className="flex flex-col md:flex-row gap-12 justify-between items-start mb-24">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="md:w-1/2"
                    >
                        <h2 className="font-serif text-4xl md:text-5xl text-pearl leading-tight">
                            Helping you with all of your real estate needs <span className="text-gold italic">since 1998</span>.
                        </h2>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="md:w-1/2"
                    >
                        <p className="font-sans text-pearl/60 text-lg font-light leading-relaxed">
                            Our commitment to excellence and expertise ensures your real estate needs are met with precision and care. Whether you are expanding your portfolio or seeking an exclusive residence, we deliver outstanding service.
                        </p>
                    </motion.div>
                </div>

                {/* Architectural Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-pearl/10 rounded-2xl overflow-hidden border border-pearl/10">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.name}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-obsidian p-12 group hover:bg-[#0A0A0A] transition-colors duration-500 relative cursor-pointer"
                        >
                            {/* Corner Accent */}
                            <div className="absolute top-0 right-0 w-8 h-8 bg-gradient-to-bl from-gold/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            <service.icon className="w-8 h-8 text-pearl/40 group-hover:text-gold transition-colors duration-500 mb-8" />

                            <h3 className="font-sans text-2xl text-pearl font-medium tracking-wide uppercase mb-4">
                                {service.name}
                            </h3>

                            <p className="text-pearl/50 font-light leading-relaxed group-hover:text-pearl/80 transition-colors duration-500">
                                {service.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}
