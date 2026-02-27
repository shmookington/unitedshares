"use client";

import { Home, Users, BarChart3, ArrowUpRight, CheckCircle } from "lucide-react";
import Navbar from "@/components/navbar";
import FooterSection from "@/components/footer-section";
import SilkBackground from "@/components/silk-background";

const services = [
    { icon: Home, title: "Residential Sales", desc: "From luxury waterfront homes to family residences, we connect buyers with their dream properties across Florida." },
    { icon: BarChart3, title: "Commercial Real Estate", desc: "Strategic commercial property solutions for investors and businesses seeking premium locations." },
    { icon: Users, title: "Property Management", desc: "Comprehensive management services ensuring maximum asset performance and tenant satisfaction." },
];

export default function BrokeragePage() {
    return (
        <main className="min-h-screen text-navy font-sans">
            <Navbar />

            {/* Hero */}
            <section className="relative pt-32 pb-24 overflow-hidden silk-shimmer">
                <SilkBackground variant="dark" />
                <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
                    <div className="flex items-center justify-center gap-3 mb-6">
                        <div className="h-[2px] w-10 bg-gold" />
                        <span className="gradient-text tracking-[0.2em] uppercase text-sm font-bold">Brokerage</span>
                        <div className="h-[2px] w-10 bg-gold" />
                    </div>
                    <h1 className="font-serif text-4xl md:text-6xl text-white leading-[1.1] mb-8">
                        Expert <span className="gradient-text" style={{ WebkitTextFillColor: "transparent" }}>Brokerage</span> Services
                    </h1>
                    <p className="text-white/70 text-lg font-light leading-relaxed max-w-2xl mx-auto">
                        Licensed, full-service real estate brokerage delivering results across residential, commercial, and luxury markets.
                    </p>
                </div>
            </section>

            {/* Services */}
            <section className="relative py-24 overflow-hidden silk-shimmer">
                <SilkBackground variant="light" />
                <div className="relative z-10 max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <div className="flex items-center justify-center gap-3 mb-4">
                            <div className="h-[2px] w-10 bg-gold" />
                            <span className="text-gold tracking-widest uppercase text-xs font-semibold">Our Services</span>
                            <div className="h-[2px] w-10 bg-gold" />
                        </div>
                        <h2 className="font-serif text-3xl md:text-5xl text-navy">What We Offer</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {services.map((service) => (
                            <div key={service.title} className="group bg-white/80 backdrop-blur-sm border border-border rounded-xl p-8 hover:shadow-xl hover:-translate-y-2 hover:scale-[1.02] transition-all duration-500 cursor-pointer">
                                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-gold/20 to-gold-light/5 flex items-center justify-center mb-6 group-hover:animate-wiggle">
                                    <service.icon className="w-6 h-6 text-gold" />
                                </div>
                                <h3 className="font-serif text-xl text-navy mb-3 group-hover:text-gold transition-colors">{service.title}</h3>
                                <p className="text-medium-gray font-light text-sm leading-relaxed">{service.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Invitation CTA */}
            <section className="relative py-24 overflow-hidden silk-shimmer">
                <SilkBackground variant="dark" />
                <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
                    <h2 className="font-serif text-3xl md:text-5xl text-white mb-6">
                        Ready to Make Your <span className="text-gold-light">Move</span>?
                    </h2>
                    <p className="text-white/60 font-light text-lg leading-relaxed mb-10">
                        Whether you&apos;re buying, selling, or investing — our licensed agents are ready to guide you every step of the way.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a href="/contact" className="px-10 py-4 bg-gradient-to-r from-gold to-gold-light text-navy font-bold text-sm tracking-wider uppercase rounded-xl btn-glow">
                            Get Started
                        </a>
                        <a href="/careers" className="px-10 py-4 border-2 border-gold/60 text-white font-bold text-sm tracking-wider uppercase rounded-xl hover:bg-gold/20 hover:scale-105 transition-all duration-300">
                            Join Our Team
                        </a>
                    </div>
                </div>
            </section>

            {/* Team Tagline */}
            <section className="relative py-24 overflow-hidden silk-shimmer">
                <SilkBackground variant="light" />
                <div className="relative z-10 max-w-7xl mx-auto px-6">
                    <div className="text-center mb-12">
                        <h2 className="font-serif text-3xl md:text-5xl text-navy mb-4">Why United Shares Brokerage</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                        {[
                            "Licensed Florida real estate brokerage",
                            "12+ years of market expertise",
                            "International network spanning 6 countries",
                            "Full-service — from listing to closing",
                            "In-house development and investment advisory",
                            "Dedicated team of 41+ professionals",
                        ].map((item) => (
                            <div key={item} className="flex items-start gap-3 bg-white/80 backdrop-blur-sm border border-border rounded-xl p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                                <CheckCircle className="w-5 h-5 text-gold mt-0.5 shrink-0" />
                                <span className="text-navy font-light">{item}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <FooterSection />
        </main>
    );
}
