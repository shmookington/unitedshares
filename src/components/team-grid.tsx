"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const directors = [
    { name: "Tarek Heda", role: "Group Vice President, Hospitality", image: "/assets/team/tarek-heda.png" },
    { name: "Ronny Desir", role: "Director of Finance", image: "/assets/team/ronny-desir.png" },
    { name: "Jose Estrella", role: "Director of Sales, Caribbean", image: "/assets/team/maria-sanchez.png" },
    { name: "Maria Sanchez", role: "Director of Marketing", image: "/assets/team/jose-estrella.png" },
    { name: "Roberto Serrano", role: "Director of Sales", image: "/assets/team/roberto-serrano.png" },
    { name: "Romulo Urraca", role: "Director, Procurement", image: "/assets/team/raul-soria.png" },
    { name: "Raul Soria", role: "Director of Sales, Central America", image: "/assets/team/romulo-urraca.png" },
    { name: "Jaime Rodriguez", role: "Director of Construction", image: "/assets/team/maritza-nio.png" },
];

const advisors = [
    { name: "Edward Belson", role: "Senior Property Advisor", image: "/assets/team/jaime-rodriguez.png" },
    { name: "Gloria Torres", role: "Senior Property Advisor", image: "/assets/team/keiara-lluberes.png" },
    { name: "Sammy Alanesi", role: "Property Advisor", image: "/assets/team/george-youssef.png" },
    { name: "George Youssef", role: "Property Advisor", image: "/assets/team/edward-belson.png" },
    { name: "Nicole Cambeilh", role: "Property Advisor", image: "/assets/team/monica-brandt.png" },
    { name: "Lilana Nino", role: "Property Advisor", image: "/assets/team/nicole-cambeilh.png" },
    { name: "Juna Santa", role: "Property Advisor", image: "/assets/team/lilana-nino.png" },
    { name: "Roxanne Henry", role: "Property Advisor", image: "/assets/team/sammy-alanesi.png" },
    { name: "Joy Arogundade", role: "Property Advisor", image: "/assets/team/gloria-torres.png" },
    { name: "Linda Lovitt", role: "Property Advisor", image: "/assets/team/linda-lovitt-real.png" },
    { name: "Lesley Ann Sanchez", role: "Property Advisor", image: "/assets/team/linda-lovitt.png" },
    { name: "Monica Brandt", role: "Property Advisor", image: "/assets/team/joy-arogundade.png" },
    { name: "Yaritza Martinez", role: "Property Advisor", image: "/assets/team/angelica-charles.png" },
    { name: "Mario Campo", role: "Property Advisor", image: "/assets/team/juna-santa.png" },
    { name: "Keiara Lluberes", role: "Property Advisor", image: "/assets/team/genesis-salazar.png" },
    { name: "Nadia Zamolodskaya", role: "Property Advisor", image: "/assets/team/nadia-zamolodskaya.png" },
    { name: "Seri Fernandez", role: "Property Advisor", image: "/assets/team/pablo-leger.png" },
    { name: "Ramzi Sinno", role: "Property Advisor", image: "/assets/team/roxanne-henry.png" },
    { name: "Pablo Leger", role: "Property Advisor", image: "/assets/team/yaritza-martinez.png" },
    { name: "Genesis Salazar", role: "Property Advisor", image: "/assets/team/ramzi-sinno.png" },
    { name: "Maritza Nio", role: "Property Advisor", image: "/assets/team/mario-campo.png" },
    { name: "Angelica Charles", role: "Property Advisor", image: "/assets/team/lesley-ann-sanchez.png" },
];

export default function TeamGrid() {
    return (
        <section className="py-32 bg-[#030303] relative border-t border-pearl/5 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 relative z-10">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-20"
                >
                    <div className="flex items-center justify-center gap-4 mb-6">
                        <div className="h-[1px] w-12 bg-burgundy" />
                        <span className="text-burgundy tracking-widest uppercase text-sm font-medium">The Family</span>
                        <div className="h-[1px] w-12 bg-burgundy" />
                    </div>
                    <h2 className="font-serif text-4xl md:text-5xl text-pearl mb-4">
                        Our <span className="text-pearl/60 italic">Team</span>
                    </h2>
                    <p className="font-sans text-pearl/40 text-lg font-light max-w-xl mx-auto">
                        A world-class team of professionals dedicated to your sovereign real estate journey.
                    </p>
                </motion.div>

                {/* Directors Grid */}
                <div className="mb-16">
                    <h3 className="text-gold tracking-widest uppercase text-xs font-medium mb-8 text-center">Directors & Vice Presidents</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                        {directors.map((member, index) => (
                            <motion.div
                                key={member.name}
                                initial={{ opacity: 0, y: 15 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: index * 0.05 }}
                                className="bg-obsidian border border-pearl/8 rounded-xl overflow-hidden hover:border-gold/20 transition-all duration-300 group text-center"
                            >
                                {/* Headshot */}
                                <div className="relative w-full aspect-square overflow-hidden">
                                    <Image
                                        src={member.image}
                                        alt={member.name}
                                        fill
                                        className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent" />
                                </div>
                                <div className="p-4">
                                    <h4 className="font-sans text-sm font-medium text-pearl mb-1">{member.name}</h4>
                                    <p className="text-pearl/40 text-xs font-light">{member.role}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Advisors Grid */}
                <div>
                    <h3 className="text-pearl/30 tracking-widest uppercase text-xs font-medium mb-8 text-center">Property Advisors</h3>
                    <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-3">
                        {advisors.map((member, index) => (
                            <motion.div
                                key={member.name}
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.3, delay: index * 0.03 }}
                                className="bg-obsidian/50 border border-pearl/5 rounded-lg overflow-hidden hover:border-pearl/15 transition-all duration-300 text-center group"
                            >
                                {/* Headshot */}
                                <div className="relative w-full aspect-square overflow-hidden">
                                    <Image
                                        src={member.image}
                                        alt={member.name}
                                        fill
                                        className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                                        sizes="(max-width: 640px) 33vw, (max-width: 1024px) 25vw, 20vw"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-transparent to-transparent" />
                                </div>
                                <div className="p-3">
                                    <h4 className="font-sans text-xs font-medium text-pearl/70 mb-0.5">{member.name}</h4>
                                    <p className="text-pearl/30 text-[10px] font-light">{member.role}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}
