"use client";

import { motion } from "framer-motion";
import { Shield, GraduationCap, Heart, Scale, Globe, Award } from "lucide-react";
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
        desc: "No other single attribute of a person or business can have such an impact on our success or failure. We believe that every action must be taken with truth and honesty. If we must ask ourselves if it is all right to do something — it probably is not. Honesty in every action, truth in every word.",
    },
    {
        icon: Shield,
        title: "Outstanding Service",
        desc: "Our clients and customers have a right to expect outstanding service. We are not paid for our time, but for the service we provide. If we expect to be well paid, we must provide the highest level of service possible.",
    },
];

const expertise = [
    { label: "International Real Estate Development", hue: "from-[#C4873A] via-[#E8C47A] to-[#C4873A]", border: "border-[#C4873A]/30" },
    { label: "Consulting", hue: "from-[#B76E79] via-[#E8B4B8] to-[#B76E79]", border: "border-[#B76E79]/30" },
    { label: "Private Equity", hue: "from-[#C0C0C0] via-[#E8E8E8] to-[#C0C0C0]", border: "border-[#C0C0C0]/30" },
    { label: "Investments", hue: "from-[#8C7853] via-[#D4C5A9] to-[#8C7853]", border: "border-[#8C7853]/30" },
    { label: "Real Estate Advisory", hue: "from-[#B87333] via-[#DAA06D] to-[#B87333]", border: "border-[#B87333]/30" },
    { label: "International Asset Management", hue: "from-[#E5E4E2] via-[#FFFFFF] to-[#E5E4E2]", border: "border-[#E5E4E2]/30" },
    { label: "U.S. Real Estate Sales and Marketing", hue: "from-[#CFB53B] via-[#F5E6A3] to-[#CFB53B]", border: "border-[#CFB53B]/30" },
    { label: "GCC-MENA Real Estate Sales and Marketing", hue: "from-[#CD7F32] via-[#E6B980] to-[#CD7F32]", border: "border-[#CD7F32]/30" },
    { label: "Brokerage", hue: "from-[#AAA9AD] via-[#D8D8DB] to-[#AAA9AD]", border: "border-[#AAA9AD]/30" },
    { label: "Property Management", hue: "from-[#D4AF37] via-[#F0DA6E] to-[#D4AF37]", border: "border-[#D4AF37]/30" },
    { label: "Real Estate Finance", hue: "from-[#9C7A3C] via-[#D4B96A] to-[#9C7A3C]", border: "border-[#9C7A3C]/30" },
    { label: "Analysis & Evaluations", hue: "from-[#BDB76B] via-[#E8E4A8] to-[#BDB76B]", border: "border-[#BDB76B]/30" },
    { label: "Lender Negotiation", hue: "from-[#A97142] via-[#D4A574] to-[#A97142]", border: "border-[#A97142]/30" },
    { label: "Loan Modification Expertise", hue: "from-[#C9B037] via-[#E8D77B] to-[#C9B037]", border: "border-[#C9B037]/30" },
    { label: "Real Estate Project Management", hue: "from-[#8B7355] via-[#C4A882] to-[#8B7355]", border: "border-[#8B7355]/30" },
];

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-obsidian text-pearl font-sans selection:bg-gold selection:text-obsidian">
            <Navbar />

            {/* Hero */}
            <section className="relative pt-32 pb-24 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-obsidian via-[#0A0A0A] to-obsidian" />
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60vw] h-[40vh] bg-gold/3 blur-[200px] rounded-full pointer-events-none" />

                <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="flex items-center justify-center gap-4 mb-6">
                            <div className="h-[1px] w-12 bg-gold" />
                            <span className="text-gold tracking-[0.3em] uppercase text-xs font-medium">About Us</span>
                            <div className="h-[1px] w-12 bg-gold" />
                        </div>

                        <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-pearl leading-[1.1] mb-8">
                            Elevating Investments,{" "}
                            <span className="text-gold italic">Together We Build Prosperity</span>
                        </h1>

                        <p className="text-pearl/50 text-lg font-light leading-relaxed max-w-3xl mx-auto">
                            United Shares is an International firm founded by a group of well-accomplished dynamic
                            entrepreneurs with combined experiences of more than 135 years in Real Estate, Investing,
                            Development, Investment Banking, Consulting, and Advisory.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Expertise Grid */}
            <section className="py-20 border-t border-pearl/5">
                <div className="max-w-7xl mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-center mb-12"
                    >
                        <h2 className="font-serif text-3xl md:text-4xl text-pearl mb-4">
                            Our <span className="text-gold italic">Expertise</span>
                        </h2>
                        <p className="text-pearl/40 font-light max-w-2xl mx-auto">
                            Our key players have been recognized as being the best in the industry,
                            winning many awards and have worked together for decades.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="flex flex-wrap justify-center gap-3"
                    >
                        {expertise.map((item, i) => (
                            <span
                                key={item.label}
                                className={`relative px-5 py-2.5 border ${item.border} rounded-full text-sm font-medium overflow-hidden transition-all duration-300 hover:scale-105`}
                                style={{
                                    backgroundImage: `linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.08) 50%, transparent 100%)`,
                                    backgroundSize: '200% 100%',
                                    animation: `shimmer 3s ease-in-out ${i * 0.2}s infinite`,
                                }}
                            >
                                <span
                                    className={`bg-gradient-to-r ${item.hue} bg-clip-text text-transparent`}
                                    style={{
                                        backgroundSize: '200% 100%',
                                        animation: `shimmer 4s ease-in-out ${i * 0.3}s infinite`,
                                    }}
                                >
                                    {item.label}
                                </span>
                            </span>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Leadership Section */}
            <section className="py-24 border-t border-pearl/5 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-obsidian via-[#080808] to-obsidian" />
                <div className="absolute top-1/2 right-0 w-[30vw] h-[40vh] bg-gold/3 blur-[150px] rounded-full pointer-events-none" />

                <div className="max-w-7xl mx-auto px-6 relative z-10">

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-center mb-20"
                    >
                        <div className="flex items-center justify-center gap-4 mb-6">
                            <div className="h-[1px] w-12 bg-gold" />
                            <span className="text-gold tracking-widest uppercase text-xs font-medium">Leadership</span>
                            <div className="h-[1px] w-12 bg-gold" />
                        </div>
                        <h2 className="font-serif text-4xl md:text-5xl text-pearl">
                            Our <span className="text-gold italic">Principals</span>
                        </h2>
                    </motion.div>

                    {/* Ahmed Hamada - CEO */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
                        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
                            <div className="relative w-full max-w-sm mx-auto lg:mx-0">
                                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-pearl/10">
                                    <Image src="/assets/team/ahmed-hamada.png" alt="Ahmed Hamada - Founder & CEO" fill className="object-cover object-top" sizes="(max-width: 1024px) 80vw, 40vw" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent" />
                                </div>
                                <div className="absolute -bottom-4 -right-4 bg-[#0A0A0A] border border-pearl/8 rounded-xl px-6 py-3">
                                    <div className="text-gold font-serif text-lg">25+</div>
                                    <div className="text-pearl/30 text-xs tracking-wider uppercase">Years Experience</div>
                                </div>
                            </div>
                        </motion.div>
                        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }}>
                            <div className="flex items-center gap-3 mb-4">
                                <div className="h-[1px] w-10 bg-gold" />
                                <span className="text-gold tracking-widest uppercase text-xs font-medium">Founder & CEO</span>
                            </div>
                            <h2 className="font-serif text-4xl md:text-5xl text-pearl mb-2">Ahmed <span className="text-gold italic">Hamada</span></h2>
                            <p className="text-pearl/30 text-sm tracking-wider uppercase mb-6">English / Arabic / Italian</p>
                            <p className="text-pearl/50 font-light leading-relaxed mb-6">
                                Accomplished C-Level executive with over 25 years of comprehensive real estate expertise, spanning pre-development through exit strategies, and adept at securing funding for large-scale and intricate projects. Recognized for innovative thinking, boundless enthusiasm, and a history of entrepreneurial excellence.
                            </p>
                            <p className="text-pearl/50 font-light leading-relaxed mb-6">
                                Mr. Hamada has a demonstrated track record of exceptional performance and unwavering commitment, with extensive proficiencies across various domains: Global Residential, Commercial, and Mixed-Use Real Estate Development | Consultancy | Private Equity | Investment Strategies | Real Estate Advisory Services | International Asset Management | Hospitality-focused Real Estate Ventures | Fractional Ownership Solutions | Crowdfunding Initiatives | Brokerage Services | Property Management, and Real Estate Finance.
                            </p>
                            <div className="flex flex-col gap-2 text-pearl/40 text-sm font-light">
                                <div className="flex items-center gap-2"><Award className="w-4 h-4 text-gold/60" /><span>B.A. Business Administration — Christopher Newport University, VA (1997)</span></div>
                                <div className="flex items-center gap-2"><Award className="w-4 h-4 text-gold/60" /><span>M.B.A. — American Intercontinental University, FL (2005)</span></div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Omar Shawky - CIO */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
                        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="order-2 lg:order-1">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="h-[1px] w-10 bg-gold" />
                                <span className="text-gold tracking-widest uppercase text-xs font-medium">Chief Investment Officer</span>
                            </div>
                            <h2 className="font-serif text-4xl md:text-5xl text-pearl mb-2">Omar <span className="text-gold italic">Shawky</span></h2>
                            <p className="text-pearl/30 text-sm tracking-wider uppercase mb-6">English / Arabic</p>
                            <p className="text-pearl/50 font-light leading-relaxed mb-6">
                                A seasoned investment strategist and financial executive with deep expertise in real estate capital markets, portfolio management, and institutional investment advisory. Omar brings a wealth of experience in structuring complex real estate transactions and identifying high-value opportunities across global markets.
                            </p>
                            <p className="text-pearl/50 font-light leading-relaxed">
                                His leadership in investment operations has been instrumental in driving the firm&apos;s growth, managing diverse portfolios spanning residential, commercial, and mixed-use developments across the Americas, GCC, and MENA regions.
                            </p>
                        </motion.div>
                        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="order-1 lg:order-2">
                            <div className="relative w-full max-w-sm mx-auto lg:ml-auto lg:mr-0">
                                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-pearl/10">
                                    <Image src="/assets/team/omar-shawky.png" alt="Omar Shawky - Chief Investment Officer" fill className="object-cover object-top" sizes="(max-width: 1024px) 80vw, 40vw" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent" />
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Ankur Garg - CFO */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
                            <div className="relative w-full max-w-sm mx-auto lg:mx-0">
                                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-pearl/10">
                                    <Image src="/assets/team/ankur-garg.png" alt="Ankur Garg - Chief Financial Officer" fill className="object-cover object-top" sizes="(max-width: 1024px) 80vw, 40vw" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent" />
                                </div>
                            </div>
                        </motion.div>
                        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }}>
                            <div className="flex items-center gap-3 mb-4">
                                <div className="h-[1px] w-10 bg-gold" />
                                <span className="text-gold tracking-widest uppercase text-xs font-medium">Chief Financial Officer</span>
                            </div>
                            <h2 className="font-serif text-4xl md:text-5xl text-pearl mb-2">Ankur <span className="text-gold italic">Garg</span></h2>
                            <p className="text-pearl/30 text-sm tracking-wider uppercase mb-6">English / Hindi</p>
                            <p className="text-pearl/50 font-light leading-relaxed mb-6">
                                A distinguished financial executive with extensive experience in corporate finance, treasury management, and strategic financial planning. Ankur oversees all financial operations, ensuring fiscal discipline and sustainable growth across the firm&apos;s expanding portfolio of investments and development projects.
                            </p>
                            <p className="text-pearl/50 font-light leading-relaxed">
                                His expertise in financial modeling, risk assessment, and capital allocation has been pivotal in guiding the company&apos;s investment decisions and maintaining strong relationships with institutional partners and lenders.
                            </p>
                        </motion.div>
                    </div>

                </div>
            </section>

            {/* Values */}
            <section className="py-24 border-t border-pearl/5">
                <div className="max-w-7xl mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-center mb-16"
                    >
                        <div className="flex items-center justify-center gap-4 mb-6">
                            <div className="h-[1px] w-12 bg-gold" />
                            <span className="text-gold tracking-widest uppercase text-sm font-medium">Our Values</span>
                            <div className="h-[1px] w-12 bg-gold" />
                        </div>
                        <h2 className="font-serif text-4xl md:text-5xl text-pearl">
                            What We <span className="text-gold italic">Stand For</span>
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {values.map((value, index) => (
                            <motion.div
                                key={value.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="group"
                            >
                                <div className="relative bg-[#0A0A0A] border border-pearl/8 rounded-2xl p-8 h-full hover:border-gold/20 transition-all duration-500 overflow-hidden">
                                    <div className="absolute -top-10 -right-10 w-32 h-32 bg-gold/5 blur-[60px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                    <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center mb-6">
                                        <value.icon className="w-6 h-6 text-gold" />
                                    </div>

                                    <h3 className="font-serif text-xl text-pearl mb-4">{value.title}</h3>
                                    <p className="text-pearl/40 font-light text-sm leading-relaxed">{value.desc}</p>
                                </div>
                            </motion.div>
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
