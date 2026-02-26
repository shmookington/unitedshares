"use client";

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
        <section className="py-24 bg-navy relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 relative z-10">

                {/* Header */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <div className="h-[2px] w-10 bg-gold" />
                            <span className="text-gold tracking-widest uppercase text-xs font-semibold">End-to-End</span>
                        </div>
                        <h2 className="font-serif text-3xl md:text-5xl text-white leading-tight">
                            Vertically Integrated<br />
                            <span className="text-gold-light">Real Estate Platform</span>
                        </h2>
                    </div>
                    <div className="flex items-end">
                        <p className="text-white/60 font-light leading-relaxed text-base">
                            We have built a fully vertically integrated real estate investment and development platform, ensuring complete control over every stage of the investment lifecycle. This end-to-end integration enables us to maximize efficiency, mitigate risk, and optimize returns for our investors.
                        </p>
                    </div>
                </div>

                {/* Pipeline Steps */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {stages.map((stage) => (
                        <div
                            key={stage.title}
                            className="relative group bg-white/5 border border-white/10 rounded-xl p-8 hover:bg-white/10 transition-all duration-400"
                        >
                            {/* Step Number */}
                            <span className="absolute top-6 right-6 font-serif text-4xl text-white/5 group-hover:text-gold/15 transition-colors duration-400">
                                {stage.label}
                            </span>

                            <stage.icon className="w-7 h-7 text-gold mb-6" />
                            <h3 className="font-sans text-lg font-semibold text-white mb-3">{stage.title}</h3>
                            <p className="font-sans text-sm text-white/50 font-light leading-relaxed">{stage.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
