"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

const leaders = [
    {
        name: "Ahmed Hamada",
        title: "Founder & Group CEO",
        company: "Picasso Holdings | Founder & CEO",
        bio: "With over 30 years of experience and a $7 billion real estate portfolio, Mr. Hamada has been a transformative force in the global real estate industry. His expertise spans master planning, investment, project structuring, financing, branding, and asset management across North America, the Caribbean, and the Middle East.",
        image: "/assets/team/omar-cio.png",
    },
    {
        name: "Ankur Garg",
        title: "Group Chief Operating Officer",
        company: "NSK Vision | Founder & CEO",
        bio: "A visionary physician-entrepreneur blending medical expertise with a passion for business and real estate. Dr. Garg collaborates with private equity investors to formulate comprehensive real estate investment strategies, helping generate substantial returns in the commercial real estate sector.",
        image: "/assets/team/ankur-garg.png",
    },
    {
        name: "Omar Shawky",
        title: "Group Chief Investment Officer",
        company: "Fund Republic | Founder & CEO",
        bio: "Over 30 years of experience in investment banking, fund management, and financial structuring. MBA from UCLA. Led 52 M&A transactions across the USA, UK, Colombia, Egypt, Saudi Arabia, UAE, and Qatar, covering 18 industries.",
        image: "/assets/team/ahmed-ceo.png",
    },
];

export default function LeadershipSection() {
    return (
        <section className="py-24 bg-off-white">
            <div className="max-w-7xl mx-auto px-6">

                {/* Header */}
                <div className="text-center mb-16">
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <div className="h-[2px] w-10 bg-gold" />
                        <span className="text-gold tracking-widest uppercase text-xs font-semibold">Leadership</span>
                        <div className="h-[2px] w-10 bg-gold" />
                    </div>
                    <h2 className="font-serif text-3xl md:text-5xl text-navy mb-4">
                        Our Leadership
                    </h2>
                    <p className="text-medium-gray text-base font-light max-w-2xl mx-auto">
                        Industry veterans with over 90 years of combined experience across the USA, UK, UAE, and MENA regions.
                    </p>
                </div>

                {/* Leadership Cards */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {leaders.map((leader) => (
                        <div
                            key={leader.name}
                            className="group bg-white border border-border rounded-xl overflow-hidden hover:shadow-xl transition-all duration-500"
                        >
                            {/* Headshot */}
                            <div className="relative w-full aspect-[3/4] overflow-hidden">
                                <Image
                                    src={leader.image}
                                    alt={leader.name}
                                    fill
                                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                                    sizes="(max-width: 1024px) 100vw, 33vw"
                                />
                            </div>

                            {/* Content */}
                            <div className="p-7">
                                <h3 className="font-serif text-xl text-navy mb-1">{leader.name}</h3>
                                <p className="text-gold text-sm tracking-widest uppercase font-semibold mb-1">{leader.title}</p>
                                <p className="text-medium-gray text-xs tracking-wider uppercase mb-5">{leader.company}</p>

                                <p className="text-medium-gray font-light leading-relaxed text-sm">
                                    {leader.bio}
                                </p>

                                <div className="mt-6 pt-5 border-t border-border">
                                    <button className="flex items-center gap-2 text-navy text-xs tracking-widest uppercase font-medium group-hover:text-gold transition-colors duration-300">
                                        Full Profile <ArrowUpRight className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
