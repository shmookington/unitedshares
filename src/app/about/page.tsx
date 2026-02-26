"use client";

import { Shield, GraduationCap, Heart, Scale, Award } from "lucide-react";
import Image from "next/image";
import Navbar from "@/components/navbar";
import TeamGrid from "@/components/team-grid";
import FooterSection from "@/components/footer-section";

const values = [
    {
        icon: Scale,
        title: "Equal Opportunity",
        desc: "Our company is an equal opportunity employer; we do not discriminate in our hiring practices of personnel, associates, or in our relationships with associates from other firms because of race, color, creed, national origin, age, sex, handicap conditions, or familial status.",
    },
    {
        icon: GraduationCap,
        title: "Professional Competence",
        desc: "We should never undertake an assignment for a client or customer unless we have the training and experience to do the job. We believe in continuing education, for only by learning better ways to provide service can we enhance our knowledge and maintain our reputation.",
    },
    {
        icon: Heart,
        title: "Honesty & Integrity",
        desc: "No other single attribute of a person or business can have such an impact on our success or failure. We believe that every action must be taken with truth and honesty. Honesty in every action, truth in every word.",
    },
    {
        icon: Shield,
        title: "Outstanding Service",
        desc: "Our clients and customers have a right to expect outstanding service. We are not paid for our time, but for the service we provide. If we expect to be well paid, we must provide the highest level of service possible.",
    },
];

const expertise = [
    "International Real Estate Development",
    "Consulting",
    "Private Equity",
    "Investments",
    "Real Estate Advisory",
    "International Asset Management",
    "U.S. Real Estate Sales and Marketing",
    "GCC-MENA Real Estate Sales and Marketing",
    "Brokerage",
    "Property Management",
    "Real Estate Finance",
    "Analysis & Evaluations",
    "Lender Negotiation",
    "Loan Modification Expertise",
    "Real Estate Project Management",
];

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-white text-navy font-sans">
            <Navbar />

            {/* Hero */}
            <section className="relative pt-32 pb-24 bg-off-white">
                <div className="max-w-5xl mx-auto px-6 text-center">
                    <div className="flex items-center justify-center gap-3 mb-6">
                        <div className="h-[2px] w-10 bg-gold" />
                        <span className="text-gold tracking-[0.2em] uppercase text-xs font-semibold">About Us</span>
                        <div className="h-[2px] w-10 bg-gold" />
                    </div>

                    <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-navy leading-[1.1] mb-8">
                        Elevating Investments,{" "}
                        <span className="text-gold">Together We Build Prosperity</span>
                    </h1>

                    <p className="text-medium-gray text-lg font-light leading-relaxed max-w-3xl mx-auto">
                        United Shares is an International firm founded by a group of well-accomplished dynamic
                        entrepreneurs with combined experiences of more than 135 years in Real Estate, Investing,
                        Development, Investment Banking, Consulting, and Advisory.
                    </p>
                </div>
            </section>

            {/* Expertise Grid */}
            <section className="py-20 bg-white border-t border-border">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-12">
                        <h2 className="font-serif text-3xl md:text-4xl text-navy mb-4">
                            Our Expertise
                        </h2>
                        <p className="text-medium-gray font-light max-w-2xl mx-auto">
                            Our key players have been recognized as being the best in the industry,
                            winning many awards and have worked together for decades.
                        </p>
                    </div>

                    <div className="flex flex-wrap justify-center gap-3">
                        {expertise.map((item) => (
                            <span
                                key={item}
                                className="px-5 py-2.5 border border-border rounded-full text-sm font-medium text-navy/70 hover:bg-navy hover:text-white hover:border-navy transition-all duration-300 cursor-default"
                            >
                                {item}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* Leadership Section */}
            <section className="py-24 bg-off-white border-t border-border">
                <div className="max-w-7xl mx-auto px-6">

                    <div className="text-center mb-16">
                        <div className="flex items-center justify-center gap-3 mb-4">
                            <div className="h-[2px] w-10 bg-gold" />
                            <span className="text-gold tracking-widest uppercase text-xs font-semibold">Leadership</span>
                            <div className="h-[2px] w-10 bg-gold" />
                        </div>
                        <h2 className="font-serif text-3xl md:text-5xl text-navy">
                            Our Principals
                        </h2>
                    </div>

                    {/* Ahmed Hamada - CEO */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
                        <div>
                            <div className="relative w-full max-w-sm mx-auto lg:mx-0">
                                <div className="relative aspect-[3/4] rounded-xl overflow-hidden border border-border shadow-lg">
                                    <Image src="/assets/team/ahmed-hamada.png" alt="Ahmed Hamada - Founder & CEO" fill className="object-cover object-top" sizes="(max-width: 1024px) 80vw, 40vw" />
                                </div>
                                <div className="absolute -bottom-4 -right-4 bg-white border border-border rounded-lg px-6 py-3 shadow-md">
                                    <div className="text-gold font-serif text-lg font-medium">25+</div>
                                    <div className="text-medium-gray text-xs tracking-wider uppercase">Years Experience</div>
                                </div>
                            </div>
                        </div>
                        <div>
                            <div className="flex items-center gap-3 mb-4">
                                <div className="h-[2px] w-10 bg-gold" />
                                <span className="text-gold tracking-widest uppercase text-xs font-semibold">Founder & CEO</span>
                            </div>
                            <h2 className="font-serif text-3xl md:text-5xl text-navy mb-2">Ahmed <span className="text-gold">Hamada</span></h2>
                            <p className="text-medium-gray text-sm tracking-wider uppercase mb-6">English / Arabic / Italian</p>
                            <p className="text-medium-gray font-light leading-relaxed mb-6">
                                Accomplished C-Level executive with over 25 years of comprehensive real estate expertise, spanning pre-development through exit strategies, and adept at securing funding for large-scale and intricate projects. Recognized for innovative thinking, boundless enthusiasm, and a history of entrepreneurial excellence.
                            </p>
                            <p className="text-medium-gray font-light leading-relaxed mb-6">
                                Mr. Hamada has a demonstrated track record of exceptional performance and unwavering commitment, with extensive proficiencies across various domains: Global Residential, Commercial, and Mixed-Use Real Estate Development | Consultancy | Private Equity | Investment Strategies | Real Estate Advisory Services | International Asset Management | Hospitality-focused Real Estate Ventures | Fractional Ownership Solutions | Crowdfunding Initiatives | Brokerage Services | Property Management, and Real Estate Finance.
                            </p>
                            <div className="flex flex-col gap-2 text-medium-gray text-sm font-light">
                                <div className="flex items-center gap-2"><Award className="w-4 h-4 text-gold" /><span>B.A. Business Administration — Christopher Newport University, VA (1997)</span></div>
                                <div className="flex items-center gap-2"><Award className="w-4 h-4 text-gold" /><span>M.B.A. — American Intercontinental University, FL (2005)</span></div>
                            </div>
                        </div>
                    </div>

                    {/* Omar Shawky - CIO */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
                        <div className="order-2 lg:order-1">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="h-[2px] w-10 bg-gold" />
                                <span className="text-gold tracking-widest uppercase text-xs font-semibold">Chief Investment Officer</span>
                            </div>
                            <h2 className="font-serif text-3xl md:text-5xl text-navy mb-2">Omar <span className="text-gold">Shawky</span></h2>
                            <p className="text-medium-gray text-sm tracking-wider uppercase mb-6">English / Arabic</p>
                            <p className="text-medium-gray font-light leading-relaxed mb-6">
                                A seasoned investment strategist and financial executive with deep expertise in real estate capital markets, portfolio management, and institutional investment advisory. Omar brings a wealth of experience in structuring complex real estate transactions and identifying high-value opportunities across global markets.
                            </p>
                            <p className="text-medium-gray font-light leading-relaxed">
                                His leadership in investment operations has been instrumental in driving the firm&apos;s growth, managing diverse portfolios spanning residential, commercial, and mixed-use developments across the Americas, GCC, and MENA regions.
                            </p>
                        </div>
                        <div className="order-1 lg:order-2">
                            <div className="relative w-full max-w-sm mx-auto lg:ml-auto lg:mr-0">
                                <div className="relative aspect-[3/4] rounded-xl overflow-hidden border border-border shadow-lg">
                                    <Image src="/assets/team/omar-shawky.png" alt="Omar Shawky - Chief Investment Officer" fill className="object-cover object-top" sizes="(max-width: 1024px) 80vw, 40vw" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Ankur Garg - CFO */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <div className="relative w-full max-w-sm mx-auto lg:mx-0">
                                <div className="relative aspect-[3/4] rounded-xl overflow-hidden border border-border shadow-lg">
                                    <Image src="/assets/team/ankur-garg.png" alt="Ankur Garg - Chief Financial Officer" fill className="object-cover object-top" sizes="(max-width: 1024px) 80vw, 40vw" />
                                </div>
                            </div>
                        </div>
                        <div>
                            <div className="flex items-center gap-3 mb-4">
                                <div className="h-[2px] w-10 bg-gold" />
                                <span className="text-gold tracking-widest uppercase text-xs font-semibold">Chief Financial Officer</span>
                            </div>
                            <h2 className="font-serif text-3xl md:text-5xl text-navy mb-2">Ankur <span className="text-gold">Garg</span></h2>
                            <p className="text-medium-gray text-sm tracking-wider uppercase mb-6">English / Hindi</p>
                            <p className="text-medium-gray font-light leading-relaxed mb-6">
                                A distinguished financial executive with extensive experience in corporate finance, treasury management, and strategic financial planning. Ankur oversees all financial operations, ensuring fiscal discipline and sustainable growth across the firm&apos;s expanding portfolio of investments and development projects.
                            </p>
                            <p className="text-medium-gray font-light leading-relaxed">
                                His expertise in financial modeling, risk assessment, and capital allocation has been pivotal in guiding the company&apos;s investment decisions and maintaining strong relationships with institutional partners and lenders.
                            </p>
                        </div>
                    </div>

                </div>
            </section>

            {/* Values */}
            <section className="py-24 bg-white border-t border-border">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <div className="flex items-center justify-center gap-3 mb-4">
                            <div className="h-[2px] w-10 bg-gold" />
                            <span className="text-gold tracking-widest uppercase text-xs font-semibold">Our Values</span>
                            <div className="h-[2px] w-10 bg-gold" />
                        </div>
                        <h2 className="font-serif text-3xl md:text-5xl text-navy">
                            What We Stand For
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {values.map((value) => (
                            <div
                                key={value.title}
                                className="group bg-off-white border border-border rounded-xl p-8 hover:shadow-lg hover:border-navy/15 transition-all duration-500"
                            >
                                <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center mb-6">
                                    <value.icon className="w-6 h-6 text-gold" />
                                </div>

                                <h3 className="font-serif text-xl text-navy mb-4">{value.title}</h3>
                                <p className="text-medium-gray font-light text-sm leading-relaxed">{value.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team Grid */}
            <TeamGrid />

            <FooterSection />
        </main>
    );
}
