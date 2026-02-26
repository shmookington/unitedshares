"use client";

import { Search, MapPin, Building, ChevronDown } from "lucide-react";
import Image from "next/image";
import { FadeIn, ScaleIn, StaggerContainer, StaggerItem, TextReveal } from "./animations";

export default function IgxSearch() {
    return (
        <section id="igx" className="relative w-full py-20 overflow-hidden">
            {/* Tropical ocean background */}
            <div className="absolute inset-0 z-0">
                <Image src="/assets/tropical-ocean.png" alt="" fill className="object-cover" />
                <div className="absolute inset-0 bg-navy/80" />
            </div>

            <div className="relative z-10 max-w-5xl mx-auto px-6">
                <div className="text-center mb-10">
                    <TextReveal text="Find Your Property" className="font-serif text-3xl md:text-4xl text-white mb-3 justify-center" tag="h2" />
                    <FadeIn delay={0.2}>
                        <p className="font-sans text-white/70 text-base max-w-2xl mx-auto font-light">
                            Browse exclusive developments, luxury homes, and prime investment opportunities across our global portfolio.
                        </p>
                    </FadeIn>
                </div>

                <ScaleIn>
                    <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4 md:p-5 shadow-2xl">
                        <div className="flex flex-col md:flex-row gap-3 items-center">
                            <div className="relative w-full md:w-1/3 flex items-center bg-white/10 border border-white/20 rounded-lg px-4 py-3.5 hover:border-white/40 transition-colors focus-within:border-gold/50 focus-within:ring-2 focus-within:ring-gold/20">
                                <MapPin className="text-gold w-5 h-5 mr-3 shrink-0" />
                                <input type="text" placeholder="Location, City, or Zip" className="bg-transparent w-full text-white focus:outline-none placeholder:text-white/40 font-light text-sm" />
                            </div>
                            <div className="relative w-full md:w-1/3 flex items-center justify-between bg-white/10 border border-white/20 rounded-lg px-4 py-3.5 cursor-pointer hover:border-white/40 transition-colors">
                                <div className="flex items-center">
                                    <Building className="text-gold w-5 h-5 mr-3 shrink-0" />
                                    <span className="text-white/40 font-light text-sm">Property Type</span>
                                </div>
                                <ChevronDown className="text-white/40 w-4 h-4" />
                            </div>
                            <button className="w-full md:w-1/3 bg-gold text-white font-medium font-sans py-3.5 rounded-lg hover:bg-gold-light hover:scale-[1.02] transition-all duration-300 flex items-center justify-center uppercase tracking-[0.15em] text-sm">
                                <Search className="w-4 h-4 mr-2" />
                                Search Properties
                            </button>
                        </div>
                    </div>
                </ScaleIn>

                <StaggerContainer staggerDelay={0.1} className="flex flex-wrap justify-center gap-3 mt-6">
                    {["Orlando", "Punta Cana", "Miami", "Hutchinson Island", "Pre-Construction"].map(tag => (
                        <StaggerItem key={tag}>
                            <span className="text-xs font-medium tracking-wider uppercase text-white/60 border border-white/20 px-4 py-2 rounded-full hover:bg-gold hover:text-white hover:border-gold hover:scale-105 cursor-pointer transition-all duration-300 inline-block backdrop-blur-sm">
                                {tag}
                            </span>
                        </StaggerItem>
                    ))}
                </StaggerContainer>
            </div>
        </section>
    );
}
