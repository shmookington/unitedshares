"use client";

import { Search, MapPin, Building, ChevronDown } from "lucide-react";
import { FadeIn, ScaleIn, StaggerContainer, StaggerItem, TextReveal } from "./animations";

export default function IgxSearch() {
    return (
        <section id="igx" className="relative w-full py-20 bg-white">
            <div className="max-w-5xl mx-auto px-6">

                <div className="text-center mb-10">
                    <TextReveal text="Find Your Property" className="font-serif text-3xl md:text-4xl text-navy mb-3 justify-center" tag="h2" />
                    <FadeIn delay={0.2}>
                        <p className="font-sans text-medium-gray text-base max-w-2xl mx-auto font-light">
                            Browse exclusive developments, luxury homes, and prime investment opportunities across our global portfolio.
                        </p>
                    </FadeIn>
                </div>

                <ScaleIn>
                    <div className="bg-off-white border border-border rounded-xl p-4 md:p-5 shadow-sm hover:shadow-lg transition-shadow duration-500">
                        <div className="flex flex-col md:flex-row gap-3 items-center">
                            <div className="relative w-full md:w-1/3 flex items-center bg-white border border-border rounded-lg px-4 py-3.5 hover:border-navy/30 transition-colors focus-within:border-navy/50 focus-within:ring-2 focus-within:ring-navy/10">
                                <MapPin className="text-gold w-5 h-5 mr-3 shrink-0" />
                                <input type="text" placeholder="Location, City, or Zip" className="bg-transparent w-full text-navy focus:outline-none placeholder:text-medium-gray/60 font-light text-sm" />
                            </div>
                            <div className="relative w-full md:w-1/3 flex items-center justify-between bg-white border border-border rounded-lg px-4 py-3.5 cursor-pointer hover:border-navy/30 transition-colors">
                                <div className="flex items-center">
                                    <Building className="text-gold w-5 h-5 mr-3 shrink-0" />
                                    <span className="text-medium-gray/60 font-light text-sm">Property Type</span>
                                </div>
                                <ChevronDown className="text-medium-gray w-4 h-4" />
                            </div>
                            <button className="w-full md:w-1/3 bg-navy text-white font-medium font-sans py-3.5 rounded-lg hover:bg-navy-light hover:scale-[1.02] transition-all duration-300 flex items-center justify-center uppercase tracking-[0.15em] text-sm">
                                <Search className="w-4 h-4 mr-2" />
                                Search Properties
                            </button>
                        </div>
                    </div>
                </ScaleIn>

                <StaggerContainer staggerDelay={0.1} className="flex flex-wrap justify-center gap-3 mt-6">
                    {["Orlando", "Punta Cana", "Miami", "Hutchinson Island", "Pre-Construction"].map(tag => (
                        <StaggerItem key={tag}>
                            <span className="text-xs font-medium tracking-wider uppercase text-medium-gray border border-border px-4 py-2 rounded-full hover:bg-navy hover:text-white hover:border-navy hover:scale-105 cursor-pointer transition-all duration-300 inline-block">
                                {tag}
                            </span>
                        </StaggerItem>
                    ))}
                </StaggerContainer>
            </div>
        </section>
    );
}
