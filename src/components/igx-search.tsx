"use client";

import { motion } from "framer-motion";
import { Search, MapPin, Building, ChevronDown } from "lucide-react";

export default function IgxSearch() {
    return (
        <section id="igx" className="relative w-full py-24 bg-obsidian border-t border-pearl/5 overflow-hidden flex flex-col items-center justify-center min-h-[60vh]">
            {/* Background Glow */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-[60vw] h-[60vh] bg-gold/5 blur-[120px] rounded-full" />
            </div>

            <div className="relative z-10 w-full max-w-5xl mx-auto px-6">

                {/* Header */}
                <div className="text-center mb-12">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="font-serif text-4xl md:text-5xl text-pearl mb-4">
                            Discover Your <span className="text-gold italic">Legacy</span>
                        </h2>
                        <p className="font-sans text-pearl/60 text-lg max-w-2xl mx-auto font-light">
                            Access the exclusive IGX property network. Browse off-market estates, luxury developments, and prime investment opportunities.
                        </p>
                    </motion.div>
                </div>

                {/* Search Interface */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="bg-[#0A0A0A]/80 backdrop-blur-xl border border-pearl/10 rounded-2xl p-4 md:p-6 shadow-2xl"
                >
                    <div className="flex flex-col md:flex-row gap-4 items-center">

                        {/* Location Input */}
                        <div className="relative w-full md:w-1/3 flex items-center bg-obsidian/50 border border-pearl/10 rounded-lg px-4 py-3 group hover:border-gold/50 transition-colors">
                            <MapPin className="text-gold w-5 h-5 mr-3" />
                            <input
                                type="text"
                                placeholder="Location, City, or Zip"
                                className="bg-transparent w-full text-pearl focus:outline-none placeholder:text-pearl/40 font-light"
                            />
                        </div>

                        {/* Property Type Dropdown (Mock) */}
                        <div className="relative w-full md:w-1/3 flex items-center justify-between bg-obsidian/50 border border-pearl/10 rounded-lg px-4 py-3 cursor-pointer group hover:border-gold/50 transition-colors">
                            <div className="flex items-center">
                                <Building className="text-gold w-5 h-5 mr-3" />
                                <span className="text-pearl/40 font-light group-hover:text-pearl transition-colors">Property Type</span>
                            </div>
                            <ChevronDown className="text-pearl/40 w-4 h-4" />
                        </div>

                        {/* Search Button */}
                        <button className="w-full md:w-1/3 bg-gold text-obsidian font-medium font-sans py-4 rounded-lg hover:bg-pearl transition-colors duration-300 flex items-center justify-center uppercase tracking-widest text-sm">
                            <Search className="w-4 h-4 mr-2" />
                            Search IGX
                        </button>

                    </div>
                </motion.div>

                {/* Floating Tags */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.6 }}
                    className="flex flex-wrap justify-center gap-4 mt-8"
                >
                    <span className="text-xs font-light tracking-widest uppercase text-pearl/40 border border-pearl/10 px-4 py-1.5 rounded-full hover:bg-pearl/5 hover:text-pearl cursor-pointer transition-colors">
                        Punta Cana
                    </span>
                    <span className="text-xs font-light tracking-widest uppercase text-pearl/40 border border-pearl/10 px-4 py-1.5 rounded-full hover:bg-pearl/5 hover:text-pearl cursor-pointer transition-colors">
                        Miami
                    </span>
                    <span className="text-xs font-light tracking-widest uppercase text-pearl/40 border border-pearl/10 px-4 py-1.5 rounded-full hover:bg-pearl/5 hover:text-pearl cursor-pointer transition-colors">
                        Pre-Construction
                    </span>
                </motion.div>

            </div>
        </section>
    );
}
