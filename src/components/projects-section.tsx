"use client";

import { motion } from "framer-motion";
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
        <section className="py-32 bg-obsidian relative border-t border-pearl/5 overflow-hidden">
            {/* Ambient */}
            <div className="absolute left-0 top-0 w-[40vw] h-[40vh] bg-gold/3 blur-[150px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="mb-20"
                >
                    <div className="flex items-center gap-4 mb-6">
                        <div className="h-[1px] w-12 bg-gold" />
                        <span className="text-gold tracking-widest uppercase text-sm font-medium">Track Record</span>
                    </div>
                    <h2 className="font-serif text-4xl md:text-6xl text-pearl mb-6">
                        Iconic <span className="text-pearl/50 italic">Developments</span>
                    </h2>
                    <p className="font-sans text-pearl/50 text-lg font-light max-w-3xl">
                        We have been honored to be part of some of the most iconic developments globally, just to name a few.
                    </p>
                </motion.div>

                {/* Recent Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
                    {recentProjects.map((project, index) => (
                        <motion.div
                            key={project.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={`group cursor-pointer ${index === 0 ? "lg:col-span-2 lg:row-span-2" : ""}`}
                        >
                            <div className={`bg-[#0A0A0A] border border-pearl/8 rounded-2xl h-full hover:border-gold/20 transition-all duration-500 relative overflow-hidden flex flex-col`}>
                                {/* Image */}
                                <div className={`relative w-full overflow-hidden ${index === 0 ? "h-64 lg:h-80" : "h-48"}`}>
                                    <Image
                                        src={project.image}
                                        alt={project.name}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                                        sizes={index === 0 ? "(max-width: 1024px) 100vw, 66vw" : "(max-width: 768px) 100vw, 33vw"}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/40 to-transparent" />

                                    {/* Tag overlay */}
                                    <span className="absolute top-4 left-4 text-[10px] tracking-widest uppercase text-gold/90 bg-obsidian/70 backdrop-blur-sm border border-gold/20 rounded-full px-3 py-1">
                                        {project.tag}
                                    </span>
                                </div>

                                {/* Content */}
                                <div className="p-6 flex flex-col flex-1">
                                    <div className="flex items-center gap-2 mb-3">
                                        <Globe className="w-3.5 h-3.5 text-pearl/30" />
                                        <span className="text-pearl/30 text-xs tracking-wider uppercase">{project.region}</span>
                                    </div>

                                    <h3 className="font-serif text-xl text-pearl mb-3 group-hover:text-gold transition-colors duration-300">{project.name}</h3>

                                    <p className="font-sans text-sm text-pearl/40 font-light leading-relaxed flex-1">{project.desc}</p>

                                    <ArrowUpRight className="w-4 h-4 text-pearl/15 mt-4 group-hover:text-gold/50 transition-colors" />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Current Project Highlight */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="bg-gradient-to-r from-gold/5 via-gold/10 to-gold/5 border border-gold/15 rounded-2xl p-10 md:p-14 text-center relative overflow-hidden">
                        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMC41IiBmaWxsPSIjRDRBRjM3IiBvcGFjaXR5PSIwLjEiLz48L3N2Zz4=')] pointer-events-none" />

                        <span className="text-gold/50 tracking-widest uppercase text-xs font-medium">Now in Development</span>
                        <h3 className="font-serif text-3xl md:text-5xl text-pearl mt-4 mb-2">
                            {currentProject.name}
                        </h3>
                        <p className="text-gold font-serif text-xl italic">{currentProject.year}</p>
                        <p className="font-sans text-pearl/50 font-light mt-4 max-w-lg mx-auto">{currentProject.tagline}</p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
