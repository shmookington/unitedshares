"use client";

import { motion } from "framer-motion";
import { Shield, Building2, HeadphonesIcon, Home, Key, HandCoins, MessageSquareText, ArrowUpRight, Mail } from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/navbar";
import FooterSection from "@/components/footer-section";

const highlights = [
    {
        icon: Shield,
        label: "Trusted Agent",
        desc: "Licensed & experienced professionals you can count on.",
    },
    {
        icon: Building2,
        label: "Top Listed Property",
        desc: "Premium listings across South Florida & international markets.",
    },
    {
        icon: HeadphonesIcon,
        label: "24/7 Support",
        desc: "Around-the-clock assistance for all your real estate needs.",
    },
];

const services = [
    {
        icon: Home,
        title: "Selling Properties",
        desc: "Maximize your property's value with our expert market analysis, professional staging recommendations, and targeted marketing strategies.",
        color: "gold",
    },
    {
        icon: Key,
        title: "Rent Properties",
        desc: "Find the perfect rental or list your property with confidence. Our team handles everything from tenant screening to lease management.",
        color: "pearl",
    },
    {
        icon: HandCoins,
        title: "Buying Properties",
        desc: "Discover your dream home or investment property. We guide you through every step from search to closing with personalized attention.",
        color: "burgundy",
    },
    {
        icon: MessageSquareText,
        title: "Property Consultation",
        desc: "Get expert advice on market trends, property valuation, investment strategies, and portfolio optimization from seasoned professionals.",
        color: "gold",
    },
];

export default function BrokeragePage() {
    return (
        <main className="min-h-screen bg-obsidian text-pearl font-sans selection:bg-gold selection:text-obsidian">
            <Navbar />

            {/* Hero Section */}
            <section className="relative pt-32 pb-24 overflow-hidden">
                {/* Ambient glow */}
                <div className="absolute top-0 right-0 w-[50vw] h-[50vh] bg-gold/3 blur-[200px] rounded-full pointer-events-none" />

                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        {/* Left - Text */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <div className="flex items-center gap-3 mb-6">
                                <div className="h-[1px] w-10 bg-gold" />
                                <span className="text-gold tracking-[0.3em] uppercase text-xs font-medium">Real Estate Brokerage</span>
                            </div>

                            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-pearl leading-[1.1] mb-8">
                                Helping people with their{" "}
                                <span className="text-gold italic">Real Estate</span>{" "}
                                needs since 1998
                            </h1>

                            <p className="font-sans text-pearl/50 text-lg font-light leading-relaxed mb-10 max-w-lg">
                                Our commitment to excellence and expertise ensures your real estate needs are met with precision and care.
                            </p>

                            {/* Highlight Badges */}
                            <div className="flex flex-wrap gap-4">
                                {highlights.map((h, i) => (
                                    <motion.div
                                        key={h.label}
                                        initial={{ opacity: 0, y: 15 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                                        className="flex items-center gap-3 bg-pearl/5 border border-pearl/8 rounded-full px-5 py-3"
                                    >
                                        <h.icon className="w-4 h-4 text-gold" />
                                        <span className="text-pearl/70 text-sm font-light">{h.label}</span>
                                    </motion.div>
                                ))}
                            </div>

                            <div className="mt-8 flex items-center gap-3">
                                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                                <span className="text-pearl/40 text-sm font-light">100% satisfied customers</span>
                            </div>
                        </motion.div>

                        {/* Right - Stats Card */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="relative"
                        >
                            <div className="bg-[#0A0A0A] border border-pearl/8 rounded-3xl p-10 relative overflow-hidden">
                                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
                                <div className="absolute -top-20 -right-20 w-40 h-40 bg-gold/5 blur-[80px] rounded-full" />

                                <h3 className="font-serif text-2xl text-pearl mb-2">Your Gateway to</h3>
                                <h3 className="font-serif text-3xl text-gold italic mb-6">Exceptional Service</h3>

                                <p className="text-pearl/50 font-light leading-relaxed mb-8">
                                    We pride ourselves on our deep-rooted commitment to assisting clients in their real estate endeavors.
                                    Our team of seasoned professionals brings extensive industry knowledge, leveraging cutting-edge
                                    technology and market insights to ensure a seamless and rewarding experience for buyers, sellers,
                                    and investors alike.
                                </p>

                                <Link
                                    href="/contact"
                                    className="inline-flex items-center gap-2 bg-gold text-obsidian px-8 py-3 rounded-full text-sm font-medium tracking-wider uppercase hover:bg-gold/90 transition-all duration-300"
                                >
                                    Contact Us <ArrowUpRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-24 relative border-t border-pearl/5">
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
                            <span className="text-gold tracking-widest uppercase text-sm font-medium">What We Offer</span>
                            <div className="h-[1px] w-12 bg-gold" />
                        </div>
                        <h2 className="font-serif text-4xl md:text-5xl text-pearl">
                            Our <span className="text-gold italic">Services</span>
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {services.map((service, index) => (
                            <motion.div
                                key={service.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="group"
                            >
                                <div className="relative bg-[#0A0A0A] border border-pearl/8 rounded-2xl p-8 h-full hover:border-gold/20 transition-all duration-500 overflow-hidden">
                                    {/* Hover glow */}
                                    <div className="absolute -top-10 -right-10 w-32 h-32 bg-gold/5 blur-[60px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                    <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${service.color === "gold" ? "bg-gold/10" :
                                            service.color === "burgundy" ? "bg-burgundy/10" :
                                                "bg-pearl/5"
                                        }`}>
                                        <service.icon className={`w-6 h-6 ${service.color === "gold" ? "text-gold" :
                                                service.color === "burgundy" ? "text-burgundy" :
                                                    "text-pearl/60"
                                            }`} />
                                    </div>

                                    <h3 className="font-serif text-xl text-pearl mb-3">{service.title}</h3>
                                    <p className="text-pearl/40 font-light text-sm leading-relaxed mb-6">{service.desc}</p>

                                    <Link
                                        href="/contact"
                                        className="inline-flex items-center gap-2 text-gold text-xs tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                    >
                                        Contact Us <ArrowUpRight className="w-3.5 h-3.5" />
                                    </Link>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Invitation Section */}
            <section className="py-24 relative border-t border-pearl/5 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-obsidian via-[#080808] to-obsidian" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[40vh] bg-gold/3 blur-[150px] rounded-full pointer-events-none" />

                <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="font-serif text-4xl md:text-5xl text-pearl mb-6">
                            An invitation to{" "}
                            <span className="text-gold italic">new living</span>
                        </h2>
                        <p className="text-pearl/50 font-light text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
                            United Shares extends a warm invitation to explore innovative, bespoke living experiences
                            tailored to your unique lifestyle. Our commitment lies in offering more than just properties;
                            we curate spaces that resonate with your desires, reflect your aspirations, and define a new
                            chapter of modern living.
                        </p>
                        <Link
                            href="mailto:info@unitedshares.com"
                            className="inline-flex items-center gap-3 bg-gold text-obsidian px-10 py-4 rounded-full text-sm font-medium tracking-wider uppercase hover:bg-gold/90 transition-all duration-300"
                        >
                            <Mail className="w-4 h-4" />
                            Discover More
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* Team Tagline */}
            <section className="py-20 border-t border-pearl/5">
                <div className="max-w-3xl mx-auto px-6 text-center">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="flex items-center justify-center gap-4 mb-6">
                            <div className="h-[1px] w-12 bg-pearl/20" />
                            <span className="text-pearl/30 tracking-widest uppercase text-xs font-medium">Our Team</span>
                            <div className="h-[1px] w-12 bg-pearl/20" />
                        </div>
                        <p className="font-serif text-xl md:text-2xl text-pearl/60 italic leading-relaxed">
                            &ldquo;At United Shares, our people are our greatest asset, and it&apos;s through our collective
                            expertise and unwavering dedication that we turn real estate aspirations into remarkable realities.&rdquo;
                        </p>
                    </motion.div>
                </div>
            </section>

            <FooterSection />
        </main>
    );
}
