"use client";

import { Users, Sparkles, GraduationCap, ArrowUpRight, Mail, Star } from "lucide-react";
import Image from "next/image";
import Navbar from "@/components/navbar";
import FooterSection from "@/components/footer-section";

const values = [
    { icon: Sparkles, title: "Be yourself", desc: "Embrace the opportunity to become our agent at United Shares. We encourage you to be yourself as you step into the world of real estate and investments." },
    { icon: Star, title: "Make a difference", desc: "By becoming an agent with United Shares, you have the power to make a difference. We believe that every individual can contribute to the success of our team." },
    { icon: GraduationCap, title: "Learn from the best", desc: "Our team is comprised of industry leaders with over 21 years of combined experience in real estate, investing, development, investment banking, consulting, and advisory." },
];

export default function BecomeAgentPage() {
    return (
        <main className="min-h-screen text-navy font-sans">
            <Navbar />

            {/* Hero — lobby bg */}
            <section className="relative pt-32 pb-24 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image src="/assets/tropical-lobby.png" alt="" fill className="object-cover" />
                    <div className="absolute inset-0 bg-white/88" />
                </div>
                <div className="relative z-10 max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <div className="flex items-center gap-3 mb-6">
                                <div className="h-[2px] w-10 bg-gold" />
                                <span className="text-gold tracking-[0.2em] uppercase text-xs font-semibold">Careers</span>
                            </div>
                            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-navy leading-[1.1] mb-8">
                                Unlock Your{" "}
                                <span className="text-gold">Potential</span>
                            </h1>
                            <p className="text-medium-gray text-lg font-light leading-relaxed mb-10 max-w-lg">
                                Step into the world of real estate and investments by joining United Shares as an agent. Our experienced team and extensive network offer you the opportunity to thrive and succeed.
                            </p>
                            <a href="mailto:info@unitedshares.com" className="inline-flex items-center gap-3 bg-navy text-white px-10 py-4 rounded-lg text-sm font-medium tracking-wider uppercase hover:bg-navy-light transition-all duration-300">
                                <Mail className="w-4 h-4" /> Contact Us
                            </a>
                        </div>
                        <div>
                            <div className="bg-white/90 backdrop-blur-sm border border-border rounded-2xl p-10 shadow-lg relative overflow-hidden">
                                <div className="absolute top-0 left-0 right-0 h-1 bg-gold" />
                                <Users className="w-10 h-10 text-gold mb-6" />
                                <h3 className="font-serif text-2xl text-navy mb-2">Join us on our mission</h3>
                                <h3 className="font-serif text-3xl text-gold mb-6">to enhance global real estate</h3>
                                <p className="text-medium-gray font-light leading-relaxed mb-8">
                                    investments and shape the future of the industry. Our team of seasoned professionals will guide you every step of the way.
                                </p>
                                <div className="grid grid-cols-3 gap-4">
                                    {[{ value: "21+", label: "Years Experience" }, { value: "30+", label: "Team Members" }, { value: "6+", label: "Countries" }].map((stat) => (
                                        <div key={stat.label} className="text-center">
                                            <div className="text-gold font-serif text-2xl mb-1">{stat.value}</div>
                                            <div className="text-medium-gray text-xs tracking-wider uppercase">{stat.label}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Value Props — palms bg */}
            <section className="relative py-24 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image src="/assets/tropical-palms.png" alt="" fill className="object-cover" />
                    <div className="absolute inset-0 bg-white/90" />
                </div>
                <div className="relative z-10 max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <div className="flex items-center justify-center gap-3 mb-4">
                            <div className="h-[2px] w-10 bg-gold" />
                            <span className="text-gold tracking-widest uppercase text-xs font-semibold">Why Join Us</span>
                            <div className="h-[2px] w-10 bg-gold" />
                        </div>
                        <h2 className="font-serif text-3xl md:text-5xl text-navy">
                            What Makes Us <span className="text-gold">Different</span>
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {values.map((value) => (
                            <div key={value.title} className="group bg-white/80 backdrop-blur-sm border border-border rounded-xl p-8 h-full hover:shadow-lg hover:border-navy/15 hover:-translate-y-1 transition-all duration-500">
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

            {/* CTA — ocean bg */}
            <section className="relative py-24 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image src="/assets/tropical-ocean.png" alt="" fill className="object-cover" />
                    <div className="absolute inset-0 bg-navy/85" />
                </div>
                <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
                    <h2 className="font-serif text-3xl md:text-5xl text-white mb-6">
                        Be a part of something{" "}
                        <span className="text-gold-light">better</span>
                    </h2>
                    <p className="text-white/60 font-light text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
                        Step into the world of real estate and investments by joining United Shares as an agent. Our experienced team and extensive network offer you the opportunity to thrive and succeed.
                    </p>
                    <a href="mailto:info@unitedshares.com" className="inline-flex items-center gap-3 bg-gold text-white px-10 py-4 rounded-lg text-sm font-medium tracking-wider uppercase hover:bg-gold-light transition-all duration-300">
                        <Mail className="w-4 h-4" /> Contact Us
                    </a>
                </div>
            </section>

            {/* Don't Miss the Chance — beach villa bg */}
            <section className="relative py-24 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image src="/assets/tropical-beach-villa.png" alt="" fill className="object-cover" />
                    <div className="absolute inset-0 bg-white/90" />
                </div>
                <div className="relative z-10 max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <div className="flex items-center gap-3 mb-6">
                                <div className="h-[2px] w-10 bg-gold" />
                                <span className="text-gold tracking-widest uppercase text-xs font-semibold">Your Next Step</span>
                            </div>
                            <h2 className="font-serif text-3xl md:text-5xl text-navy mb-6">
                                Don&apos;t Miss the{" "}
                                <span className="text-gold">Chance</span>
                            </h2>
                            <p className="text-medium-gray font-light text-lg leading-relaxed">
                                When you join us, you&apos;re not just becoming an agent; you&apos;re entering a learning environment where the best in the business guide you to success.
                            </p>
                        </div>
                        <div className="bg-white/80 backdrop-blur-sm border border-border rounded-2xl p-8 relative overflow-hidden">
                            <div className="absolute top-0 left-0 right-0 h-1 bg-gold" />
                            <h3 className="font-serif text-2xl text-gold mb-4">Únete a United Shares</h3>
                            <p className="text-medium-gray font-light text-sm leading-relaxed mb-6">
                                Adéntrate en el mundo de bienes raíces e inversiones uniéndote a United Shares como agente. Nuestro experimentado equipo y amplia red te ofrecen la oportunidad de prosperar y tener éxito.
                            </p>
                            <a href="mailto:info@unitedshares.com" className="inline-flex items-center gap-2 text-gold text-xs tracking-widest uppercase font-medium hover:text-navy transition-colors duration-300">
                                Contáctenos <ArrowUpRight className="w-3.5 h-3.5" />
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <FooterSection />
        </main>
    );
}
