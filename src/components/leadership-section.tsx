"use client";

import Image from "next/image";
import { FadeIn, StaggerContainer, StaggerItem, TextReveal, AnimatedDivider } from "./animations";

const leaders = [
    {
        name: "Ahmed Hamada",
        title: "Founder & CEO",
        image: "/assets/team/ahmed-hamada.png",
        desc: "25+ years of comprehensive real estate expertise spanning pre-development through exit strategies.",
    },
    {
        name: "Ankur Garg",
        title: "Chief Financial Officer",
        image: "/assets/team/ankur-garg.png",
        desc: "Distinguished financial executive with extensive corporate finance and strategic planning experience.",
    },
    {
        name: "Omar Shawky",
        title: "Chief Investment Officer",
        image: "/assets/team/omar-shawky.png",
        desc: "Seasoned investment strategist with deep expertise in real estate capital markets.",
    },
];

export default function LeadershipSection() {
    return (
        <section className="py-24 bg-off-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">

                <div className="text-center mb-16">
                    <FadeIn>
                        <div className="flex items-center justify-center gap-3 mb-4">
                            <AnimatedDivider className="h-[2px] w-10 bg-gold" />
                            <span className="text-gold tracking-widest uppercase text-xs font-semibold">Leadership</span>
                            <AnimatedDivider className="h-[2px] w-10 bg-gold" />
                        </div>
                    </FadeIn>
                    <TextReveal text="The Visionaries" className="font-serif text-3xl md:text-5xl text-navy justify-center" tag="h2" />
                </div>

                <StaggerContainer staggerDelay={0.2} className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {leaders.map((leader) => (
                        <StaggerItem key={leader.name}>
                            <div className="group text-center">
                                <div className="relative w-64 h-80 mx-auto rounded-xl overflow-hidden mb-6 shadow-lg">
                                    <Image
                                        src={leader.image}
                                        alt={leader.name}
                                        fill
                                        className="object-cover object-top group-hover:scale-110 transition-transform duration-700"
                                        sizes="(max-width: 768px) 80vw, 25vw"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                </div>
                                <h3 className="font-serif text-xl text-navy mb-1 group-hover:text-gold transition-colors duration-300">{leader.name}</h3>
                                <p className="text-gold text-xs tracking-widest uppercase font-medium mb-3">{leader.title}</p>
                                <p className="text-medium-gray font-light text-sm max-w-xs mx-auto">{leader.desc}</p>
                            </div>
                        </StaggerItem>
                    ))}
                </StaggerContainer>
            </div>
        </section>
    );
}
