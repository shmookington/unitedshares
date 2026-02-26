"use client";

import { Building, MapPin, ArrowRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { FadeIn, StaggerContainer, StaggerItem, TextReveal, AnimatedDivider } from "./animations";

const allProjects = [
    { name: "La Vista Punta Cana", location: "Punta Cana, Dominican Republic", status: "active", type: "Branded Residences" },
    { name: "BLISS at Fort Pierce", location: "Hutchinson Island, Florida", status: "active", type: "Residential" },
    { name: "Lake Crossing Plaza", location: "Kissimmee, Florida", status: "active", type: "Commercial" },
    { name: "Palazzo Del Lago", location: "Hutchinson Island, Florida", status: "active", type: "Luxury Residential" },
    { name: "The Vue at Blue Lake", location: "Orlando, Florida", status: "active", type: "Mixed Use" },
    { name: "Landings at Lake Jackson", location: "Sebring, Florida", status: "active", type: "Residential" },
    { name: "Realm on I-Drive", location: "Orlando, Florida", status: "coming-soon", type: "Hospitality" },
    { name: "DeBary", location: "DeBary, Florida", status: "active", type: "Residential" },
    { name: "Homosassa", location: "Homosassa, Florida", status: "active", type: "Residential" },
    { name: "Ivanhoe Village Palm Bay", location: "Palm Bay, Florida", status: "active", type: "Residential" },
    { name: "Macy Island", location: "Florida", status: "active", type: "Development" },
    { name: "Palmetto Point", location: "Florida", status: "active", type: "Residential" },
    { name: "Spanish Waters", location: "Florida", status: "active", type: "Residential" },
    { name: "Willamar Country Estate", location: "Florida", status: "active", type: "Estate" },
    { name: "Wabasso Reserve", location: "Wabasso, Florida", status: "active", type: "Residential" },
    { name: "Pointe Grand Apartments", location: "DeLand, Florida", status: "sold", type: "Multifamily" },
];

const filters = ["All", "Active", "Coming Soon", "Sold"];

export default function PortfolioGrid() {
    const [activeFilter, setActiveFilter] = useState("All");

    const filtered = allProjects.filter((p) => {
        if (activeFilter === "All") return true;
        if (activeFilter === "Active") return p.status === "active";
        if (activeFilter === "Coming Soon") return p.status === "coming-soon";
        if (activeFilter === "Sold") return p.status === "sold";
        return true;
    });

    return (
        <section id="portfolio" className="py-24 bg-off-white">
            <div className="max-w-7xl mx-auto px-6">

                {/* Header */}
                <div className="mb-12 md:flex md:items-end md:justify-between">
                    <div className="md:max-w-xl">
                        <FadeIn>
                            <div className="flex items-center gap-3 mb-4">
                                <AnimatedDivider className="h-[2px] w-10 bg-gold" />
                                <span className="text-gold tracking-widest uppercase text-xs font-semibold">Our Developments</span>
                            </div>
                        </FadeIn>
                        <TextReveal text="Active Portfolio" className="font-serif text-3xl md:text-5xl text-navy mb-4" tag="h2" />
                        <FadeIn delay={0.3}>
                            <p className="text-medium-gray text-base font-light leading-relaxed">
                                {allProjects.length} developments across Florida and the Caribbean — from workforce housing to luxury branded residences.
                            </p>
                        </FadeIn>
                    </div>
                    <FadeIn delay={0.4}>
                        <a href="/investments" className="hidden md:inline-flex items-center gap-2 mt-6 md:mt-0 text-navy font-medium text-sm tracking-wider uppercase hover:text-gold transition-colors">
                            Invest With Us <ArrowRight className="w-4 h-4" />
                        </a>
                    </FadeIn>
                </div>

                {/* Filters */}
                <FadeIn delay={0.2}>
                    <div className="flex flex-wrap gap-2 mb-10">
                        {filters.map((f) => (
                            <button
                                key={f}
                                onClick={() => setActiveFilter(f)}
                                className={`px-5 py-2 text-xs tracking-wider uppercase font-medium rounded-full border transition-all duration-300 ${activeFilter === f
                                    ? "bg-navy text-white border-navy"
                                    : "bg-white text-navy/60 border-border hover:border-navy/30"
                                    }`}
                            >
                                {f}
                            </button>
                        ))}
                    </div>
                </FadeIn>

                {/* Grid */}
                <StaggerContainer staggerDelay={0.08} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                    {filtered.map((project) => (
                        <StaggerItem key={project.name}>
                            <div className="group cursor-pointer bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-500 border border-border">
                                <div className="relative h-48 w-full overflow-hidden bg-off-white flex items-center justify-center">
                                    <Building className="w-10 h-10 text-border group-hover:text-gold transition-colors duration-500" />
                                    {project.status !== "active" && (
                                        <span className={`absolute top-3 right-3 text-[10px] tracking-widest uppercase font-medium px-3 py-1 rounded-full ${project.status === "sold"
                                            ? "bg-red-500/90 text-white"
                                            : "bg-gold text-white"
                                            }`}>
                                            {project.status === "sold" ? "Sold" : "Coming Soon"}
                                        </span>
                                    )}
                                </div>
                                <div className="p-5">
                                    <div className="flex items-center gap-2 mb-2 text-medium-gray">
                                        <MapPin className="w-3.5 h-3.5 text-gold" />
                                        <span className="text-[10px] uppercase tracking-widest font-medium">{project.location}</span>
                                    </div>
                                    <h3 className="font-serif text-lg text-navy mb-1 group-hover:text-gold transition-colors">{project.name}</h3>
                                    <span className="text-medium-gray text-xs font-light">{project.type}</span>
                                </div>
                            </div>
                        </StaggerItem>
                    ))}
                </StaggerContainer>

                {/* Tropical feature image */}
                <FadeIn delay={0.2} className="mt-16">
                    <div className="relative rounded-xl overflow-hidden h-80 md:h-96">
                        <Image
                            src="/assets/tropical-pool-sunset.png"
                            alt="Luxury tropical infinity pool at sunset"
                            fill
                            className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-navy/70 via-navy/40 to-transparent" />
                        <div className="absolute inset-0 flex items-center p-10 md:p-16">
                            <div className="max-w-md">
                                <TextReveal text="Inquiry-Based Opportunities" className="font-serif text-3xl md:text-4xl text-white mb-3" tag="h3" />
                                <FadeIn delay={0.3}>
                                    <p className="text-white/80 font-light mb-6">Every investor is unique. Contact us for personalized investment details, projected returns, and availability.</p>
                                </FadeIn>
                                <FadeIn delay={0.5}>
                                    <a href="/contact" className="inline-flex px-6 py-3 bg-gold text-white text-sm font-medium tracking-wider uppercase rounded hover:bg-gold-light hover:scale-105 transition-all duration-300">
                                        Request Information
                                    </a>
                                </FadeIn>
                            </div>
                        </div>
                    </div>
                </FadeIn>
            </div>
        </section>
    );
}
