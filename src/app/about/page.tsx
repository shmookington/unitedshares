"use client";

import { Shield, GraduationCap, Heart, Scale, Award } from "lucide-react";
import Image from "next/image";
import Navbar from "@/components/navbar";
import TeamGrid from "@/components/team-grid";
import FooterSection from "@/components/footer-section";
import { FadeIn, SlideIn, StaggerContainer, StaggerItem, TextReveal, AnimatedDivider } from "@/components/animations";

const values = [
    { icon: Scale, title: "Equal Opportunity", desc: "Our company is an equal opportunity employer; we do not discriminate in our hiring practices of personnel, associates, or in our relationships with associates from other firms because of race, color, creed, national origin, age, sex, handicap conditions, or familial status." },
    { icon: GraduationCap, title: "Professional Competence", desc: "We should never undertake an assignment for a client or customer unless we have the training and experience to do the job. We believe in continuing education, for only by learning better ways to provide service can we enhance our knowledge and maintain our reputation." },
    { icon: Heart, title: "Honesty & Integrity", desc: "No other single attribute of a person or business can have such an impact on our success or failure. We believe that every action must be taken with truth and honesty. Honesty in every action, truth in every word." },
    { icon: Shield, title: "Outstanding Service", desc: "Our clients and customers have a right to expect outstanding service. We are not paid for our time, but for the service we provide. If we expect to be well paid, we must provide the highest level of service possible." },
];

const expertise = [
    "International Real Estate Development", "Consulting", "Private Equity", "Investments",
    "Real Estate Advisory", "International Asset Management", "U.S. Real Estate Sales and Marketing",
    "GCC-MENA Real Estate Sales and Marketing", "Brokerage", "Property Management",
    "Real Estate Finance", "Analysis & Evaluations", "Lender Negotiation",
    "Loan Modification Expertise", "Real Estate Project Management",
];

export default function AboutPage() {
    return (
        <main className="min-h-screen text-navy font-sans">
            <Navbar />

            {/* Hero — tropical ocean background */}
            <section className="relative pt-32 pb-24 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image src="/assets/tropical-ocean.png" alt="" fill className="object-cover" />
                    <div className="absolute inset-0 bg-navy/80" />
                </div>
                <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
                    <FadeIn>
                        <div className="flex items-center justify-center gap-3 mb-6">
                            <AnimatedDivider className="h-[2px] w-10 bg-gold" />
                            <span className="text-gold tracking-[0.2em] uppercase text-xs font-semibold">About Us</span>
                            <AnimatedDivider className="h-[2px] w-10 bg-gold" />
                        </div>
                    </FadeIn>
                    <TextReveal text="Elevating Investments, Together We Build Prosperity" className="font-serif text-4xl md:text-5xl lg:text-6xl text-white leading-[1.1] mb-8 justify-center" tag="h1" />
                    <FadeIn delay={0.4}>
                        <p className="text-white/70 text-lg font-light leading-relaxed max-w-3xl mx-auto">
                            United Shares is an International firm founded by a group of well-accomplished dynamic entrepreneurs with combined experiences of more than 135 years in Real Estate, Investing, Development, Investment Banking, Consulting, and Advisory.
                        </p>
                    </FadeIn>
                </div>
            </section>

            {/* Expertise — palm trees bg */}
            <section className="relative py-20 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image src="/assets/tropical-palms.png" alt="" fill className="object-cover" />
                    <div className="absolute inset-0 bg-white/88" />
                </div>
                <div className="relative z-10 max-w-7xl mx-auto px-6">
                    <div className="text-center mb-12">
                        <TextReveal text="Our Expertise" className="font-serif text-3xl md:text-4xl text-navy mb-4 justify-center" tag="h2" />
                        <FadeIn delay={0.2}>
                            <p className="text-medium-gray font-light max-w-2xl mx-auto">
                                Our key players have been recognized as being the best in the industry, winning many awards and have worked together for decades.
                            </p>
                        </FadeIn>
                    </div>
                    <StaggerContainer staggerDelay={0.05} className="flex flex-wrap justify-center gap-3">
                        {expertise.map((item) => (
                            <StaggerItem key={item}>
                                <span className="px-5 py-2.5 border border-border rounded-full text-sm font-medium text-navy/70 bg-white/80 backdrop-blur-sm hover:bg-navy hover:text-white hover:border-navy hover:scale-105 transition-all duration-300 cursor-default inline-block">
                                    {item}
                                </span>
                            </StaggerItem>
                        ))}
                    </StaggerContainer>
                </div>
            </section>

            {/* Full width tropical image divider */}
            <FadeIn>
                <div className="relative h-64 md:h-80 overflow-hidden">
                    <Image src="/assets/tropical-pool-sunset.png" alt="Luxury tropical pool at sunset" fill className="object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-r from-navy/50 via-transparent to-navy/50" />
                </div>
            </FadeIn>

            {/* Leadership — lobby bg */}
            <section className="relative py-24 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image src="/assets/tropical-lobby.png" alt="" fill className="object-cover" />
                    <div className="absolute inset-0 bg-white/90" />
                </div>
                <div className="relative z-10 max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <FadeIn>
                            <div className="flex items-center justify-center gap-3 mb-4">
                                <AnimatedDivider className="h-[2px] w-10 bg-gold" />
                                <span className="text-gold tracking-widest uppercase text-xs font-semibold">Leadership</span>
                                <AnimatedDivider className="h-[2px] w-10 bg-gold" />
                            </div>
                        </FadeIn>
                        <TextReveal text="Our Principals" className="font-serif text-3xl md:text-5xl text-navy justify-center" tag="h2" />
                    </div>

                    {/* Ahmed Hamada */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
                        <SlideIn direction="left">
                            <div className="relative w-full max-w-sm mx-auto lg:mx-0">
                                <div className="relative aspect-[3/4] rounded-xl overflow-hidden border border-border shadow-lg">
                                    <Image src="/assets/team/ahmed-hamada.png" alt="Ahmed Hamada - Founder & CEO" fill className="object-cover object-top hover:scale-105 transition-transform duration-700" sizes="(max-width: 1024px) 80vw, 40vw" />
                                </div>
                                <div className="absolute -bottom-4 -right-4 bg-white/90 backdrop-blur-sm border border-border rounded-lg px-6 py-3 shadow-md">
                                    <div className="text-gold font-serif text-lg font-medium">25+</div>
                                    <div className="text-medium-gray text-xs tracking-wider uppercase">Years Experience</div>
                                </div>
                            </div>
                        </SlideIn>
                        <SlideIn direction="right">
                            <div>
                                <div className="flex items-center gap-3 mb-4">
                                    <AnimatedDivider className="h-[2px] w-10 bg-gold" />
                                    <span className="text-gold tracking-widest uppercase text-xs font-semibold">Founder & CEO</span>
                                </div>
                                <TextReveal text="Ahmed Hamada" className="font-serif text-3xl md:text-5xl text-navy mb-2" tag="h2" />
                                <FadeIn delay={0.3}>
                                    <p className="text-medium-gray text-sm tracking-wider uppercase mb-6">English / Arabic / Italian</p>
                                    <p className="text-medium-gray font-light leading-relaxed mb-6">
                                        Accomplished C-Level executive with over 25 years of comprehensive real estate expertise, spanning pre-development through exit strategies, and adept at securing funding for large-scale and intricate projects.
                                    </p>
                                    <div className="flex flex-col gap-2 text-medium-gray text-sm font-light">
                                        <div className="flex items-center gap-2"><Award className="w-4 h-4 text-gold" /><span>B.A. Business Administration — Christopher Newport University, VA (1997)</span></div>
                                        <div className="flex items-center gap-2"><Award className="w-4 h-4 text-gold" /><span>M.B.A. — American Intercontinental University, FL (2005)</span></div>
                                    </div>
                                </FadeIn>
                            </div>
                        </SlideIn>
                    </div>

                    {/* Omar Shawky */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
                        <SlideIn direction="left" className="order-2 lg:order-1">
                            <div>
                                <div className="flex items-center gap-3 mb-4">
                                    <AnimatedDivider className="h-[2px] w-10 bg-gold" />
                                    <span className="text-gold tracking-widest uppercase text-xs font-semibold">Chief Investment Officer</span>
                                </div>
                                <TextReveal text="Omar Shawky" className="font-serif text-3xl md:text-5xl text-navy mb-2" tag="h2" />
                                <FadeIn delay={0.3}>
                                    <p className="text-medium-gray text-sm tracking-wider uppercase mb-6">English / Arabic</p>
                                    <p className="text-medium-gray font-light leading-relaxed">
                                        A seasoned investment strategist with deep expertise in real estate capital markets, portfolio management, and institutional investment advisory. His leadership has driven firm growth across the Americas, GCC, and MENA regions.
                                    </p>
                                </FadeIn>
                            </div>
                        </SlideIn>
                        <SlideIn direction="right" className="order-1 lg:order-2">
                            <div className="relative w-full max-w-sm mx-auto lg:ml-auto lg:mr-0">
                                <div className="relative aspect-[3/4] rounded-xl overflow-hidden border border-border shadow-lg">
                                    <Image src="/assets/team/omar-shawky.png" alt="Omar Shawky - CIO" fill className="object-cover object-top hover:scale-105 transition-transform duration-700" sizes="(max-width: 1024px) 80vw, 40vw" />
                                </div>
                            </div>
                        </SlideIn>
                    </div>

                    {/* Ankur Garg */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <SlideIn direction="left">
                            <div className="relative w-full max-w-sm mx-auto lg:mx-0">
                                <div className="relative aspect-[3/4] rounded-xl overflow-hidden border border-border shadow-lg">
                                    <Image src="/assets/team/ankur-garg.png" alt="Ankur Garg - CFO" fill className="object-cover object-top hover:scale-105 transition-transform duration-700" sizes="(max-width: 1024px) 80vw, 40vw" />
                                </div>
                            </div>
                        </SlideIn>
                        <SlideIn direction="right">
                            <div>
                                <div className="flex items-center gap-3 mb-4">
                                    <AnimatedDivider className="h-[2px] w-10 bg-gold" />
                                    <span className="text-gold tracking-widest uppercase text-xs font-semibold">Chief Financial Officer</span>
                                </div>
                                <TextReveal text="Ankur Garg" className="font-serif text-3xl md:text-5xl text-navy mb-2" tag="h2" />
                                <FadeIn delay={0.3}>
                                    <p className="text-medium-gray text-sm tracking-wider uppercase mb-6">English / Hindi</p>
                                    <p className="text-medium-gray font-light leading-relaxed">
                                        A distinguished financial executive with extensive experience in corporate finance, treasury management, and strategic financial planning. His expertise in financial modeling and risk assessment guides the company&apos;s investment decisions.
                                    </p>
                                </FadeIn>
                            </div>
                        </SlideIn>
                    </div>
                </div>
            </section>

            {/* Tropical beach divider */}
            <FadeIn>
                <div className="relative h-64 md:h-80 overflow-hidden">
                    <Image src="/assets/tropical-beach-villa.png" alt="Tropical beachfront villa" fill className="object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/40 via-transparent to-navy/40" />
                </div>
            </FadeIn>

            {/* Values — ocean bg */}
            <section className="relative py-24 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image src="/assets/tropical-ocean.png" alt="" fill className="object-cover" />
                    <div className="absolute inset-0 bg-navy/85" />
                </div>
                <div className="relative z-10 max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <FadeIn>
                            <div className="flex items-center justify-center gap-3 mb-4">
                                <AnimatedDivider className="h-[2px] w-10 bg-gold" />
                                <span className="text-gold tracking-widest uppercase text-xs font-semibold">Our Values</span>
                                <AnimatedDivider className="h-[2px] w-10 bg-gold" />
                            </div>
                        </FadeIn>
                        <TextReveal text="What We Stand For" className="font-serif text-3xl md:text-5xl text-white justify-center" tag="h2" />
                    </div>

                    <StaggerContainer staggerDelay={0.15} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {values.map((value) => (
                            <StaggerItem key={value.title}>
                                <div className="group bg-white/10 backdrop-blur-md border border-white/15 rounded-xl p-8 hover:bg-white/15 hover:border-gold/30 hover:-translate-y-2 transition-all duration-500">
                                    <div className="w-14 h-14 rounded-xl bg-gold/20 flex items-center justify-center mb-6">
                                        <value.icon className="w-6 h-6 text-gold" />
                                    </div>
                                    <h3 className="font-serif text-xl text-white mb-4">{value.title}</h3>
                                    <p className="text-white/60 font-light text-sm leading-relaxed">{value.desc}</p>
                                </div>
                            </StaggerItem>
                        ))}
                    </StaggerContainer>
                </div>
            </section>

            <TeamGrid />
            <FooterSection />
        </main>
    );
}
