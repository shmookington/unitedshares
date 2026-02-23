"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Award, GraduationCap, Users } from "lucide-react";
import Link from "next/link";

export default function LegacySection() {
    return (
        <section id="legacy" className="py-32 bg-[#050505] relative border-t border-pearl/5 text-pearl overflow-hidden">

            {/* Visual Accent */}
            <div className="absolute left-0 bottom-0 w-[40vw] h-[40vh] bg-gold/5 blur-[150px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">

                {/* Left: Mission / About */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="flex items-center gap-4 mb-6">
                        <div className="h-[1px] w-12 bg-burgundy" />
                        <span className="text-burgundy tracking-widest uppercase text-sm font-medium">Mission Statement</span>
                    </div>
                    <h2 className="font-serif text-4xl md:text-5xl text-pearl mb-8 leading-tight">
                        A creative, innovative, and <br />
                        <span className="text-gold italic">people-oriented</span> organization.
                    </h2>
                    <div className="font-sans text-pearl/70 font-light leading-relaxed space-y-6">
                        <p>
                            Our mission is to redefine real estate investment through innovation, strategic foresight, and operational excellence. We harness cutting-edge financial strategies to unlock high-growth opportunities in residential and commercial real estate.
                        </p>
                        <p>
                            With a team of elite professionals dedicated to top-tier service and groundbreaking solutions, we cultivate a dynamic, results-driven, and people-centric environment that empowers investors, partners, and stakeholders alike. United Shares is committed to setting new industry benchmarks, driving sustained value creation, and shaping the future of global real estate investment.
                        </p>
                    </div>

                    <Link href="/about" className="mt-10 flex items-center gap-3 text-gold uppercase tracking-widest text-sm font-medium group hover:text-pearl transition-colors duration-300">
                        Discover More <ArrowUpRight className="w-4 h-4 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </motion.div>

                {/* Right: Growth & Opportunity Cards */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                >
                    {/* Card 1 */}
                    <Link href="/careers" className="bg-obsidian border border-pearl/10 rounded-2xl p-8 hover:border-gold/30 hover:bg-[#0A0A0A] transition-all duration-300 cursor-pointer group">
                        <Users className="w-8 h-8 text-pearl/40 mb-6 group-hover:text-gold transition-colors" />
                        <h3 className="font-sans text-xl font-medium tracking-wide mb-2">Be Our Agent</h3>
                        <p className="text-sm text-pearl/50 font-light mb-6">Join a team of elite professionals and elevate your career.</p>
                        <ArrowUpRight className="w-5 h-5 text-pearl/20 group-hover:text-gold transition-colors" />
                    </Link>

                    {/* Card 2 */}
                    <Link href="/brokerage" className="bg-obsidian border border-pearl/10 rounded-2xl p-8 hover:border-gold/30 hover:bg-[#0A0A0A] transition-all duration-300 cursor-pointer group">
                        <Award className="w-8 h-8 text-pearl/40 mb-6 group-hover:text-gold transition-colors" />
                        <h3 className="font-sans text-xl font-medium tracking-wide mb-2">Brokerage</h3>
                        <p className="text-sm text-pearl/50 font-light mb-6">Outstanding service and unparalleled market expertise.</p>
                        <ArrowUpRight className="w-5 h-5 text-pearl/20 group-hover:text-gold transition-colors" />
                    </Link>

                    {/* Card 3 (Spans 2 columns) */}
                    <a href="https://unitedshares.leaponline.com/online-education/florida/real-estate/sales-associate/pre-licensing/courses.html" target="_blank" rel="noopener noreferrer" className="sm:col-span-2 bg-gradient-to-br from-obsidian to-burgundy/10 border border-pearl/10 rounded-2xl p-8 hover:border-burgundy/30 transition-all duration-300 cursor-pointer group relative overflow-hidden">
                        <GraduationCap className="w-8 h-8 text-pearl/40 mb-6 group-hover:text-burgundy transition-colors relative z-10" />
                        <h3 className="font-sans text-xl font-medium tracking-wide mb-2 relative z-10">Real Estate School</h3>
                        <p className="text-sm text-pearl/50 font-light mb-6 max-w-sm relative z-10">Master the industry securely with our dedicated online education and pre-licensing courses.</p>
                        <ArrowUpRight className="w-5 h-5 text-pearl/20 group-hover:text-burgundy transition-colors relative z-10" />

                        {/* Ambient detail */}
                        <div className="absolute -bottom-10 -right-10 opacity-5">
                            <GraduationCap className="w-48 h-48" />
                        </div>
                    </a>
                </motion.div>

            </div>
        </section>
    );
}
