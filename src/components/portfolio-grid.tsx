"use client";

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
        <section id="portfolio" className="py-24 bg-off-white">
            <div className="max-w-7xl mx-auto px-6">

                {/* Header */}
                <div className="mb-16 md:flex md:items-end md:justify-between">
                    <div className="md:max-w-xl">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="h-[2px] w-10 bg-gold" />
                            <span className="text-gold tracking-widest uppercase text-xs font-semibold">Our Developments</span>
                        </div>
                        <h2 className="font-serif text-3xl md:text-5xl text-navy mb-4">
                            Exclusive Portfolio
                        </h2>
                        <p className="text-medium-gray text-base font-light leading-relaxed">
                            Discover exciting development opportunities with United Shares, where your investments flourish in the growing landscape of luxury real estate.
                        </p>
                    </div>
                    <a href="/investments" className="hidden md:inline-flex items-center gap-2 mt-6 md:mt-0 text-navy font-medium text-sm tracking-wider uppercase hover:text-gold transition-colors">
                        View All <ArrowRight className="w-4 h-4" />
                    </a>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {properties.map((property) => (
                        <div
                            key={property.name}
                            className="group cursor-pointer bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500 border border-border"
                        >
                            {/* Image */}
                            <div className="relative h-72 w-full overflow-hidden">
                                <Image
                                    src={property.image}
                                    alt={property.name}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                <div className="flex items-center gap-2 mb-2 text-medium-gray">
                                    <MapPin className="w-4 h-4 text-gold" />
                                    <span className="text-xs uppercase tracking-widest font-medium">{property.location}</span>
                                </div>
                                <h3 className="font-serif text-2xl text-navy mb-3">{property.name}</h3>
                                <div className="flex items-center text-gold font-medium text-sm tracking-wider uppercase group-hover:translate-x-1 transition-transform duration-300">
                                    View Development <ArrowRight className="w-4 h-4 ml-2" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Luxury interior feature image */}
                <div className="mt-16 relative rounded-xl overflow-hidden h-80 md:h-96">
                    <Image
                        src="/assets/luxury-interior.png"
                        alt="Luxury penthouse interior with ocean views"
                        fill
                        className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-navy/70 via-navy/40 to-transparent" />
                    <div className="absolute inset-0 flex items-center p-10 md:p-16">
                        <div className="max-w-md">
                            <h3 className="font-serif text-3xl md:text-4xl text-white mb-3">Experience Luxury Living</h3>
                            <p className="text-white/80 font-light mb-6">Premium residences designed for those who demand the finest in craftsmanship, location, and lifestyle.</p>
                            <a href="/contact" className="inline-flex px-6 py-3 bg-gold text-white text-sm font-medium tracking-wider uppercase rounded hover:bg-gold-light transition-colors">
                                Schedule a Tour
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
