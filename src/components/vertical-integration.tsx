"use client";

import { motion } from "framer-motion";
import { Target, BarChart3, Banknote, Compass, HardHat, TrendingUp } from "lucide-react";

const stages = [
    {
        icon: Target,
        label: "01",
        title: "Deal Sourcing & Market Intelligence",
        desc: "Our expert scouting team identifies high-potential locations and lucrative investment opportunities through data-driven market research and strategic partnerships.",
    },
    {
        icon: BarChart3,
        label: "02",
        title: "Feasibility Studies & Risk Analysis",
        desc: "Specialists conduct in-depth feasibility assessments, financial modeling, and risk evaluations, ensuring only the most profitable and viable projects move forward.",
    },
    {
        icon: Banknote,
        label: "03",
        title: "Capital Syndication & Funding",
        desc: "Through our capital division, we structure and syndicate investment funds, leveraging institutional partnerships, private equity, and strategic capital solutions.",
    },
    {
        icon: Compass,
        label: "04",
        title: "Development & Master Planning",
        desc: "Our development company determines the highest and best use of the land, orchestrating engineering, architectural design, zoning approvals, and permitting.",
    },
    {
        icon: HardHat,
        label: "05",
        title: "Construction & Project Execution",
        desc: "With our dedicated construction arm, we maintain full control over project timelines, quality, and costs from groundbreaking to completion.",
    },
    {
        icon: TrendingUp,
        label: "06",
        title: "Sales & Exit Strategies",
        desc: "Our brokerage division leverages global investor networks, strategic marketing, and sales expertise to maximize property value and optimize exit strategies.",
    },
];

export default function VerticalIntegration() {
    return (
        <section className="py-32 bg-[#040404] relative border-t border-pearl/5 overflow-hidden">
            {/* Ambient */}
            <div className="absolute right-0 top-1/3 w-[30vw] h-[40vh] bg-burgundy/5 blur-[150px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                {/* Header */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="flex items-center gap-4 mb-6">
                            <div className="h-[1px] w-12 bg-gold" />
                            <span className="text-gold tracking-widest uppercase text-sm font-medium">End-to-End</span>
                        </div>
                        <h2 className="font-serif text-4xl md:text-5xl text-pearl leading-tight">
                            Vertically Integrated <br />
                            <span className="text-gold italic">Real Estate Powerhouse</span>
                        </h2>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="flex items-end"
                    >
                        <p className="font-sans text-pearl/50 font-light leading-relaxed text-lg">
                            We have built a fully vertically integrated real estate investment and development platform, ensuring complete control over every stage of the investment lifecycle. This end-to-end integration enables us to maximize efficiency, mitigate risk, and optimize returns for our investors.
                        </p>
                    </motion.div>
                </div>

                {/* Pipeline Steps */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {stages.map((stage, index) => (
                        <motion.div
                            key={stage.title}
                            initial={{ opacity: 0, y: 25 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="relative group"
                        >
                            <div className="bg-obsidian border border-pearl/8 rounded-2xl p-8 h-full hover:border-gold/20 transition-all duration-500 relative overflow-hidden">
                                {/* Step Number */}
                                <span className="absolute top-6 right-6 font-serif text-4xl text-pearl/5 group-hover:text-gold/10 transition-colors duration-500">
                                    {stage.label}
                                </span>

                                <stage.icon className="w-7 h-7 text-pearl/30 group-hover:text-gold transition-colors duration-500 mb-6" />
                                <h3 className="font-sans text-lg font-medium text-pearl mb-3 tracking-wide">{stage.title}</h3>
                                <p className="font-sans text-sm text-pearl/45 font-light leading-relaxed">{stage.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
