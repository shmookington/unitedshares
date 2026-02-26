"use client";

import { Globe, ArrowUpRight } from "lucide-react";
import Image from "next/image";

const recentProjects = [
    {
        name: "Red Sea Global",
        region: "Kingdom of Saudi Arabia",
        desc: "A Public Investment Fund subsidiary. One of the most ambitious developments in KSA offering hyper-luxury and luxury branded 434 residential units for Phase 1 and 675 units for Phase 1a.",
        tag: "Hyper Luxury",
        image: "/assets/projects/red-sea-global.png",
    },
    {
        name: "Qatari Diar",
        region: "Qatar",
        desc: "A Qatar Investment Authority subsidiary. Development of 38 square kilometers including four exclusive islands and 19 multi-purpose districts. Part of 49 projects with combined value over US$35 billion.",
        tag: "Master Plan",
        image: "/assets/projects/qatari-diar.png",
    },
    {
        name: "Dubai Lagoon Project",
        region: "Dubai, UAE",
        desc: "Spanning seven zones across a 5.7M sq ft site, consisting of 54 mid-rise buildings encircling two man-made lagoons.",
        tag: "Mixed Use",
        image: "/assets/projects/dubai-lagoon.png",
    },
    {
        name: "The First Group",
        region: "Dubai, UAE",
        desc: "One of the first developers to identify the tremendous potential in providing private investors the opportunity to purchase hotel guestrooms, suites, and serviced apartments across Dubai.",
        tag: "Hospitality",
        image: "/assets/projects/first-group.png",
    },
];

const currentProject = {
    name: "The Vue at Blue Lake",
    year: "2025",
    tagline: "Our latest landmark development, currently in progress.",
};

export default function ProjectsSection() {
    return (
        <section className="py-24 bg-off-white">
            <div className="max-w-7xl mx-auto px-6">

                {/* Header */}
                <div className="mb-16">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="h-[2px] w-10 bg-gold" />
                        <span className="text-gold tracking-widest uppercase text-xs font-semibold">Track Record</span>
                    </div>
                    <h2 className="font-serif text-3xl md:text-5xl text-navy mb-4">
                        Iconic Developments
                    </h2>
                    <p className="text-medium-gray text-base font-light max-w-3xl">
                        We have been honored to be part of some of the most iconic developments globally, just to name a few.
                    </p>
                </div>

                {/* Recent Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                    {recentProjects.map((project, index) => (
                        <div
                            key={project.name}
                            className={`group cursor-pointer ${index === 0 ? "lg:col-span-2 lg:row-span-2" : ""}`}
                        >
                            <div className="bg-white border border-border rounded-xl h-full hover:shadow-lg transition-all duration-500 overflow-hidden flex flex-col">
                                {/* Image */}
                                <div className={`relative w-full overflow-hidden ${index === 0 ? "h-64 lg:h-80" : "h-48"}`}>
                                    <Image
                                        src={project.image}
                                        alt={project.name}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                                        sizes={index === 0 ? "(max-width: 1024px) 100vw, 66vw" : "(max-width: 768px) 100vw, 33vw"}
                                    />

                                    {/* Tag overlay */}
                                    <span className="absolute top-4 left-4 text-[10px] tracking-widest uppercase text-white bg-navy/80 backdrop-blur-sm rounded-full px-3 py-1.5 font-medium">
                                        {project.tag}
                                    </span>
                                </div>

                                {/* Content */}
                                <div className="p-6 flex flex-col flex-1">
                                    <div className="flex items-center gap-2 mb-2">
                                        <Globe className="w-3.5 h-3.5 text-medium-gray" />
                                        <span className="text-medium-gray text-xs tracking-wider uppercase">{project.region}</span>
                                    </div>

                                    <h3 className="font-serif text-xl text-navy mb-3 group-hover:text-gold transition-colors duration-300">{project.name}</h3>

                                    <p className="font-sans text-sm text-medium-gray font-light leading-relaxed flex-1">{project.desc}</p>

                                    <ArrowUpRight className="w-4 h-4 text-border mt-4 group-hover:text-gold transition-colors" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Current Project Highlight */}
                <div className="bg-navy rounded-xl p-10 md:p-14 text-center relative overflow-hidden">
                    <span className="text-gold/70 tracking-widest uppercase text-xs font-medium">Now in Development</span>
                    <h3 className="font-serif text-3xl md:text-5xl text-white mt-4 mb-2">
                        {currentProject.name}
                    </h3>
                    <p className="text-gold font-serif text-xl">{currentProject.year}</p>
                    <p className="text-white/60 font-light mt-4 max-w-lg mx-auto">{currentProject.tagline}</p>
                </div>
            </div>
        </section>
    );
}
