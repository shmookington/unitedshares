"use client";

import { Globe, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { FadeIn, StaggerContainer, StaggerItem, TextReveal, AnimatedDivider, ScaleIn } from "./animations";

const recentProjects = [
    { name: "Red Sea Global", region: "Kingdom of Saudi Arabia", desc: "A Public Investment Fund subsidiary. One of the most ambitious developments in KSA offering hyper-luxury and luxury branded 434 residential units.", tag: "Hyper Luxury", image: "/assets/projects/red-sea-global.png" },
    { name: "Qatari Diar", region: "Qatar", desc: "A Qatar Investment Authority subsidiary. Development of 38 square kilometers including four exclusive islands and 19 multi-purpose districts.", tag: "Master Plan", image: "/assets/projects/qatari-diar.png" },
    { name: "Dubai Lagoon Project", region: "Dubai, UAE", desc: "Spanning seven zones across a 5.7M sq ft site, consisting of 54 mid-rise buildings encircling two man-made lagoons.", tag: "Mixed Use", image: "/assets/projects/dubai-lagoon.png" },
    { name: "The First Group", region: "Dubai, UAE", desc: "One of the first developers to identify the tremendous potential in providing private investors the opportunity to purchase hotel guestrooms and serviced apartments.", tag: "Hospitality", image: "/assets/projects/first-group.png" },
];

export default function ProjectsSection() {
    return (
        <section className="relative py-24 overflow-hidden">
            {/* Tropical beach background */}
            <div className="absolute inset-0 z-0">
                <Image src="/assets/tropical-beach-villa.png" alt="" fill className="object-cover" />
                <div className="absolute inset-0 bg-white/92" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6">
                <div className="mb-16">
                    <FadeIn>
                        <div className="flex items-center gap-3 mb-4">
                            <AnimatedDivider className="h-[2px] w-10 bg-gold" />
                            <span className="text-gold tracking-widest uppercase text-xs font-semibold">Track Record</span>
                        </div>
                    </FadeIn>
                    <TextReveal text="Iconic Developments" className="font-serif text-3xl md:text-5xl text-navy mb-4" tag="h2" />
                    <FadeIn delay={0.3}>
                        <p className="text-medium-gray text-base font-light max-w-3xl">
                            We have been honored to be part of some of the most iconic developments globally.
                        </p>
                    </FadeIn>
                </div>

                <StaggerContainer staggerDelay={0.15} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                    {recentProjects.map((project, index) => (
                        <StaggerItem key={project.name} className={index === 0 ? "lg:col-span-2 lg:row-span-2" : ""}>
                            <div className="group cursor-pointer h-full">
                                <div className="bg-white/90 backdrop-blur-sm border border-border rounded-xl h-full hover:shadow-xl hover:-translate-y-2 transition-all duration-500 overflow-hidden flex flex-col">
                                    <div className={`relative w-full overflow-hidden ${index === 0 ? "h-64 lg:h-80" : "h-48"}`}>
                                        <Image src={project.image} alt={project.name} fill className="object-cover group-hover:scale-110 transition-transform duration-700" sizes={index === 0 ? "(max-width: 1024px) 100vw, 66vw" : "(max-width: 768px) 100vw, 33vw"} />
                                        <span className="absolute top-4 left-4 text-[10px] tracking-widest uppercase text-white bg-navy/80 backdrop-blur-sm rounded-full px-3 py-1.5 font-medium">{project.tag}</span>
                                    </div>
                                    <div className="p-6 flex flex-col flex-1">
                                        <div className="flex items-center gap-2 mb-2">
                                            <Globe className="w-3.5 h-3.5 text-medium-gray" />
                                            <span className="text-medium-gray text-xs tracking-wider uppercase">{project.region}</span>
                                        </div>
                                        <h3 className="font-serif text-xl text-navy mb-3 group-hover:text-gold transition-colors duration-300">{project.name}</h3>
                                        <p className="font-sans text-sm text-medium-gray font-light leading-relaxed flex-1">{project.desc}</p>
                                        <ArrowUpRight className="w-4 h-4 text-border mt-4 group-hover:text-gold group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
                                    </div>
                                </div>
                            </div>
                        </StaggerItem>
                    ))}
                </StaggerContainer>

                <ScaleIn>
                    <div className="relative rounded-xl overflow-hidden h-80 md:h-[400px]">
                        <Image src="/assets/tropical-aerial-resort.png" alt="Aerial view of luxury tropical resort development" fill className="object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/30 to-transparent" />
                        <div className="absolute bottom-0 left-0 right-0 p-10 md:p-14">
                            <TextReveal text="The Vue at Blue Lake" className="font-serif text-3xl md:text-5xl text-white mb-2" tag="h3" />
                            <FadeIn delay={0.3}>
                                <p className="text-gold font-serif text-xl">2025</p>
                                <p className="text-white/60 font-light mt-2 max-w-lg">Our latest landmark development, currently in progress.</p>
                            </FadeIn>
                        </div>
                    </div>
                </ScaleIn>
            </div>
        </section>
    );
}
