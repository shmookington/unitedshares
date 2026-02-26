"use client";

import { ArrowUpRight, Award, GraduationCap, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function LegacySection() {
    return (
        <section id="legacy" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                {/* Left: Mission / About */}
                <div>
                    <div className="flex items-center gap-3 mb-4">
                        <div className="h-[2px] w-10 bg-gold" />
                        <span className="text-gold tracking-widest uppercase text-xs font-semibold">Mission Statement</span>
                    </div>
                    <h2 className="font-serif text-3xl md:text-5xl text-navy mb-8 leading-tight">
                        A creative, innovative, and<br />
                        <span className="text-gold">people-oriented</span> organization.
                    </h2>
                    <div className="text-medium-gray font-light leading-relaxed space-y-5 text-base">
                        <p>
                            Our mission is to redefine real estate investment through innovation, strategic foresight, and operational excellence. We harness cutting-edge financial strategies to unlock high-growth opportunities in residential and commercial real estate.
                        </p>
                        <p>
                            With a team of elite professionals dedicated to top-tier service and groundbreaking solutions, we cultivate a dynamic, results-driven, and people-centric environment that empowers investors, partners, and stakeholders alike.
                        </p>
                    </div>

                    <Link href="/about" className="mt-8 inline-flex items-center gap-2 text-navy uppercase tracking-widest text-sm font-semibold group hover:text-gold transition-colors duration-300">
                        Discover More <ArrowUpRight className="w-4 h-4 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                </div>

                {/* Right: CTA Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Card 1 */}
                    <Link href="/careers" className="bg-off-white border border-border rounded-xl p-8 hover:shadow-lg hover:border-navy/20 transition-all duration-300 cursor-pointer group">
                        <Users className="w-8 h-8 text-gold mb-6" />
                        <h3 className="font-sans text-lg font-semibold tracking-wide mb-2 text-navy">Be Our Agent</h3>
                        <p className="text-sm text-medium-gray font-light mb-6">Join a team of elite professionals and elevate your career.</p>
                        <ArrowUpRight className="w-5 h-5 text-border group-hover:text-gold transition-colors" />
                    </Link>

                    {/* Card 2 */}
                    <Link href="/brokerage" className="bg-off-white border border-border rounded-xl p-8 hover:shadow-lg hover:border-navy/20 transition-all duration-300 cursor-pointer group">
                        <Award className="w-8 h-8 text-gold mb-6" />
                        <h3 className="font-sans text-lg font-semibold tracking-wide mb-2 text-navy">Brokerage</h3>
                        <p className="text-sm text-medium-gray font-light mb-6">Outstanding service and unparalleled market expertise.</p>
                        <ArrowUpRight className="w-5 h-5 text-border group-hover:text-gold transition-colors" />
                    </Link>

                    {/* Card 3 (Spans 2 columns) */}
                    <a href="https://unitedshares.leaponline.com/online-education/florida/real-estate/sales-associate/pre-licensing/courses.html" target="_blank" rel="noopener noreferrer" className="sm:col-span-2 bg-navy rounded-xl p-8 hover:bg-navy-light transition-all duration-300 cursor-pointer group relative overflow-hidden">
                        <GraduationCap className="w-8 h-8 text-gold mb-6 relative z-10" />
                        <h3 className="font-sans text-lg font-semibold tracking-wide mb-2 text-white relative z-10">Real Estate School</h3>
                        <p className="text-sm text-white/60 font-light mb-6 max-w-sm relative z-10">Master the industry with our dedicated online education and pre-licensing courses.</p>
                        <ArrowUpRight className="w-5 h-5 text-white/30 group-hover:text-gold transition-colors relative z-10" />
                    </a>
                </div>

            </div>

            {/* Full-width luxury aerial image */}
            <div className="max-w-7xl mx-auto px-6 mt-20">
                <div className="relative rounded-xl overflow-hidden h-72 md:h-96">
                    <Image
                        src="/assets/luxury-aerial.png"
                        alt="Aerial view of luxury beachfront development"
                        fill
                        className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />
                    <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12">
                        <p className="text-white/70 text-xs tracking-widest uppercase mb-2">Global Presence</p>
                        <h3 className="font-serif text-2xl md:text-3xl text-white">Developments Across 15+ Countries</h3>
                    </div>
                </div>
            </div>
        </section>
    );
}
