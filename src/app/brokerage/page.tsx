"use client";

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
    },
    {
        icon: Key,
        title: "Rent Properties",
        desc: "Find the perfect rental or list your property with confidence. Our team handles everything from tenant screening to lease management.",
    },
    {
        icon: HandCoins,
        title: "Buying Properties",
        desc: "Discover your dream home or investment property. We guide you through every step from search to closing with personalized attention.",
    },
    {
        icon: MessageSquareText,
        title: "Property Consultation",
        desc: "Get expert advice on market trends, property valuation, investment strategies, and portfolio optimization from seasoned professionals.",
    },
];

export default function BrokeragePage() {
    return (
        <main className="min-h-screen bg-white text-navy font-sans">
            <Navbar />

            {/* Hero Section */}
            <section className="relative pt-32 pb-24 bg-off-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        {/* Left - Text */}
                        <div>
                            <div className="flex items-center gap-3 mb-6">
                                <div className="h-[2px] w-10 bg-gold" />
                                <span className="text-gold tracking-[0.2em] uppercase text-xs font-semibold">Real Estate Brokerage</span>
                            </div>

                            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-navy leading-[1.1] mb-8">
                                Helping people with their{" "}
                                <span className="text-gold">Real Estate</span>{" "}
                                needs since 1998
                            </h1>

                            <p className="text-medium-gray text-lg font-light leading-relaxed mb-10 max-w-lg">
                                Our commitment to excellence and expertise ensures your real estate needs are met with precision and care.
                            </p>

                            {/* Highlight Badges */}
                            <div className="flex flex-wrap gap-3">
                                {highlights.map((h) => (
                                    <div
                                        key={h.label}
                                        className="flex items-center gap-3 bg-white border border-border rounded-full px-5 py-3 shadow-sm"
                                    >
                                        <h.icon className="w-4 h-4 text-gold" />
                                        <span className="text-navy/70 text-sm font-medium">{h.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right - Stats Card */}
                        <div>
                            <div className="bg-white border border-border rounded-2xl p-10 shadow-lg relative overflow-hidden">
                                <div className="absolute top-0 left-0 right-0 h-1 bg-gold" />

                                <h3 className="font-serif text-2xl text-navy mb-2">Your Gateway to</h3>
                                <h3 className="font-serif text-3xl text-gold mb-6">Exceptional Service</h3>

                                <p className="text-medium-gray font-light leading-relaxed mb-8">
                                    We pride ourselves on our deep-rooted commitment to assisting clients in their real estate endeavors.
                                    Our team of seasoned professionals brings extensive industry knowledge, leveraging cutting-edge
                                    technology and market insights to ensure a seamless and rewarding experience for buyers, sellers,
                                    and investors alike.
                                </p>

                                <Link
                                    href="/contact"
                                    className="inline-flex items-center gap-2 bg-navy text-white px-8 py-3 rounded-lg text-sm font-medium tracking-wider uppercase hover:bg-navy-light transition-all duration-300"
                                >
                                    Contact Us <ArrowUpRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <div className="flex items-center justify-center gap-3 mb-4">
                            <div className="h-[2px] w-10 bg-gold" />
                            <span className="text-gold tracking-widest uppercase text-xs font-semibold">What We Offer</span>
                            <div className="h-[2px] w-10 bg-gold" />
                        </div>
                        <h2 className="font-serif text-3xl md:text-5xl text-navy">
                            Our Services
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {services.map((service) => (
                            <div
                                key={service.title}
                                className="group bg-off-white border border-border rounded-xl p-8 hover:shadow-lg hover:border-navy/15 transition-all duration-500"
                            >
                                <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center mb-6">
                                    <service.icon className="w-6 h-6 text-gold" />
                                </div>

                                <h3 className="font-serif text-xl text-navy mb-3">{service.title}</h3>
                                <p className="text-medium-gray font-light text-sm leading-relaxed mb-6">{service.desc}</p>

                                <Link
                                    href="/contact"
                                    className="inline-flex items-center gap-2 text-navy text-xs tracking-widest uppercase font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                >
                                    Contact Us <ArrowUpRight className="w-3.5 h-3.5" />
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Invitation Section */}
            <section className="py-24 bg-navy">
                <div className="max-w-3xl mx-auto px-6 text-center">
                    <h2 className="font-serif text-3xl md:text-5xl text-white mb-6">
                        An invitation to{" "}
                        <span className="text-gold-light">new living</span>
                    </h2>
                    <p className="text-white/60 font-light text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
                        United Shares extends a warm invitation to explore innovative, bespoke living experiences
                        tailored to your unique lifestyle. Our commitment lies in offering more than just properties;
                        we curate spaces that resonate with your desires, reflect your aspirations, and define a new
                        chapter of modern living.
                    </p>
                    <Link
                        href="mailto:info@unitedshares.com"
                        className="inline-flex items-center gap-3 bg-gold text-white px-10 py-4 rounded-lg text-sm font-medium tracking-wider uppercase hover:bg-gold-light transition-all duration-300"
                    >
                        <Mail className="w-4 h-4" />
                        Discover More
                    </Link>
                </div>
            </section>

            {/* Team Tagline */}
            <section className="py-16 bg-off-white">
                <div className="max-w-3xl mx-auto px-6 text-center">
                    <div className="flex items-center justify-center gap-3 mb-6">
                        <div className="h-[1px] w-12 bg-border" />
                        <span className="text-medium-gray tracking-widest uppercase text-xs font-medium">Our Team</span>
                        <div className="h-[1px] w-12 bg-border" />
                    </div>
                    <p className="font-serif text-xl md:text-2xl text-navy/60 italic leading-relaxed">
                        &ldquo;At United Shares, our people are our greatest asset, and it&apos;s through our collective
                        expertise and unwavering dedication that we turn real estate aspirations into remarkable realities.&rdquo;
                    </p>
                </div>
            </section>

            <FooterSection />
        </main>
    );
}
