"use client";

import { motion } from "framer-motion";
import { Building, MapPin, ArrowRight } from "lucide-react";
import Image from "next/image";

const properties = [
    {
        name: "BLISS",
        location: "Orlando, Florida",
        image: "/assets/properties/bliss.png",
    },
    {
        name: "La Vista",
        location: "Punta Cana",
        image: "/assets/properties/lavista.png",
    },
    {
        name: "Palazzo Del Lago",
        location: "Hutchinson Island",
        image: "/assets/properties/palazzo.png",
    }
];

export default function PortfolioGrid() {
    return (
        <section id="portfolio" className="py-32 bg-[#080808] relative overflow-hidden">

            {/* Background Ambience */}
            <div className="absolute top-0 right-0 w-[50vw] h-[50vh] bg-burgundy/5 blur-[150px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="mb-20 md:w-2/3"
                >
                    <div className="flex items-center gap-4 mb-6">
                        <div className="h-[1px] w-12 bg-gold" />
                        <span className="text-gold tracking-widest uppercase text-sm font-medium">Our Developments</span>
                    </div>
                    <h2 className="font-serif text-4xl md:text-6xl text-pearl mb-6">
                        Exclusive <span className="text-pearl/60 italic">Portfolio</span>
                    </h2>
                    <p className="font-sans text-pearl/70 text-lg font-light max-w-2xl leading-relaxed">
                        Unearth exciting development opportunities with United Shares, where your investments bloom and your success flourishes in the ever-growing landscape of luxury real estate.
                    </p>
                </motion.div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {properties.map((property, index) => (
                        <motion.div
                            key={property.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.8, delay: index * 0.2 }}
                            className="group relative cursor-pointer"
                        >
                            <div className="relative h-[600px] w-full overflow-hidden rounded-xl border border-pearl/5 bg-obsidian transition-transform duration-500 group-hover:-translate-y-2 group-hover:border-gold/30 group-hover:shadow-[0_20px_40px_-15px_rgba(212,175,55,0.1)]">

                                {/* Image */}
                                <div className="absolute inset-0 z-0">
                                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-transparent z-10" />
                                    <Image
                                        src={property.image}
                                        alt={property.name}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-60 group-hover:opacity-100"
                                    />
                                </div>

                                {/* Content */}
                                <div className="absolute inset-0 z-20 flex flex-col justify-end p-8">
                                    <div className="flex items-center gap-2 mb-3 text-gold/80">
                                        <MapPin className="w-4 h-4" />
                                        <span className="text-xs uppercase tracking-widest font-light">{property.location}</span>
                                    </div>
                                    <h3 className="font-serif text-3xl text-pearl mb-4">{property.name}</h3>
                                    <div className="overflow-hidden">
                                        <div className="flex items-center text-pearl/60 font-sans text-sm tracking-widest uppercase transition-transform duration-300 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100">
                                            View Development <ArrowRight className="w-4 h-4 ml-2 text-gold" />
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}
