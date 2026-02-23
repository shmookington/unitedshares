"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

const leaders = [
    {
        name: "Ahmed Hamada",
        title: "Founder & Group CEO",
        company: "Picasso Holdings | Founder & CEO",
        bio: "With over 30 years of experience and a $7 billion real estate portfolio, Mr. Hamada has been a transformative force in the global real estate industry. His expertise spans master planning, investment, project structuring, financing, branding, and asset management across North America, the Caribbean, and the Middle East.",
        image: "/assets/team/omar-cio.png",
        accent: "gold",
    },
    {
        name: "Ankur Garg",
        title: "Group Chief Operating Officer",
        company: "NSK Vision | Founder & CEO",
        bio: "A visionary physician-entrepreneur blending medical expertise with a passion for business and real estate. Dr. Garg collaborates with private equity investors to formulate comprehensive real estate investment strategies, helping generate substantial returns in the commercial real estate sector.",
        image: "/assets/team/ankur-garg.png",
        accent: "pearl",
    },
    {
        name: "Omar Shawky",
        title: "Group Chief Investment Officer",
        company: "Fund Republic | Founder & CEO",
        bio: "Over 30 years of experience in investment banking, fund management, and financial structuring. MBA from UCLA. Led 52 M&A transactions across the USA, UK, Colombia, Egypt, Saudi Arabia, UAE, and Qatar, covering 18 industries.",
        image: "/assets/team/ahmed-ceo.png",
        accent: "burgundy",
    },
];

export default function LeadershipSection() {
    return (
        <section className="py-32 bg-obsidian relative border-t border-pearl/5 overflow-hidden">
            {/* Ambient glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60vw] h-[30vh] bg-gold/3 blur-[150px] rounded-full pointer-events-none" />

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
                        <div className="h-[1px] w-12 bg-gold" />
                        <span className="text-gold tracking-widest uppercase text-sm font-medium">Leadership</span>
                        <div className="h-[1px] w-12 bg-gold" />
                    </div>
                    <h2 className="font-serif text-4xl md:text-6xl text-pearl mb-6">
                        The <span className="text-gold italic">Visionaries</span>
                    </h2>
                    <p className="font-sans text-pearl/50 text-lg font-light max-w-2xl mx-auto">
                        Industry veterans with over 90 years of combined experience across the USA, UK, UAE, and MENA regions.
                    </p>
                </motion.div>

                {/* Leadership Cards */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {leaders.map((leader, index) => (
                        <motion.div
                            key={leader.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.15 }}
                            className="group relative"
                        >
                            <div className="relative bg-[#0A0A0A] border border-pearl/8 rounded-2xl overflow-hidden h-full flex flex-col hover:border-gold/20 transition-all duration-500">
                                {/* Top accent line */}
                                <div className={`absolute top-0 left-0 right-0 h-[2px] z-10 bg-gradient-to-r ${leader.accent === "gold"
                                    ? "from-transparent via-gold/60 to-transparent"
                                    : leader.accent === "burgundy"
                                        ? "from-transparent via-burgundy/60 to-transparent"
                                        : "from-transparent via-pearl/20 to-transparent"
                                    } opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                                {/* Headshot */}
                                <div className="relative w-full aspect-[3/4] overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent z-10" />
                                    <Image
                                        src={leader.image}
                                        alt={leader.name}
                                        fill
                                        className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                                        sizes="(max-width: 1024px) 100vw, 33vw"
                                    />
                                </div>

                                {/* Content */}
                                <div className="p-8 flex flex-col flex-1">
                                    <h3 className="font-serif text-2xl text-pearl mb-1">{leader.name}</h3>
                                    <p className="text-gold text-sm tracking-widest uppercase font-medium mb-1">{leader.title}</p>
                                    <p className="text-pearl/30 text-xs tracking-wider uppercase mb-6">{leader.company}</p>

                                    <p className="font-sans text-pearl/50 font-light leading-relaxed text-sm flex-1">
                                        {leader.bio}
                                    </p>

                                    <div className="mt-8 pt-6 border-t border-pearl/5">
                                        <button className="flex items-center gap-2 text-pearl/30 text-xs tracking-widest uppercase group-hover:text-gold transition-colors duration-300">
                                            Full Profile <ArrowUpRight className="w-3.5 h-3.5" />
                                        </button>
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
